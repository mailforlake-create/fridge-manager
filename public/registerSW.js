// Fallback service worker registration script for deployments where vite-plugin-pwa
// does not emit registerSW.js (e.g. Vite 8 + Rolldown compatibility issues).
let refreshingRef = false

if ('serviceWorker' in navigator) {
  // 页面加载时是否已经被旧 SW 控制：首次安装时页面本身就是最新版，无需刷新
  const hadController = !!navigator.serviceWorker.controller

  // 监听新的 Service Worker 激活并接管页面 → 自动刷新加载新版本
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || refreshingRef) return
    refreshingRef = true
    window.location.reload()
  })

  window.addEventListener('load', () => {
    // updateViaCache: 'none' → 更新检查时连 SW 脚本本身也不走 HTTP 缓存
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then((reg) => {
      // 主动检查更新，确保新版本尽快生效（特别是 iPhone Safari/PWA 对 SW 更新检查不可靠）
      const checkUpdate = () => {
        if (reg.update) reg.update().catch(() => {})
      }
      checkUpdate()
      // 回到前台 / 重新聚焦 / 从 bfcache 恢复时再次检查
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkUpdate()
      })
      window.addEventListener('focus', checkUpdate)
      window.addEventListener('pageshow', checkUpdate)
      // 长时间停留在页面时定时检查（仅页面可见时），让新版本尽快生效
      setInterval(() => {
        if (document.visibilityState === 'visible') checkUpdate()
      }, 60 * 1000)
    }).catch(() => {
      // noop: app should still work without offline capabilities
    })
  })
}
