const C='zikr-v6.0', FILES=['./','index.html','style.css','app.js','duas.js','gruss.m4a','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('zikr-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Cache zuerst: offline sofort da. Bei Updates die Versionsnummer C erhöhen.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request).catch(()=>e.request.mode==='navigate'?c.match('index.html'):Response.error())))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
