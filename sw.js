/* Pit Wall service worker.
   The app opens with no signal, and shows the newest version whenever there
   is one: pages are always checked with the server first, and the saved copy
   is only used when the network can't be reached. Everything the app needs,
   fonts included, comes from this site, so the saved copy is complete. */
const CACHE = "pit-wall-v3";
const CORE = [
  "./", "index.html", "manifest.webmanifest",
  "icon.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png",
  "fonts/archivo-latin.woff2", "fonts/archivo-latin-ext.woff2",
];

self.addEventListener("install", ev => {
  ev.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(CORE.map(u => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", ev => {
  ev.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", ev => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  ev.respondWith(url.pathname.endsWith(".woff2") ? cacheFirst(req) : networkFirst(req, url));
});

/* the page asks whether the offline copy is complete */
self.addEventListener("message", ev => {
  if (ev.data !== "offline-status" || !ev.source) return;
  ev.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(CORE.map(u => c.match(u, { ignoreSearch: true }))))
      .then(hits => ev.source.postMessage({ type: "offline-status", ready: hits.every(Boolean) }))
  );
});

/* font files never change, so the saved copy is used first */
async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

async function networkFirst(req, url) {
  const cache = await caches.open(CACHE);
  const key = req.mode === "navigate" ? "index.html" : req;
  try {
    let res = await fetch(url.href, { cache: "no-cache" });
    if (res.redirected) res = new Response(res.body, { status: res.status, statusText: res.statusText, headers: res.headers });
    if (res.ok) cache.put(key, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(key, { ignoreSearch: true });
    if (hit) return hit;
    throw err;
  }
}
