// App shell only. Do not cache external requests, translation text or user data.
const cacheName='honyakun-pages-4.0.0';
const assets=['./','./app.js?v=400','./transfer.js?v=400','./collaboration.js?v=400','./styles.css?v=400','./app.webmanifest','./icon.png','./icon-192.png','./qr.png','./cover.png','./story.png'];
const urls=assets.map(asset=>new URL(asset,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('honyakun-pages-')&&key!==cacheName)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  const root=new URL(self.registration.scope);
  if(req.mode==='navigate' && (url.pathname===root.pathname || url.pathname===root.pathname+'index.html')){
    event.respondWith((async()=>{
      try {const res=await fetch(req);if(res.ok)return res;}catch{}
      return await caches.match(urls[0],{cacheName}) || Response.error();
    })());
  }else if(urls.includes(url.href)){
    event.respondWith(caches.match(req,{cacheName}).then(hit=>hit||fetch(req)));
  }
});