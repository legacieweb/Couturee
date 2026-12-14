import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = path.join(__dirname, '.env');
dotenv.config({ path: envPath });

console.log('-------------------------------------------');
console.log('[SERVER] Environment variables loaded from:', envPath);
console.log('[SERVER] DB URL:', process.env.DATABASE_URL ? 'Defined' : 'MISSING');
console.log('-------------------------------------------');

import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { query, withTransaction } from './db.js';
import { products as productCatalog } from '../src/data/products.js';

const app = express();
const PORT = process.env.PORT || 5000;
const DELIVERY_FEE = 1;

app.use(cors());
app.use(express.json());

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[character]));

const sendIyonicMailerEmail = async ({ to, subject, text, html }) => {
  const apiKey = process.env.IYONIC_MAILER_API_KEY;
  if (!apiKey) throw new Error('IyonicMailer is not configured');

  const mailerUrl = (process.env.IYONIC_MAILER_API_URL || 'https://api.iyonicorp.com/api/mailer/v1').replace(/\/+$/, '');
  const response = await fetch(`${mailerUrl}/send`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
    },
    body: JSON.stringify({ to, subject, text, html }),
    signal: AbortSignal.timeout(10000),
  });

  const responseBody = await response.text();
  if (!response.ok) {
    const error = new Error(`IyonicMailer request failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }

  if (!responseBody) return { accepted: true };
  let result;
  try {
    result = JSON.parse(responseBody);
  } catch {
    return { accepted: true };
  }
  if (result.success === false || result.status === false || result.error) {
    throw new Error(result.message || result.error || 'IyonicMailer rejected the message.');
  }
  return result;
};

const verifyPaystackPayment = async ({ reference, email, amount }) => {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    const error = new Error('Payment verification is not configured.');
    error.status = 503;
    throw error;
  }

  const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secretKey}` },
    signal: AbortSignal.timeout(10000),
  });
  const verification = await response.json().catch(() => ({}));
  if (!response.ok || !verification.status) {
    const error = new Error('We could not verify this payment right now.');
    error.status = 502;
    throw error;
  }

  const transaction = verification.data;
  const amountInSubunits = Math.round(Number(amount) * 100);
  const isValid = transaction?.status === 'success'
    && transaction.reference === reference
    && Number(transaction.amount) === amountInSubunits
    && String(transaction.currency).toUpperCase() === 'USD'
    && String(transaction.customer?.email || '').toLowerCase() === email.toLowerCase();
  if (!isValid) {
    const error = new Error('Payment details did not match this order.');
    error.status = 400;
    throw error;
  }
  return transaction;
};

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : '';
  if (!token) return res.status(401).json({ error: 'Authentication required.' });
  try {
    req.auth = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Your session has expired. Please sign in again.' });
  }
};

const authenticateOptional = (req, res, next) => {
  const token = req.headers.authorization?.startsWith('Bearer ')
    ? req.headers.authorization.slice(7)
    : '';
  if (!token) return next();
  try {
    req.auth = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Your session has expired. Please sign in again.' });
  }
};

const requireAdmin = (req, res, next) => {
  if (req.auth?.role !== 'admin') return res.status(403).json({ error: 'Administrator access required.' });
  next();
};

// --- Health Check ---
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is running',
    mailer_configured: Boolean(process.env.IYONIC_MAILER_API_KEY),
    payment_verification_configured: Boolean(process.env.PAYSTACK_SECRET_KEY),
  });
});

app.post('/api/contact', async (req, res) => {
  const { firstName, lastName, email, inquiryType, message } = req.body || {};
  const normalizedFirstName = typeof firstName === 'string' ? firstName.trim() : '';
  const normalizedLastName = typeof lastName === 'string' ? lastName.trim() : '';
  const fullName = [normalizedFirstName, normalizedLastName].filter(Boolean).join(' ');
  const normalizedEmail = String(email || '').trim();
  const normalizedMessage = String(message || '').trim();

  if (!normalizedFirstName || !normalizedLastName || !/^\S+@\S+\.\S+$/.test(normalizedEmail) || !normalizedMessage) {
    return res.status(400).json({ error: 'Please provide your name, a valid email address, and a message.' });
  }
  if (fullName.length > 120 || normalizedEmail.length > 254 || normalizedMessage.length > 5000) {
    return res.status(400).json({ error: 'Your message is too long.' });
  }

  const safeInquiryType = String(inquiryType || 'General Inquiry').trim().slice(0, 80);
  const text = `New contact inquiry\n\nName: ${fullName}\nEmail: ${normalizedEmail}\nInquiry type: ${safeInquiryType}\n\n${normalizedMessage}`;
  const html = `<h2>New contact inquiry</h2><p><strong>Name:</strong> ${escapeHtml(fullName)}</p><p><strong>Email:</strong> ${escapeHtml(normalizedEmail)}</p><p><strong>Inquiry type:</strong> ${escapeHtml(safeInquiryType)}</p><p>${escapeHtml(normalizedMessage).replace(/\n/g, '<br>')}</p>`;

  try {
    await sendIyonicMailerEmail({ to: 'concierge@shabil.com', subject: `Website inquiry: ${safeInquiryType}`, text, html });
    res.status(202).json({ message: 'Your message has been sent.' });
  } catch (error) {
    console.error('[MAILER] Contact email failed:', error.message);
    res.status(502).json({ error: 'We could not send your message right now. Please try again later.' });
  }
});

// --- Authentication ---

app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body || {};
  const normalizedName = typeof name === 'string' ? name.trim() : '';
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!normalizedName || normalizedName.length > 255 || !/^\S+@\S+\.\S+$/.test(normalizedEmail) || normalizedEmail.length > 254 || typeof password !== 'string' || password.length < 8 || password.length > 128) {
    return res.status(400).json({ error: 'Enter a valid name and email address, and use a password between 8 and 128 characters.' });
  }
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, role',
      [normalizedName, normalizedEmail, hashedPassword]
    );
    const user = result.rows[0];
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);
    res.status(201).json({ user, token });
  } catch (error) {
    if (error.code === '23505') return res.status(409).json({ error: 'An account already exists for this email address.' });
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!normalizedEmail || typeof password !== 'string' || password.length > 128) {
    return res.status(400).json({ error: 'Enter a valid email address and password.' });
  }
  try {
    // Check for Admin credentials in .env
    if (normalizedEmail === String(process.env.ADMIN_EMAIL || '').trim().toLowerCase() && password === process.env.ADMIN_PASSWORD) {
      const user = { 
        id: 0, 
        name: 'System Admin', 
        email: process.env.ADMIN_EMAIL, 
        role: 'admin' 
      };
      const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);
      return res.json({ user, token });
    }

    const result = await query('SELECT * FROM users WHERE LOWER(email) = $1', [normalizedEmail]);
    const user = result.rows[0];
    if (user && await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);
      delete user.password;
      res.json({ user, token });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Products ---

app.get('/api/products', async (req, res) => {
  try {
    const result = await query('SELECT * FROM products ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch('/api/products/:id/stock', authenticate, requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { amount } = req.body;
  try {
    const result = await query(
      'UPDATE products SET stock = stock + $1 WHERE id = $2 RETURNING *',
      [amount, id]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/products', authenticate, requireAdmin, async (req, res) => {
  const { name, price, description, category, rating, images, variants } = req.body;
  try {
    const result = await query(
      'INSERT INTO products (name, price, description, category, rating, images, variants) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *',
      [name, price, description, category, rating, images, JSON.stringify(variants)]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.patch('/api/products/:id', authenticate, requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { category, variants } = req.body || {};
  if (typeof category !== 'string' || !category.trim() || !Array.isArray(variants) || variants.length === 0) {
    return res.status(400).json({ error: 'A category and product variants are required.' });
  }
  const prices = variants.flatMap((variant) => Array.isArray(variant.prices) ? variant.prices.map(Number) : []);
  const stocksValid = variants.every((variant) => Array.isArray(variant.stocks) && variant.stocks.every((stock) => Number.isInteger(Number(stock)) && Number(stock) >= 0));
  if (!prices.length || prices.some((price) => !Number.isFinite(price) || price < 0) || !stocksValid) {
    return res.status(400).json({ error: 'Enter valid prices and non-negative stock quantities.' });
  }
  try {
    const result = await query(
      'UPDATE products SET category = $1, price = $2, variants = $3 WHERE id = $4 RETURNING *',
      [category.trim(), Math.min(...prices), JSON.stringify(variants), id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Product not found.' });
    res.json(result.rows[0]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// --- Orders ---
const generateOrderNumber = () => {
  return 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
};

app.post('/api/orders', authenticateOptional, async (req, res) => {
  const { customer_name, items, total, amount_paid, balance_due, payment_option, delivery_method, shipping_details, payment_reference } = req.body || {};
  const customerEmail = typeof shipping_details?.email === 'string' ? shipping_details.email.trim() : '';
  const normalizedName = typeof customer_name === 'string' ? customer_name.trim() : '';
  if (!normalizedName || normalizedName.length > 255 || !/^\S+@\S+\.\S+$/.test(customerEmail) || customerEmail.length > 254) {
    return res.status(400).json({ error: 'A valid customer name and email address are required.' });
  }
  if (!Array.isArray(items) || items.length === 0 || !items.every((item) => item && typeof item.name === 'string' && Number.isInteger(Number(item.quantity)) && Number(item.quantity) > 0 && Number.isFinite(Number(item.price)) && Number(item.price) >= 0) || !Number.isFinite(Number(total)) || Number(total) <= 0 || typeof payment_reference !== 'string' || !payment_reference.trim() || payment_reference.length > 255) {
    return res.status(400).json({ error: 'A valid order, total, and payment reference are required.' });
  }
  const canonicalItems = [];
  for (const item of items) {
    const productResult = await query('SELECT id, name, variants FROM products WHERE id = $1', [item.id]);
    const product = productResult.rows[0];
    const variant = product?.variants.find((entry) => String(entry.id) === String(item.variantId) && entry.color === item.selectedColor);
    const sizeIndex = variant?.sizes.split(',').map((size) => size.trim()).indexOf(item.selectedSize) ?? -1;
    const expectedPrice = sizeIndex >= 0 ? Number(variant.prices[sizeIndex]) : NaN;
    const availableStock = sizeIndex >= 0 ? Number(variant.stocks[sizeIndex]) : 0;
    const shippingProduct = productCatalog.find((entry) => String(entry.id) === String(item.id));
    const countryKey = Object.keys(shippingProduct?.shippingTime || {}).find((key) => key.toLowerCase() === String(shipping_details.country || '').toLowerCase());
    if (!product || !variant || sizeIndex < 0 || !countryKey || !Number.isFinite(expectedPrice) || Math.round(Number(item.price) * 100) !== Math.round(expectedPrice * 100) || Number(item.quantity) > availableStock) {
      return res.status(400).json({ error: 'An item, size, price, stock level, or delivery destination is no longer available. Please refresh your bag.' });
    }
    canonicalItems.push({
      id: product.id,
      name: product.name,
      price: expectedPrice,
      quantity: Number(item.quantity),
      variantId: variant.id,
      selectedSize: item.selectedSize,
      selectedColor: variant.color,
    });
  }
  const verifiedTotal = canonicalItems.reduce((sum, item) => sum + item.price * item.quantity, 0) + DELIVERY_FEE;
  if (Math.round(verifiedTotal * 100) !== Math.round(Number(total) * 100)) {
    return res.status(400).json({ error: 'The order total has changed. Please refresh your bag and try again.' });
  }
  const normalizedPaymentReference = payment_reference.trim();
  try {
    await verifyPaystackPayment({ reference: normalizedPaymentReference, email: customerEmail, amount: total });
  } catch (error) {
    console.error('[PAYMENT] Verification failed:', error.message);
    return res.status(error.status || 502).json({ error: error.message });
  }
  const order_number = generateOrderNumber();
  try {
    const order = await withTransaction(async (client) => {
      await client.query('SELECT pg_advisory_xact_lock(hashtext($1))', [normalizedPaymentReference]);
      const existingOrder = await client.query('SELECT * FROM orders WHERE payment_reference = $1', [normalizedPaymentReference]);
      if (existingOrder.rows[0]) return { ...existingOrder.rows[0], alreadyRecorded: true };

      for (const item of canonicalItems) {
        const lockedProduct = await client.query('SELECT variants FROM products WHERE id = $1 FOR UPDATE', [item.id]);
        const variants = lockedProduct.rows[0]?.variants;
        const variantIndex = Array.isArray(variants) ? variants.findIndex((entry) => String(entry.id) === String(item.variantId) && entry.color === item.selectedColor) : -1;
        if (variantIndex < 0) {
          const error = new Error('A product in your order is no longer available.');
          error.status = 409;
          throw error;
        }
        const variant = variants[variantIndex];
        const sizeIndex = variant.sizes.split(',').map((size) => size.trim()).indexOf(item.selectedSize);
        const stock = sizeIndex >= 0 ? Number(variant.stocks[sizeIndex]) : 0;
        const price = sizeIndex >= 0 ? Number(variant.prices[sizeIndex]) : NaN;
        if (stock < item.quantity || Math.round(price * 100) !== Math.round(item.price * 100)) {
          const error = new Error('Stock or price changed while checking out. Please refresh your bag.');
          error.status = 409;
          throw error;
        }
        const updatedVariants = variants.map((entry, index) => index === variantIndex
          ? { ...entry, stocks: entry.stocks.map((quantity, stockIndex) => stockIndex === sizeIndex ? Number(quantity) - item.quantity : quantity) }
          : entry);
        await client.query('UPDATE products SET variants = $1 WHERE id = $2', [JSON.stringify(updatedVariants), item.id]);
      }

      const inserted = await client.query(
        'INSERT INTO orders (user_id, customer_name, items, total, amount_paid, balance_due, payment_option, delivery_method, shipping_details, order_number, payment_reference, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING *',
        [req.auth?.role === 'user' ? req.auth.id : null, normalizedName, JSON.stringify(canonicalItems), verifiedTotal, verifiedTotal, 0, 'full', 'delivery', JSON.stringify(shipping_details), order_number, normalizedPaymentReference, 'Processing']
      );
      return inserted.rows[0];
    });
    if (order.alreadyRecorded) {
      return res.status(200).json({ ...order, alreadyRecorded: undefined, email_delivery: { customer: 'already_recorded', store: 'already_recorded' } });
    }
    const itemLines = canonicalItems.map((item) => `${item.quantity} × ${item.name} (${item.selectedSize} / ${item.selectedColor}) — $${item.price.toLocaleString()}`).join('\n');
    const deliveryAddress = [shipping_details.address, shipping_details.city, shipping_details.country].filter(Boolean).join(', ');
    const orderText = `Order ${order_number}\n\nCustomer: ${normalizedName}\nEmail: ${customerEmail}\nPhone: ${shipping_details.phone || 'Not provided'}\nDelivery: ${deliveryAddress || 'Not provided'}\n\n${itemLines}\n\nTotal: $${verifiedTotal.toLocaleString()}\nPayment reference: ${normalizedPaymentReference}`;
    const orderHtml = `<h2>Order ${escapeHtml(order_number)}</h2><p><strong>Customer:</strong> ${escapeHtml(normalizedName)}<br><strong>Email:</strong> ${escapeHtml(customerEmail)}<br><strong>Phone:</strong> ${escapeHtml(shipping_details.phone || 'Not provided')}<br><strong>Delivery:</strong> ${escapeHtml(deliveryAddress || 'Not provided')}</p><ul>${canonicalItems.map((item) => `<li>${escapeHtml(item.quantity)} × ${escapeHtml(item.name)} (${escapeHtml(item.selectedSize)} / ${escapeHtml(item.selectedColor)}) — $${item.price.toLocaleString()}</li>`).join('')}</ul><p><strong>Total:</strong> $${verifiedTotal.toLocaleString()}<br><strong>Payment reference:</strong> ${escapeHtml(normalizedPaymentReference)}</p>`;

    const emailResults = await Promise.allSettled([
      sendIyonicMailerEmail({ to: customerEmail, subject: `Shabil order confirmation · ${order_number}`, text: `Thank you for your order. We have recorded your order and are preparing the next steps.\n\n${orderText}`, html: `<p>Thank you for your order. We have recorded your order and are preparing the next steps.</p>${orderHtml}` }),
      sendIyonicMailerEmail({ to: 'concierge@shabil.com', subject: `New Shabil order · ${order_number}`, text: orderText, html: orderHtml }),
    ]);
    emailResults.forEach((result, index) => {
      if (result.status === 'rejected') console.error(`[MAILER] ${index === 0 ? 'Customer confirmation' : 'Store order alert'} failed for ${order_number}:`, result.reason?.message || 'Unknown error');
    });
    res.status(201).json({ ...order, email_delivery: { customer: emailResults[0].status === 'fulfilled' ? 'accepted' : 'failed', store: emailResults[1].status === 'fulfilled' ? 'accepted' : 'failed' } });
  } catch (error) {
    if (error.status === 409) return res.status(409).json({ error: error.message });
    if (error.code === '23505') {
      const recordedOrder = await query('SELECT * FROM orders WHERE payment_reference = $1', [normalizedPaymentReference]);
      if (recordedOrder.rows[0]) return res.status(200).json({ ...recordedOrder.rows[0], email_delivery: { customer: 'already_recorded', store: 'already_recorded' } });
    }
    res.status(400).json({ error: error.message });
  }
});

app.patch('/api/orders/:id/status', authenticate, requireAdmin, async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const allowedStatuses = ['Processing', 'Shipped', 'In Transit', 'Delivered', 'Cancelled'];
  if (!allowedStatuses.includes(status)) return res.status(400).json({ error: 'Choose a valid order status.' });
  try {
    const result = await query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );
    const order = result.rows[0];
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    const customerEmail = order.shipping_details?.email;
    let emailDelivery = 'skipped';
    if (customerEmail) {
      try {
        await sendIyonicMailerEmail({
          to: customerEmail,
          subject: `Shabil order update · ${order.order_number}`,
          text: `Hello ${order.customer_name || 'there'},\n\nYour order ${order.order_number} is now: ${status}.\n\nThank you for shopping with Shabil.`,
          html: `<p>Hello ${escapeHtml(order.customer_name || 'there')},</p><p>Your order <strong>${escapeHtml(order.order_number)}</strong> is now: <strong>${escapeHtml(status)}</strong>.</p><p>Thank you for shopping with Shabil.</p>`,
        });
        emailDelivery = 'accepted';
      } catch (emailError) {
        console.error(`[MAILER] Status update email failed for ${order.order_number}:`, emailError.message);
        emailDelivery = 'failed';
      }
    }
    res.json({ ...order, email_delivery: emailDelivery });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.post('/api/orders/claim', authenticate, async (req, res) => {
  const { order_number } = req.body;
  try {
    const result = await query(
      `UPDATE orders AS o SET user_id = $1
       FROM users AS u
       WHERE u.id = $1
         AND o.order_number = $2
         AND o.user_id IS NULL
         AND LOWER(o.shipping_details->>'email') = LOWER(u.email)
       RETURNING o.*`,
      [req.auth.id, String(order_number || '').trim()]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found or already claimed' });
    }
    
    res.json({ message: 'Order claimed successfully', order: result.rows[0] });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/orders', authenticate, async (req, res) => {
  const { user_id } = req.query;
  try {
    let result;
    if (user_id) {
      if (req.auth.role !== 'admin' && String(req.auth.id) !== String(user_id)) {
        return res.status(403).json({ error: 'You can only view your own orders.' });
      }
      result = await query('SELECT * FROM orders WHERE user_id = $1 ORDER BY date DESC', [user_id]);
    } else {
      if (req.auth.role !== 'admin') return res.status(403).json({ error: 'Administrator access required.' });
      result = await query('SELECT * FROM orders ORDER BY date DESC');
    }
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/orders/:id', authenticate, requireAdmin, async (req, res) => {
  const { id } = req.params;
  try {
    await query('DELETE FROM orders WHERE id = $1', [id]);
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Users ---

app.get('/api/users', authenticate, requireAdmin, async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        u.id, 
        u.name, 
        u.email, 
        u.role, 
        u.created_at,
        COUNT(o.id) as "totalOrders",
        COALESCE(SUM(o.total), 0) as "totalSpent"
      FROM users u
      LEFT JOIN orders o ON u.id = o.user_id
      WHERE u.role = 'user'
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch('/api/users/:id', authenticate, async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body || {};
  const normalizedName = typeof name === 'string' ? name.trim() : '';
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (req.auth.role !== 'admin' && String(req.auth.id) !== String(id)) {
    return res.status(403).json({ error: 'You can only update your own profile.' });
  }
  if (!normalizedName || normalizedName.length > 255 || !/^\S+@\S+\.\S+$/.test(normalizedEmail) || normalizedEmail.length > 254) {
    return res.status(400).json({ error: 'Enter a valid name and email address.' });
  }
  try {
    const result = await query(
      'UPDATE users SET name = $1, email = $2 WHERE id = $3 RETURNING id, name, email, role',
      [normalizedName, normalizedEmail, id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'Account not found.' });
    res.json({ user: result.rows[0] });
  } catch (error) {
    if (error.code === '23505') return res.status(409).json({ error: 'That email address is already in use.' });
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/users/:id', authenticate, requireAdmin, async (req, res) => {
  const { id } = req.params;
  try {
    await query('DELETE FROM orders WHERE user_id = $1', [id]);
    await query('DELETE FROM users WHERE id = $1', [id]);
    res.json({ message: 'User and associated data deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const SHIPPING_CONFIG = {
  kenya: {
    country: 'Kenya',
    shippingTime: '2-3 Business Days',
    cost: '$1',
    regions: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika', 'Kiambu', 'Other (Rest of Kenya)']
  },
  usa: {
    country: 'USA',
    shippingTime: '7-10 Business Days',
    cost: '$1',
    regions: []
  },
  uk: {
    country: 'UK',
    shippingTime: '7-10 Business Days',
    cost: '$1',
    regions: []
  },
  canada: {
    country: 'Canada',
    shippingTime: '7-10 Business Days',
    cost: '$1',
    regions: []
  },
  japan: {
    country: 'Japan',
    shippingTime: '10-14 Business Days',
    cost: '$1',
    regions: []
  },
  southafrica: {
    country: 'South Africa',
    shippingTime: '5-7 Business Days',
    cost: '$1',
    regions: []
  }
};

app.get('/api/shipping-times', (req, res) => {
  const { country } = req.query;
  if (!country) {
    return res.json({ data: SHIPPING_CONFIG });
  }
  const key = country.toLowerCase();
  const config = SHIPPING_CONFIG[key];
  if (!config) {
    return res.status(404).json({ error: 'Shipping info not available for this country' });
  }
  res.json({ data: config });
});

app.listen(PORT, () => {
  console.log('-------------------------------------------');
  console.log(`[SERVER] Maison Backend running on port ${PORT}`);
  console.log(`[SERVER] Health Check: http://localhost:${PORT}/api/health`);
  console.log('-------------------------------------------');
});
