const CACHE_NAME = 'ficha-cache-v1';
const urlsToCache = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './jspdf.umd.min.js',  // ARQUIVO DA BIBLIOTECA ADICIONADO
  './manifest.json',
  './icon-192.png'       // Garanta que este ícone existe na pasta
];

// 1. INSTALAÇÃO
self.addEventListener('install', (event) => {
  self.skipWaiting(); 
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

// 2. ATIVAÇÃO E LIMPEZA DE CACHE ANTIGO
self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// 3. INTERCEPTAÇÃO (Network First com Fallback para Cache)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        // Se a internet funcionar, atualiza o cache
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });
        return networkResponse;
      })
      .catch(() => {
        // Se falhar (offline), pega do cache
        return caches.match(event.request);
      })
  );
});
