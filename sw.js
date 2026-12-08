/* Service worker: jaringan dulu (selalu versi terbaru saat online), cache sebagai cadangan offline.
   Naikkan VERSION setiap kali isi berubah. */
const VERSION = 'latihuji-v1.3.1';
const FILES = ['./', './index.html', './css/app.css', './js/app.js', './js/scenes.js', './js/correct.js',
  './js/data/toefl-itp.js', './js/data/toefl-ibt.js', './js/data/toeic.js', './js/data/ielts.js', './js/data/marlins.js', './js/data/vocab-grammar.js',
  './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    // jaringan dulu: file aplikasi selalu terbaru; offline → pakai cache
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => hit || caches.match('./index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.host)) {
    // font: cache dulu
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); return res; })));
  }
});
