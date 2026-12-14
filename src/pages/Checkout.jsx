import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Lock, CreditCard, Check, Package, Globe, Truck, Clock, ChevronRight, X, MapPin } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { api } from '../utils/api'
import { products } from '../data/products'
import { PaystackButton } from 'react-paystack'
import jsPDF from 'jspdf'
import 'jspdf-autotable'

const COUNTRY_DETAILS = {
  kenya: { label: 'Kenya (Domestic)', flag: '🇰🇪' },
  usa: { label: 'United States', flag: '🇺🇸' },
  uk: { label: 'United Kingdom', flag: '🇬🇧' },
  canada: { label: 'Canada', flag: '🇨🇦' },
  japan: { label: 'Japan', flag: '🇯🇵' },
  southafrica: { label: 'South Africa', flag: '🇿🇦' },
  china: { label: 'China', flag: '🇨🇳' }
}
const KENYA_REGIONS = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika', 'Kiambu', 'Other (Rest of Kenya)']
const DELIVERY_FEE = 1

const normalizeCountryKey = (key) => key.toLowerCase()

const getProductShippingTimes = (item) => {
  const product = products.find((entry) => entry.id === item.id)
  return product?.shippingTime || item.shippingTime || {}
}

const getShippingTimeForCountry = (item, country) => {
  const shippingTimes = getProductShippingTimes(item)
  const key = Object.keys(shippingTimes).find((countryKey) => normalizeCountryKey(countryKey) === country)
  return key ? shippingTimes[key] : ''
}

const getCountryLabel = (country) => COUNTRY_DETAILS[country]?.label || country.replace(/([a-z])([A-Z])/g, '$1 $2')

const getSupportedCountryLabels = (item) => [...new Set(
  Object.keys(getProductShippingTimes(item)).map(normalizeCountryKey)
)].map((country) => COUNTRY_DETAILS[country]?.label.replace(' (Domestic)', '') || getCountryLabel(country))

const SmoothCounter = ({ target, prefix = '', suffix = '' }) => {
  const [display, setDisplay] = useState('0')
  useEffect(() => {
    const num = parseInt(target) || 0
    let start = 0
    const duration = 800
    const startTime = performance.now()
    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(start + (num - start) * eased)
      setDisplay(String(current))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [target])
  return <span>{prefix}{display}{suffix}</span>
}

const Preloader = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
  >
    <div className="w-24 h-[1px] bg-gray-100 relative overflow-hidden mb-8">
      <motion.div 
        className="absolute inset-0 bg-primary"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
    <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary animate-pulse">
      Securing Your Pieces
    </p>
  </motion.div>
)

const SuccessPopup = ({ order, onClose }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
  >
    <motion.div 
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      className="bg-white max-w-lg w-full p-12 text-center space-y-8"
    >
      <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto">
        <Check className="text-white" size={40} />
      </div>
      <div className="space-y-4">
        <h2 className="text-3xl font-black elegant-font uppercase tracking-tighter">Order Secured</h2>
        <p className="text-sm font-serif italic text-gray-500">
          Your pieces have been archived. A digital receipt has been downloaded to your device.
        </p>
      </div>
      <div className="py-8 border-y border-gray-100 space-y-4">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-400">
          <span>Order Number</span>
          <span className="text-primary">{order?.order_number}</span>
        </div>
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-400">
          <span>Amount Paid</span>
          <span className="text-primary">$ {order?.total ? order.total.toLocaleString() : '0'}</span>
        </div>
      </div>
      {!localStorage.getItem('shabil_user') && (
        <div className="bg-gray-50 p-6 space-y-3 text-left">
          <p className="text-[10px] font-bold uppercase tracking-widest text-accent">Guest Order</p>
          <p className="text-[9px] text-gray-500 leading-relaxed">
            Create an account later using your Order Number to track this shipment.
          </p>
        </div>
      )}
      <button 
        onClick={onClose}
        className="w-full h-16 bg-primary text-white text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-accent transition-all"
      >
        Continue
      </button>
    </motion.div>
  </motion.div>
)

const CountrySelectorPopup = ({ isOpen, onClose, onSelectCountry, countries }) => {
  if (!isOpen) return null
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white max-w-md w-full p-8 md:p-12 space-y-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-black elegant-font uppercase tracking-tighter">Select Your Country</h3>
            <button onClick={onClose} className="p-2 hover:bg-gray-50 transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {countries.map((country) => (
              <button
                key={country.value}
                onClick={() => {
                  onSelectCountry(country.value)
                  onClose()
                }}
                className="p-4 border-2 border-gray-100 hover:border-primary hover:bg-primary/5 transition-all flex items-center space-x-3"
              >
                <span className="text-2xl">{country.flag}</span>
                <div className="text-left">
                  <p className="text-sm font-bold">{country.label}</p>
                  <p className="text-[10px] text-gray-500">Delivery: {country.shippingTime}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

const Checkout = () => {
  const { cart, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [showSuccess, setShowSuccess] = useState(false)
  const [orderInfo, setOrderInfo] = useState(null)
  const [paymentProcessing, setPaymentProcessing] = useState(false)
  const [showCountryPopup, setShowCountryPopup] = useState(false)
  const [checkoutServices, setCheckoutServices] = useState({ loading: true, payments: false, mailer: false })

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    address: '',
    city: 'Nairobi',
    country: '',
    phone: ''
  })

  const countries = useMemo(() => {
    if (cart.length === 0) return []
    const productCountryKeys = cart.map((item) =>
      Object.keys(getProductShippingTimes(item)).map(normalizeCountryKey)
    )
    const supportedKeys = productCountryKeys[0].filter((country) =>
      productCountryKeys.every((keys) => keys.includes(country))
    )
    return supportedKeys.map((value) => ({
      value,
      ...(COUNTRY_DETAILS[value] || { label: getCountryLabel(value), flag: '' }),
      shippingTime: [...new Set(cart.map((item) => getShippingTimeForCountry(item, value)))].join(' / ')
    }))
  }, [cart])

  useEffect(() => {
    if (countries.length > 0 && !countries.some((country) => country.value === formData.country)) {
      setFormData((prev) => ({ ...prev, country: countries[0].value }))
    }
  }, [countries, formData.country])

  useEffect(() => {
    let active = true
    api.getHealth()
      .then((health) => {
        if (active) setCheckoutServices({ loading: false, payments: Boolean(health.payment_verification_configured), mailer: Boolean(health.mailer_configured) })
      })
      .catch(() => {
        if (active) setCheckoutServices({ loading: false, payments: false, mailer: false })
      })
    return () => { active = false }
  }, [])

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)
  const orderTotal = subtotal + DELIVERY_FEE
  const itemShippingTimes = cart.map((item) => getShippingTimeForCountry(item, formData.country)).filter(Boolean)
  const uniqueShippingTimes = [...new Set(itemShippingTimes)]
  const actualShippingTime = uniqueShippingTimes.length === 1
    ? uniqueShippingTimes[0]
    : uniqueShippingTimes.length > 1
      ? 'Varies by item'
      : ''
  const selectedCountry = countries.find((country) => country.value === formData.country)

  const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSelectCountry = (country) => {
    setFormData(prev => ({ ...prev, country }))
  }

  const loadImage = (url) => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.crossOrigin = 'Anonymous'
      img.onload = () => resolve(img)
      img.onerror = (e) => reject(e)
      img.src = url
    })
  }

  const generatePDF = async (order) => {
    const doc = new jsPDF()
    try {
      const logoUrl = 'https://i.imgur.com/QPJRRvJ.png'
      const logo = await loadImage(logoUrl)
      doc.addImage(logo, 'PNG', 85, 10, 40, 20)
    } catch (error) {
      console.error('Failed to load logo:', error)
      doc.setFontSize(22)
      doc.text('Shabil', 105, 20, { align: 'center' })
      doc.setFontSize(10)
      doc.text('Luxury Fashion', 105, 26, { align: 'center' })
    }
    doc.setFontSize(12)
    doc.text(`Order Number: ${order.order_number}`, 20, 45)
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 52)
    doc.text(`Customer: ${order.customer_name}`, 20, 59)
    doc.text(`Method: Doorstep Delivery`, 20, 66)
    doc.text(`Reference: ${order.payment_reference}`, 20, 77)
    doc.text(`Shipping Time: ${actualShippingTime || 'Unavailable'}`, 20, 84)
    const tableData = order.items.map(item => [
      item.name,
      `${item.selectedSize} / ${item.selectedColor}`,
      item.quantity,
      `$ ${item.price.toLocaleString()}`,
      `$ ${(item.price * item.quantity).toLocaleString()}`
    ])
    doc.autoTable({
      startY: 85,
      head: [['Product', 'Variant', 'Qty', 'Price', 'Subtotal']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillStyle: '#000000' }
    })
    const finalY = doc.lastAutoTable.finalY || 75
    doc.setFontSize(14)
    doc.text(`Order Total: $ ${order.total.toLocaleString()}`, 140, finalY + 15)
    doc.save(`COUTUREE-ORDER-${order.order_number}.pdf`)
  }

  const handlePlaceOrder = async (reference) => {
    setPaymentProcessing(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    try {
      const orderData = {
        user_id: user?.id || null,
        customer_name: formData.name,
        payment_reference: reference,
        items: cart.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          variantId: item.variantId,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor
        })),
        total: orderTotal,
        amount_paid: orderTotal,
        balance_due: 0,
        payment_option: 'full',
        delivery_method: 'delivery',
        shipping_details: { ...formData, shipping_time: actualShippingTime }
      }
      const response = await api.createOrder(orderData)
      const orderWithShipping = { ...response, shipping_time: actualShippingTime }
      setOrderInfo(orderWithShipping)
      await generatePDF(orderWithShipping)
      clearCart()
      setPaymentProcessing(false)
      if (user) {
        setShowSuccess(true)
      } else {
        navigate('/thank-you', { state: { order: orderWithShipping } })
      }
    } catch (error) {
      console.error('Failed to place order:', error)
      alert('Order recording failed. Please contact support with your payment reference: ' + reference)
      setPaymentProcessing(false)
    }
  }

  const displayAmount = orderTotal
  const paystackCurrency = 'USD'
  const paystackAmount = orderTotal * 100

  const componentProps = {
    email: formData.email,
    amount: paystackAmount,
    currency: paystackCurrency,
    metadata: {
      name: formData.name,
      phone: formData.phone,
    },
    publicKey,
    text: "Complete Purchase",
    onSuccess: (reference) => handlePlaceOrder(reference.reference),
    onClose: () => {},
  }

  if (cart.length === 0) {
    navigate('/cart')
    return null
  }

  const isFormValid = formData.name && formData.email && formData.address && formData.phone && selectedCountry && (formData.country === 'kenya' ? formData.city : formData.country)

  return (
    <div className="pt-28 md:pt-36 pb-20 bg-[#f4f5f2] min-h-screen">
      <CountrySelectorPopup 
        isOpen={showCountryPopup} 
        onClose={() => setShowCountryPopup(false)} 
        onSelectCountry={handleSelectCountry}
        countries={countries}
      />

      <AnimatePresence>
        {paymentProcessing && <Preloader />}
        {showSuccess && (
          <SuccessPopup 
            order={orderInfo} 
            onClose={() => {
              setShowSuccess(false)
              navigate('/thank-you', { state: { order: orderInfo } })
            }} 
          />
        )}
      </AnimatePresence>
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 md:mb-14"
        >
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent mb-4 block"
          >
            Secure Checkout
          </motion.span>
          <h1 className="text-4xl md:text-6xl font-black elegant-font uppercase leading-[0.95]">
            Complete your order
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 max-w-[1440px]">
          <div className="lg:col-span-7">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <section className="bg-white border border-gray-200 p-5 sm:p-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-primary mb-6">Contact information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full border border-gray-200 bg-white px-3 py-3 text-sm focus:outline-none focus:border-primary font-sans" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                    <input 
                      required 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full border border-gray-200 bg-white px-3 py-3 text-sm focus:outline-none focus:border-primary font-sans" 
                    />
                  </div>
                </div>
              </section>

              <section className="bg-white border border-gray-200 p-5 sm:p-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-primary mb-6">Delivery address</h3>
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Delivery Address</label>
                    <input 
                      required 
                      type="text" 
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Apartment, suite, etc." 
                      className="w-full border border-gray-200 bg-white px-3 py-3 text-sm focus:outline-none focus:border-primary font-sans" 
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Country</label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setShowCountryPopup(true)}
                          disabled={countries.length === 0}
                          className="w-full border border-gray-200 bg-white px-3 py-3 text-sm focus:outline-none focus:border-primary font-sans flex items-center justify-between"
                        >
                          <span className="flex items-center space-x-2">
                            <MapPin size={16} className="text-accent" />
                            <span>{selectedCountry?.flag} {selectedCountry?.label || 'No supported destination'}</span>
                          </span>
                          <ChevronRight size={16} className="text-gray-400" />
                        </button>
                      </div>
                    </div>
                    {formData.country === 'kenya' && (
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">City / Region</label>
                        <select 
                          required 
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full border border-gray-200 bg-white px-3 py-3 text-sm focus:outline-none focus:border-primary font-sans" 
                        >
                          {KENYA_REGIONS.map(r => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Phone</label>
                      <input 
                        required 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="07XX XXX XXX" 
                        className="w-full border border-gray-200 bg-white px-3 py-3 text-sm focus:outline-none focus:border-primary font-sans" 
                      />
                    </div>
                  </div>

                  {countries.length === 0 && (
                    <p className="text-[10px] text-accent font-bold uppercase tracking-widest">
                      The products in your cart do not share a supported shipping destination.
                    </p>
                  )}
                </div>
              </section>

              <section className="bg-white border border-gray-200 p-5 sm:p-8">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-primary mb-6">Payment method</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="p-4 border border-primary flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <CreditCard size={20} className="text-primary" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Card payment</span>
                    </div>
                    <div className="h-4 w-4 rounded-full border-4 border-primary" />
                  </div>
                </div>
                <div className="mt-5 p-4 bg-[#f4f5f2] flex items-start space-x-4">
                  <div className="text-accent mt-0.5">
                    <ShieldCheck size={18} />
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-serif italic">
                    Secure checkout with card payments through Paystack.
                  </p>
                </div>
              </section>

              {isFormValid && checkoutServices.payments && checkoutServices.mailer && publicKey && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="p-5 bg-white border border-gray-200">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500 mb-2">Payment summary</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Total Due</span>
                      <span className="text-xl font-black">$ {displayAmount.toLocaleString()}</span>
                    </div>
                  </div>
                  <PaystackButton 
                    {...componentProps}
                    className="w-full min-h-16 bg-primary text-white text-[10px] font-bold uppercase tracking-[0.25em] hover:bg-accent transition-colors flex items-center justify-center space-x-4"
                  />
                </motion.div>
              )}
              {isFormValid && !(checkoutServices.payments && checkoutServices.mailer && publicKey) && (
                <div className="w-full border border-amber-200 bg-amber-50 px-5 py-4 text-sm leading-6 text-amber-900" role="status">
                  {checkoutServices.loading
                    ? 'Checking secure checkout services…'
                    : 'Secure checkout is temporarily unavailable. Please try again later or contact our team before placing your order.'}
                </div>
              )}
              {!isFormValid && (
                <button 
                  disabled
                  className="w-full min-h-16 bg-gray-200 text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] cursor-not-allowed flex items-center justify-center"
                >
                  Please fill all required fields
                </button>
              )}
            </form>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-5">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-gray-200 p-5 sm:p-8 space-y-8"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Your items</h3>
                    <span className="text-xs text-gray-500">{cart.reduce((count, item) => count + item.quantity, 0)} pieces</span>
                  </div>
                  <div className="space-y-4 max-h-[360px] overflow-y-auto pr-2 custom-scrollbar">
                    {cart.map((item) => {
                      const productShippingTime = getShippingTimeForCountry(item, formData.country)
                      return (
                        <div key={`${item.id}-${item.variantId}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-4 pb-4 border-b border-gray-100 last:border-0">
                          <div className="h-20 w-16 bg-[#f4f5f2] flex-shrink-0">
                            <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow flex flex-col justify-center">
                            <h4 className="text-xs font-bold text-primary mb-1 leading-tight">{item.name}</h4>
                            <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">Size {item.selectedSize} / {item.selectedColor} x {item.quantity}</p>
                            <p className="text-[8px] font-bold uppercase tracking-[0.1em] text-accent mb-1">
                              Est. Delivery: {productShippingTime || 'Unavailable'}
                            </p>
                            <p className="text-[8px] text-gray-400 mb-1">
                              Ships to: {getSupportedCountryLabels(item).join(', ') || 'No destinations listed'}
                            </p>
                            <p className="text-xs font-black elegant-font">$ {(item.price * item.quantity).toLocaleString()}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="space-y-4 border-t border-gray-200 pt-5">
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Subtotal</span>
                    <span>$ {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Shipping</span>
                    <span className="text-primary font-medium">$ {DELIVERY_FEE.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Shipping Time</span>
                    <span className="text-primary font-bold">{actualShippingTime || 'Unavailable'}</span>
                  </div>
                  <div className="h-px bg-gray-200" />
                  <div className="flex justify-between pt-1 text-xl font-black elegant-font uppercase">
                    <span>Total</span>
                    <span>$ {displayAmount.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>

              <AnimatePresence mode="wait">
                {selectedCountry && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-primary text-white p-10 md:p-14 space-y-8"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent">Delivery To</h3>
                      <span className="text-2xl">{selectedCountry.flag}</span>
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-start space-x-5">
                        <Globe size={20} className="text-accent mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-3xl font-black elegant-font tracking-tighter">{selectedCountry.label}</p>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mt-1">
                            {formData.country === 'kenya' && formData.city ? formData.city : 'International'}
                          </p>
                        </div>
                      </div>
                      <div className="h-[1px] bg-white/10" />
                      <div className="grid grid-cols-2 gap-6">
                        <div className="flex items-start space-x-4">
                          <Truck size={18} className="text-accent mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Shipping Cost</p>
                            <p className="text-lg font-black elegant-font tracking-tight">$ {DELIVERY_FEE.toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-4">
                          <Clock size={18} className="text-accent mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Shipping Time</p>
                            <p className="text-lg font-black elegant-font tracking-tight">{actualShippingTime}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <motion.div 
                      className="flex items-center space-x-3 pt-4 border-t border-white/10 cursor-pointer group"
                      whileHover={{ x: 5 }}
                    >
                      <Package size={14} className="text-accent" />
                      <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-white/60 group-hover:text-accent transition-colors">
                        Full Shipping Policy
                      </span>
                      <ChevronRight size={12} className="text-accent" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-8 space-y-5">
                <div className="flex items-center space-x-4 text-gray-400">
                  <ShieldCheck size={18} />
                  <span className="text-[8px] font-bold uppercase tracking-widest">Encrypted Checkout</span>
                </div>
                <div className="flex items-center space-x-4 text-gray-400">
                  <Lock size={18} />
                  <span className="text-[8px] font-bold uppercase tracking-widest">Secure Data Processing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
