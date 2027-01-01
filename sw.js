const CACHE_PREFIX = "break-point-";
const CACHE = `${CACHE_PREFIX}v1`;
const NETWORK_WAIT_MS = 4000;
const ASSETS = [
  "./",
  "manifest.webmanifest",
  "css/style.css",
  "data/data.js",
  "data/profiles.js",
  "data/finals.js",
  "data/matches.js",
  "data/aussies.js",
  "js/scoring.js",
  "js/questions.js",
  "js/review.js",
  "js/saved.js",
  "js/profile.js",
  "js/finals.js",
  "js/matches.js",
  "js/app.js",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
];

async function saveAssets() {
  const cache = await caches.open(CACHE);
  await cache.addAll(ASSETS.map((url) => new Request(url, { cache: "reload" })));
  await self.skipWaiting();
}

async function removeOldCaches() {
  const names = await caches.keys();
  await Promise.all(names.filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE).map((name) => caches.delete(name)));
  await self.clients.claim();
}

async function fetchAndSave(request) {
  const response = await fetch(request, { cache: "no-cache" });
  if (response.ok) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

// Prefers fresh content, and falls back to the saved copy when offline or slow.
async function respond(request, network) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request.mode === "navigate" ? "./" : request);
  if (!saved) return network;

  const freshOrSaved = network.then((response) => (response.ok ? response : saved), () => saved);
  const slowNetwork = new Promise((resolve) => { setTimeout(resolve, NETWORK_WAIT_MS, saved); });
  return Promise.race([freshOrSaved, slowNetwork]);
}

self.addEventListener("install", (event) => event.waitUntil(saveAssets()));
self.addEventListener("activate", (event) => event.waitUntil(removeOldCaches()));

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const network = fetchAndSave(request);
  event.waitUntil(network.catch(() => null));
  event.respondWith(respond(request, network));
});
