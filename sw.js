const CACHE_NAME = 'timer-app-v4';
const ASSETS = [
  '/timer-app/',
  '/timer-app/index.html',
  '/timer-app/manifest.json',
  '/timer-app/sw.js',
  '/timer-app/icon-512.png',
  '/timer-app/%E9%9B%99%E6%88%AA%E9%BE%8D.MP3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
