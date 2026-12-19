import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

import { SiteRouter } from './components/SiteRouter'

const sharedProduct = window.location.hash.match(/^#(\/products\/[^/?#]+(?:\?[^#]*)?)$/)
const { pathname, search, hash } = window.location
const legacyProduct = pathname.match(/^\/productdetails\/([^/]+)\/?$/)
const productPath = /^\/products\/[^/]+\/?$/.test(pathname)
const directoryIndex = pathname.match(/^\/products\/([^/]+)\/index\.html$/)

if (sharedProduct) window.location.replace(sharedProduct[1])
else if (legacyProduct) window.location.replace(`/products/${legacyProduct[1]}${search}`)
else if (directoryIndex) window.location.replace(`/products/${directoryIndex[1]}${search}`)
else if (pathname !== '/' && !productPath && !hash) window.location.replace(`/#${pathname}${search}`)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SiteRouter>
      <App />
    </SiteRouter>
  </React.StrictMode>,
)
