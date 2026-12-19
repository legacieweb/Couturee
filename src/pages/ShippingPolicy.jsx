import React from 'react'
import { motion } from 'framer-motion'
import { deliveryCountries, deliveryEstimate } from '../data/shipping'

const ShippingPolicy = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-4">Concierge Services</p>
          <h1 className="text-5xl md:text-7xl font-black elegant-font tracking-tighter uppercase">Shipping Policy</h1>
        </motion.div>

        <div className="space-y-12 text-gray-600 leading-relaxed prose prose-lg max-w-none">
          <section>
            <h2 className="text-2xl font-black elegant-font uppercase tracking-tight text-primary mb-6">Delivery Estimates</h2>
            <p>Estimated delivery is {deliveryEstimate} to {deliveryCountries.map(({ label }) => label).join(', ')}. Available destinations are shown at checkout.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black elegant-font uppercase tracking-tight text-primary mb-6">Shipping Rates</h2>
            <p>Our current delivery fee is a flat $1 USD and is displayed in the order total before payment.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black elegant-font uppercase tracking-tight text-primary mb-6">Order Tracking</h2>
            <p>Order confirmation and status updates are sent to the email address provided at checkout. You can also check the latest order status in your account.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black elegant-font uppercase tracking-tight text-primary mb-6">International Shipping</h2>
            <p>International delivery is available for destinations supported by the items in your order. Any customs duties or local taxes charged by the destination country are the recipient’s responsibility.</p>
          </section>

          <section>
            <h2 className="text-2xl font-black elegant-font uppercase tracking-tight text-primary mb-6">Concierge Support</h2>
            <p>If you have any questions or concerns about your delivery, please reach out to our concierge team at concierge@shabil.com.</p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default ShippingPolicy
