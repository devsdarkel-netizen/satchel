/* Install our own local bundle. Data is kept separately in IndexedDB. */
const CACHE='satchel-pwa-20261229-v1';
const APP=["./", "./index.html", "./satchel.js", "./satchel.css", "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png", "./maskable-512.png"];
const PDF=['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js','https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(APP);
  // Optional PDF renderer: pre-cache when network access permits it.
  // PDF tools require a connection on first use; subsequent requests can use this cache.
  await self.skipWaiting();
})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('satchel-pwa-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin&&!PDF.includes(url.href))return;
  if(url.origin===self.location.origin&&!url.href.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    if(e.request.mode==='navigate'){try{const r=await fetch(e.request);if(r.ok)return r}catch{}return await c.match('./index.html')||Response.error()}
    const old=await c.match(e.request);if(old)return old;
    try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')await c.put(e.request,r.clone());return r}catch{return Response.error()}
  })())
});

