// 讓網站可以安裝到主畫面。網頁本身每次都先抓最新版（沒網路才用快取），所以網站更新後 App 也會跟著更新。
// 即時資料（TDX）和地圖圖磚不快取。
const CACHE = 'taipei-transit-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js', 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) { // 網頁本身：先抓網路，失敗才用快取
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
  } else if (u.hostname === 'unpkg.com') { // 地圖程式庫：版本固定，先用快取
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  }
});
