/* Service Worker — cache offline.
   Troque a versão (v2 -> v3...) sempre que atualizar o conteúdo. */
const CACHE = 'fns-eco-v2';
const ARQUIVOS = ['./','./index.html','./dados.js','./fluxo.js','./app.js','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    const copia = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)).catch(() => {}); return resp;
  }).catch(() => caches.match('./index.html'))));
});
