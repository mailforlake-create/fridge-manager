import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '冰箱管家',
        short_name: '冰箱管家',
        description: '智能冰箱食材管理',
        theme_color: '#16a34a',
        background_color: '#ffffff',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      },
      workbox: {
        // 关闭默认的 NavigationRoute（它会用预缓存的 index.html 应答所有页面导航，
        // 导致发版后客户端一直看到旧版界面）
        navigateFallback: null,
        // 不把 index.html 放进预缓存：否则 precacheAndRoute 仍会把 `/` 匹配到旧 HTML
        globIgnores: ['index.html'],
        runtimeCaching: [
          {
            // 页面导航走网络优先：在线时永远取服务器最新的 HTML，
            // 离线或超时（3s）才回退到上次成功缓存的 HTML
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'html-pages',
              networkTimeoutSeconds: 3,
              fetchOptions: { cache: 'no-cache' },
              expiration: { maxEntries: 10 },
              cacheableResponse: { statuses: [0, 200] }
            }
          }
        ]
      }
    })
  ]
})