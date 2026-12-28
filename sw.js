// Changer le numéro de version à chaque mise en ligne.
const PREFIXE = "flip7-scores-";
const CACHE = PREFIXE + "v3";
const FICHIERS = [
  "./", "index.html", "manifest.webmanifest",
  "fonts/lilita-one.woff2", "fonts/figtree.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

// Ne supprime que les anciens caches de cette appli :
// les autres applis du même compte GitHub Pages partagent le même domaine.
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXE) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request)));
});
