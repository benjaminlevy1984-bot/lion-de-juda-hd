// Lion de Juda HD (iPhone) - hors connexion une fois installe
const V='lion-hd-a23c';const F=['./','index.html','manifest.webmanifest','hd2-icon-180.png','hd2-icon-192.png','hd2-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lion-hd-')&&n!==V).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{try{const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}catch(err){}return res})))});
