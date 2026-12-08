import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: process.env.DEPLOY_BASE_URL ?? '/',
  plugins: [
    react(),
    tailwindcss()
  ]
})