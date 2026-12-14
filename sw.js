const V='jalnex-v1';
const SHELL=['/','/services/','/products/','/spare-parts/','/contact/'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function put(r,res){const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.mode==='navigate'||/\.(css|js)$/.test(u.pathname)){e.respondWith(fetch(r).then(res=>put(r,res)).catch(()=>caches.match(r).then(m=>m||caches.match('/'))));return}
 if(u.pathname.startsWith('/assets/')){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(r,res))))}});
