import React from 'react'
import { motion } from 'framer-motion'

const AboutUs = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-4">Our Story</p>
          <h1 className="text-5xl md:text-7xl font-black elegant-font tracking-tighter uppercase">About Shabil</h1>
        </motion.div>

        <div className="space-y-12 text-gray-600 leading-relaxed text-lg">
          <p>
            Shabil is an online fashion store for discovering pieces that feel like you. Explore a considered edit of contemporary style and shop from wherever you are.
          </p>
          <p>
            We believe that getting dressed should feel personal. Explore our collection online, find the details and sizes that work for you, and place your order in a few simple steps. Our team is here if you need a hand along the way.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-12">
            <div className="aspect-[4/5] bg-gray-100 overflow-hidden rounded-sm">
              <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Craftsmanship" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-black elegant-font mb-6 uppercase tracking-tight text-primary">A considered online edit</h3>
              <p className="text-base">
                From product discovery to delivery updates, the store is designed to make shopping Shabil straightforward. Browse at your own pace, and find delivery information for your location at checkout.
              </p>
            </div>
          </div>
          <p>
            Your next favourite look is only a few clicks away. Browse the collection, order online, and choose delivery for your location at checkout.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
