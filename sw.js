const V='jirei-43d3b1ff';
const CORE=['./','index.html','three.min.js','config.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.hostname.endsWith('firebaseio.com')||u.hostname.endsWith('googleapis.com')&&u.pathname.includes('identitytoolkit'))return;
 if(u.origin===location.origin){
  // 本体はネット優先（新しい版をすぐ使う）、つながらない時はキャッシュ
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));return;
 }
 if(/fonts\.(googleapis|gstatic)\.com|gstatic\.com\/firebasejs/.test(u.href)){
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(V).then(c=>c.put(e.request,cp));return n})));
 }
});
