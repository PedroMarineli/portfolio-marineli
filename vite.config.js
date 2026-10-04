import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  let base = process.env.VITE_BASE_PATH || (command === 'build' ? '/portfolio-marineli/' : '/')
  if (!base.endsWith('/')) {
    base += '/'
  }

  return {
    base,
    plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('three') || id.includes('@react-three')) {
            return 'vendor-three';
          }
          if (id.includes('gsap') || id.includes('@gsap')) {
            return 'vendor-gsap';
          }
        }
      }
    }
  }
}
})
