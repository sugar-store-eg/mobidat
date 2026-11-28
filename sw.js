const CACHE='mobidat-v2';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const CDN=['cdn.jsdelivr.net','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});

// refresh a cached copy in the background without making the page wait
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
      // open instantly from cache, update in the background (next open gets the new version)
      e.respondWith(caches.match(e.request).then(m=>{
        const fresh=bg(e.request);
        return m || fresh.then(r=>r||caches.match('./index.html'));
      }));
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
