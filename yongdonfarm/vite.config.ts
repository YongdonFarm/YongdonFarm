import fs from 'fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'
import path from 'path'

const API_SERVER_URL = 'https://api.yongdonfarm.site'
const LOCAL_HOST = 'local.yongdonfarm.site'

export default defineConfig({
  plugins: [react(), svgr(), tailwindcss()],
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    allowedHosts: [LOCAL_HOST],
    https: {
      key: fs.readFileSync('local.yongdonfarm.site-key.pem'),
      cert: fs.readFileSync('local.yongdonfarm.site.pem'),
    },
    proxy: {
      '/api': {
        target: API_SERVER_URL,
        changeOrigin: true,
        secure: true,
        rewrite: (requestPath) => requestPath.replace(/^\/api/, ''),
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
