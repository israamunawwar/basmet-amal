import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps the build working from any sub-path (GitHub Pages, a folder, a custom domain)
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 900, // the three.js chunk is lazy-loaded (only when a 3D view is opened)
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber']
        }
      }
    }
  }
});
