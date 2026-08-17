import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use @tailwindcss/postcss via postcss.config.js — NOT the Vite plugin
export default defineConfig({
  base: './',
  plugins: [react()],
})

