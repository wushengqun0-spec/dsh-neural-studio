import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  root: 'web',
  esbuild: { jsx: 'automatic', jsxImportSource: 'react' },
  server: {
    host: '127.0.0.1',
    port: 5179,
    strictPort: true,
    proxy: {
      '/api': { target: 'http://127.0.0.1:18790', changeOrigin: false },
      '/ws': { target: 'ws://127.0.0.1:18790', ws: true },
    },
  },
  build: {
    outDir: '../web-dist',
    emptyOutDir: true,
    target: 'es2022',
  },
})
