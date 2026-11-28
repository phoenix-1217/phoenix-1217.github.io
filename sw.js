// 오프라인용: 페이지·그림 모두 인터넷 되면 새로 받고(바뀐 지도 바로 반영), 안 되면 저장본.
const C='phoenix-v5';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./manifest.json','./map.html'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const nav=u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');  // juns 11-28: 그림을 새 탭으로 열어도 본문 캐시를 덮지 않게
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok&&(!nav||(x.headers.get('content-type')||'').includes('text/html'))){const y=x.clone();caches.open(C).then(c=>c.put(nav?'./':r,y))}return x}).catch(()=>caches.match(nav?'./':r,{ignoreSearch:true})))});
self.addEventListener('message',e=>{if(e.data&&e.data.pre)caches.open(C).then(c=>Promise.all(e.data.pre.map(u=>c.add(u).catch(()=>{}))))});
