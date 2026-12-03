const CACHE_NAME = 'sahajanand-light-v1';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null)))
    )
  );
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = event.request.url;
  if (
    event.request.method !== 'GET' ||
    url.includes('/status') ||
    url.includes('/toggle') ||
    url.includes('/auto') ||
    url.includes('/master') ||
    url.includes('/save_settings') ||
    url.includes('/settings_json') ||
    url.includes('/sync_time') ||
    url.includes('firebaseio.com')
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then((res) => res || (event.request.mode === 'navigate' ? caches.match('./index.html') : null))
    )
  );
});


