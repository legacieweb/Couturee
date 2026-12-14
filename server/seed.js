import { query, withTransaction } from './db.js';
import { products } from '../src/data/products.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seed = async () => {
  try {
    console.log('Initializing database schema...');
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    await query(schema);
    console.log('Schema initialized successfully.');

    console.log('Syncing database catalog to src/data/products.js...');
    await withTransaction(async (client) => {
      const catalogIds = products.map((product) => product.id);
      for (const product of products) {
        const prices = product.variants.flatMap((variant) => variant.prices || []).map(Number);
        const price = Math.min(...prices);
        await client.query(
          'INSERT INTO products (id, name, price, description, category, gender, rating, images, variants) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, price = EXCLUDED.price, description = EXCLUDED.description, category = EXCLUDED.category, gender = EXCLUDED.gender, rating = EXCLUDED.rating, images = EXCLUDED.images, variants = EXCLUDED.variants',
          [
            product.id,
            product.name,
            price,
            product.description,
            product.category,
            product.gender,
            product.rating,
            product.images,
            JSON.stringify(product.variants)
          ]
        );
      }
      await client.query('DELETE FROM products WHERE id <> ALL($1::int[])', [catalogIds]);
      await client.query("SELECT setval(pg_get_serial_sequence('products', 'id'), COALESCE((SELECT MAX(id) FROM products), 1), true)");
    });
    console.log(`Catalog synchronized: ${products.length} products; database-only entries removed.`);
  } catch (error) {
    console.error('Initialization/Seeding failed:', error.message);
  } finally {
    process.exit();
  }
};

seed();
