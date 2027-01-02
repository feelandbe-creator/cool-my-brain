// =========================================================================
// GamesOnDevice — Service Worker (PWA 오프라인 실행)
// · 설치 시 HTML 19종 · CSS · JS · 아이콘 · OG 이미지를 모두 미리 캐시합니다.
// · HTML 내비게이션: network-first → 오프라인이면 캐시로 엽니다.
// · CSS·JS·이미지: cache-first + 백그라운드 갱신 (stale-while-revalidate)
// · 교차 출처 요청은 가로채지 않습니다. (외부 요청 없음)
// =========================================================================
'use strict';

const VERSION = '20270102a';
const CACHE_PREFIX = 'minddeck-static-';
const CACHE_NAME = CACHE_PREFIX + VERSION;

const PRECACHE = [
  './',
  'index.html',
  'about.html',
  'credits.html',
  'contact.html',
  'privacy.html',
  'free-cells.html',
  'klondike.html',
  'spider.html',
  'sudoku.html',
  'mine-field.html',
  'mahjong.html',
  'shisensho.html',
  'gomoku.html',
  'pyramid.html',
  'sum-island.html',
  'logic-grid.html',
  'memory.html',
  'daily-puzzle.html',
  'guides.html',
  'manifest.json?v=20270102a',
  'assets/styles.css?v=20270102a',
  'assets/site.js?v=20270102a',
  'assets/games-common.js?v=20270102a',
  'assets/favicon.svg?v=20270102a',
  'assets/apple-touch-icon.png?v=20270102a',
  'js/free-cells.js?v=20270102a',
  'js/klondike.js?v=20270102a',
  'js/spider.js?v=20270102a',
  'js/sudoku.js?v=20270102a',
  'js/mine-field-pool.js?v=20270102a',
  'js/mine-field.js?v=20270102a',
  'js/mahjong.js?v=20270102a',
  'js/shisensho.js?v=20270102a',
  'js/gomoku.js?v=20270102a',
  'js/pyramid.js?v=20270102a',
  'js/sum-island.js?v=20270102a',
  'js/sum-island-puzzles.js?v=20270102a',
  'js/memory.js?v=20270102a',
  'js/logic-grid.js?v=20270102a',
  'js/home.js?v=20270102a',
  'js/daily-puzzle.js?v=20270102a',
  'js/guides.js?v=20270102a',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/og-cover.png',
  'assets/card-back-octagram.svg',
  'assets/card-back-octagram-hanji.svg',
  'assets/card-back-octagram-emerald.svg',
  'assets/card-back-octagram-nightsky.svg',
  'assets/card-back-octagram-gold.svg',
  'assets/favicon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isCacheableSameOrigin(url) {
  return url.origin === self.location.origin;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!isCacheableSameOrigin(url)) return;

  if (req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') !== -1) {
    // HTML: 네트워크 우선, 실패하면 캐시
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then((hit) => hit || caches.match('index.html'))
          .then((hit) => hit || new Response('오프라인 상태입니다. 인터넷 연결 후 다시 시도해 주세요.', {
            status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          })))
    );
    return;
  }

  // 정적 자산: 캐시 우선 + 백그라운드 갱신
  //   20261230f · 요청 주소 그대로(?v=버전 포함) 찾습니다 — 버전이 다른 옛 CSS·JS 가 섞여 나오지 않게.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
