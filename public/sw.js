// Service Worker for ThoseGuysPrint PWA
const CACHE_NAME = "tgp-v1";
const urlsToCache = ["/", "/index.html", "/manifest.json", "/robots.txt"];

// Install event - cache essential files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(urlsToCache);
      })
      .catch((err) => {
        console.error("Cache installation failed:", err);
      }),
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
  self.clients.claim();
});

// Fetch event - network first, then cache
self.addEventListener("fetch", (event) => {
  // Skip non-GET requests
  if (event.request.method !== "GET") {
    return;
  }

  // Skip cross-origin requests
  if (new URL(event.request.url).origin !== location.origin) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Clone the response for caching
        const clonedResponse = response.clone();

        // Cache successful responses
        if (response && response.status === 200) {
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, clonedResponse);
          });
        }

        return response;
      })
      .catch(() => {
        // Return cached response on network failure
        return caches.match(event.request).then((cachedResponse) => {
          return cachedResponse || caches.match("/index.html");
        });
      }),
  );
});

// Background Sync (optional - for form submissions)
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-quotes") {
    event.waitUntil(
      // Implement sync logic for quote requests
      Promise.resolve(),
    );
  }
});

// Push Notifications (optional)
self.addEventListener("push", (event) => {
  if (event.data) {
    const options = {
      body: event.data.text(),
      icon: "/icons/icon-192x192.png",
      badge: "/icons/icon-192x192.png",
    };
    event.waitUntil(
      self.registration.showNotification("ThoseGuysPrint", options),
    );
  }
});
