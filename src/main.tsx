import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ensureTakashiFont } from './utils/loadTakashiFont'

// Start loading TakashiJapan immediately at boot (especially important on mobile networks)
void ensureTakashiFont()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
