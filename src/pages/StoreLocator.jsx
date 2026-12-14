import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Globe, PackageCheck, ShoppingBag } from 'lucide-react'

const StoreLocator = () => (
  <div className="pt-32 pb-24">
    <div className="max-w-6xl mx-auto px-6">
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto text-center mb-16 md:mb-24"
      >
        <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-5">A better way to shop Shabil</p>
        <h1 className="text-5xl md:text-7xl font-black elegant-font tracking-tighter uppercase">Your store, wherever you are.</h1>
        <p className="mt-7 text-gray-500 leading-relaxed md:text-lg">Shabil is an online fashion store. Explore the collection here, place your order in a few steps, and choose delivery for your location at checkout.</p>
        <Link to="/products" className="mt-9 inline-flex items-center gap-4 bg-primary px-8 py-5 text-[10px] font-bold uppercase tracking-[0.25em] text-white hover:bg-accent transition-colors">
          Shop the collection <ArrowRight size={16} />
        </Link>
      </motion.header>

      <div className="grid md:grid-cols-3 gap-px bg-gray-200 border border-gray-200">
        {[
          { icon: ShoppingBag, number: '01', title: 'Choose your pieces', copy: 'Browse the collection, review product details, and add your favourites to your bag.' },
          { icon: Globe, number: '02', title: 'Order online', copy: 'Complete your order securely and enter the address where you would like it delivered.' },
          { icon: PackageCheck, number: '03', title: 'We deliver to you', copy: 'Available destinations and delivery estimates are shown during checkout and in your order details.' },
        ].map(({ icon: Icon, number, title, copy }) => (
          <article key={number} className="bg-white p-8 md:p-10">
            <div className="flex items-center justify-between text-accent"><Icon size={24} strokeWidth={1.4} /><span className="text-[10px] font-bold tracking-[0.3em]">{number}</span></div>
            <h2 className="mt-12 text-xl font-black elegant-font uppercase tracking-tight">{title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-500">{copy}</p>
          </article>
        ))}
      </div>

      <div className="mt-16 md:mt-24 grid md:grid-cols-2 gap-10 md:gap-20 items-center">
        <div className="aspect-[4/3] overflow-hidden bg-[#f5f4ef]">
          <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80" alt="Discovering fashion online" className="w-full h-full object-cover" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-accent mb-4">Style for wherever you are.</p>
          <h2 className="text-3xl md:text-5xl font-black elegant-font uppercase tracking-tight">No showroom visit needed.</h2>
          <p className="mt-6 text-gray-500 leading-relaxed">Shop from home or on the go. If you need help with a product, your order, or delivery, our team is here to help.</p>
          <div className="mt-8 flex items-start gap-4 text-sm text-gray-600">
            <ShoppingBag size={18} className="mt-0.5 text-accent" />
            <span>Online store<br /><span className="text-gray-400">Shop anytime, from wherever you are</span></span>
          </div>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] hover:text-accent transition-colors">Talk to our team <ArrowRight size={14} /></Link>
        </div>
      </div>
    </div>
  </div>
)

export default StoreLocator
