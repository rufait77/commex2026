import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base './' keeps asset paths relative so the production build also works
// when opened from a file path or served from a sub-directory on a briefing machine.
export default defineConfig({
  base: './',
  plugins: [react()],
})
