import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { flushSync } from 'react-dom'

const ProductLoadingContext = createContext({ markReady: () => {} })
const isProductPath = (pathname) => /^\/products\/[^/]+\/?$/.test(pathname)

export const useProductLoading = () => useContext(ProductLoadingContext)

const Preloader = () => (
  <div className="site-preloader" role="status" aria-label="Loading product">
    <div className="site-preloader__word" aria-hidden="true">
      {Array.from('SHABIL').map((letter, index) => (
        <span className="site-preloader__letter" key={index} style={{ '--letter-index': index }}>
          <span>{letter}</span><span>{letter}</span>
        </span>
      ))}
    </div>
    <div className="site-preloader__line" aria-hidden="true" />
  </div>
)

export const ProductLoadingProvider = ({ children }) => {
  const [visible, setVisible] = useState(() => isProductPath(window.location.pathname))
  const markReady = useCallback(() => setVisible(false), [])

  useEffect(() => {
    const handleProductClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || !isProductPath(url.pathname) || url.href === window.location.href) return

      event.preventDefault()
      flushSync(() => setVisible(true))
      // Let the overlay paint before the browser leaves this page.
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => window.location.assign(url.href))
      })
    }

    const handlePageShow = (event) => {
      if (event.persisted) setVisible(false)
    }
    const showLoader = () => setVisible(true)
    document.addEventListener('click', handleProductClick, true)
    window.addEventListener('shabil:navigating', showLoader)
    window.addEventListener('pageshow', handlePageShow)
    return () => {
      document.removeEventListener('click', handleProductClick, true)
      window.removeEventListener('shabil:navigating', showLoader)
      window.removeEventListener('pageshow', handlePageShow)
    }
  }, [])

  useEffect(() => {
    if (!visible) return undefined
    // Release the page if an image request stalls indefinitely.
    const timeout = window.setTimeout(markReady, 8000)
    return () => window.clearTimeout(timeout)
  }, [visible, markReady])

  return (
    <ProductLoadingContext.Provider value={{ markReady }}>
      {children}
      {visible && <Preloader />}
    </ProductLoadingContext.Provider>
  )
}
