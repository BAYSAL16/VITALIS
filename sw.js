// Basit service worker: açılan dosyaları önbelleğe alır,
// internet yokken veya SPA alt sayfa 404 döndüğünde index.html verir.
const ONBELLEK = "vitalis-v4";
const BASE = "/VITALIS/";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) =>
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== ONBELLEK).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  )
);

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const reqUrl = new URL(e.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  e.respondWith(
    fetch(e.request)
      .then((cevap) => {
        if (cevap.ok) {
          const kopya = cevap.clone();
          caches.open(ONBELLEK).then((c) => c.put(e.request, kopya));
        } else if (e.request.mode === "navigate") {
          return caches.match(`${BASE}index.html`).then((x) => x || caches.match(BASE) || cevap);
        }
        return cevap;
      })
      .catch(() =>
        caches.match(e.request).then(
          (x) => x || caches.match(`${BASE}index.html`) || caches.match(BASE)
        )
      )
  );
});
