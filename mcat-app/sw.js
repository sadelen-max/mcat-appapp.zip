const C='mcat-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','book.json','fonts.css','files.json'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const k=r.mode==='navigate'?'./':r;
 e.respondWith(caches.open(C).then(c=>c.match(k,{ignoreSearch:true})).then(m=>m||fetch(r)))});
