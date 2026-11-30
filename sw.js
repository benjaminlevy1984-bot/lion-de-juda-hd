// Lion de Juda HD (iPhone) - hors connexion une fois installe ; la page est toujours prise en ligne en priorite pour recevoir les mises a jour
const V='lion-hd-a35';const F=['./','index.html','manifest.webmanifest','hd2-icon-180.png','hd2-icon-192.png','hd2-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lion-hd-')&&n!==V).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request,nav=r.mode==='navigate'||/\/(index\.html)?$/.test(new URL(r.url).pathname);
 if(nav){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{try{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}catch(err){}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r).then(res=>{try{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}catch(err){}return res})))});
