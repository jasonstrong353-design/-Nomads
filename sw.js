const C='nn-v3';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* Own files: network first, saved copy offline. Firebase library and fonts: saved copy first, so the app opens offline. */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const keep=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
  if(u.origin===location.origin)e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true})));
  else if(u.href.startsWith('https://www.gstatic.com/firebasejs/')||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(keep)))});

/* Chat notifications */
self.addEventListener('push',e=>{let d={};try{d=e.data.json().data||{}}catch(x){}
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(open=>{
    /* Someone looking at the chat already sees the message */
    if(open.some(c=>c.visibilityState==='visible'&&c.url.endsWith('#chat')))return;
    return self.registration.showNotification(d.title||'Networth Nomads',{body:d.body||'New chat message',icon:'icon-192.png',tag:d.tag||'chat',renotify:true,data:{url:'./#chat'}})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(open=>{
    const c=open.find(x=>x.url.startsWith(self.registration.scope));
    if(c)return c.focus().then(w=>w.navigate(new URL('./#chat',self.registration.scope).href));
    return self.clients.openWindow(new URL('./#chat',self.registration.scope).href)}))});
