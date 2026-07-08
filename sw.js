/* Service Worker — cache offline.
   Troque a versão (v1 -> v2...) sempre que atualizar o conteúdo,
   para forçar os celulares a baixarem a versão nova. */
const CACHE = 'fns-eco-v1';
const ARQUIVOS = [
  './',
  './index.html',
  './dados.js',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

// estratégia: cache primeiro, rede como fallback (funciona offline)
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
      const copia = resp.clone();
      caches.open(CACHE).then(c => c.put(e.request, copia)).catch(() => {});
      return resp;
    }).catch(() => caches.match('./index.html')))
  );
});
