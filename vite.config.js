import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Absolute base so deep routes (/pricing, /projects/websites) load assets correctly.
// The app must be served from the domain root (vite preview, Netlify, Vercel all do this).
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    assetsInlineLimit: 0,
  },
})
