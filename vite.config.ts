import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { mediapipe } from '@kyslwn/vite-plugin-mediapipe'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), mediapipe()],
  optimizeDeps: {
    exclude: ['@mediapipe/pose', '@mediapipe/camera_utils', '@mediapipe/drawing_utils'],
    include: []
  },
  server: {
    fs: {
      allow: ['..']
    }
  },
  build: {
    commonjsOptions: {
      include: [/node_modules/],
      transformMixedEsModules: true
    }
  }
})

