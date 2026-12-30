// Сайт работает без интернета: сначала сеть, а если её нет, то сохранённая копия.
// no-cache и reload: браузер сам может держать старый файл и не спрашивать сервер, тогда обновление не видно.
const CACHE = 'paragraf-11';
const FONTS = ['cormorant-garamond-cyrillic-500-normal', 'cormorant-garamond-latin-500-normal',
  'manrope-cyrillic-400-normal', 'manrope-cyrillic-500-normal', 'manrope-cyrillic-600-normal', 'manrope-cyrillic-700-normal',
  'manrope-latin-400-normal', 'manrope-latin-500-normal', 'manrope-latin-600-normal', 'manrope-latin-700-normal'];
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'css/doors.css', 'js/app.js', 'js/engine.js', 'js/stats.js', 'js/stats-view.js', 'js/vidy-view.js', 'js/ekzamen-view.js',
  'js/doors.js', 'js/doors-art.js', 'js/doors-moves.js', 'js/doors-scenes.js', 'js/doors-scenes-2.js', 'js/doors-scenes-3.js', 'js/doors-scenes-4.js', 'js/doors-scenes-5.js', 'js/stage.js', 'js/timer.js', 'js/sound.js',
  'data/subjects.js', 'data/kit.js', 'data/ugolovnoe-1.js', 'data/ugolovnoe-2.js', 'data/ugolovnoe-3.js', 'data/ugolovnoe-4.js', 'data/ugolovnoe-5.js', 'data/primery.js', 'data/doslovno.js', 'data/vidy.js', 'data/ekzamen.js',
  'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', ...FONTS.map((f) => `fonts/${f}.woff2`)];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('paragraf-') && x !== CACHE).map((x) => caches.delete(x))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then((r) => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))),
  );
});
