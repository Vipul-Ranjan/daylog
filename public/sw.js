const CACHE = 'daylog-v14';
const SHELL = ['./', './index.html', './manifest.json', './icon.svg'];
const CDN = ['cdnjs.cloudflare.com', 'www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.pathname.startsWith('/__/')) return; // Firebase auth handler
  if (u.origin === location.origin) {
    // network first, fall back to cache when offline
    e.respondWith(fetch(r).then(res => {
      const c = res.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('./index.html'))));
  } else if (CDN.includes(u.hostname)) {
    // libraries and fonts: cache first
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
      const c = res.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); return res;
    })));
  }
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(cs => cs[0] ? cs[0].focus() : self.clients.openWindow('./')));
});
