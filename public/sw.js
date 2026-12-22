const VERSION="crypto-demo-v3-auto-update";
const CORE=["/","/offline.html","/manifest.webmanifest","/icon.svg","/icon-192.png","/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const{request}=e; if(request.method!=="GET")return;
  const url=new URL(request.url); if(url.origin!==self.location.origin)return; if(url.pathname==="/version.json"||url.pathname.endsWith(".apk"))return;
  if(request.mode==="navigate"){
    e.respondWith(fetch(request).then(res=>{const c=res.clone();caches.open(VERSION).then(cache=>cache.put(request,c));return res;})
      .catch(async()=>{const cache=await caches.open(VERSION);return (await cache.match(request,{ignoreSearch:true}))||(await cache.match("/"))||(await cache.match("/offline.html")); }));
    return;
  }
  e.respondWith(caches.match(request).then(hit=>{
    const net=fetch(request).then(res=>{const c=res.clone();caches.open(VERSION).then(cache=>cache.put(request,c));return res;}).catch(()=>hit);
    return hit||net;
  }));
});
