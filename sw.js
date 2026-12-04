const CACHE='fnx-autonomo-x-clt-v1.7';
const ARQ=['./','./index.html','./manifest.json','./Icon/Fenix_Icone_Autonomo_x_CLT_192.png','./Icon/Fenix_Icone_Autonomo_x_CLT_512.png','./Icon/Fenix_Icone_Autonomo_x_CLT_512_maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fnx-autonomo-x-clt-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==self.location.origin)return; // nunca intercepta o Fênix Core nem outros domínios
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
});
