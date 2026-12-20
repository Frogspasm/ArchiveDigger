/* CrateDigger web: keeps a copy of the page's own files so it opens offline and installs as an app.
   Network first (so a new version shows up at once), the saved copy when offline.
   Not cached here: archive.org audio and searches (other sites), and the stem model (models/),
   which engine-web.js keeps in its own cache. */
const CACHE = "cratedigger-shell-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("cratedigger-shell-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.includes("/models/")) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok && res.type === "basic") cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req) || await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === "navigate") { const home = await cache.match("./") || await cache.match("index.html"); if (home) return home; }
      throw err;
    }
  })());
});
