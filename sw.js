/* Novatex Spago Pocket – service worker */
const V = 'spago-v4-2026-12-18';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './vid/home.jpg', './vid/costo.jpg', './vid/titolo.jpg', './vid/campo.jpg', './vid/gamma.jpg'];
const IMGS = ["img/c_tw_lsbextra.webp", "img/c_tw_lsblong.webp", "img/c_tw_lsbpower.webp", "img/c_tw_lsbprime.webp", "img/c_tw_power.webp", "img/c_tw_prime1500.webp", "img/c_tw_prime1800.webp", "img/c_tw_ultimate.webp", "img/e_orb.webp", "img/f_baler.webp", "img/f_cover.webp", "img/f_netmacro.webp", "img/f_sunset.webp", "img/f_windrows.webp", "img/fm_storm.webp", "img/tw_dusk.webp", "img/tw_field.webp", "img/tw_field2.webp", "img/tw_lsbfield.webp", "img/tw_powerpair.webp", "img/tw_red.webp", "img/tw_spool.webp", "img/tw_stack.webp", "img/tw_stackblue.webp", "img/tw_sunset.webp"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(CORE).then(() => Promise.allSettled(IMGS.map(u => c.add(u)))))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) { /* font Google: prima la cache */
    if (/fonts\.(googleapis|gstatic)\.com/.test(u.host)) e.respondWith(caches.open(V).then(c => c.match(r).then(m => m || fetch(r).then(res => { c.put(r, res.clone()); return res; }))));
    return;
  }
  if (r.headers.has('range') || /\.mp4$/.test(u.pathname)) return; /* i video grandi li gestisce il browser */
  if (r.mode === 'navigate' || /\/(index\.html)?$/.test(u.pathname)) { /* pagina: prima la rete, così gli aggiornamenti arrivano subito */
    e.respondWith(fetch(r).then(res => { caches.open(V).then(c => c.put('./index.html', res.clone())); return res; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => { if (res.ok) { const cl = res.clone(); caches.open(V).then(c => c.put(r, cl)); } return res; })));
});
