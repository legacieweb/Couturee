import React from 'react'
import ReactDOM from 'react-dom/client'
import { ProductRouter } from './components/SiteRouter'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ProductRouter>
      <App />
    </ProductRouter>
  </React.StrictMode>,
)
