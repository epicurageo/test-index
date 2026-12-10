const CACHE='releves-v10';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(!r.ok)throw new Error(u);return c.put(u,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);
  try{const r=await Promise.race([fetch(e.request.url,{cache:'no-cache'}),new Promise((_,j)=>setTimeout(()=>j(new Error('t')),4000))]);
   if(r&&r.ok)c.put(e.request,r.clone());return r}
  catch(_){return (await c.match(e.request,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error()}})())});
