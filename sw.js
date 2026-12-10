const CACHE='focotime-1.1.0';
const FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&/^(mare|focotime)-/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// rede primeiro (atualizações aparecem na hora); sem conexão, usa a cópia guardada
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    try{
      const r=await fetch(e.request.url,{cache:'no-cache'});
      if(r.ok) c.put(e.request.url.split('?')[0],r.clone());
      return r;
    }catch(err){
      const hit=await c.match(e.request,{ignoreSearch:true});
      if(hit) return hit;
      throw err;
    }
  }));
});
