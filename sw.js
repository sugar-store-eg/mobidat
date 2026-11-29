const CACHE='mobidat-v4';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
'https://fonts.gstatic.com/s/arefruqaa/v26/WwkbxPW1E165rajQKDulIIIoVeo5.woff2',
'https://fonts.gstatic.com/s/arefruqaa/v26/WwkYxPW1E165rajQKDulKDwNQNAY2e_7.woff2'];
const CDN=['cdn.jsdelivr.net','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});

function bg(req){
  return fetch(req).then(r=>{
    if(r && r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp));}
    return r;
  }).catch(()=>null);
}

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.origin===location.origin){
    const isDoc=e.request.mode==='navigate'||e.request.destination==='document'||/\.html$/.test(url.pathname)||url.pathname.endsWith('/');
    if(isDoc){
      // network first (so a new build shows on the FIRST open), cache as fallback when the network is slow/off
      e.respondWith((async()=>{
        const cache=await caches.open(CACHE);
        const cached=await cache.match(e.request) || await cache.match('./index.html');
        const net=fetch(e.request);
        net.then(r=>{if(r&&r.ok)cache.put(e.request,r.clone());}).catch(()=>{});
        const timeout=new Promise(res=>setTimeout(()=>res(null),1800));
        const fast=await Promise.race([net.catch(()=>null),timeout]);
        return fast || cached || net;
      })());
      return;
    }
    e.respondWith(caches.match(e.request).then(m=>m||bg(e.request)).then(r=>r||caches.match('./index.html')));
    return;
  }
  if(CDN.indexOf(url.hostname)>=0){
    e.respondWith(caches.match(e.request).then(m=>m||bg(e.request)).then(r=>r||Response.error()));
    return;
  }
});
