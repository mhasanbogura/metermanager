/* Meter Manager — offline shell service worker.
   Same-origin GETs are CACHE-FIRST: the precached copy answers at once, so a
   cold start never waits on the wire, and the network copy is fetched in the
   background so the NEXT launch gets it. A URL with no cached copy goes to the
   network (first install, or an asset added after this worker was built).
   Cross-origin requests (fonts, analytics, portal APIs) are left alone. */
const CACHE = 'metermanager-v48';
const ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './js/vendor/firebase-app-compat.js',
  './js/vendor/firebase-auth-compat.js',
  './js/vendor/firebase-database-compat.js',
  './firebase-config.js',
  './fonts/inter-400.woff2',
  './fonts/inter-500.woff2',
  './fonts/inter-600.woff2',
  './fonts/inter-700.woff2',
  './fonts/inter-800.woff2',
  './manifest.webmanifest',
  './icons/icon-electricity.svg',
  './icons/icon-512.png',
  './icons/icon-317.png'
];

self.addEventListener('install', e => {
  /* no-store + a unique query per asset: GitHub Pages caches HTML for about
     ten minutes, so a plain addAll could precache the PREVIOUS index. */
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.all(ASSETS.map(async a => {
      try {
        const fresh = a + (a.indexOf('?') === -1 ? '?' : '&') + 'sw=' + CACHE;
        const res = await fetch(fresh, { cache: 'no-store' });
        if (res && res.ok) await c.put(a, res);
      } catch (err) { /* offline install keeps the old cache */ }
    }))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  /* Background update: always ask the network, store a good answer. */
  const refresh = fetch(req)
    .then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    })
    .catch(() => null);

  e.respondWith(
    /* ignoreSearch so versioned URLs (?v=1015) still hit their precached copy;
       only navigations may fall back to the shell — never a script/style. */
    caches.match(req, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return refresh.then(hit => {
        if (hit) return hit;
        return req.mode === 'navigate' ? caches.match('./index.html') : Response.error();
      });
    })
  );
  e.waitUntil(refresh);
});
