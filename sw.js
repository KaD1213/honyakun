// GitHub Pages. Only app assets are cached, never translation requests.
const cacheName='honyakun-pages-2.0.1';
const assets=['./','./app.js','./styles.css','./app.webmanifest','./icon.png','./icon-192.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(assets);
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith('honyakun-pages-')&&key!==cacheName)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const {request}=event;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==location.origin)return;
  const asset=assets.find(path=>new URL(path,self.registration.scope).pathname===url.pathname)||
    (url.pathname===new URL('./index.html',self.registration.scope).pathname?'./':null);
  if(!asset)return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    try{
      const response=await fetch(request);
      if(response.ok && !response.redirected && !url.search)await cache.put(asset,response.clone()).catch(()=>{});
      return response;
    }catch{
      return (await cache.match(asset))||Response.error();
    }
  })());
});