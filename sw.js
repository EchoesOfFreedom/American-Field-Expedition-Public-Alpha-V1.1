const CACHE_NAME="eof-full-campaign-alpha-01";
const CORE=[
  "./",
  "./index.html",
  "./style.css",
  "./game.js",
  "./campaign.js",
  "./campaign.json",
  "./manifest.json"
];

self.addEventListener("install",event=>{
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE))
  );
});

self.addEventListener("activate",event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET") return;

  // HTML/JS/CSS use network-first so GitHub updates appear immediately.
  const url=new URL(event.request.url);
  const dynamic =
    url.pathname.endsWith("/") ||
    url.pathname.endsWith("/index.html") ||
    url.pathname.endsWith("/game.js") ||
    url.pathname.endsWith("/campaign.js") ||
    url.pathname.endsWith("/campaign.json") ||
    url.pathname.endsWith("/style.css") ||
    url.pathname.endsWith("/manifest.json") ||
    url.pathname.endsWith(".wav");

  if(dynamic){
    event.respondWith(
      fetch(event.request,{cache:"no-store"})
        .then(response=>{
          const clone=response.clone();
          caches.open(CACHE_NAME).then(cache=>cache.put(event.request,clone));
          return response;
        })
        .catch(()=>caches.match(event.request))
    );
    return;
  }

  // Larger media/assets can remain cache-first for performance.
  event.respondWith(
    caches.match(event.request).then(cached=>{
      return cached || fetch(event.request).then(response=>{
        const clone=response.clone();
        caches.open(CACHE_NAME).then(cache=>cache.put(event.request,clone));
        return response;
      });
    })
  );
});
