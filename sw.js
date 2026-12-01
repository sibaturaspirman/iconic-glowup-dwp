/* Iconic Glow Up — installable shell. QR upload, MediaPipe, and the QR library stay on the network. */
var CACHE = "glowup-dwp-v1";
var PRECACHE = [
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
  "./eye-look-cherry.webp",
  "./dummy-face.png",
  "./fonts/IQOS-Bold.otf",
  "./fonts/IQOS-Regular.ttf",
  "./fonts/IQOS-Light.ttf"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(PRECACHE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(function (res) {
    if (res && res.status === 200 && res.type === "basic") {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    }
    return res;
  }).catch(function () {
    return caches.match(e.request).then(function (cached) {
      if (cached) return cached;
      if (e.request.mode === "navigate") return caches.match("./index.html");
    });
  }));
});
