/* Service Worker — cache offline. Troque a versão ao atualizar conteúdo. */
const CACHE = 'conexao-fns-v3';
const ARQUIVOS = ['./','./index.html','./dados.js','./fluxo.js','./legal.js','./app.js','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    const c = resp.clone(); caches.open(CACHE).then(x => x.put(e.request, c)).catch(()=>{}); return resp;
  }).catch(() => caches.match('./index.html'))));
});
