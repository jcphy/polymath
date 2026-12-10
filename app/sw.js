// App 外殼先用快取（離線可開），內容與發布清單先走網路、失敗才用快取。
const VERSION = 'polymath-v2';
const SHELL = [
  './', './index.html', './style.css', './manifest.webmanifest', './icon.svg',
  './js/app.js', './js/config.js', './js/content.js', './js/grader.js',
  './js/scheduler.js', './js/store.js', './js/icons.js', './js/llm.js', './demo/cards.json',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const isShell = url.pathname.startsWith(new URL('./', location).pathname) && !url.pathname.endsWith('.md');
  if (isShell) {
    // 先給快取（快、可離線），同時在背景更新，下次打開就是新版
    const fresh = fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => null);
    e.respondWith(caches.match(e.request).then((hit) => hit || fresh.then((r) => r || Response.error())));
  } else {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          if (res.ok) caches.open(VERSION).then((c) => c.put(e.request, copy));
          return res;
        })
        .catch(() => caches.match(e.request))
    );
  }
});
