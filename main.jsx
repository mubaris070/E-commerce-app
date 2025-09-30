import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Search, { Cont } from './E-commerceApp/Search.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Search>
        <App />
      </Search>
  </StrictMode>,
)
