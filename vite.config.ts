import fs from 'fs'
import path from 'path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
/**
 * Converts every public/imgs/*.{jpg,jpeg} to a sibling .webp file.
 * Runs once per build (and on first `vite dev` start).
 * Existing .webp files are skipped, so subsequent builds are fast.
 */
function generatePublicWebP(): Plugin {
  return {
    name: 'generate-public-webp',
    async buildStart() {
      // Dynamic import keeps this ESM-safe; sharp is only loaded when needed
      // @ts-ignore — sharp types are in lib/index.d.ts but package.json exports blocks resolution
      const { default: sharp } = await import('sharp')
      const imgsDir = path.resolve('public/imgs')
      if (!fs.existsSync(imgsDir)) return
      const files = fs.readdirSync(imgsDir).filter((f: string) => /\.(jpg|jpeg)$/i.test(f))
      await Promise.all(
        files.map(async (file: string) => {
          const src  = path.join(imgsDir, file)
          const dest = path.join(imgsDir, file.replace(/\.(jpg|jpeg)$/i, '.webp'))
          if (fs.existsSync(dest)) return
          await sharp(src).webp({ quality: 82 }).toFile(dest)
          console.log(`[webp] generated ${path.basename(dest)}`)
        })
      )
    },
  }
}

export default defineConfig({
  plugins: [
    generatePublicWebP(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,webp,woff2}'],
      },
      manifest: {
        name: 'Jagannath Colour Match Works',
        short_name: 'JCMW',
        description: 'Premium fireworks, sparklers and colour match products from Sivakasi, Tamil Nadu.',
        theme_color: '#07070D',
        background_color: '#07070D',
        display: 'standalone',
        scope: '/',
        start_url: '/',
        orientation: 'portrait-primary',
        categories: ['shopping', 'business'],
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any',
          },
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
})
