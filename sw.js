/* Saves the phone map on the visitor's phone. It opens from the saved copy and refreshes it in the background. */
const BOX='event-map-5', FILES=['./','settings.js','words.js','map.js','map.css','phone.css','display.woff2','cond.woff2','body.woff2','ta-body.woff2','ta-cond.woff2','ta-display.woff2','body-sc-phone.woff2','cond-sc-phone.woff2','display-sc-phone.woff2','top.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==BOX).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/ok\.png|tv\.|-tv|signs/.test(u.pathname))return;
  e.respondWith(caches.open(BOX).then(async c=>{const old=await c.match(e.request,{ignoreSearch:true});const fresh=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(old){e.waitUntil(fresh.catch(()=>{}));return old}return fresh}))});
