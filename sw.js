const V='spisea-eb4a89464e',F=['./','spisea-9d468bb4.bin','moteur-26504c5e.bin','manifest.webmanifest','icone-180.png','icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&(n.startsWith('spisea-')||n==='moteur')).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const q=r.mode==='navigate'?new URL('./',location).href:r;
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(m=>m||fetch(r)))});
