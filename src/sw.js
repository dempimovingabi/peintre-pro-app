const CACHE_NAME = "peintre-pro-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/styles.css",
  "./css/print.css",
  "./js/app.js",
  "./js/cours.js",
  "./js/glossaire.js",
  "./js/calculateur-metre.js",
  "./js/devis-generator.js",
  "./js/checklist.js",
  "./js/apprenants-store.js",
  "./js/evaluation-formateur.js",
  "./js/auto-observations.js",
  "../data/modules.json",
  "../data/glossaire.json",
  "../data/bareme-jury.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
