'use strict';

// Bump the version when bundled guide files change.
const cachePrefix = 'skyrise-guide-' + self.location.pathname + ':';
const cacheName = cachePrefix + '7';
const base = new URL('./', self.location);
const assets = [
 "index.html", "style.css", "sources.js", "rules.js", "art.js", "citations.js", "examples.js", "guide.js",
 "skyrise-rulebook-v1.7.pdf",
 "pages/1.webp", "pages/2-left.webp", "pages/2-right.webp", "pages/3.webp",
 "pages/4-left.webp", "pages/4-right.webp", "pages/5-left.webp", "pages/5-right.webp",
 "pages/6-left.webp", "pages/6-right.webp", "pages/7.webp"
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
  const local = await cache.match(navigation ? shell : url.href);
  if (!local) return fetch(request);
  // PDF viewers can request a byte range even when the complete file is cached.
  const range = request.headers.get('range');
  if (!range || !url.pathname.endsWith('.pdf')) return local;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
  const bytes = await local.arrayBuffer();
  const [, first, last] = match ?? ['', '', ''];
  const start = first ? Number(first) : Math.max(0, bytes.byteLength - Number(last));
  const end = first && last ? Math.min(Number(last), bytes.byteLength - 1) : bytes.byteLength - 1;
  if (!match || start > end) {
   return new Response(null, {status: 416, headers: {'Content-Range': `bytes */${bytes.byteLength}`}});
  }
  return new Response(bytes.slice(start, end + 1), {status: 206, headers: {
   'Content-Type': 'application/pdf', 'Accept-Ranges': 'bytes',
   'Content-Range': `bytes ${start}-${end}/${bytes.byteLength}`, 'Content-Length': end - start + 1
  }});
 })());
});
