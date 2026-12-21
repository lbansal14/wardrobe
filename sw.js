// Offline support: always try the network first (so updates show up), fall back to the cached copy.
// Your wardrobe data is in IndexedDB, not here. This only caches the app's own files.
const CACHE = 'wardrobe-20261221-165259';
// The optional detection model (downloaded once, only if you allow it) is kept here so it works offline.
const MODELS = 'wardrobe-models';
const isModel = url => url.startsWith('https://cdn.jsdelivr.net/npm/@mediapipe/') || url.startsWith('https://storage.googleapis.com/mediapipe-models/');
const SHELL = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== MODELS).map(k => caches.delete(k))))
      .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (isModel(req.url)) { e.respondWith(cacheFirst(req)); return; }
  if (new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(networkFirst(req));
});

function networkFirst(req) {
  return new Promise(resolve => {
    let settled = false;
    const fromCache = async () => (await caches.match(req, { ignoreSearch: true })) ||
      (req.mode === 'navigate' ? await caches.match('index.html') : undefined);
    const timer = setTimeout(async () => {
      const cached = await fromCache();
      if (cached && !settled) { settled = true; resolve(cached); }
    }, 2500);
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      if (!settled) { settled = true; clearTimeout(timer); resolve(res); }
    }).catch(async () => {
      clearTimeout(timer);
      if (!settled) { settled = true; resolve((await fromCache()) || Response.error()); }
    });
  });
}

async function cacheFirst(req) {
  const cache = await caches.open(MODELS);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}
