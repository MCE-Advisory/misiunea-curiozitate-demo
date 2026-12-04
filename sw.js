/* Misiunea Curiozitate: funcționare fără internet. Versiunea cache-ului se schimbă la fiecare publicare. */
const CACHE='misiunea-curiozitate-1.8.8-4ee6e6060a';
const ASSETS=['./', 'index.html', 'manifest.webmanifest', 'icons/favicon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'fonts/grandstander-latin-ext-600-normal.woff2', 'fonts/grandstander-latin-600-normal.woff2', 'fonts/grandstander-latin-ext-800-normal.woff2', 'fonts/grandstander-latin-800-normal.woff2', 'fonts/nunito-latin-ext-400-normal.woff2', 'fonts/nunito-latin-400-normal.woff2', 'fonts/nunito-latin-ext-600-normal.woff2', 'fonts/nunito-latin-600-normal.woff2', 'fonts/nunito-latin-ext-800-normal.woff2', 'fonts/nunito-latin-800-normal.woff2', 'fonts/jetbrains-mono-latin-ext-500-normal.woff2', 'fonts/jetbrains-mono-latin-500-normal.woff2'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==self.location.origin) return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(r=>{ const copy=r.clone(); caches.open(CACHE).then(c=>c.put('index.html',copy)); return r; }).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{ if(r.ok){ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(req,copy)); } return r; })));
});
