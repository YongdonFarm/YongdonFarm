import fs from 'fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'
import path from 'path'
import { VitePWA } from 'vite-plugin-pwa'

const API_SERVER_URL = 'https://api.yongdonfarm.site'
const LOCAL_HOST = 'local.yongdonfarm.site'

export default defineConfig({
  plugins: [
    react(),
    svgr(),
    tailwindcss(),
    // PWA 설정 추가
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      devOptions: {
        enabled: true,
      },
      manifest: {
        id: '/',
        name: '용돈농장 (Yongdon Farm)',
        short_name: '용돈농장',
        description: '우리아이 금융 교육 서비스, 용돈농장',
        theme_color: '#ffffff',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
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
});