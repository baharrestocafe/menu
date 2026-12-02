const V="bahar-202612021210";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 if(u.origin===location.origin&&/\.webp$/.test(u.pathname)){e.respondWith(caches.open(V).then(c=>c.match(r).then(hit=>hit||fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n}))));return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(V).then(c=>c.match(r).then(hit=>hit||fetch(r).then(n=>{c.put(r,n.clone());return n}))));return}
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(n=>{const k=n.clone();caches.open(V).then(c=>c.put("./",k));return n}).catch(()=>caches.match("./")))}});
