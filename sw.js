/* Service worker de Pandi y los números.
   Guarda todos los archivos del juego al instalarse y los sirve desde el dispositivo,
   así funciona sin internet. Cuando hay conexión, busca la versión nueva en segundo plano
   y la usa la próxima vez que se abre el juego. */
const CACHE = "pandi-v1";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "fonts/atkinson-400.woff2",
  "fonts/atkinson-700.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-192.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "juego-3d/index.html",
  "juego-3d/three.module.min.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const isPage = req.mode === "navigate";
  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      // Las páginas comparten una sola copia ("./"), venga con o sin "index.html" o parámetros.
      const key = isPage ? "./" : req;
      const cached = await cache.match(key, { ignoreSearch: isPage });
      const fresh = fetch(req, { cache: "no-cache" })
        .then((res) => { if (res.ok && res.type === "basic") cache.put(key, res.clone()); return res; })
        .catch(() => null);
      if (cached) { e.waitUntil(fresh); return cached; }
      return (await fresh) || (isPage ? cache.match("index.html") : Response.error());
    })
  );
});
