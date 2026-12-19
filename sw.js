/* Offline support: show the cached copy at once, and refresh the cache in the background. */
const CACHE = 'mimmi-v1';
const CORE = ['./', 'index.html', 'css/app.css', 'js/program.js', 'js/figure.js', 'js/app.js', 'js/body3d.js', 'manifest.webmanifest',
  'fonts/atkinson-hyperlegible-latin-400-normal.woff2', 'fonts/atkinson-hyperlegible-latin-700-normal.woff2',
  'img/body-front.webp', 'img/body-back.webp', 'img/hit-front.png', 'img/hit-back.png',
  'vendor/three.module.min.js', 'vendor/addons/loaders/GLTFLoader.js', 'vendor/addons/utils/BufferGeometryUtils.js', 'models/body.gltf.json',
  'icons/icon-192.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.headers.has('range')) return; // let videos stream normally
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res.ok && !r.url.endsWith('.mp4')) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
