// LettresPrépa Major — Service Worker PWA (cache hors-ligne complet)
const CACHE_NAME = 'lettresprepa-major-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './src/styles.css',
  './src/engine/french_engine.js',
  './src/data/course.js',
  './src/data/works_summaries.js',
  './src/data/analyses.js',
  './src/data/culture_books.js',
  './src/data/french_toolkit.js',
  './src/data/major_fiches.js',
  './src/data/resumes.js',
  './src/data/concours.js',
  './src/data/parcours_part1.js',
  './src/data/parcours_part2.js',
  './src/data/parcours_part3.js',
  './src/data/parcours_part4.js',
  './src/data/parcours_part5.js',
  './src/data/parcours_part6.js',
  './src/ui/lesson_player.js',
  './src/ui/resume_lab.js',
  './src/ui/analyse_lab.js',
  './src/ui/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.status === 200) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return resp;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('./index.html')))
  );
});
