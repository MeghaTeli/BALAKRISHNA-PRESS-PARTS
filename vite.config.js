import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// You MUST set the base path for GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: "/BALAKRISHNA-PRESS-PARTS/", // Use your repository name here
})