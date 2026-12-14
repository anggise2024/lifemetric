const scope = new URL(self.registration.scope)
const cachePrefix = scope.pathname === '/' ? 'lifemetric-shell-' : `lifemetric-shell@${scope.pathname}:`
const cacheName = cachePrefix + globalThis.LIFEMETRIC_CACHE_VERSION
const shellAssets = globalThis.LIFEMETRIC_ASSETS.map((file) => new URL(file, scope).href)
const shellRoutes = new Set(['/', '/planner', '/tracker', '/finance', '/reports', '/settings'])
const assetUrls = new Set(shellAssets.filter((url) => url !== scope.href))

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(shellAssets)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(Promise.all([
    self.clients.claim(),
    caches.keys().then((names) => Promise.all(
      names.filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
        .map((name) => caches.delete(name)),
    )),
  ]))
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return
  const pathname = `/${url.pathname.slice(scope.pathname.length).replace(/\/+$/, '')}`

  if (request.mode === 'navigate' && shellRoutes.has(pathname)) {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(cacheName)
      return (await cache.match(scope.href)) ?? Response.error()
    }))
  } else if (assetUrls.has(url.href)) {
    // Static paths are fixed at build time and return the same assets regardless of Vary.
    event.respondWith(caches.open(cacheName).then(async (cache) => (
      (await cache.match(url.href, { ignoreVary: true })) ?? fetch(request)
    )))
  }
})
