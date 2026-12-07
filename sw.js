/* ============================================================
   SATURDAY — Service Worker v9
   ऑफलाइन कॅशे. media फाइल्स (video/audio) cache करत नाही.
   ============================================================ */
const C = "saturday-v9";
const PRECACHE = ["/","/index.html","/manifest.json","/logo.png","/icon-192.png","/icon-maskable-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(C).then(c => Promise.allSettled(PRECACHE.map(u => c.add(u))))
  );
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;

  // मीडिया फाइल्स cache करत नाही — साईज खूप मोठी होते
  if (/\.(mp4|webm|mov|mkv|mp3|wav|ogg|m4a|pdf|zip)$/i.test(u.pathname)) return;

  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) {
        const c = r.clone();
        caches.open(C).then(x => x.put(e.request, c).catch(() => {}));
      }
      return r;
    }).catch(() =>
      caches.match(e.request).then(r => r || caches.match("/index.html"))
    )
  );
});
