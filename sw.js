const C = "saturday-v23";
const SHELL = [
  "/","/index.html","/manifest.json",
  "/logo.png","/icon-192.png","/icon-512.png",
  "/theme-pro.js","/voice-pro.js","/icon-pro.js",
  "/studio-pro.js","/linkreader.js","/auth.js"
];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))));
  self.skipWaiting();
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const u = new URL(e.request.url);
  if(e.request.method !== "GET") return;
  // skip range requests (video)
  if(e.request.headers.get("range")) return;
  if(u.origin !== location.origin){
    if(/fonts\.(googleapis|gstatic)\.com$/.test(u.host)){
      e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{
        const c=x.clone(); caches.open(C).then(y=>y.put(e.request,c)); return x;
      })));
    }
    return;
  }
  e.respondWith(
    fetch(e.request,{cache:"no-cache"}).then(r=>{
      if(r.ok){ const c=r.clone(); caches.open(C).then(x=>x.put(e.request,c)); }
      return r;
    }).catch(()=>caches.match(e.request).then(r=>r||caches.match("/index.html")))
  );
});
