import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { normalizePath } from './components/common/utils/normalizePath'

// Landing-page versions (design proposals for salon clients), opened by URL:
//   /v1  Version 1
//   /v2  Version 2 (its own page: v2.html + mainV2.jsx)
//   /v3  Version 3 (its own page: v3.html + mainV3.jsx)
// Each version is its own chunk: a visitor on /v1 never downloads the others.
// "/" shows Version 1 for now.
const PAGES = {
  '/': () => import('./components/LandingV1/LandingV1'),
  '/v1': () => import('./components/LandingV1/LandingV1'),
}

const path = normalizePath(window.location.pathname)
const { default: Page } = await (PAGES[path] ?? PAGES['/'])()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
