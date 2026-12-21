/* Valence Garage, OLD address. Retirement service worker.

   The previous worker cached the full app shell here, so an offline launch
   of the old icon would open a stale copy of the app. This replacement takes
   over immediately, deletes every cache it can see, and serves nothing from
   cache, so every launch reaches the forwarding page. localStorage is left
   alone on purpose: saved builds stay readable here for a later handoff. */
self.addEventListener('install', function () { self.skipWaiting(); });

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

// No fetch handler: requests go straight to the network.
