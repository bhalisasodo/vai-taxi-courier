import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ParcelProvider } from './context/ParcelContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ParcelProvider>
        <App />
      </ParcelProvider>
    </AuthProvider>
  </StrictMode>,
)
