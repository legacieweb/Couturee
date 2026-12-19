import React, { useEffect } from 'react'
import { BrowserRouter, HashRouter, useLocation } from 'react-router-dom'

const isProductPath = (pathname) => /^\/products\/[^/]+\/?$/.test(pathname)

const ReturnToHashRoutes = () => {
  const { pathname, search, hash } = useLocation()
  useEffect(() => {
    if (!isProductPath(pathname)) {
      window.location.replace(`/#${pathname}${search}${hash}`)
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
