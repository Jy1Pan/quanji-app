const C='yuji-1796382327853';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// 有网时每次都向网站核对（no-cache），不吃浏览器那 10 分钟的缓存，发布的新版下次打开就拿到；没网时才用存着的
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;e.respondWith(fetch(q.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r.redirected?new Response(r.body,{status:r.status,statusText:r.statusText,headers:r.headers}):r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
