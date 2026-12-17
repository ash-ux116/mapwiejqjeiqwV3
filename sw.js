/* Saves the phone map on the visitor's phone, so it opens without a signal.
   Each version is saved as one complete set. A new version is used only once all of it has arrived, so old and new files never mix.
   For every update, raise the number in BOX. */
const BOX='event-map-9', FILES=['./','settings.js?v=9','words.js?v=9','map.js?v=9','map.css?v=9','phone.css?v=9','display.woff2?v=9','cond.woff2?v=9','body.woff2?v=9','ta-body.woff2?v=9','ta-cond.woff2?v=9','ta-display.woff2?v=9','body-sc-phone.woff2?v=9','cond-sc-phone.woff2?v=9','display-sc-phone.woff2?v=9','top.jpg?v=9'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^event-map-\d+$/.test(x)&&x!==BOX).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/ok\.png|tv\.|-tv|signs/.test(u.pathname))return;
  e.respondWith(caches.open(BOX).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request))||fetch(e.request).catch(async x=>{const old=await c.match(e.request,{ignoreSearch:true});if(old)return old;throw x})))});
