const CACHE_NAME = 'fontgen-webapk-v5';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.png',
  '/icons/fontgen-futuristic-v5-192.png',
  '/icons/fontgen-futuristic-v5-512.png',
  '/icons/fontgen-futuristic-v5-maskable-512.png',
  '/icons/fontgen-futuristic-v5-apple-180.png',
  '/icons/fontgen-futuristic-v5-splash.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  // NetworkOnly bypass for Adsterra banner domain
  if (url.hostname === 'bauval.org' || url.hostname.endsWith('.bauval.org')) {
    event.respondWith(fetch(event.request));
    return;
  }

  // Never cache manifest or icons stale
  if (url.pathname.includes('manifest.webmanifest') || url.pathname.includes('/icons/')) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && event.request.method === 'GET') {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
