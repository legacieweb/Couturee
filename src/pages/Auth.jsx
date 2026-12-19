import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState('')
  const navigate = useNavigate()
  const { login, signup } = useAuth()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    try {
      if (isLogin) {
        const data = await login({ email, password })
        if (data.user.role === 'admin') {
          navigate('/admin/dashboard')
        } else {
          navigate('/dashboard')
        }
      } else {
        await signup({ name, email, password })
        navigate('/dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = 'mt-2 w-full rounded-lg border border-[#dcd7cc] bg-white px-4 py-3.5 text-base text-[#25241f] placeholder:text-[#918c82] focus:border-[#776b4d] focus:outline-none focus:ring-2 focus:ring-[#a88745]/25'

  return (
    <div className="fixed inset-0 z-[200] overflow-y-auto bg-[#f8f6f0] text-[#25241f]">
      <div className="grid min-h-[100dvh] lg:grid-cols-[1fr_1fr]">
        <aside className="relative hidden overflow-hidden bg-[#302a23] lg:block">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40" />
          <Link to="/" className="absolute left-10 top-10 elegant-font text-3xl font-black tracking-tighter text-white">SHABIL</Link>
          <div className="absolute bottom-12 left-10 right-10 text-white xl:bottom-16 xl:left-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#e8cb86]">The Shabil collection</p>
            <h2 className="elegant-font max-w-lg text-5xl font-black leading-[0.95] xl:text-7xl">Your style, your space.</h2>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/90">Keep your favourite pieces close and follow your orders from one place.</p>
          </div>
        </aside>

        <main className="flex min-h-[100dvh] flex-col px-6 py-6 sm:px-10 lg:px-12">
          <div className="flex items-center justify-between">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#555248] hover:text-[#171816]">
              <ArrowLeft size={17} /> Back to shop
            </Link>
            <Link to="/" className="elegant-font text-2xl font-black tracking-tighter lg:hidden">SHABIL</Link>
          </div>

          <div className="flex flex-1 items-center justify-center py-10 sm:py-14">
            <div className="w-full max-w-md">
              <div className="mb-7 inline-flex rounded-full border border-[#dcd7cc] bg-[#efebe1] p-1">
                {['Sign in', 'Create account'].map((label, index) => (
                  <button key={label} type="button" onClick={() => { setIsLogin(index === 0); setError('') }}
                    aria-pressed={isLogin === (index === 0)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${isLogin === (index === 0) ? 'bg-white text-[#25241f] shadow-sm' : 'text-[#676258] hover:text-[#25241f]'}`}>
                    {label}
                  </button>
                ))}
              </div>
              <h1 className="elegant-font text-4xl font-black leading-tight tracking-tighter sm:text-5xl">
                {isLogin ? 'Welcome back' : 'Create your account'}
              </h1>
              <p className="mb-8 mt-3 text-sm leading-6 text-[#676258]">
                {isLogin ? 'Sign in to view your saved pieces and orders.' : 'Join Shabil to save favourites and track your orders.'}
              </p>
              {error && <p role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <label className="block text-sm font-semibold">
                    Full name
                    <input type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name" className={inputStyle} />
                  </label>
                )}
                <label className="block text-sm font-semibold">
                  Email address
                  <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com" className={inputStyle} />
                </label>
                <div>
                  <label htmlFor="auth-password" className="text-sm font-semibold">Password</label>
                  <div className="relative">
                    <input id="auth-password" type={showPassword ? 'text' : 'password'} autoComplete={isLogin ? 'current-password' : 'new-password'}
                      required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password"
                      className={`${inputStyle} pr-12`} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute bottom-0 right-1 grid h-12 w-11 place-items-center text-[#676258]">
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>
                {isLogin && <div className="text-right"><Link to="/contact" className="text-sm font-medium text-[#776b4d] underline underline-offset-4">Need help signing in?</Link></div>}
                <button type="submit" disabled={loading}
                  className="flex min-h-[52px] w-full items-center justify-center gap-3 rounded-lg bg-[#25241f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#51452e] disabled:cursor-not-allowed disabled:opacity-50">
                  {loading ? 'Please wait…' : isLogin ? 'Sign in' : 'Create account'} <ArrowRight size={18} />
                </button>
              </form>
            </div>
          </div>
          <p className="text-center text-xs text-[#676258]">© Shabil</p>
        </main>
      </div>
    </div>
  )
}

export default Auth
