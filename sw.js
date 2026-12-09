/* Fonctionnement hors ligne : l'application est gardée sur l'ordinateur.
   Aucune donnée de répartition ne passe par ici (les fichiers .dgh.json restent locaux). */
const CACHE = 'dgh-abe44b023d';
const FICHIERS = ["./", "index.html", "manifest.webmanifest", "Mode-d-emploi.html", "icones/apple-touch-icon.png", "icones/icone-192.png", "icones/icone-512.png", "icones/icone.svg"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS.map((u) => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
