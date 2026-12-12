// Service worker : fonctionnement hors ligne + mises à jour.
// __APP_VERSION__ est remplacé au déploiement par le SHA du commit (voir .github/workflows/pages.yml).
// Changer de version change ce fichier, ce qui déclenche l'installation du nouveau service worker.
const VERSION = "__APP_VERSION__";
const CACHE = `lsdd-${VERSION}`;
const PAGE = new URL("./", self.registration.scope).href;
const IMAGE = new URL("LinSilDieDar.jpg", self.registration.scope).href;
const NETWORK_TIMEOUT_MS = 3000;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // cache: "reload" contourne le cache HTTP pour partir de fichiers frais
    await cache.addAll([PAGE, IMAGE].map(url => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("lsdd-") && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (req.mode === "navigate") event.respondWith(pageNetworkFirst());
  else if (req.url === IMAGE) event.respondWith(cacheFirst(req));
  // Le reste (dont la vérification de version) passe directement par le réseau.
});

// Page : réseau d'abord (pour avoir la dernière version), cache si hors ligne ou réseau trop lent.
async function pageNetworkFirst() {
  const cache = await caches.open(CACHE);
  const network = fetch(PAGE, { cache: "no-store" }).then(res => {
    if (res.ok) cache.put(PAGE, res.clone());
    return res;
  });
  const timeout = new Promise(resolve => setTimeout(resolve, NETWORK_TIMEOUT_MS));
  try {
    const res = await Promise.race([network, timeout]);
    if (res && res.ok) return res;
  } catch {
    // hors ligne : on se rabat sur le cache
  }
  const cached = await cache.match(PAGE);
  if (cached) return cached;
  return network; // jamais mise en cache : on attend le réseau quoi qu'il arrive
}

// Image : cache d'abord (elle change rarement), mise en cache au premier chargement.
async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(req, { ignoreSearch: true });
  if (cached) return cached;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}
