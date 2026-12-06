/* Service worker: cache semua file agar aplikasi bisa dipakai offline. Naikkan VERSION setiap kali isi berubah. */
const VERSION = 'latihuji-v1.3.0';
const FILES = ['./', './index.html', './css/app.css', './js/app.js', './js/scenes.js', './js/correct.js',
  './js/data/toefl-itp.js', './js/data/toefl-ibt.js', './js/data/toeic.js', './js/data/ielts.js', './js/data/marlins.js', './js/data/vocab-grammar.js',
  './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(res => { const host = new URL(e.request.url).host; if ((res.ok || res.type === 'opaque') && (host === location.host || /fonts\.(googleapis|gstatic)\.com$/.test(host))) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(e.request, cp)); } return res; }).catch(() => hit);
    return hit || net;
  }));
});
