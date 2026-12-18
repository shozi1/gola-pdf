/**
 * Gola PDF Progressive Web App (PWA) Service Worker
 * Provides offline shell caching, instant load times, and resilient network fallbacks.
 */

const CACHE_NAME = "gola-pdf-v2.6";
const PRECACHE_ASSETS = [
  "/",
  "/style.css",
  "/app.js",
  "/i18n.js",
  "/wasm_engine.js",
  "/vendor/pdf-lib.min.js",
  "/vendor/pdf.min.js",
  "/vendor/pdf.worker.min.js",
  "/vendor/confetti.browser.min.js",
  "/manifest.json"
];

// Install: Cache static assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn("[ServiceWorker] Pre-cache warning:", err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate: Clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: Stale-While-Revalidate for static shell assets, Network-Only for /api/
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Skip caching for backend API and upload endpoints
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/download/")) {
    return;
  }

  // Handle static assets with Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      }).catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
