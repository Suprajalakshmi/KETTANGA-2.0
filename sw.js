// Kettanga offline cache. Bump VERSION whenever you change index.html.
const VERSION = 'kettanga-v4';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  // Brand check + WhatsApp + anything off-site: always go to the network, never cache
  if (u.origin !== location.origin) {
    if (u.hostname.endsWith('googleapis.com') || u.hostname.endsWith('gstatic.com')) {
      e.respondWith(caches.open(VERSION).then(c => c.match(r).then(h => h || fetch(r).then(n => { c.put(r, n.clone()); return n; }).catch(() => h))));
    }
    return;
  }
  // App files: network first (so updates arrive), cache fallback (so it works offline)
  e.respondWith(fetch(r).then(n => { const c = n.clone(); caches.open(VERSION).then(x => x.put(r, c)); return n; }).catch(() => caches.match(r).then(h => h || caches.match('./index.html'))));
});
