const cacheName = 'notes-v1';
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([
    './', './index.html', './style.css', './script.js', './manifest.json',
    './192.png', './512.png', './apple.png'
  ])));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(request, {ignoreSearch:true}) || Response.error();
  }));
});
