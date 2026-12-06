import { defineConfig } from 'vite'

export default defineConfig({
  root: '',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          libs: ['gsap'], // Bundle GSAP separately
          core: ['src/core/lenis.js', 'src/core/state.js']
        }
      }
    }
  },
  server: {
    host: true,
    strictPort: true,
    port: 3000
  }
})
