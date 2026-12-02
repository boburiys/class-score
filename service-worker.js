// Offline cache. Pages: network first (updates show up right away), cache when offline.
// Scripts/icons: served from cache instantly, refreshed in the background.
const CACHE = 'next-level-v10';
const ASSETS = ['./', './index.html', './scores.html', './common.css', './common.js', './curriculum.js', './seed.js', './bank.js', './manifest.json', './icon-192.png', './icon-512.png',
  './fonts/patrick-hand.woff2', './fonts/roboto-slab.woff2', './fonts/quicksand.woff2', './vendor/html2canvas.min.js', './vendor/jspdf.umd.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const url = new URL(e.request.url); url.search = ''; url.hash = '';
    const key = url.pathname.endsWith('/') ? url.href + 'index.html' : url.href;
    e.respondWith(
      fetch(e.request)
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return res; })
        .catch(() => caches.match(key).then(r => r || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.open(CACHE).then(async cache => {
      const cached = await cache.match(e.request, { ignoreSearch: true });
      const network = fetch(e.request)
        .then(res => { if (res.ok) cache.put(e.request, res.clone()); return res; })
        .catch(() => cached);
      return cached || network;
    })
  );
});
