/* Routes, header monitor, footer, start. */
(function () {
  'use strict';
  const h = U.h;
  const P = App.pages;

  Router.on('/', () => P.home());
  Router.on('/basics', () => P.basicsIndex());
  Router.on('/basics/:id', p => P.lesson(p.id));
  ['conditions', 'treatments', 'medications', 'tests'].forEach(function (col) {
    Router.on('/' + col, (p, q) => P.collection(col, q));
    Router.on('/' + col + '/:id', p => P.entity(col, p.id));
  });
  Router.on('/game', () => P.gameHub());
  Router.on('/game/:mode', (p, q) => P.game(p.mode, q));
  Router.on('/fun', () => P.funHub());
  Router.on('/fun/:id', p => P.fun(p.id));
  Router.on('/flashcards', () => P.flashcards());
  Router.on('/flashcards/:id', p => P.flashcards(p.id));
  Router.on('/search', (p, q) => P.search(q));
  Router.on('/about', () => P.about());
  Router.notFound = () => P.notFound();

  // header monitor: a small green "bedside monitor" line that scrolls forever
  function buildMonitor() {
    const mon = document.getElementById('monitor');
    if (!mon) return;
    const seed = 20251201;
    const spec = ECG.make('nsr', seed, { duration: 4, noise: 0 });
    const row = h('div.ecg-strip', { style: { display: 'flex' } });
    for (let i = 0; i < 2; i++) row.appendChild(ECG.strip(spec, { pxPerMm: 1.9, heightMm: 24, calibration: false, showLead: false, theme: 'monitor', stroke: 0.45 }));
    mon.appendChild(h('span.hr', null, '♥ ' + spec.truth.rate));
    mon.appendChild(row);
  }

  document.getElementById('brandLogo').addEventListener('click', function (ev) {
    ev.preventDefault();
    ev.stopPropagation();
    if (window.Easter) Easter.logoTap();
  });
  buildMonitor();
  Router.start();
})();
