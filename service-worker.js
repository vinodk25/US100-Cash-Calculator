const CACHE_NAME = 'us100-command-desk-cache-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

self.addEventListener('install', (event)=>{
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache=>cache.addAll(ASSETS))
      .catch(()=>{}) // never block install if a font/CDN asset is unreachable
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event)=>{
  event.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k))))
  );
  self.clients.claim();
});

// Cache-first, falling back to network. Opportunistically caches
// successful GET responses (including the Google Fonts CDN) so the
// app keeps working offline afterward. Never caches IndexedDB/localStorage
// data — that stays purely on-device via the storage APIs in index.html.
self.addEventListener('fetch', (event)=>{
  if(event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached=>{
      return cached || fetch(event.request).then(response=>{
        return caches.open(CACHE_NAME).then(cache=>{
          if(response.status === 200 || response.type === 'opaque'){
            cache.put(event.request, response.clone());
          }
          return response;
        });
      }).catch(()=> cached);
    })
  );
});
