// 화면 파일은 네트워크 우선(새 묶음이 바로 보이게), 소리·아이콘·글꼴은 캐시 우선(출퇴근길 터널에서도).
// V는 음성 파일을 다시 만들었을 때만 올린다. 올리면 폰이 음성을 전부 새로 받는다. 화면·js만 바뀌면 그대로 둔다.
const V='v13';
const CORE=['./','index.html','bundles.js','daily.js','reading.js','rdaily.js','listen.js','dict.js','media.js','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const cacheFirst=req=>caches.open(V).then(c=>c.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok||r.type==='opaque')c.put(req,r.clone());return r})));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.hostname==='cdn.jsdelivr.net'){e.respondWith(cacheFirst(e.request));return}
  if(u.origin!==location.origin)return;
  if(/\.(m4a|png)$/.test(u.pathname)){e.respondWith(cacheFirst(e.request));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
