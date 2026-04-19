// 🔹 Nombre y versión del cache (cambia versión cuando hagas cambios)
const CACHE_NAME = 'zay-cache-v2';

// 🔹 Archivos a guardar en caché
const urlsToCache = [
  './',
  './index.php',

  // CSS
  './assets/landing/css/bootstrap.min.css',
  './assets/landing/css/templatemo.css',
  './assets/landing/css/custom.css',

  // JS
  './assets/landing/js/bootstrap.bundle.min.js',
  './assets/landing/js/templatemo.js',
  './assets/landing/js/custom.js',

  // IMÁGENES
  './assets/landing/img/favicon.ico',
  './assets/landing/img/apple-icon.png',
  './assets/landing/img/brand_01.png'
];


// 🔽 INSTALACIÓN
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('✅ Cache creado');
        return cache.addAll(urlsToCache);
      })
      .then(() => self.skipWaiting())
      .catch(err => console.log('❌ Error al cachear', err))
  );
});


// 🔽 ACTIVACIÓN (elimina caches viejos)
self.addEventListener('activate', e => {
  const cacheWhitelist = [CACHE_NAME];

  e.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (!cacheWhitelist.includes(cacheName)) {
              console.log('🗑️ Eliminando cache viejo:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});


// 🔽 FETCH (offline primero, luego red)
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request)
      .then(res => {
        if (res) {
          return res; // 🔹 devuelve del cache
        }
        return fetch(e.request); // 🔹 si no existe, va a internet
      })
  );
});