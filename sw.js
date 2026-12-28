// À chaque mise à jour des fichiers, changez ce numéro de version.
const V='traversee-7',F=['./','index.html','config.js','content.enc','manifest.webmanifest','logo-192.png','logo-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('traversee-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
    if(r.ok&&/fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname)){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}
    return r})))});
