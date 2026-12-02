import { defineConfig } from 'vite'

process.env.NODE_ENV = 'production'

const react = (await import('@vitejs/plugin-react')).default

export default defineConfig({
  plugins: [react()]
})
