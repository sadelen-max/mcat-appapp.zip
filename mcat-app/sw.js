const C='mcat-2',CORE=['./','book.json','fonts.css','files.json'];
const get=async()=>{const c=await caches.open(C);for(const u of CORE)if(!await c.match(u)){const r=await fetch(new Request(u,{cache:'reload'}));if(!r.ok)throw u;await c.put(u,r)}};
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(get())});
self.addEventListener('activate',e=>e.waitUntil(get().catch(()=>{}).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const base=new URL('./',location).href,k=r.mode==='navigate'?base:r,core=r.mode==='navigate'||CORE.some(x=>new URL(x,location).href===u.href),o={ignoreSearch:true};
 e.respondWith((async()=>{const m=await(await caches.open(C)).match(k,o);if(m)return m;
  if(!core){const a=await caches.match(k,o);if(a)return a}
  try{return await fetch(r)}catch(x){const a=await caches.match(k,o);if(a)return a;throw x}})())});
