import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { products } from '../data/products'
import { categorySizeGuides } from '../data/sizeGuides'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronLeft, Ruler, Truck, ShieldCheck, Heart, Minus, Plus, Share2, Info, Check, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { applyProductSeo, resetPageSeo } from '../utils/seo'
import { productSlug, productUrl } from '../utils/productUrl'

const ProductDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, isInWishlist } = useCart()
  const [product, setProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedVariant, setSelectedVariant] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false)
  const [activeAccordion, setActiveAccordion] = useState('details')
  const [addedToCart, setAddedToCart] = useState(false)
  const [shareMessage, setShareMessage] = useState('')

useEffect(() => {
    const localProduct = products.find((p) =>
      String(p.id) === String(id) ||
      `${productSlug(p.name)}-${p.id}` === id ||
      productSlug(p.name) === id
    )
    if (localProduct && id !== `${productSlug(localProduct.name)}-${localProduct.id}`) {
      navigate(productUrl(localProduct), { replace: true })
    }
    const applyProduct = (foundProduct) => {
      if (!foundProduct) return
      setProduct(foundProduct)
      if (foundProduct.variants?.length > 0) {
        const firstVariant = foundProduct.variants[0]
        const firstSizes = firstVariant.sizes.split(',').map(s => s.trim())
        setSelectedSize(firstSizes[0])
        setSelectedColor(firstVariant.color)
        setSelectedVariant(firstVariant)
        setSelectedImage(firstVariant.imageIndex !== undefined ? firstVariant.imageIndex : 0)
      }
    }
    applyProduct(localProduct)
  }, [id, navigate])

  useEffect(() => {
    if (!product) return undefined
    applyProductSeo(product)
    return resetPageSeo
  }, [product])

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

if (!product) return null

  // Get sizes available for the selected color
  const sizesForSelectedColor = selectedColor 
    ? product.variants.find(v => v.color === selectedColor)?.sizes.split(',').map(s => s.trim()).filter(Boolean) || []
    : []
  const currentSizeGuide = categorySizeGuides[product.category] || categorySizeGuides["Dresses"]
  const currentVariant = product.variants.find(v => v.color === selectedColor && v.sizes.split(',').map(s => s.trim()).includes(selectedSize))
  const sizeIndex = currentVariant?.sizes.split(',').map(s => s.trim()).indexOf(selectedSize) ?? -1
  const inStock = currentVariant ? currentVariant.stocks[sizeIndex] > 0 : false
  const currentPrice = currentVariant ? currentVariant.prices[sizeIndex] : product.variants[0]?.prices[0]
  const priceDetails = product.variants.map((variant) => {
    const sizes = variant.sizes.split(',').map((size) => size.trim())
    const prices = sizes.map((size, index) => `${size}: $${variant.prices[index]?.toLocaleString() || 'N/A'}`)
    return `${variant.color} — ${prices.join(', ')}`
  }).join('\n')
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)

  const handleAddToCart = () => {
    if (inStock && currentVariant) {
      addToCart(product, currentVariant, quantity, currentPrice, selectedColor, selectedSize);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 3000);
    }
  };

  const handleBuyNow = () => {
    if (inStock && currentVariant) {
      addToCart(product, currentVariant, quantity, currentPrice, selectedColor, selectedSize);
      navigate('/checkout');
    }
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${productUrl(product)}`
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: `Discover ${product.name} at Shabil.`,
          url: shareUrl,
        })
      } else {
        await navigator.clipboard.writeText(shareUrl)
        setShareMessage('Product link copied.')
        window.setTimeout(() => setShareMessage(''), 2500)
      }
    } catch (error) {
      if (error.name !== 'AbortError') setShareMessage('Unable to share this product right now.')
    }
  };

  return (
    <div className="bg-white pt-32">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Left: Image Carousel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              {/* Navigation Arrows */}
              <button 
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/20 backdrop-blur-md flex items-center justify-center rounded-full text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-primary"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/20 backdrop-blur-md flex items-center justify-center rounded-full text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-primary"
              >
                <ChevronRight size={20} />
              </button>

              {/* Progress Bar */}
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/10">
                <motion.div 
                  className="h-full bg-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${((selectedImage + 1) / product.images.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-[3/4] overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-accent scale-95' : 'border-transparent opacity-50 hover:opacity-100'}`}
                >
                  <img src={img} alt={`${product.name} thumb ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info (Sticky) */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-32 space-y-10">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-4 block">Signature Collection</span>
                    <h1 className="text-5xl font-black elegant-font tracking-tighter leading-[0.9] uppercase">{product.name}</h1>
                  </div>
                  <button onClick={handleShare} aria-label="Share this product" className="h-12 w-12 border border-gray-100 flex items-center justify-center rounded-full hover:bg-gray-50 transition-all">
                    <Share2 size={18} strokeWidth={1.5} />
                  </button>
                </div>
                {shareMessage && <p role="status" className="-mt-4 text-xs text-gray-500">{shareMessage}</p>}
                
<div className="flex items-end space-x-4 mb-8">
                    <p className="text-3xl font-black elegant-font">$ {currentPrice?.toLocaleString()}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 pb-1">USD</p>
                  </div>

                <div className="p-6 bg-gray-50 border-l-2 border-accent mb-10">
                  <p className="text-sm italic text-gray-600 leading-relaxed font-serif">
                    "A masterclass in silhouette and texture. This piece brings a confident, contemporary feel to your wardrobe."
                    <span className="block mt-2 text-[10px] font-bold uppercase tracking-widest text-primary">— Maison Note</span>
                  </p>
                </div>
              </div>

              {/* Selection Logic */}
              <div className="space-y-10">
                {/* Sizes */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400">Size Selection</h3>
                    <button onClick={() => setIsSizeGuideOpen(true)} className="text-[10px] font-bold uppercase tracking-widest text-accent border-b border-accent pb-1">Size Guide</button>
                  </div>
<div className="flex flex-wrap gap-4">
                      {sizesForSelectedColor.map(size => {
                        const variantForStock = product.variants.find(v => 
                          v.color === selectedColor && 
                          v.sizes.split(',').map(s => s.trim()).includes(size)
                        )
                        const sizeIdx = variantForStock?.sizes.split(',').map(s => s.trim()).indexOf(size) ?? -1
                        const isAvailable = variantForStock && variantForStock.stocks[sizeIdx] > 0
                        return (
                          <button 
                            key={size}
                            onClick={() => {
                              if (!isAvailable) return
                              setSelectedSize(size)
                              const variant = product.variants.find(v => 
                                v.color === selectedColor && 
                                v.sizes.split(',').map(s => s.trim()).includes(size)
                              )
                              if (variant) {
                                const sizeIndex = variant.sizes.split(',').map(s => s.trim()).indexOf(size)
                                setSelectedVariant(variant)
                                if (variant.imageIndex !== undefined) setSelectedImage(variant.imageIndex)
                              }
                            }}
                            className={`h-14 w-14 flex items-center justify-center text-xs font-bold transition-all ${selectedSize === size ? 'bg-primary text-white scale-110 shadow-lg' : isAvailable ? 'border border-gray-100 hover:border-primary cursor-pointer' : 'border border-gray-100 opacity-30 cursor-not-allowed'}`}
                          >
                            {size}
                          </button>
                        )
                      })}
                    </div>
                 </div>

                  {/* Colors for selected size */}
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-6">Palette Selection</h3>
<div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      {[...new Set(product.variants.map(v => v.color))].map((color, idx, arr) => (
                        <React.Fragment key={color}>
                          <button
                            onClick={() => {
                              setSelectedColor(color)
                              const variant = product.variants.find(v => v.color === color)
                              if (variant) {
                                const sizes = variant.sizes.split(',').map(s => s.trim())
                                const firstSize = sizes[0] || ''
                                if (firstSize) setSelectedSize(firstSize)
                                setSelectedVariant(variant)
                                if (variant.imageIndex !== undefined) setSelectedImage(variant.imageIndex)
                              }
                            }}
                            className={`text-xs font-bold uppercase tracking-widest transition-all ${selectedColor === color ? 'text-primary scale-105' : 'text-gray-400 hover:text-primary'}`}
                          >
                            {color}
                          </button>
                          {idx < arr.length - 1 && <span className="text-gray-300 text-xs">,</span>}
                        </React.Fragment>
                      ))}
                    </div>
                 </div>

                {/* Actions */}
                  <div className="flex flex-col space-y-4 pt-6">
                    <AnimatePresence>
                      {addedToCart && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="bg-green-50 text-green-700 p-4 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center space-x-2"
                        >
                          <Check size={14} />
                          <span>Added to your collection</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    <button 
                      onClick={handleBuyNow}
                      className={`w-full h-20 text-[10px] font-bold uppercase tracking-[0.4em] transition-all flex items-center justify-center ${inStock ? 'bg-accent text-white hover:bg-primary' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                      disabled={!inStock}
                    >
                      {inStock ? 'Buy Now' : 'Archive (Out of Stock)'}
                    </button>

                    <div className="flex space-x-4">
                      <button 
                        onClick={handleAddToCart}
                        className={`flex-grow h-20 text-[10px] font-bold uppercase tracking-[0.4em] transition-all flex items-center justify-center ${inStock ? 'bg-primary text-white hover:bg-accent' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                        disabled={!inStock}
                      >
                        {inStock ? 'Add to Collection' : 'Archive (Out of Stock)'}
                      </button>
                    <button 
                      onClick={() => toggleWishlist(product)}
                      className="h-20 w-20 border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-all group"
                    >
                      <Heart 
                        size={24} 
                        className={`transition-colors ${isInWishlist(product.id) ? 'text-red-500 fill-red-500' : 'text-gray-300 group-hover:text-red-500'}`} 
                        strokeWidth={isInWishlist(product.id) ? 0 : 1.5}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Refined Accordions */}
              <div className="pt-12 border-t border-gray-100 space-y-6">
                {[
                  { id: 'details', label: 'Prices', content: priceDetails },
                  { id: 'care', label: 'Composition & Care', content: '100% Premium Kenya Silk. Dry clean only. Handle with extreme care to preserve the hand-beaded elements.' },
                  { id: 'shipping', label: 'Delivery & Returns', content: 'Available delivery destinations and estimates are shown at checkout for this item. See our shipping and returns policies for more information.' }
                ].map((item) => (
                  <div key={item.id} className="border-b border-gray-100 pb-6">
                    <button 
                      onClick={() => setActiveAccordion(activeAccordion === item.id ? '' : item.id)}
                      className="w-full flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.3em]"
                    >
                      <span>{item.label}</span>
                      <Plus size={14} className={`transition-transform duration-500 ${activeAccordion === item.id ? 'rotate-45' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {activeAccordion === item.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-6 whitespace-pre-line text-sm text-gray-500 leading-relaxed font-serif italic">{item.content}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>

              {/* Brand Trust */}
              <div className="grid grid-cols-2 gap-4 pt-8">
                <div className="flex items-center space-x-4 p-6 bg-gray-50">
                  <ShieldCheck size={20} className="text-accent" />
                  <span className="text-[8px] font-bold uppercase tracking-widest">Certified <br /> Authentic</span>
                </div>
                <div className="flex items-center space-x-4 p-6 bg-gray-50">
                  <Info size={20} className="text-accent" />
                  <span className="text-[8px] font-bold uppercase tracking-widest">Ethically <br /> Sourced</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lookbook Expansion (Related) */}
        <div className="mt-64">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl font-black elegant-font tracking-tighter uppercase">More from the Archive</h2>
            <Link to="/products" className="text-[10px] font-bold uppercase tracking-widest border-b border-primary pb-2">View All</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {relatedProducts.map(p => (
              <Link key={p.id} to={productUrl(p)} className="group">
                <div className="aspect-[3/4] overflow-hidden bg-gray-50 mb-6 relative">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
                </div>
                <h3 className="text-xl font-black elegant-font uppercase group-hover:text-accent transition-colors">{p.name}</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-2">$ {p.variants[0]?.prices?.[0]?.toLocaleString() || 'N/A'}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Size Guide Modal (Redesigned - Sidebar/Drawer Style) */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSizeGuideOpen(false)}
              className="fixed inset-0 z-[150] bg-black/40 backdrop-blur-sm"
            />
            
            {/* Drawer */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-[160] w-full max-w-2xl bg-white shadow-2xl overflow-y-auto selection:bg-accent selection:text-white"
            >
              <div className="p-8 md:p-12">
                {/* Header */}
                <div className="flex justify-between items-center mb-16">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-2 block">Fit & Silhouette</span>
                    <h2 className="text-4xl font-black elegant-font uppercase tracking-tighter">Size Guide</h2>
                  </div>
                  <button 
                    onClick={() => setIsSizeGuideOpen(false)} 
                    className="h-12 w-12 flex items-center justify-center border border-gray-100 rounded-full hover:border-accent hover:text-accent transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-16">
                  {/* Category Indicator */}
                  <div className="flex items-center space-x-4 p-6 bg-gray-50 border-l-2 border-primary">
                    <Ruler size={20} className="text-primary" />
                    <div>
                      <p className="text-[8px] font-bold uppercase tracking-widest text-gray-400">Current Category</p>
                      <p className="text-sm font-black uppercase tracking-widest text-primary">{product.category}</p>
                    </div>
                  </div>

                  {/* Measurement Table */}
                  <div className="space-y-8">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 pb-4 border-b border-gray-100">01 — Measurement Chart (CM)</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-gray-100">
                            <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">Size</th>
                            <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">{currentSizeGuide.labels.col1.split(' ')[0]}</th>
                            <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">{currentSizeGuide.labels.col2.split(' ')[0]}</th>
                            <th className="py-4 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">{currentSizeGuide.labels.col3.split(' ')[0]}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {currentSizeGuide.chart.map((row) => (
                            <tr key={row.c} className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-6">
                                <span className="block text-lg font-black elegant-font uppercase">{row.c}</span>
                                <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400">{row.s}</span>
                              </td>
                              <td className="py-6 text-center font-serif italic text-gray-600">{row.b}</td>
                              <td className="py-6 text-center font-serif italic text-gray-600">{row.w}</td>
                              <td className="py-6 text-right font-serif italic text-gray-600">{row.h}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Anatomy Guide */}
                  <div className="space-y-10">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 pb-4 border-b border-gray-100">02 — How to Measure</h3>
                    <div className="grid gap-8">
                      {currentSizeGuide.anatomy.map((item) => (
                        <div key={item.l} className="flex items-start space-x-6">
                          <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-gray-50 text-primary font-black elegant-font rounded-full text-sm">
                            {item.icon}
                          </span>
                          <div>
                            <h4 className="text-sm font-black uppercase tracking-widest mb-2">{item.l}</h4>
                            <p className="text-xs text-gray-500 leading-relaxed font-serif italic">{item.d}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bespoke CTA */}
                  <div className="pt-12 border-t border-gray-100">
                    <div className="p-8 bg-primary text-white text-center space-y-6">
                      <h4 className="text-xl font-black elegant-font uppercase tracking-tighter">Need help with sizing?</h4>
                      <p className="text-xs font-serif italic text-gray-300 leading-relaxed">
                        Our team can help you choose a size or answer questions about this piece before you order.
                      </p>
                      <Link to="/contact" className="block w-full py-4 bg-white text-primary text-[10px] font-bold uppercase tracking-[0.4em] hover:bg-accent hover:text-white transition-all">Ask our team</Link>
                    </div>
                  </div>

                  <div className="py-8 text-center">
                    <p className="text-[8px] font-bold uppercase tracking-[0.5em] text-gray-300">SHABIL • A considered edit</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ProductDetails
