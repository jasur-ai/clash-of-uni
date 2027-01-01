/* KAMPUS TDIU service worker (v0.32.4-r5) — offline-first cache */
const CACHE = 'kampus-v0.32.4-r5';
const PRECACHE = ['/', '/manifest.webmanifest', '/assets/icon-192.png', '/assets/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    // Har fayl alohida: bitta 404 butun precache'ni to'xtatmaydi.
    caches.open(CACHE).then(c => Promise.all(PRECACHE.map(u =>
      fetch(u).then(r => (r.ok ? c.put(u, r) : null)).catch(() => null)
    ))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // API javoblari keshlanmaydi (setup / webhook / maxfiy kalitlar)
  if (url.pathname.startsWith('/api/')) return;

  // Data fayllari (d_*.bin, roads.bin) — network-first, offline'da cache.
  // Fayl nomlarida hash yo'q, shuning uchun yangi build eski cache'da qolmasin.
  if (url.pathname.startsWith('/data/')) {
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req).then(hit => hit || Response.error()))
    );
    return;
  }
  // Viewer aktivlari va statik rasmlar — stale-while-revalidate
  if (url.pathname.startsWith('/toshkent3d/') || url.pathname.startsWith('/assets/')) {
    e.respondWith(
      caches.open(CACHE).then(c => c.match(req).then(hit => {
        const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
    return;
  }
  // Navigation / HTML — network-first with cache fallback (offline mode)
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req)
      .then(hit => hit || caches.match('/'))
      .then(hit => hit || Response.error())
    )
  );
});
