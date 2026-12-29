// NeuroWatt : la page vient d'internet quand c'est possible (donc à jour), sinon de la copie gardée sur l'appareil. Les réponses n'y passent jamais.
const V='mb-4',F=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png", "fond/energie.jpg", "sons/foret.mp3", "sons/mer.mp3", "sons/pluie.mp3", "voix/a-corps.mp3", "voix/a-foret.mp3", "voix/a-mer.mp3", "voix/a-pluie.mp3", "voix/a-resp.mp3"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mb-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/decouvrir/'))return;
if(/\/(voix|sons|fond)\//.test(u.pathname))return e.respondWith(caches.match(u.pathname.replace(/.*\/(?=(voix|sons|fond)\/)/,'')).then(m=>m||fetch(e.request)));
e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
