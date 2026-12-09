// Bump VERSION whenever you upload a new index.html so phones refresh their cache.
const VERSION = "halkhata-v1";
const CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/tailwind.css",
  "css/fonts.css",
  "js/xlsx.full.min.js",
  "js/html2canvas.min.js",
  "js/jspdf.umd.min.js",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "fonts/amiri-arabic-700-normal.woff2",
  "fonts/amiri-latin-700-normal.woff2",
  "fonts/hind-siliguri-bengali-400-normal.woff2",
  "fonts/hind-siliguri-bengali-500-normal.woff2",
  "fonts/hind-siliguri-bengali-600-normal.woff2",
  "fonts/hind-siliguri-bengali-700-normal.woff2",
  "fonts/hind-siliguri-latin-400-normal.woff2",
  "fonts/hind-siliguri-latin-500-normal.woff2",
  "fonts/hind-siliguri-latin-600-normal.woff2",
  "fonts/hind-siliguri-latin-700-normal.woff2",
  "fonts/noto-sans-bengali-bengali-wght-normal.woff2",
  "fonts/noto-sans-bengali-latin-wght-normal.woff2",
  "fonts/noto-serif-bengali-bengali-wght-normal.woff2",
  "fonts/noto-serif-bengali-latin-wght-normal.woff2"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    // network first so updates show up, cache as offline fallback
    e.respondWith(
      fetch(req).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put("index.html", c)); return r; })
        .catch(() => caches.match("index.html"))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(r => {
      const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); return r;
    }))
  );
});
