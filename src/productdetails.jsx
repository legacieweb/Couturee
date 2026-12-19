import React from 'react'
import ReactDOM from 'react-dom/client'
import { SiteRouter } from './components/SiteRouter'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SiteRouter>
      <App />
    </SiteRouter>
  </React.StrictMode>,
)
