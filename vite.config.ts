import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves the site from /cegsc-hub/. Point BASE at '/' if the
// site ever moves to a domain of its own.
export default defineConfig({
  base: process.env.BASE ?? '/cegsc-hub/',
  plugins: [react()],
})
