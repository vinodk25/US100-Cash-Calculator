const CACHE_NAME = 'us100-cfd-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event)=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event)=>{
  event.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k))))
  );
  self.clients.claim();
});

// Cache-first, falling back to network. Also opportunistically caches
// the CDN React/Babel scripts on first successful load so the app
// keeps working offline afterward.
self.addEventListener('fetch', (event)=>{
  event.respondWith(
    caches.match(event.request).then(cached=>{
      return cached || fetch(event.request).then(response=>{
        return caches.open(CACHE_NAME).then(cache=>{
          if(event.request.method === 'GET' && (response.status === 200 || response.type === 'opaque')){
            cache.put(event.request, response.clone());
          }
          return response;
        });
      }).catch(()=> cached);
    })
  );
});
