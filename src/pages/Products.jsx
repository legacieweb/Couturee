import React, { useState, useEffect, useMemo } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { products as localProducts } from '../data/products'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, Search, X, Loader2 } from 'lucide-react'
import { categories } from '../components/CollectionsNavBar'
import { productUrl } from '../utils/productUrl'

const getPriceRange = (variants) => {
  const allPrices = variants.flatMap(v => v.prices || [])
  if (allPrices.length === 0) return 'Price on request'
  const min = Math.min(...allPrices)
  const max = Math.max(...allPrices)
  return min === max ? `$${min.toLocaleString()}` : `$${min.toLocaleString()} - $${max.toLocaleString()}`
}

const categoryMatchesProduct = (product, categorySlug) => {
  const productCategory = product.category?.toLowerCase()
  const searchableText = `${product.name} ${product.description}`.toLowerCase()

  switch (categorySlug) {
    case 'shorts':
      return searchableText.includes('shorts')
    case 'skirts':
      return searchableText.includes('skirt')
    case 'outerwear':
      return productCategory === 'jackets' || searchableText.includes('coat') || searchableText.includes('jacket')
    case 'tshirts':
      return searchableText.includes('t-shirt') || searchableText.includes('tshirt') || searchableText.includes(' tee ')
    case 'hats-caps':
      return /\b(hat|hats|cap|caps)\b/.test(searchableText)
    case 'accessories':
      return productCategory === 'bags'
    case 'pajamas':
      return searchableText.includes('pajama')
    case 'kids':
      return productCategory === 'kids'
    default:
      return productCategory === categorySlug
  }
}

const Products = ({ forcedCategory }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [gender, setGender] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('newest')

  const genders = ['All', 'Male', 'Female']

  const filteredCategories = useMemo(() => {
    if (!gender || gender === 'All') return categories
    const genderProducts = products.filter(p => p.gender && p.gender.toLowerCase() === gender.toLowerCase())
    return categories.filter(category =>
      genderProducts.some(product => categoryMatchesProduct(product, category.slug))
    )
  }, [gender, products])

  useEffect(() => {
    setProducts(localProducts)
    setLoading(false)
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const genderParam = params.get('gender')
    const searchParam = params.get('search')
    const categoryParam = params.get('category')
    setGender(genderParam ? genderParam.charAt(0).toUpperCase() + genderParam.slice(1).toLowerCase() : 'All')
    if (searchParam) setSearchQuery(searchParam)
    else setSearchQuery('')
    if (categoryParam) setCategoryFilter(categoryParam)
    else setCategoryFilter(null)
  }, [location])

  useEffect(() => {
    let result = [...products]
    const activeFilter = forcedCategory || categoryFilter
    if (activeFilter && activeFilter !== 'all') {
      result = result.filter(p => categoryMatchesProduct(p, activeFilter.toLowerCase()))
    }
    if (gender !== 'All') result = result.filter(p => p.gender && p.gender.toLowerCase() === gender.toLowerCase())
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    const getStartingPrice = (product) => Math.min(...product.variants.flatMap((variant) => variant.prices || []).map(Number))
    if (sortBy === 'price-high') result.sort((a, b) => getStartingPrice(b) - getStartingPrice(a))
    if (sortBy === 'price-low') result.sort((a, b) => getStartingPrice(a) - getStartingPrice(b))
    if (sortBy === 'newest') result.sort((a, b) => Number(b.id) - Number(a.id))
    setFilteredProducts(result)
  }, [gender, searchQuery, products, forcedCategory, categoryFilter, sortBy])

  const categoryLink = (slug) => {
    const params = new URLSearchParams()
    if (slug) params.set('category', slug)
    if (gender !== 'All') params.set('gender', gender.toLowerCase())
    if (searchQuery.trim()) params.set('search', searchQuery.trim())
    const query = params.toString()
    return `/products${query ? `?${query}` : ''}`
  }

  const changeGender = (value) => {
    setGender(value)
    const params = new URLSearchParams(location.search)
    if (value === 'All') params.delete('gender')
    else params.set('gender', value.toLowerCase())
    if (searchQuery.trim()) params.set('search', searchQuery.trim())
    else params.delete('search')
    navigate(`${location.pathname}${params.size ? `?${params}` : ''}`)
  }

  const resetFilters = () => {
    setGender('All')
    setCategoryFilter(null)
    setSearchQuery('')
    setSortBy('newest')
    navigate(location.pathname)
  }

  return (
    <div className="min-h-screen bg-white pt-24 text-[#171816] sm:pt-32">
      <header className="mx-auto max-w-[1800px] px-5 pb-7 md:px-12 md:pb-10">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-[#776b4d]">Collection archives</p>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h1 className="elegant-font text-4xl font-black leading-none tracking-tighter sm:text-6xl lg:text-7xl">
              {gender === 'All' ? 'Signature pieces' : `${gender} collection`}
            </h1>
            <p className="mt-3 text-sm text-gray-500">{filteredProducts.length} pieces</p>
          </div>
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            aria-expanded={isFilterOpen}
            aria-controls="catalog-filters"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#171816]/20 px-5 text-xs font-semibold transition-colors hover:border-[#171816] hover:bg-[#f7f4ee]"
          >
            {isFilterOpen ? <X size={16} /> : <SlidersHorizontal size={16} />}
            {isFilterOpen ? 'Close filters' : 'Filters'}
          </button>
        </div>
      </header>

      <nav aria-label="Product categories" className="border-t border-gray-100 bg-white">
        <div className="mx-auto max-w-[1800px] px-6 py-6 md:px-12 md:py-10">
          <div className="overflow-x-auto overscroll-x-contain scrollbar-hide">
          <div className="flex w-max min-w-full items-center gap-3 px-1 py-2 md:gap-4 lg:justify-center">
            {[{ name: 'All pieces', slug: null }, ...filteredCategories].map((category) => {
              const active = (categoryFilter || null) === category.slug
              return (
                <Link
                  key={category.slug || 'all'}
                  to={categoryLink(category.slug)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex-shrink-0 rounded-xl border-2 px-6 py-3 text-[11px] font-bold uppercase tracking-widest transition-colors duration-300 md:px-8 md:py-4 lg:px-10 lg:py-5 lg:text-sm ${active
                    ? 'border-accent bg-accent text-white'
                    : 'border-gray-200 bg-white text-primary hover:border-accent hover:bg-accent hover:text-white'}`}
                >
                  {category.name}
                </Link>
              )
            })}
          </div>
          </div>
        </div>
      </nav>

      {isFilterOpen && (
        <section id="catalog-filters" aria-label="Catalog filters" className="border-b border-[#171816]/10 bg-white">
          <div className="mx-auto grid max-w-[1800px] gap-5 px-5 py-6 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.4fr_auto] lg:items-end md:px-12">
            <fieldset>
              <legend className="mb-2 text-xs font-semibold text-[#555650]">Gender</legend>
              <div className="flex flex-wrap gap-2">
                {genders.map((value) => (
                  <button key={value} onClick={() => changeGender(value)} aria-pressed={gender === value}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold ${gender === value ? 'border-[#171816] bg-[#171816] text-white' : 'border-gray-200 text-gray-600 hover:border-gray-500'}`}>
                    {value}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="flex flex-col gap-2 text-xs font-semibold text-[#555650]">
              Sort by
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                className="min-h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm font-normal text-[#171816] focus:border-[#776b4d] focus:outline-none">
                <option value="newest">Newest first</option>
                <option value="price-high">Price: high to low</option>
                <option value="price-low">Price: low to high</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-xs font-semibold text-[#555650]">
              Search products
              <span className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="search" placeholder="Search by keyword" value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="min-h-10 w-full rounded-lg border border-gray-200 pl-9 pr-3 text-sm font-normal text-[#171816] focus:border-[#776b4d] focus:outline-none" />
              </span>
            </label>
            <button onClick={resetFilters} className="min-h-10 justify-self-start text-xs font-semibold text-[#776b4d] underline underline-offset-4">Clear filters</button>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-[1800px] px-5 py-8 md:px-12 md:py-14">
        {loading ? (
          <div className="py-32 flex flex-col items-center justify-center space-y-6">
            <Loader2 size={40} className="animate-spin text-accent" />
            <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400">Loading Archives...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-12 gap-y-12 md:gap-y-24">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <Link to={productUrl(product)}>
<div className="relative aspect-[3/4] overflow-hidden mb-6 bg-gray-50 group-hover:shadow-2xl transition-all duration-700">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                    />
                    {/* Category Label */}
                    <div className="absolute top-0 left-0 p-4 md:p-6 overflow-hidden">
                      <motion.p 
                        className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.4em] text-primary/40 group-hover:text-accent transition-colors duration-500"
                      >
                        {product.category}
                      </motion.p>
                    </div>
                    {/* Gender Label */}
                    <div className="absolute top-0 right-0 p-4 md:p-6 overflow-hidden">
                      <motion.p 
                        className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.4em] text-primary/40 group-hover:text-accent transition-colors duration-500"
                      >
                        {product.gender}
                      </motion.p>
                    </div>
                    
                    {/* Subtle Overlay on Hover */}
                    <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <h3 className="text-xs md:text-xl font-black elegant-font tracking-tight uppercase leading-tight group-hover:text-accent transition-colors duration-500">
                        {product.name}
                      </h3>
                    </div>
                    
                    <div className="flex items-center space-x-4">
<span className="text-[10px] md:text-xs font-bold text-gray-400 tracking-widest">
                        {getPriceRange(product.variants)}
                      </span>
                      <div className="flex-grow h-[1px] bg-gray-100 group-hover:bg-accent/30 transition-colors duration-700" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-32 text-center">
            <h2 className="text-4xl font-black elegant-font text-gray-200 uppercase mb-8">No pieces found</h2>
            <button onClick={resetFilters} className="text-[10px] font-bold uppercase tracking-[0.3em] border-b-2 border-accent pb-2">Reset Collection</button>
          </div>
        )}
      </div>

      {/* Editorial Footer Quote */}
      <div className="py-40 bg-primary text-white text-center px-6">
        <p className="text-[10px] font-bold uppercase tracking-[1em] text-accent mb-12">The Philosophy</p>
        <h2 className="text-4xl md:text-6xl font-black elegant-font tracking-tighter max-w-4xl mx-auto leading-tight italic">
          "Fashion fades, only style remains the same."
        </h2>
      </div>
    </div>
  )
}

export default Products
