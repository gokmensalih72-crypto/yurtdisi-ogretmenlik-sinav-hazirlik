// Offline-first Service Worker for Yurt Dışı Öğretmenlik 2027 PWA

const CACHE_NAME = 'yd-ogretmenlik-2027-v3';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.ico',
  './favicon.svg',
  './icons/icon-192.png',
  './icons/icon-192-maskable.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  './css/tokens.css',
  './css/base.css',
  './css/components.css',
  './js/app.js',
  './js/state/store.js',
  './js/utils/icons.js',
  './js/utils/scoring.js',
  './js/data/examMeta.js',
  './js/data/questionsTurkce.js',
  './js/data/questionsTurkceExtra1.js',
  './js/data/questionsTurkceExtra2.js',
  './js/data/questionsTarihCog.js',
  './js/data/questionsTarihCogExtra1.js',
  './js/data/questionsTarihCogExtra2.js',
  './js/data/questionsEgitim.js',
  './js/data/questionsEgitimExtra1.js',
  './js/data/questionsEgitimExtra2.js',
  './js/data/questionsMevzuat.js',
  './js/data/questionsMevzuatExtra.js',
  './js/data/notesTurkce.js',
  './js/data/notesTarihCog.js',
  './js/data/notesEgitim.js',
  './js/data/notesMevzuat.js',
  './js/data/flashcards.js',
  './js/data/studyNotes.js',
  './js/data/interviewData.js',
  './js/views/homeView.js',
  './js/views/examView.js',
  './js/views/practiceView.js',
  './js/views/flashcardsView.js',
  './js/views/notesView.js',
  './js/views/interviewView.js',
  './js/views/toolsView.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    }),
  );
});
