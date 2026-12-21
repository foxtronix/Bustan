// Keeps the app working offline. Change VERSION whenever you change any file, so phones get the new copy.
const VERSION = 'bustan-oman-v7';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];
const PICS = ["pics/acerola.webp", "pics/almond.webp", "pics/aloe.webp", "pics/apple.webp", "pics/avocado.webp", "pics/banana.webp", "pics/basil.webp", "pics/beet.webp", "pics/bittergourd.webp", "pics/blanketflower.webp", "pics/bottlegourd.webp", "pics/broadbean.webp", "pics/cabbage.webp", "pics/carob.webp", "pics/carrot.webp", "pics/cassava.webp", "pics/cauliflower.webp", "pics/chard.webp", "pics/chayote.webp", "pics/chili.webp", "pics/coconut.webp", "pics/coffee.webp", "pics/coriander.webp", "pics/corn.webp", "pics/cowpea.webp", "pics/cucumber.webp", "pics/curryleaf.webp", "pics/date.webp", "pics/dill.webp", "pics/dragonfruit.webp", "pics/eggplant.webp", "pics/epazote.webp", "pics/fenugreek.webp", "pics/fig.webp", "pics/frangipani.webp", "pics/garlic.webp", "pics/ghaf.webp", "pics/grape.webp", "pics/greenbean.webp", "pics/guava.webp", "pics/jalapeno.webp", "pics/jamun.webp", "pics/jicama.webp", "pics/jujube.webp", "pics/kangkong.webp", "pics/leek.webp", "pics/lettuce.webp", "pics/lime.webp", "pics/luffa.webp", "pics/malabar.webp", "pics/mango.webp", "pics/marigold.webp", "pics/melon.webp", "pics/mint.webp", "pics/molokhia.webp", "pics/moringa.webp", "pics/mulberry.webp", "pics/nzspinach.webp", "pics/okra.webp", "pics/olive.webp", "pics/onion.webp", "pics/orange.webp", "pics/papaya.webp", "pics/parsley.webp", "pics/peach.webp", "pics/peanut.webp", "pics/pear.webp", "pics/peas.webp", "pics/pecan.webp", "pics/pepper.webp", "pics/pigeonpea.webp", "pics/pomegranate.webp", "pics/potato.webp", "pics/pricklypear.webp", "pics/pumpkin.webp", "pics/radish.webp", "pics/rocket.webp", "pics/rose.webp", "pics/roselle.webp", "pics/rosemary.webp", "pics/sapodilla.webp", "pics/sesame.webp", "pics/sidr.webp", "pics/sorghum.webp", "pics/spinach.webp", "pics/starfruit.webp", "pics/sugarapple.webp", "pics/sugarcane.webp", "pics/sunchoke.webp", "pics/sweetpotato.webp", "pics/tamarind.webp", "pics/taro.webp", "pics/tithonia.webp", "pics/tomato.webp", "pics/tulsi.webp", "pics/vinca.webp", "pics/walnut.webp", "pics/watermelon.webp", "pics/yardlong.webp", "pics/zinnia.webp"];

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's own old copy. A missing picture must not stop the app from installing.
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))
    .then(() => Promise.allSettled(PICS.map(u => c.add(u))))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Save a copy of an answer. The copy is taken at once, before the page reads the answer.
const keep = (e, key, r) => { const copy = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put(key, copy))); return r; };

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') {            // the page: newest first, saved copy when offline
    e.respondWith(fetch(req).then(r => r.ok ? keep(e, 'index.html', r) : r).catch(() => caches.match('index.html')));
  } else if (url.origin === location.origin || /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.host)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => r.ok || r.type === 'opaque' ? keep(e, req, r) : r)));
  }
});
