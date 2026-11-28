const CACHE_NAME = "yashaswee-portfolio-v1";
const PAGE_CACHE = `${CACHE_NAME}-pages`;
const ASSET_CACHE = `${CACHE_NAME}-assets`;
const PUBLIC_ROUTES = ["/", "/en", "/hi", "/es"];
const NETWORK_ONLY_PREFIXES = ["/api", "/admin", "/monitoring"];

function isNetworkOnly(pathname) {
  return NETWORK_ONLY_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

async function cacheResponse(cacheName, request, response) {
  if (response.ok || response.type === "opaque") {
    const cache = await caches.open(cacheName);
    await cache.put(request, response.clone());
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGE_CACHE)
      .then((cache) => cache.addAll(PUBLIC_ROUTES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) =>
                key.startsWith("yashaswee-portfolio-") &&
                key !== PAGE_CACHE &&
                key !== ASSET_CACHE
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (isNetworkOnly(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          await cacheResponse(PAGE_CACHE, request, response);
          return response;
        })
        .catch(async () => {
          const cache = await caches.open(PAGE_CACHE);
          return (
            (await cache.match(request, { ignoreSearch: true })) ||
            (await cache.match("/")) ||
            Response.error()
          );
        })
    );
    return;
  }

  const shouldCache =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/_next/image") ||
    url.pathname.startsWith("/fonts/") ||
    request.destination === "font" ||
    request.destination === "image" ||
    request.destination === "audio" ||
    request.destination === "video";

  if (!shouldCache) return;

  event.respondWith(
    caches.match(request).then(async (cached) => {
      if (cached) return cached;
      const response = await fetch(request);
      await cacheResponse(ASSET_CACHE, request, response);
      return response;
    })
  );
});
