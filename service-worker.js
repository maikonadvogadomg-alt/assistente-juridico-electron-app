// service-worker.js — gerado pelo Mini SK em 02/12/2026, 05:46:03
// Não precisa mexer: ele guarda sozinho o que o app usa.
const PREFIXO = 'sk-assistente-juridico-electron-';
const CACHE = PREFIXO + 'mx5vsnq4';
// Lista feita automaticamente (para funcionar sem internet logo após instalar)
const GUARDAR = [
  "./",
  "./app/404.html",
  "./app/assets/_commonjs-dynamic-modules-TDtrdbi3.js",
  "./app/assets/index-BgWec8kM.js",
  "./app/assets/index-D43Wn5Im.js",
  "./app/assets/index-DyR0HLhG.css",
  "./app/assets/mammoth.browser-CKl07MBh.js",
  "./app/assets/pdf-gh-BrLFn.js",
  "./app/assets/pdf.worker-BgryrOlp.mjs",
  "./app/assets/tiptap-C0-As83Z.js",
  "./app/assets/ui-oIe3ZHB5.js",
  "./app/assets/vendor-B26YdgYl.js",
  "./app/auditoria.html",
  "./app/favicon.ico",
  "./app/favicon.svg",
  "./app/icon-192.png",
  "./app/icon-512.png",
  "./app/icon.svg",
  "./app/icons/apple-touch-icon.png",
  "./app/icons/icon-16.png",
  "./app/icons/icon-32.png",
  "./app/icons/icon-48.png",
  "./app/icons/icon-72.png",
  "./app/icons/icon-96.png",
  "./app/icons/icon-128.png",
  "./app/icons/icon-144.png",
  "./app/icons/icon-152.png",
  "./app/icons/icon-180.png",
  "./app/icons/icon-192.png",
  "./app/icons/icon-384.png",
  "./app/icons/icon-512.png",
  "./app/icons/icon.svg",
  "./app/icons/maskable-192.png",
  "./app/icons/maskable-512.png",
  "./app/icons/maskable.svg",
  "./app/index.html",
  "./app/manifest.json",
  "./app/manifest.webmanifest",
  "./app/opengraph.jpg",
  "./app/service-worker.js",
  "./app/sw.js",
  "./favicon.ico",
  "./icons/apple-touch-icon.png",
  "./icons/icon-16.png",
  "./icons/icon-32.png",
  "./icons/icon-48.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./icons/maskable.svg",
  "./index.html",
  "./main.js",
  "./manifest.json",
  "./package.json",
  "./preload.js",
  "./README-ELECTRON.md"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(GUARDAR.map((u) => c.add(u).catch(() => null)))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Primeiro a internet (sempre a versão nova); sem internet, a cópia guardada.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      // Igual ao Workbox da Replit: página que não existe (rota do app) abre o index
      if (res.status === 404 && req.mode === 'navigate') return caches.match('./').then((r) => r || fetch('./'));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
