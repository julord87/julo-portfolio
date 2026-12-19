import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // three.js (visor 3D) es un chunk de ~590 kB que se carga solo al tocar "Ver en 3D"
  build: { chunkSizeWarningLimit: 650 },
})
