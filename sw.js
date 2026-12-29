const prefix = 'ma8-static-';
const cacheId = prefix + 'v2';
const files = ['./index.html','./hero.svg','./dersler.js','./sorular.js','./modeller.js','./app.js','./style.css','./fonts.css','./XRXV3I6Li01BKofIO-aBXso.woff2','./XRXV3I6Li01BKofINeaB.woff2', './icon.svg', './app.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
const url = name => new URL(name, self.registration.scope).href;
const assets = new Set(files.map(url));
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(cacheId);
  await cache.addAll(files.map(f => new Request(url(f), { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const ids = await caches.keys();
  await Promise.all(ids.filter(i => i.startsWith(prefix) && i !== cacheId).map(i => caches.delete(i)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const target = new URL(event.request.url);
  target.search = ''; target.hash = '';
  const key = target.href === url('./') ? url('./index.html') : target.href;
  if (!assets.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheId);
    try {
      const response = await fetch(event.request);
      if (response.ok && !response.redirected) {
        await cache.put(key, response.clone()).catch(() => {});
        return response;
      }
      return (await cache.match(key)) || response;
    } catch {
      return (await cache.match(key)) || Response.error();
    }
  })());
});



