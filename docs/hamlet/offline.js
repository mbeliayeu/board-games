'use strict';

// Bump the version when bundled guide files change.
const cachePrefix = 'hamlet-guide-' + self.location.pathname + ':';
const cacheName = cachePrefix + '7';
const base = new URL('./', self.location);
const assets = [
 'index.html', 'style.css', 'art.js', 'maps.js', 'rules.js', 'guide.js', 'village.webp',
 'hamlet-rulebook-retail-v1.5b.pdf',
 ...Array.from({length: 12}, (_, i) => 'pages/' + (i + 1) + '.webp')
];
const assetURLs = new Set(assets.map(path => new URL(path, base).href));
const shell = new URL('index.html', base).href;

self.addEventListener('install', event => {
 event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  await cache.addAll(assets.map(path => new Request(new URL(path, base), {cache: 'reload'})));
  await self.skipWaiting();
 })());
});

self.addEventListener('activate', event => {
 event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
   .map(key => caches.delete(key)));
  await self.clients.claim();
 })());
});

self.addEventListener('fetch', event => {
 const request = event.request;
 if(request.method !== 'GET') return;
 const url = new URL(request.url);
 const navigation = request.mode === 'navigate' &&
  url.origin === base.origin && (url.pathname === base.pathname || url.pathname === new URL(shell).pathname);
 if(!navigation && !assetURLs.has(url.href)) return;
 event.respondWith((async () => {
  const cache = await caches.open(cacheName);
  const local = await cache.match(navigation ? shell : request);
  return local || fetch(request);
 })());
});
