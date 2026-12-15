import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// Each landing-page version has its own HTML page, so it can preload only its
// own fonts and hero image (V2 visitors never fetch V1's, and the other way
// round). /v1 is index.html, /v2 is v2.html, /v3 is v3.html; Vercel maps the same paths in
// vercel.json, and the dev server below does it locally.
const PAGES = { '/v2': '/v2.html', '/v3': '/v3.html' }

const rewrite = (req, _res, next) => {
  const [path, query = ''] = req.url.split('?')
  const page = PAGES[path.replace(/\/+$/, '')]
  if (page) req.url = page + (query && `?${query}`)
  next()
}

const versionPages = () => ({
  name: 'version-pages',
  configureServer: (server) => void server.middlewares.use(rewrite),
  configurePreviewServer: (server) => void server.middlewares.use(rewrite),
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [versionPages(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        v2: resolve(import.meta.dirname, 'v2.html'),
        v3: resolve(import.meta.dirname, 'v3.html'),
      },
    },
  },
})
