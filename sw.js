// Service worker Civora : réseau d'abord, copie locale en secours (hors ligne).
// Le site reste toujours à jour quand la connexion est disponible.
const CACHE = "civora-v1";
const SHELL = ["/", "/index.html", "/manifest.webmanifest", "/favicon.svg", "/icons/icon-192.png"];
const CDN = ["https://cdn.jsdelivr.net/", "https://fonts.googleapis.com/", "https://fonts.gstatic.com/"];

self.addEventListener("install", event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    const request = event.request;
    if (request.method !== "GET") return;
    const url = new URL(request.url);
    const sameOrigin = url.origin === self.location.origin;
    if (!sameOrigin && !CDN.some(prefix => request.url.startsWith(prefix))) return;

    event.respondWith(
        fetch(request)
            .then(response => {
                if (response.ok || response.type === "opaque") {
                    const copy = response.clone();
                    caches.open(CACHE).then(cache => cache.put(request, copy));
                }
                return response;
            })
            .catch(() =>
                caches.match(request).then(hit =>
                    hit || (request.mode === "navigate" ? caches.match("/") : Response.error())
                )
            )
    );
});
