const C='ezg-v28';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const key=r.url.split('?')[0];
e.respondWith(fetch(r,{cache:'no-cache'}).then(async res=>{const c=await caches.open(C);if(res.ok)await c.put(key,res.clone());else if(res.status===404)await c.delete(key);return res}).catch(()=>caches.match(key,{ignoreSearch:true}).then(x=>x||Response.error())))});
