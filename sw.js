const CACHE='baby-central-app-v1';
const SHELL=['./','./index.html','./offline.html','./manifest.webmanifest','./products.json','./icons/icon-192.png','./icons/icon-512.png','./icons/merged-logo.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/\/(checkout|cart|account|api)\b/i.test(u.pathname))return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('./offline.html')));return;}
 if(u.origin===self.location.origin){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res;})));}});
