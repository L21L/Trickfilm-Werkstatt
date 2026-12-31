/* Meine Trickfilm Werkstatt: läuft auch ohne Internet. Immer zuerst die neue Seite, sonst die gemerkte. */
const LAGER='trickfilm-kino-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(LAGER).then(c=>Promise.allSettled(['./','manifest.json','icon-192.png'].map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==LAGER).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.headers.has('range'))return;
 const seite=r.mode==='navigate';const neu=()=>fetch(r).then(a=>{if(a.ok&&a.status===200){const k=a.clone();e.waitUntil(caches.open(LAGER).then(c=>c.put(r,k)))}return a});
 e.respondWith(seite?neu().catch(()=>caches.match(r).then(a=>a||caches.match('./'))):caches.match(r).then(a=>a||neu()))});
