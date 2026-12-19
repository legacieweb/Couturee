import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate, useLocation, Navigate, useParams } from 'react-router-dom'
import { ShoppingBag, Search, User, Menu, X, Instagram, ArrowRight, Heart } from 'lucide-react'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import AdminDashboard from './pages/AdminDashboard'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import ThankYou from './pages/ThankYou'
import Wishlist from './pages/Wishlist'
import AboutUs from './pages/AboutUs'
import Contact from './pages/Contact'
import StoreLocator from './pages/StoreLocator'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import ShippingPolicy from './pages/ShippingPolicy'
import RefundsPolicy from './pages/RefundsPolicy'
import Collection from './pages/Collection'
import ScrollToTop from './components/ScrollToTop'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { CartProvider, useCart } from './context/CartContext'
import { AuthProvider, useAuth } from './context/AuthContext'

const LegacyProductRedirect = () => {
  const { id } = useParams()
  return <Navigate to={`/products/${id}`} replace />
}

const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth()
  if (loading) return null
  if (!user) return <Navigate to="/auth" />
  if (role && user.role !== role) return <Navigate to="/" />
  return children
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const { cart, wishlist } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0)
  const wishlistCount = wishlist.length

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setIsSearchOpen(false)
  }, [location])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`)
      setIsSearchOpen(false)
    }
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${scrolled || location.pathname !== '/' ? 'bg-white py-2 shadow-sm sm:py-4' : 'bg-transparent py-3 text-white lg:bg-[#efe9dc] lg:py-6 lg:text-[#171816]'}`}>
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[1fr_auto_1fr] items-center">
            
            {/* Left: Brand Name (Logo) */}
            <div className="flex">
              <Link to="/" className="flex w-max items-center group relative overflow-hidden py-2 px-0 md:px-4">
                <div className="flex overflow-hidden relative">
                  {"SHABIL".split("").map((char, index) => (
                    <motion.span
                      key={index}
                      initial={{ y: 0 }}
                      whileHover={{ y: "-100%" }}
                      transition={{ 
                        duration: 0.5, 
                        delay: index * 0.03, 
                        ease: [0.6, 0.01, -0.05, 0.95] 
                      }}
                      className="text-xl sm:text-2xl md:text-4xl font-black elegant-font tracking-tighter leading-none relative block"
                    >
                      <span className="block">{char}</span>
                      <span className="absolute top-full left-0 block text-accent">{char}</span>
                    </motion.span>
                  ))}
                </div>
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5, ease: "circOut" }}
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-accent origin-left"
                />
              </Link>
            </div>
            
            {/* Center: Navigation links */}
            <div className="hidden lg:flex justify-center">
              <div className="hidden lg:flex items-center space-x-10">
                <Link to="/products?category=kids" className="group relative overflow-hidden text-[10px] font-bold uppercase tracking-[0.3em]">
                  <span className="block group-hover:-translate-y-full transition-transform duration-500">Kids</span>
                  <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-500 text-accent">Kids</span>
                </Link>
                <Link to="/products?gender=male" className="group relative overflow-hidden text-[10px] font-bold uppercase tracking-[0.3em]">
                  <span className="block group-hover:-translate-y-full transition-transform duration-500">Male</span>
                  <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-500 text-accent">Male</span>
                </Link>
                <Link to="/products?gender=female" className="group relative overflow-hidden text-[10px] font-bold uppercase tracking-[0.3em]">
                  <span className="block group-hover:-translate-y-full transition-transform duration-500">Female</span>
                  <span className="absolute top-full left-0 block group-hover:-translate-y-full transition-transform duration-500 text-accent">Female</span>
                </Link>
              </div>
            </div>

            {/* Right: Actions + Menu */}
            <div className="flex justify-end items-center gap-1 sm:gap-3 lg:gap-5">
              <button onClick={() => setIsSearchOpen(true)} aria-label="Search" className="grid h-10 w-10 place-items-center hover:text-accent transition-colors">
                <Search size={18} strokeWidth={1.5} />
              </button>
              <Link to="/wishlist" aria-label="Wishlist" className="relative hidden h-10 w-10 place-items-center hover:text-accent transition-colors sm:grid">
                <Heart size={18} strokeWidth={1.5} className={wishlistCount > 0 ? "text-red-500 fill-red-500" : ""} />
                {wishlistCount > 0 && <span className="absolute top-0 right-0 bg-primary text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{wishlistCount}</span>}
              </Link>
              <Link to="/cart" aria-label="Shopping bag" className="relative grid h-10 w-10 place-items-center hover:text-accent transition-colors">
                <ShoppingBag size={18} strokeWidth={1.5} />
                {cartItemCount > 0 && <span className="absolute top-0 right-0 bg-primary text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartItemCount}</span>}
              </Link>
              <Link to={user ? (user.role === 'admin' ? '/admin/dashboard' : '/dashboard') : '/auth'} aria-label="User profile" className="grid h-10 w-10 place-items-center hover:text-accent transition-colors">
                <User size={18} strokeWidth={1.5} />
              </Link>
              <button onClick={() => setIsOpen(true)} aria-label="Open menu" aria-expanded={isOpen} className="grid h-10 w-10 place-items-center hover:text-accent transition-colors lg:hidden">
                <Menu size={21} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[110] flex flex-col overflow-y-auto bg-white"
          >
            <div className="flex justify-end p-5 sm:p-8">
              <button onClick={() => setIsOpen(false)} aria-label="Close menu">
                <X size={32} strokeWidth={1} />
              </button>
            </div>
<div className="flex-grow flex flex-col items-center justify-center space-y-8">
{['Home', 'Kids', 'Male', 'Female'].map((item) => (
                  <Link 
                    key={item} 
                    to={item === 'Home' ? '/' : item === 'Kids' ? '/products?category=kids' : `/products?gender=${item.toLowerCase()}`}
                    className="text-4xl md:text-6xl font-black elegant-font hover:text-accent transition-colors uppercase tracking-tighter"
                  >
                    {item}
                  </Link>
                ))}
                <Link
                  to={user ? (user.role === 'admin' ? '/admin/dashboard' : '/dashboard') : '/auth'}
                  className="flex items-center gap-3 text-base font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-accent transition-colors"
                >
                  <User size={18} strokeWidth={1.5} />
                  {user ? 'My Account' : 'Sign In'}
                </Link>
                <Link to="/wishlist" className="flex items-center gap-3 text-base font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-accent transition-colors">
                  <Heart size={18} strokeWidth={1.5} /> Saved pieces
                </Link>
             </div>
            <div className="p-12 flex justify-center space-x-8 border-t border-gray-100">
              <a href="https://www.instagram.com/shabil/" target="_blank" rel="noopener noreferrer">
                <Instagram size={20} className="text-gray-400 hover:text-accent transition-colors" />
              </a>
              <a href="https://www.tiktok.com/@shabil.fashion.co" target="_blank" rel="noopener noreferrer">
                <svg 
                  viewBox="0 0 24 24" 
                  width="20" 
                  height="20" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-white flex items-center justify-center p-6"
          >
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-12 right-12 hover:rotate-90 transition-transform"
            >
              <X size={40} strokeWidth={1} />
            </button>
            <form onSubmit={handleSearch} className="w-full max-w-4xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-8 text-center">What are you looking for?</p>
              <input 
                type="text" 
                placeholder="Search our collections..." 
                className="w-full bg-transparent border-b border-gray-200 py-6 text-4xl md:text-6xl font-black elegant-font text-center focus:outline-none focus:border-primary transition-colors"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="mt-12 flex justify-center space-x-4">
                {['Dresses', 'Gowns', 'Silk', 'Velvet'].map(tag => (
                  <button 
                    key={tag}
                    type="button"
                    onClick={() => {setSearchQuery(tag); navigate(`/products?search=${tag}`)}}
                    className="text-[10px] font-bold uppercase tracking-widest border border-gray-100 px-6 py-2 hover:bg-primary hover:text-white transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

const Footer = () => (
  <footer className="relative overflow-hidden border-t border-[#b49a66]/40 bg-[#f4f0e7] text-[#171612]">
    <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
      <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-12">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#776b4d]">A more personal way to shop</p>
          <Link to="/" className="mt-3 inline-block text-5xl font-normal elegant-font tracking-tight">SHABIL</Link>
          <p className="mt-4 max-w-sm font-serif text-base italic leading-7 text-[#555650]">Find the pieces that feel like you. We’ll bring them to your door.</p>
          <Link to="/products" className="mt-7 inline-flex items-center gap-3 border-b border-[#b49a66]/60 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#776b4d] transition-colors hover:text-[#171612]">Explore the collection <ArrowRight size={14} /></Link>
          <div className="mt-8 flex items-center gap-5">
            <a href="https://www.instagram.com/shabil/" target="_blank" rel="noopener noreferrer" aria-label="Shabil on Instagram" className="text-[#555650] hover:text-[#776b4d] transition-colors"><Instagram size={18} /></a>
            <a href="https://www.tiktok.com/@shabil.fashion.co" target="_blank" rel="noopener noreferrer" aria-label="Shabil on TikTok" className="text-[#555650] hover:text-[#776b4d] transition-colors">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#776b4d]">The collection</h3>
          <ul className="mt-6 space-y-4 font-serif text-[15px] text-[#555650]">
            {[{ name: 'Shop kids', path: '/products?category=kids' }, { name: 'Shop men', path: '/products?gender=male' }, { name: 'Shop women', path: '/products?gender=female' }].map((item) => <li key={item.name}><Link to={item.path} className="transition-colors hover:text-[#171612]">{item.name}</Link></li>)}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#776b4d]">Here to help</h3>
          <ul className="mt-6 space-y-4 font-serif text-[15px] text-[#555650]">
            {[{ name: 'How to shop', path: '/store-locator' }, { name: 'Shipping & delivery', path: '/shipping-policy' }, { name: 'Returns', path: '/refunds-policy' }, { name: 'Contact us', path: '/contact' }].map((item) => <li key={item.name}><Link to={item.path} className="transition-colors hover:text-[#171612]">{item.name}</Link></li>)}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#776b4d]">Your Shabil</h3>
          <ul className="mt-6 space-y-4 font-serif text-[15px] text-[#555650]">
            <li><Link to="/auth" className="transition-colors hover:text-[#171612]">Sign in</Link></li>
            <li><Link to="/wishlist" className="transition-colors hover:text-[#171612]">Saved pieces</Link></li>
            <li><Link to="/cart" className="transition-colors hover:text-[#171612]">Shopping bag</Link></li>
            <li><Link to="/about" className="transition-colors hover:text-[#171612]">Our story</Link></li>
          </ul>
        </div>
      </div>

      <div className="mt-14 border-t border-[#171612]/10 pt-6 flex flex-col gap-4 text-[10px] font-medium uppercase tracking-[0.12em] text-[#555650] md:flex-row md:items-center md:justify-between">
        <p>© 2026 Shabil. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {[{ name: 'Privacy', path: '/privacy-policy' }, { name: 'Terms', path: '/terms-of-service' }].map((item) => <Link key={item.name} to={item.path} className="transition-colors hover:text-[#171612]">{item.name}</Link>)}
        </div>
      </div>
    </div>
  </footer>
)

function App() {
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()
  const isDashboardPath = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/admin')
  const isAdminPath = location.pathname.startsWith('/admin')

  return (
    <AuthProvider>
      <CartProvider>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col selection:bg-accent selection:text-white">
          {!isDashboardPath && <Navbar />}
          <main className="flex-grow">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -6 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: 'easeOut' }}
                className="min-h-full"
              >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
<Route path="/products" element={<Products />} />
               <Route path="/collections" element={<Products />} />
               <Route path="/new-arrivals" element={<Collection title="New Arrivals" description="The Latest Creations" category="All" />} />
              <Route path="/gala-edit" element={<Collection title="Gala Edit" description="The Art of the Evening" category="Gala" />} />
              <Route path="/evening-luxe" element={<Collection title="Evening Luxe" description="Nighttime Sophistication" category="Evening" />} />
              
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/store-locator" element={<StoreLocator />} />
              
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
              <Route path="/refunds-policy" element={<RefundsPolicy />} />

              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/productdetails/:id" element={<LegacyProductRedirect />} />
              <Route path="/product/:id" element={<Navigate to="/products" replace />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={
                <ProtectedRoute role="user">
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/dashboard" element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/thank-you" element={<ThankYou />} />
            </Routes>
              </motion.div>
            </AnimatePresence>
          </main>
          {!isDashboardPath && <Footer />}
        </div>
      </CartProvider>
  </AuthProvider>
)
}

export default App
