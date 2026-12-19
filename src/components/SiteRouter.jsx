import React, { useEffect } from 'react'
import { BrowserRouter, HashRouter, useLocation } from 'react-router-dom'

const isProductPath = (pathname) => /^\/products\/[^/]+\/?$/.test(pathname)

// Recover links that accumulated repeated hash prefixes.
const cleanHash = window.location.hash.replace(/^#(?:\/#)+/, '#')
if (cleanHash !== window.location.hash) {
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${cleanHash}`)
}

// Static hosting can serve the product entry for the catalog itself.
const currentPath = window.location.pathname
if (currentPath !== '/' && !isProductPath(currentPath) && !currentPath.startsWith('/productdetails/')) {
  const route = cleanHash.startsWith('#/') ? cleanHash.slice(1) : `${currentPath}${window.location.search}`
  window.history.replaceState(null, '', `/#${route}`)
}

const ReturnToHashRoutes = () => {
  const { pathname, search, hash } = useLocation()
  useEffect(() => {
    if (!isProductPath(pathname)) {
      const route = pathname === '/' && hash.startsWith('#/')
        ? hash.slice(1).replace(/^(?:\/?#)+/, '/')
        : `${pathname}${search}`
      window.dispatchEvent(new Event('shabil:navigating'))
      let nextFrame
      const frame = window.requestAnimationFrame(() => { nextFrame = window.requestAnimationFrame(() => {
        window.location.replace(`/#${route}`)
      }) })
      return () => {
        window.cancelAnimationFrame(frame)
        window.cancelAnimationFrame(nextFrame)
      }
    }
  }, [pathname, search, hash])
  return null
}

export const ProductRouter = ({ children }) => (
  <BrowserRouter>
    <ReturnToHashRoutes />
    {children}
  </BrowserRouter>
)

export const SiteRouter = ({ children }) => {
  if (isProductPath(window.location.pathname)) return <ProductRouter>{children}</ProductRouter>
  return <HashRouter>{children}</HashRouter>
}
