// Network first, so a content update shows up as soon as you're online.
// Falls back to the saved copy at venues with no signal.
const CACHE = 'cite-it-v3';
const FILES = ['./', 'index.html', 'app/style.css', 'app/engine.js', 'app/art.js', 'app/config.js', 'app/account.js', 'app/ui.js',
  'content/rules.js', 'content/course.js', 'content/cases.js', 'fonts/archivo.woff2', 'icon.svg', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cite-it-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const timeout = new Promise((_, no) => setTimeout(no, 3000));
  const net = fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  });
  net.catch(() => {});
  e.respondWith(Promise.race([net, timeout]).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || net)));
});
