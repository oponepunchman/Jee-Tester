/* Service worker for the JEE Practice Platform: lets the app open without internet.
   Your own files load from the internet first, so a new upload shows on the next online visit.
   The saved copy is used only when offline. The maths libraries and the Firebase sign-in
   scripts are served from the saved copy once they have been fetched. */
const VERSION = "jee-practice-v6";
const LIBS = ["cdn.jsdelivr.net", "cdnjs.cloudflare.com", "unpkg.com", "www.gstatic.com"];

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(["./", "nta.js", "katex/katex.min.css", "katex/katex.min.js", "katex/contrib/mhchem.min.js", "katex/contrib/auto-render.min.js", "katex/fonts/KaTeX_AMS-Regular.woff2", "katex/fonts/KaTeX_Caligraphic-Bold.woff2", "katex/fonts/KaTeX_Caligraphic-Regular.woff2", "katex/fonts/KaTeX_Fraktur-Bold.woff2", "katex/fonts/KaTeX_Fraktur-Regular.woff2", "katex/fonts/KaTeX_Main-Bold.woff2", "katex/fonts/KaTeX_Main-BoldItalic.woff2", "katex/fonts/KaTeX_Main-Italic.woff2", "katex/fonts/KaTeX_Main-Regular.woff2", "katex/fonts/KaTeX_Math-BoldItalic.woff2", "katex/fonts/KaTeX_Math-Italic.woff2", "katex/fonts/KaTeX_SansSerif-Bold.woff2", "katex/fonts/KaTeX_SansSerif-Italic.woff2", "katex/fonts/KaTeX_SansSerif-Regular.woff2", "katex/fonts/KaTeX_Script-Regular.woff2", "katex/fonts/KaTeX_Size1-Regular.woff2", "katex/fonts/KaTeX_Size2-Regular.woff2", "katex/fonts/KaTeX_Size3-Regular.woff2", "katex/fonts/KaTeX_Size4-Regular.woff2", "katex/fonts/KaTeX_Typewriter-Regular.woff2", "manifest.json", "icon-192.png"]).catch(() => {})));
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
