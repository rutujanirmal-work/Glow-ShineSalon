// Entry for Version 3 (v3.html, served at /v3). Separate from main.jsx so the
// page doesn't wait on a dynamic import before it can render.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LandingV3 from './components/LandingV3/LandingV3'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LandingV3 />
  </StrictMode>,
)
