const C='rio-v19';const F=['./','index.html','icon.svg','manifest.webmanifest','img/home.jpg','img/med.jpg','img/food.jpg','img/shops.jpg','img/online.jpg','img/fun.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return; // API погоды/курса — напрямую в сеть
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;})
  .catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));});
