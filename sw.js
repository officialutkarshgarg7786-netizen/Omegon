// Keeps a copy of the app on the phone so it opens without internet.
// Online: always loads the newest version. Offline: uses the saved copy.
const CACHE = "exam-tracker-v1";

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(["./", "./index.html"])));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  if (event.request.mode !== "navigate") return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then(cache => cache.put("./index.html", copy)));
        }
        return response;
      })
      .catch(() => caches.open(CACHE).then(cache => cache.match("./index.html")))
  );
});
