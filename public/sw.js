/* Chronova offline service worker — caches visited pages and static assets. */
const CACHE = "chronova-offline-v10";
const PRECACHE = [
  "/",
  "/tools/",
  "/offline/",
  "/history/",
  "/about/",
  "/contact/",
  "/privacy/",
  // Locale hubs — Hindi and Spanish chrome works offline straight away.
  "/hi/",
  "/es/",
  "/hi/tools/",
  "/es/tools/",
  "/hi/history/",
  "/es/history/",
  // Shared search/palette index (fetched on demand) for offline search.
  "/search-index.json",
  "/hi/search-index.json",
  "/es/search-index.json",
  "/site.webmanifest",
  "/icon1.png",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-192.png",
  "/icon-maskable-512.png",
  "/favicon.ico",
  // Warm the most-used tools so they work offline straight after install.
  "/world-clock/",
  "/timer/",
  "/countdown/",
  "/stopwatch/",
  "/days-between-dates/",
  "/date-calculator/",
  "/unix-timestamp-converter/",
  "/meeting-planner/",
  "/pomodoro-timer/",
  "/sleep-calculator/",
  "/timesheet-calculator/",
  "/shift-planner/",
  "/fasting-tracker/",
  "/interval-timer/",
  "/daily-planner/",
  // Newer tools.
  "/hijri-date-converter/",
  "/golden-hour-calculator/",
  "/period-calculator/",
  "/overtime-pay-calculator/",
  "/pay-period-calculator/",
  "/cron-expression-generator/",
  "/multi-timer/",
  "/breathing-timer/",
  "/batch-timestamp-converter/",
  "/julian-date-converter/",
  "/guides/",
  // Tool collections.
  "/tools/for-freelancers/",
  "/tools/for-remote-teams/",
  "/tools/for-students/",
  // Category hubs — every tool stays reachable offline via its category.
  "/categories/world-time/",
  "/categories/date-calculators/",
  "/categories/timers-clocks/",
  "/categories/meeting-scheduling/",
  "/categories/calendar-holidays/",
  "/categories/developer-tools/",
  "/categories/personal-time/",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        Promise.all(
          PRECACHE.map((url) =>
            cache.add(new Request(url, { cache: "reload" })).catch(() => undefined),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === "/sw.js") return;

  // Hashed build assets never change — serve from cache first.
  if (url.pathname.startsWith("/_astro/")) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response && response.ok) cache.put(request, response.clone());
        return response;
      }),
    );
    return;
  }

  // Everything else (pages, manifests, icons): network first, cache fallback.
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (response && response.ok) cache.put(request, response.clone());
        return response;
      } catch {
        const cached =
          (await cache.match(request, { ignoreSearch: true })) ||
          (await cache.match(url.pathname));
        if (cached) return cached;
        if (request.mode === "navigate" || request.headers.get("accept")?.includes("text/html")) {
          const offline = await cache.match("/offline/");
          if (offline) return offline;
        }
        return Response.error();
      }
    })(),
  );
});
