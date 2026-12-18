/*
 * Vidullanka Digital Calendar - Service Worker
 * Network-first updates for iOS and Android installed web apps.
 * Offline fallback is retained for previously cached resources.
 */

const CACHE_NAME = "vidullanka-calendar-2027-v17";
const CACHE_PREFIX = "vidullanka-calendar-";

const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js",
  "./manifest.webmanifest",
  "./assets/vidullanka-logo.svg",
  "./assets/cover-nature-artwork.jpg",
  "./assets/cover-video.mp4",
  "./assets/app-icon-192.png",
  "./assets/app-icon-512.png",

  // Monthly artwork used on artwork pages and calendar backgrounds.
  "./assets/artworks/january.jpg",
  "./assets/artworks/february.jpg",
  "./assets/artworks/march.jpg",
  "./assets/artworks/april.jpg",
  "./assets/artworks/may.jpg",
  "./assets/artworks/june.jpg",
  "./assets/artworks/july.jpg",
  "./assets/artworks/august.jpg",
  "./assets/artworks/september.jpg",
  "./assets/artworks/october.jpg",
  "./assets/artworks/november.jpg",
  "./assets/artworks/december.jpg",

  // Featured artist videos for every month with a supplied video.
  "./assets/video/january.mp4",
  "./assets/video/february.mp4",
  "./assets/video/march.mp4",
  "./assets/video/april.mp4",
  "./assets/video/may.mp4",
  "./assets/video/june.mp4",
  "./assets/video/july.mp4",
  "./assets/video/august.mp4",
  "./assets/video/september.mp4",
  "./assets/video/october.mp4",
  "./assets/video/november.mp4",
  "./assets/video/december.mp4"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Fetch each resource from the server rather than reusing the browser's
    // HTTP cache. Missing optional files do not block installation.
    const results = await Promise.allSettled(
      APP_FILES.map(async path => {
        const url = new URL(path, self.registration.scope);
        const request = new Request(url.href, { cache: "reload" });
        const response = await fetch(request);

        if (!response.ok || response.type === "opaque") {
          throw new Error(`Unable to cache ${path}: HTTP ${response.status}`);
        }

        await cache.put(request, response);
      })
    );

    const failedFiles = results
      .map((result, index) => result.status === "rejected" ? APP_FILES[index] : null)
      .filter(Boolean);

    if (failedFiles.length) {
      console.warn("Some calendar resources were not precached:", failedFiles);
    }

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  if (request.headers.has("range")) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    try {
      const networkRequest = new Request(request, { cache: "no-store" });
      const response = await fetch(networkRequest);

      if (response && response.ok && response.type !== "opaque") {
        await cache.put(request, response.clone());
      }

      return response;
    } catch (error) {
      const cached = await cache.match(request);
      if (cached) return cached;

      if (request.mode === "navigate") {
        const cachedPage = await cache.match(new URL("./index.html", self.registration.scope).href);
        if (cachedPage) return cachedPage;
      }

      const cleanUrl = new URL(request.url);
      cleanUrl.search = "";
      const cleanCached = await cache.match(cleanUrl.href);
      if (cleanCached) return cleanCached;

      return new Response(
        request.mode === "navigate"
          ? "The calendar is not available offline yet. Please reconnect and try again."
          : "This calendar resource is not available offline yet.",
        {
          status: 503,
          headers: { "Content-Type": "text/plain; charset=utf-8" }
        }
      );
    }
  })());
});
