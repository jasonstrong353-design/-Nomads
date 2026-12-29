const C='nn-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* Own files: network first, saved copy offline. Firebase library and fonts: saved copy first, so the app opens offline. */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const keep=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
  if(u.origin===location.origin)e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true})));
  else if(u.href.startsWith('https://www.gstatic.com/firebasejs/')||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(keep)))});
