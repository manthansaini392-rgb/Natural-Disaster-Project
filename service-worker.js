
const CACHE_NAME = "resq-link-v1";

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache =>
            cache.addAll([
                "./",
                "./mobile.html",
                "./mobile.css",
                "./mobile.js",
                "./manifest.json"
            ])
        )
    );
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        fetch(event.request).catch(() =>
            caches.match(event.request)
        )
    );
});
