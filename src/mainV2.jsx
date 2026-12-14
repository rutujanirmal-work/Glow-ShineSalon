// Entry for Version 2 (v2.html, served at /v2). Separate from main.jsx so the
// page doesn't wait on a dynamic import before it can render.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import LandingV2 from './components/LandingV2/LandingV2'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LandingV2 />
  </StrictMode>,
)
