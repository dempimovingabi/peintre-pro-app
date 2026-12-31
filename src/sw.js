const CACHE_NAME = "peintre-pro-v8";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./src/images/module-1-securite.jpg",
  "./src/images/module-2-supports.jpg",
  "./src/images/module-3-colorimetrie.jpg",
  "./src/images/module-4-application.jpg",
  "./src/images/module-5-decoratif.jpg",
  "./src/images/module-6-metre.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const asset of ASSETS) {
        try {
          await cache.add(asset);
        } catch {
          // Ignore un fichier manquant pour ne pas bloquer l'installation du SW
        }
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
