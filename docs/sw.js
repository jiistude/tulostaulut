// Offline-tuki: sivut tallentuvat laitteelle ensimmäisellä käynnillä.
// Tallennettu versio näytetään heti, ja uusi versio haetaan taustalla
// (näkyy seuraavalla avauskerralla). Nosta versiota, kun tiedostoja lisätään.
const V = 'tulostaulut-v11';
const CORE = [
  './', './turnaus/', './sarjapelit/', './ohje/',
  './manifest.webmanifest', './turnaus/manifest.webmanifest', './sarjapelit/manifest.webmanifest',
  './ikoni-192.png', './ikoni-512.png', './apple-touch-icon.png', './logo.png'
];
const FONTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.origin !== location.origin && !FONTS.includes(url.hostname)) return;

  e.respondWith((async () => {
    const cache = await caches.open(V);
    let hit = await cache.match(req, { ignoreSearch: true });
    // /turnaus ilman kauttaviivaa -> /turnaus/
    if (!hit && req.mode === 'navigate' && !url.pathname.endsWith('/')) {
      hit = await cache.match(new URL(url.pathname + '/', url), { ignoreSearch: true });
    }
    const net = fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') cache.put(req, r.clone());
      return r;
    }).catch(() => hit || Response.error());
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })());
});
