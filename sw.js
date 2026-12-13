/* Service worker for the JEE Practice Platform: lets the app open without internet.
   Your own files load from the internet first, so a new upload shows on the next online visit.
   The saved copy is used only when offline. The maths libraries are served from the saved copy. */
const VERSION = "jee-practice-v4";
const LIBS = ["cdn.jsdelivr.net", "cdnjs.cloudflare.com", "unpkg.com", "www.gstatic.com"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(["./", "manifest.json", "icon-192.png"]).catch(() => {})));
});

self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("jee-practice-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const own = u.origin === location.origin;
  if (!own && !LIBS.includes(u.hostname)) return;   // Google sign-in, Drive, AI and radio requests are never touched

  e.respondWith(caches.open(VERSION).then(async c => {
    const saved = () => c.match(r, { ignoreSearch: own });
    if (!own) {
      const hit = await saved();
      if (hit) return hit;
    }
    try {
      const res = await fetch(r, own ? { cache: "no-cache" } : undefined);
      if (res.ok || res.type === "opaque") c.put(r, res.clone()).catch(() => {});
      return res;
    } catch {
      return (await saved()) || (r.mode === "navigate" && (await c.match("./"))) || Response.error();
    }
  }));
});/* Service worker for the JEE Practice Platform: lets the app open without internet.
   Your own files load from the internet first, so a new upload shows on the next online visit.
   The saved copy is used only when offline. The maths libraries are served from the saved copy. */
const VERSION = "jee-practice-v3";
const LIBS = ["cdn.jsdelivr.net", "cdnjs.cloudflare.com", "unpkg.com"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(["./", "manifest.json", "icon-192.png"]).catch(() => {})));
});

self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("jee-practice-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  const own = u.origin === location.origin;
  if (!own && !LIBS.includes(u.hostname)) return;   // Google sign-in, Drive, AI and radio requests are never touched

  e.respondWith(caches.open(VERSION).then(async c => {
    const saved = () => c.match(r, { ignoreSearch: own });
    if (!own) {
      const hit = await saved();
      if (hit) return hit;
    }
    try {
      const res = await fetch(r, own ? { cache: "no-cache" } : undefined);
      if (res.ok || res.type === "opaque") c.put(r, res.clone()).catch(() => {});
      return res;
    } catch {
      return (await saved()) || (r.mode === "navigate" && (await c.match("./"))) || Response.error();
    }
  }));
});
