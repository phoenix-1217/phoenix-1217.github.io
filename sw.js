// 오프라인용: 페이지는 인터넷 되면 새로 받고(안 되면 저장본), 그림은 한 번 본 건 저장본으로.
const C='phoenix-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./manifest.json'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')){
  e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put('./',y));return x}).catch(()=>caches.match('./')));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x})))});
// 처음 열 때 지도·사진 미리 저장 (식당 지도 108장은 누른 것만)
self.addEventListener('message',e=>{if(e.data&&e.data.pre)caches.open(C).then(c=>Promise.all(e.data.pre.map(u=>c.add(u).catch(()=>{}))))});
