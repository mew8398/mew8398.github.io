const version='__V__', cacheName='meo-shell-'+version;
const files=['/','/manifest.webmanifest','/pwa-icon-192.png','/pwa-icon-512.png',...['guard.js','pwa.js','base.js','site.js','base.css','site.css'].map(f=>'/'+f+'?v='+version)];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if((id.startsWith('meo-shell-')||id.startsWith('meo-sieu-quay-shell-'))&&id!==cacheName)await caches.delete(id);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname==='/version.json')return;
 const nav=e.request.mode==='navigate'&&['/','/index.html'].includes(u.pathname);
 const asset=u.pathname.startsWith('/assets/');
 if(!nav&&!asset&&!files.some(f=>f===u.pathname+u.search))return;
 e.respondWith((async()=>{
  const c=await caches.open(asset?'meo-media-v1':cacheName);
  const key=nav?'/':e.request;
  const stored=await c.match(key);
  if(!nav&&stored)return stored;
  try{
   const fresh=await fetch(e.request,{cache:'no-cache'});
   if(fresh.ok&&!fresh.redirected)await c.put(key,fresh.clone()).catch(()=>{});
   return fresh.ok?fresh:stored||fresh;
  }catch{return stored||Response.error()}
 })());
});
