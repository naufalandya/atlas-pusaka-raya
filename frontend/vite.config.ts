import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: [
      'three',
      'three/examples/jsm/utils/BufferGeometryUtils.js',
      'three/examples/jsm/loaders/GLTFLoader.js',
      'qrcode-generator',
      'canvas-confetti',
      'lucide-react',
      'clsx',
      'tailwind-merge'
    ]
  },
  server: {
    port: 5177,
    strictPort: true,
    host: true
  }
})
