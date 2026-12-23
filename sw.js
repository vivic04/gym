const V="gym-v127";const SHELL=["./","index.html","app.js","avatar.js","gsap.min.js","manifest.json","icon-192.png","icon-512.png","icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.hostname==="api.github.com")return;
 if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))));return}
 if(u.hostname.includes("fonts.")){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})))}
});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(x){d={title:"Run",body:""}}
 e.waitUntil(self.registration.showNotification(d.title||"Run",{body:d.body||"",tag:d.tag||"run",renotify:true,icon:"icon-192.png",badge:"icon-192.png"}))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs) if("focus" in c) return c.focus(); return clients.openWindow("./")}))});
