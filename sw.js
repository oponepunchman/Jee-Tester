/* Service worker for the JEE Practice Platform: lets the app open without internet.
   Pages and the maths library are saved the first time you load them online, then served from the cache.
   Change VERSION whenever you upload a new copy of the app so everyone gets the update. */
const VERSION = "jee-practice-v2";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll(["./", "manifest.json", "icon-192.png"]).catch(() => {}))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin && !["cdn.jsdelivr.net", "cdnjs.cloudflare.com", "unpkg.com"].includes(u.hostname)) return;   // AI requests (Groq, Google) are never touched
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === "opaque")) c.put(r, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || (r.mode === "navigate" ? await c.match("./") : Response.error());
  }));
});
