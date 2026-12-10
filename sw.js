/* Home-screen shell. Network first, so an online load always gets the latest app; the cache is only the offline fallback. */
const CACHE = "glowup-dwp-v2";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./background-web.png",
  "./ring.webp",
  "./logo-lockup-white.png",
  "./edge-bar.png",
  "./card-bg.webp",
  "./dummy-face.png",
  "./eye-look-pearl-silver.webp",
  "./eye-look-lilac-pearl.webp",
  "./eye-look-ice-blue.webp",
  "./eye-look-rose-pearl.webp",
  "./frame/wave-teal.webp",
  "./frame/grad-lavender.webp",
  "./fonts/IQOS-Bold.otf",
  "./fonts/IQOS-Regular.ttf",
  "./fonts/IQOS-Light.ttf",
  "./vendor/qrcode.min.js",
  "./vendor/face_landmarker.task",
  "./vendor/mediapipe/vision_bundle.mjs",
  "./vendor/mediapipe/wasm/vision_wasm_internal.js",
  "./vendor/mediapipe/wasm/vision_wasm_internal.wasm",
  "./vendor/mediapipe/wasm/vision_wasm_nosimd_internal.js",
  "./vendor/mediapipe/wasm/vision_wasm_nosimd_internal.wasm",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res.ok && res.type === "basic") {
        const cache = await caches.open(CACHE);
        cache.put(req, res.clone());
      }
      return res;
    } catch (err) {
      const cached = await caches.match(req);
      if (cached) return cached;
      if (req.mode === "navigate") {
        const home = await caches.match("./index.html");
        if (home) return home;
      }
      throw err;
    }
  })());
});
