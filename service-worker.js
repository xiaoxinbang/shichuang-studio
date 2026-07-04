// 视创工坊 Service Worker - 离线缓存 & 快速加载
const CACHE = 'shichuang-v1';
const ASSETS = [
  '/workspace/',
  '/workspace/index.html',
  '/workspace/css/style.css',
  '/workspace/js/app.js',
  '/workspace/manifest.json',
  '/workspace/icon.svg',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/webfonts/fa-solid-900.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/webfonts/fa-regular-400.woff2'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
});

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET') return;
  e.respondWith(
    fetch(request).then(r => {
      const clone = r.clone();
      if (clone.type === 'basic' || request.url.startsWith(self.location.origin))
        caches.open(CACHE).then(c => c.put(request, clone));
      return r;
    }).catch(() => caches.match(request))
  );
});
