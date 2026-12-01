const CACHE_NAME='mgr-v2';
const APP_SHELL=['./','./index.html','https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.13.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore-compat.js'];
const NEVER_INTERCEPT=['firestore.googleapis.com','identitytoolkit.googleapis.com','securetoken.googleapis.com'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE_NAME).then(c=>Promise.all(APP_SHELL.map(u=>fetch(u).then(r=>{if(r&&(r.ok||r.type==='opaque'))return c.put(u,r)}).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE_NAME).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;if(NEVER_INTERCEPT.some(h=>req.url.includes(h)))return;
if(req.mode==='navigate'){e.respondWith(fetch(req).then(r=>{if(r&&r.status===200){const c=r.clone();caches.open(CACHE_NAME).then(ch=>ch.put('./index.html',c))}return r}).catch(()=>caches.match('./index.html')));return}
e.respondWith(caches.match(req).then(cached=>{const net=fetch(req).then(res=>{if(res&&res.status===200){const c=res.clone();caches.open(CACHE_NAME).then(ch=>ch.put(req,c))}return res}).catch(()=>cached);return cached||net}))});
