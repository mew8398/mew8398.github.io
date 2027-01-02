const CACHE = "meo-sieu-quay-shell-v2";
const ENTRY = "/";
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([ENTRY, "/pwa.js", "/manifest.webmanifest", "/pwa-icon-192.png", "/pwa-icon-512.png"])));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("meo-sieu-quay-shell-") && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate" && (url.pathname === "/" || url.pathname === "/index.html")) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const copy = response.clone();
          await caches.open(CACHE).then(cache => cache.put(ENTRY, copy)).catch(() => {});
        }
        return response;
      } catch {
        return (await caches.match(ENTRY)) || new Response("Không có kết nối mạng. Vui lòng thử lại.", {status: 503, headers: {"Content-Type": "text/plain; charset=utf-8"}});
      }
    })());
  } else if (["/pwa.js", "/manifest.webmanifest", "/pwa-icon-192.png", "/pwa-icon-512.png"].includes(url.pathname)) {
    event.respondWith((async () => {
      try { return await fetch(request); }
      catch { return (await caches.match(url.pathname)) || Response.error(); }
    })());
  }
});
