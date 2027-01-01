// Keeps the whole game in the phone, so it opens without a connection. armar.sh writes the version:
// when it changes, the phone downloads everything again and uses it the next time the game is opened.
const VERSION = "76a4154aa074";
const CACHE = "rtp-manager-" + VERSION;
const FILES = ["./", "juego.html", "app.js", "app.css", "manifest.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names.filter(name => name.startsWith("rtp-manager-") && name !== CACHE).map(name => caches.delete(name)))));
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request, { ignoreSearch: true })).then(hit => hit ?? fetch(event.request)));
});
