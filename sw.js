/* FORM. app shell cache. Atualize a versão ao publicar uma nova combinação de recursos. */
const CACHE_NAME = 'form-offline-v1';
const APP_SHELL = [
    './', 'index.html', 'style.css', 'script.js', 'manifest.json',
    'img/favicon/favicon.svg', 'img/favicon/apple-touch-icon.png',
    'img/favicon/icon-192.png', 'img/favicon/icon-512.png', 'img/favicon/icon-maskable-512.png'
];
const PHOTOS = [
    'img/cardio/bicicleta-01.jpg', 'img/cardio/bicicleta-02.jpg', 'img/cardio/bicicleta-03.jpg', 'img/cardio/bicicleta-04.jpg', 'img/cardio/bicicleta-05.jpg',
    'img/conclusao/treino-concluido-01.jpg', 'img/conclusao/treino-concluido-02.jpg',
    'img/core/abdominal-russo-01.jpg', 'img/core/abdominal-russo-02.jpg', 'img/core/abdominal-supra-02.jpg', 'img/core/abdominal-supra-03.jpg', 'img/core/capa-abdomen-01.jpg', 'img/core/capa-abdomen-02.jpg', 'img/core/prancha-01.jpg', 'img/core/prancha-02.jpg',
    'img/legs/afundo-01.jpg', 'img/legs/afundo-02.jpg', 'img/legs/agachamento-01.jpg', 'img/legs/agachamento-02.jpg', 'img/legs/panturrilha-01.jpg', 'img/legs/panturrilha-02.jpg',
    'img/pull/capa-pull-01.jpg', 'img/pull/capa-pull-02.jpg', 'img/pull/costas-barra-02.jpg', 'img/pull/costas-barra-03.jpg', 'img/pull/encolhimento-barra-01.jpg', 'img/pull/encolhimento-barra-02.jpg', 'img/pull/pullover-solo-01.jpg', 'img/pull/pullover-solo-02.jpg', 'img/pull/remada-unilateral-01.webp', 'img/pull/rosca-alternada-02.jpg', 'img/pull/rosca-alternada-03.jpg', 'img/pull/rosca-direta-barra-01.jpg', 'img/pull/rosca-direta-barra-02.jpg', 'img/pull/rosca-inversa-01.jpg', 'img/pull/rosca-inversa-02.jpg',
    'img/push/capa-push-01.jpg', 'img/push/capa-push-02.jpg', 'img/push/desenvolvimento-halteres-01.jpg', 'img/push/desenvolvimento-halteres-02.jpg', 'img/push/elevacao-lateral-frontal-02.jpg', 'img/push/elevacao-lateral-frontal-03.jpg', 'img/push/elevacao-lateral-frontal-04.jpg', 'img/push/elevacao-lateral-frontal-05.jpg', 'img/push/flexao-diamante-01.jpg', 'img/push/flexao-diamante-02.jpg', 'img/push/flexao-tradicional-01.jpg', 'img/push/flexao-tradicional-02.jpg', 'img/push/triceps-coice-01.jpg', 'img/push/triceps-coice-02.jpg', 'img/push/triceps-frances-02.jpg', 'img/push/triceps-frances-03.jpg',
    'img/recovery/descanso-01.jpg', 'img/recovery/descanso-02.jpg'
];
const PRECACHE = [...APP_SHELL, ...PHOTOS];

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        await cache.addAll(PRECACHE);
    })());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter(key => key.startsWith('form-offline-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    })());
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    const scopePath = new URL(self.registration.scope).pathname;
    if (url.origin !== self.location.origin || !url.pathname.startsWith(scopePath)) return;

    if (request.mode === 'navigate') {
        event.respondWith(fetch(request).catch(() => caches.match('./').then(response => response || caches.match('index.html'))));
        return;
    }

    event.respondWith(caches.match(request).then(cached => {
        if (cached) return cached;
        return fetch(request).then(response => {
            if (!response || !response.ok) return response;
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
            return response;
        });
    }));
});
