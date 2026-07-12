import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' so the static build works on GitHub Pages regardless of repo name
export default defineConfig({
  base: './',
  plugins: [react()],
})
