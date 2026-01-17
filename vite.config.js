import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // Force immediate, full service worker control
      strategies: 'generateSW',
      registerType: 'autoUpdate',

      // Samsung Internet REQUIRES explicit root control
      scope: '/',
      base: '/',

      workbox: {
        clientsClaim: true,
        skipWaiting: true,
      },

      includeAssets: [
        'favicon.svg',
        'icon-192x192.png',
        'icon-512x512.png'
      ],

      manifest: {
        id: 'my-phone',
        name: 'My Phone',
        short_name: 'One iOS',

        start_url: '/',
        scope: '/',

        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#000000',

        icons: [
          {
            src: 'icon-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
})