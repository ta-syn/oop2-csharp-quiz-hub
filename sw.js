/* ============================================================
   OOP2 C# Quiz Prep Hub — Offline-Ready Service Worker (PWA)
   Network-first with Cache fallback so updates land immediately
   while keeping the full platform usable offline.
   ============================================================ */

const CACHE_NAME = 'oop2-csharp-hub-v2';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/pages/learn.html',
  '/pages/mcq.html',
  '/pages/code-writing.html',
  '/pages/output-tracing.html',
  '/pages/error-tracing.html',
  '/pages/mock-exam.html',
  '/pages/revision.html',
  '/css/style.css',
  '/css/components.css',
  '/css/dashboard.css',
  '/css/learning.css',
  '/css/practice.css',
  '/js/progress.js',
  '/js/theme.js',
  '/js/language.js',
  '/js/highlighter.js',
  '/js/navigation.js',
  '/js/app.js',
  '/js/lessons.js',
  '/js/mcq.js',
  '/js/code-writing.js',
  '/js/output-tracing.js',
  '/js/error-tracing.js',
  '/js/mock-exam.js',
  '/js/revision.js',
  '/data/lessons-data.js',
  '/data/mcq-data.js',
  '/data/code-writing-data.js',
  '/data/output-tracing-data.js',
  '/data/error-tracing-data.js',
  '/data/revision-data.js',
  '/assets/logo.png',
  '/assets/favicon.svg',
  '/favicon.ico',
  '/site.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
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
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match('/index.html')))
  );
});
