/* 🎈 פינת כיף — silly mini-games for study breaks. Not study content, never counted in the game stats. Global: FUN

   A game lives in js/fun/<id>.js and calls
     FUN.register({ id, icon, title, tagline, like, order, mount(stage, api) })
   mount() builds the game inside `stage`. Everything it starts (timers, animation loops, listeners on
   document/window) MUST go through the api.* helpers, so it is all stopped automatically when she leaves the page. */
(function () {
  'use strict';
  const h = U.h;
  const P = (App.pages = App.pages || {});
  const FUN = (window.FUN = { games: [] });
  let running = null;

  FUN.register = function (g) {
    if (!g || !g.id || typeof g.mount !== 'function') throw new Error('FUN.register: bad game');
    FUN.games = FUN.games.filter(x => x.id !== g.id).concat([g]).sort((a, b) => (a.order || 99) - (b.order || 99));
  };

  // one <style> per game, injected once (keeps every game self-contained in its own file)
  FUN.css = function (id, css) {
    if (document.getElementById('fun-css-' + id)) return;
    const st = document.createElement('style');
    st.id = 'fun-css-' + id;
    st.textContent = css;
    document.head.appendChild(st);
  };

  /* ---------- tiny synthesized sounds (WebAudio, no files) ----------
     Sounds play only while she is actually playing: every note (also ones already scheduled) is cut at once when
     she leaves the game, mutes, or switches tab/window, and no new sound starts after IDLE_MS without any input. */
  let actx = null;
  const live = new Set();          // notes still playing or scheduled: { osc, g }
  const IDLE_MS = 25000;
  let lastInput = 0;
  const markInput = function () { lastInput = performance.now(); };
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (ev) { document.addEventListener(ev, markInput, { capture: true, passive: true }); });
  const Sound = (FUN.sound = {
    get on() { return Store.get('fun-sound', true) !== false; },
    set on(v) { Store.set('fun-sound', !!v); if (!v) Sound.hush(); },
    // may a new sound start right now?
    allowed: function () {
      if (!Sound.on || document.hidden) return false;
      if (document.hasFocus && !document.hasFocus()) return false;
      return performance.now() - lastInput < IDLE_MS;
    },
    // cut every note that is playing or scheduled, immediately
    hush: function () {
      live.forEach(function (n) {
        try { n.g.gain.cancelScheduledValues(0); n.g.disconnect(); } catch (e) { /* ignore */ }
        try { n.osc.stop(); } catch (e) { /* already stopped */ }
      });
      live.clear();
    },
    markInput: markInput,
    ctx: function () {
      if (actx) return actx;
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      try { actx = new C(); } catch (e) { actx = null; }
      return actx;
    },
    // beep(freq Hz, ms, {type:'sine'|'square'|'triangle'|'sawtooth', vol:0..1, slide:endFreq, delay:ms})
    beep: function (freq, ms, o) {
      if (!Sound.allowed()) return;
      o = o || {};
      const c = Sound.ctx();
      if (!c) return;
      try {
        // never queue a note on a sleeping context (before her first click): it would burst out later with all the others
        if (c.state !== 'running') { if (c.state === 'suspended') c.resume(); return; }
        const t0 = c.currentTime + (o.delay || 0) / 1000, t1 = t0 + (ms || 120) / 1000;
        const osc = c.createOscillator(), g = c.createGain();
        osc.type = o.type || 'sine';
        osc.frequency.setValueAtTime(freq, t0);
        if (o.slide) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.slide), t1);
        const v = Math.min(0.3, o.vol == null ? 0.07 : o.vol);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(v, t0 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t1);
        osc.connect(g); g.connect(c.destination);
        const note = { osc: osc, g: g };
        live.add(note);
        osc.onended = function () { live.delete(note); try { g.disconnect(); } catch (e) { /* ignore */ } };
        osc.start(t0); osc.stop(t1 + 0.02);
      } catch (e) { /* audio is optional */ }
    },
    // seq([[freq, ms], [freq, ms, {opts}], ...]) — notes one after another
    seq: function (notes, o) {
      let at = 0;
      (notes || []).forEach(function (n) {
        Sound.beep(n[0], n[1], Object.assign({}, o || {}, n[2] || {}, { delay: at }));
        at += n[1] + ((n[2] && n[2].gap) || 30);
      });
    },
  });

  /* ---------- records & saves (localStorage via Store) ---------- */
  FUN.best = id => (Store.get('fun-best', {}) || {})[id] || 0;
  FUN.setBest = function (id, score) {
    const b = Store.get('fun-best', {}) || {};
    if (!b[id] || score > b[id]) { b[id] = score; Store.set('fun-best', b); return true; }
    return false;
  };
  FUN.load = (id, def) => { const v = Store.get('fun-save:' + id, null); return v == null ? def : v; };
  FUN.save = (id, v) => Store.set('fun-save:' + id, v);

  // a rare Shachar moment: true with probability p, at most once per game per browser session
  FUN.loveChance = function (id, p) {
    try {
      const k = 'leeor-fun-love-' + id;
      if (sessionStorage.getItem(k)) return false;
      if (Math.random() < p) { sessionStorage.setItem(k, '1'); return true; }
    } catch (e) { /* ignore */ }
    return false;
  };

  // Hebrew-friendly big numbers: 1,234 · 12.3 אלף · 4.5 מיליון · 7.8 מיליארד
  FUN.num = function (x) {
    x = Math.floor(x || 0);
    if (x < 10000) return x.toLocaleString('en-US');
    const units = [[1e12, 'טריליון'], [1e9, 'מיליארד'], [1e6, 'מיליון'], [1e3, 'אלף']];
    for (const u of units) if (x >= u[0]) return (x / u[0]).toFixed(x / u[0] < 100 ? 1 : 0).replace(/\.0$/, '') + ' ' + u[1];
    return String(x);
  };

  /* ---------- per-game api (auto cleanup) ---------- */
  function makeApi(g, stage) {
    const cleanups = new Set();   // pending timers / loops / listeners; fired timeouts remove themselves
    let alive = true;
    const api = {
      id: g.id,
      stage: stage,
      rng: U.rng(U.newSeed()),
      get alive() { return alive; },
      reducedMotion: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches),
      onCleanup: fn => { cleanups.add(fn); },
      // runs when the game stops, when the page is closed and when the tab goes to the background:
      // a place to save progress (a record reached mid-round) without any ceremony
      onLeave: function (fn) {
        const hid = function () { if (document.hidden) fn(); };
        window.addEventListener('pagehide', fn);
        document.addEventListener('visibilitychange', hid);
        cleanups.add(function () {
          window.removeEventListener('pagehide', fn);
          document.removeEventListener('visibilitychange', hid);
          fn();
        });
      },
      timeout: function (fn, ms) {
        const t = setTimeout(function () { cleanups.delete(cancel); if (alive) fn(); }, ms);
        const cancel = () => clearTimeout(t);
        cleanups.add(cancel);
        return t;
      },
      interval: function (fn, ms) { const t = setInterval(function () { if (alive) fn(); }, ms); cleanups.add(() => clearInterval(t)); return t; },
      // animation loop: fn(dtSeconds, nowMs); return false to stop. dt is capped (tab switches don't teleport anything).
      raf: function (fn) {
        let id = 0, last = performance.now(), stopped = false;
        const step = function (now) {
          if (!alive || stopped) return;
          const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
          last = now;
          if (fn(dt, now) === false) { stopped = true; cleanups.delete(stop); return; }
          id = requestAnimationFrame(step);
        };
        id = requestAnimationFrame(step);
        const stop = function () { stopped = true; cancelAnimationFrame(id); cleanups.delete(stop); };
        cleanups.add(stop);
        return stop;
      },
      on: function (target, ev, fn, opts) { target.addEventListener(ev, fn, opts); cleanups.add(() => target.removeEventListener(ev, fn, opts)); },
      // size a canvas for crisp drawing on any screen; returns its 2D context scaled to CSS pixels
      fit: function (canvas, cssW, cssH) {
        const dpr = Math.min(3, window.devicePixelRatio || 1);
        canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
        canvas.style.width = cssW + 'px'; canvas.style.height = cssH + 'px';
        const ctx = canvas.getContext('2d');
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return ctx;
      },
      // the game's own handle on the sounds: silent for good once the game is stopped
      sound: {
        get on() { return Sound.on; },
        set on(v) { Sound.on = v; },
        beep: function (f, ms, o) { if (alive) Sound.beep(f, ms, o); },
        seq: function (notes, o) { if (alive) Sound.seq(notes, o); },
        hush: Sound.hush,
      },
      best: () => FUN.best(g.id),
      setBest: s => FUN.setBest(g.id, s),
      load: def => FUN.load(g.id, def),
      save: v => FUN.save(g.id, v),
      love: p => FUN.loveChance(g.id, p),
      toast: (m, ms) => App.toast(m, ms),
      confetti: (e, n) => App.confetti(e, n),
      num: FUN.num,
    };
    return {
      api: api,
      stop: function () {
        alive = false;
        const fns = Array.from(cleanups).reverse();
        cleanups.clear();
        fns.forEach(function (f) { try { f(); } catch (e) { /* ignore */ } });
      },
    };
  }
  FUN.stop = function () { Sound.hush(); if (running) { const r = running; running = null; r.stop(); } };
  // registered before the router's listener (this file loads before main.js), so a game stops before the next page renders
  window.addEventListener('hashchange', FUN.stop);
  document.addEventListener('visibilitychange', function () { if (document.hidden) Sound.hush(); });
  window.addEventListener('blur', function () { Sound.hush(); });
  window.addEventListener('pagehide', function () { Sound.hush(); });

  /* ---------- pages ---------- */
  P.funHub = function () {
    FUN.stop();
    const head = App.pageHead('🎈 פינת כיף', 'משחקים מטופשים לגמרי להפסקה בין פרק לפרק. לא נכנסים לסטטיסטיקה ולא חייבים ללמוד מהם כלום (אבל אולי בכל זאת קצת 😉).');
    const cards = h('div.grid.cols-3', FUN.games.map(g => h('a.card.link.fun-card', { href: '#/fun/' + g.id },
      h('div.fun-ico', null, g.icon),
      h('h3', null, g.title),
      h('div.sum', null, g.tagline),
      h('div.fun-meta', g.like ? h('span.fun-like', null, '🎮 ' + g.like) : null, FUN.best(g.id) ? h('span.fun-best', null, '🏆 שיא ', h('bdi', null, FUN.num(FUN.best(g.id)))) : null))));
    App.render('פינת כיף', head, FUN.games.length ? cards : h('div.empty', null, 'עוד רגע יהיו פה משחקים 🙂'));
  };

  P.fun = function (id) {
    FUN.stop();
    const g = FUN.games.find(x => x.id === id);
    if (!g) return P.funHub();
    const stage = h('div.fun-stage');
    const snd = h('button.btn.small.ghost.fun-sound', { title: 'צלילים', 'aria-label': 'הפעלה או השתקה של צלילים' }, Sound.on ? '🔊' : '🔇');
    snd.addEventListener('click', function () { Sound.on = !Sound.on; snd.textContent = Sound.on ? '🔊' : '🔇'; if (Sound.on) Sound.beep(880, 80); });
    const top = h('div.game-top', h('a.btn.small.ghost', { href: '#/fun' }, '→ לפינת כיף'), h('h2', { style: { margin: 0 } }, g.icon + ' ' + g.title), h('span.spacer'), snd);
    App.render(g.title, top, stage);
    const run = makeApi(g, stage);
    running = run;
    markInput();   // she just clicked her way here
    try { g.mount(stage, run.api); } catch (e) {
      if (window.console) console.error(e);
      stage.appendChild(h('div.empty', null, 'אופס, משהו השתבש במשחק 🙈 נסי לרענן את הדף.'));
    }
  };
})();
