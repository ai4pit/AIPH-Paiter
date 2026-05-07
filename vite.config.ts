import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel deployuje na rooten ('/'), GitHub Pages na ścieżce repo ('/AIPH-Paiter/').
// Zmienna VERCEL=1 ustawiana jest automatycznie w build env Vercela.
const isVercel = process.env.VERCEL === '1' || !!process.env.VERCEL

export default defineConfig({
  plugins: [react()],
  base: isVercel ? '/' : '/AIPH-Paiter/',
})
