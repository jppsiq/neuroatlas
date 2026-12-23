/* NeuroAtlas sem internet. A versão muda a cada publicação; a nova só entra quando a pessoa aceita. */
const V="neuroatlas-06845d1ab8f8",BASE=["/","/manifest.webmanifest","/favicon-32.png","/icon-192.png","/icon-512.png","/apple-touch-icon.png"],DEPOIS=["/dados/t1-hd.b76cccc8.bin", "/dados/t2-hd.bc5289b0.bin", "/dados/tc-hd.2983758e.bin"];
const busca=u=>fetch(new Request(u,{cache:"no-cache",credentials:"same-origin"})).then(r=>{if(!r.ok||r.redirected&&new URL(r.url).origin!==location.origin)throw new Error(u+" "+r.status);return r});
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(V);await Promise.all(BASE.map(async u=>c.put(u,await busca(u))));await Promise.allSettled(DEPOIS.map(async u=>c.put(u,await caches.match(u)||await busca(u))))})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())k.startsWith("neuroatlas-")&&k!==V&&await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("message",e=>{if(e.data==="entrar")self.skipWaiting()});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
  if(r.mode==="navigate"&&(u.pathname==="/"||u.pathname==="/index.html")){e.respondWith((async()=>{const c=await caches.open(V),m=await c.match("/");return m||fetch(r)})());return}
  if(r.mode==="navigate")return;
  e.respondWith((async()=>{const c=await caches.open(V),m=await c.match(u.pathname);if(m)return m;const n=await fetch(r);n.ok&&DEPOIS.includes(u.pathname)&&c.put(u.pathname,n.clone());return n})())
});
