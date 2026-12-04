const C='yuji-1796427962222';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// 有网时每次都向网站核对（no-cache），不吃浏览器那 10 分钟的缓存，发布的新版下次打开就拿到；没网时才用存着的。
// 打开 app（导航请求）时网络 3.5 秒还没回就先用存着的那份：地铁里、信号一格时不再白屏干等；网络回来的新版照样存下，下次打开就是新的。
// 只有打开页面时才拿首页兜底，别的文件（光影、图标）取不到就算取不到，不拿一页 HTML 冒充
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;const nav=q.mode==='navigate';
const net=()=>fetch(q.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(q,cp))}return r.redirected?new Response(r.body,{status:r.status,statusText:r.statusText,headers:r.headers}):r});
const old=()=>caches.match(q,{ignoreSearch:true}).then(m=>m||(nav?caches.match('./'):undefined));
e.respondWith(new Promise(res=>{let done=false;const fin=r=>{if(!done){done=true;clearTimeout(t);res(r)}};const t=nav?setTimeout(()=>old().then(m=>{if(m)fin(m)}),3500):0;
net().then(fin,()=>old().then(m=>fin(m||Response.error())))}))});
