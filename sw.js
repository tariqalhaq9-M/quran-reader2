const C='mushaf-v2';
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon.svg'])));
 self.skipWaiting();
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim()));
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const img=e.request.url.endsWith('.webp');
 const net=()=>fetch(e.request).then(res=>{
  const copy=res.clone();
  caches.open(C).then(c=>c.put(e.request,copy));
  return res;
 });
 e.respondWith(img
  ?caches.match(e.request).then(r=>r||net())
  :net().catch(()=>caches.match(e.request)));
});
