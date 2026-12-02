// Ana ekran sürümü: uygulamanın bütün dosyaları ilk açılışta saklanır, sonra internet gerekmez.
const CACHE = 'sorunlar-' + "6fd4a217a6c2";
const FILES = ["./","./tema.js","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png","./assets/barlow-600-D1n3ARKR.ttf","./assets/barlow-condensed-latin-600-normal-DepVgxBB.woff2","./assets/barlow-condensed-latin-ext-600-normal-18ESti3H.woff2","./assets/ibm-plex-mono-latin-500-normal-DSY6xOcd.woff2","./assets/ibm-plex-sans-latin-400-normal-CDDApCn2.woff2","./assets/ibm-plex-sans-latin-500-normal-6ng42L7E.woff2","./assets/ibm-plex-sans-latin-600-normal-CuJfVYMP.woff2","./assets/ibm-plex-sans-latin-ext-400-normal-C5H60-Va.woff2","./assets/ibm-plex-sans-latin-ext-500-normal-DakdToA3.woff2","./assets/ibm-plex-sans-latin-ext-600-normal-DOrvGEcy.woff2","./assets/index-BQDmJeHm.css","./assets/index-Co7Tow92.js","./assets/plex-400-CNdTOulR.ttf","./assets/plex-600-DoNkeDaU.ttf","./assets/rapor-B6UDEmxZ.js"];

// skipWaiting yok: yeni sürüm, uygulama kapanıp yeniden açılınca devreye girer; açık ekranın dosyaları değişmez.
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('sorunlar-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // ignoreVary: bazı sunucular 'Vary: Origin' gönderir; modül istekleri o başlıkla geldiği için eşleşmezdi.
  // Önce depo: ağ olsa da olmasa da aynı hızda açılır. Yeni sürüm arka planda kurulur.
  e.respondWith(
    caches.open(CACHE).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true, ignoreVary: true })).then((hit) => hit || fetch(e.request)),
  );
});
