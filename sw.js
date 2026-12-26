// 電波が届くときは最新版、届かないときは前回開いた版を表示する
const CACHE = 'unimap-usj-v1', FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('unimap-usj-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  const key = r.mode === 'navigate' ? './' : r;
  e.respondWith(fetch(r).then(s => { if (s.ok) { const c = s.clone(); e.waitUntil(caches.open(CACHE).then(k => k.put(key, c))); } return s; }).catch(async () => (await caches.match(key)) || Response.error()));
});
