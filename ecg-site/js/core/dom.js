/* Core helpers: DOM builder, rich text with bidi safety, seeded RNG, small utils.
   Classic script (no modules) so the site works from file:// on Windows. Global: U */
(function () {
  'use strict';
  const U = (window.U = window.U || {});

  /* ---------- DOM ---------- */
  // h('div.card#main', {onclick: fn, dir: 'ltr', html: '<b>x</b>'}, child, 'text', [more])
  U.h = function (sel, attrs, ...kids) {
    let tag = 'div', id = null;
    const classes = [];
    String(sel).replace(/([.#]?)([^.#]+)/g, function (_, p, name) {
      if (p === '.') classes.push(name);
      else if (p === '#') id = name;
      else tag = name;
    });
    const el = document.createElement(tag);
    if (id) el.id = id;
    if (classes.length) el.className = classes.join(' ');
    if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) {
      kids.unshift(attrs);
      attrs = null;
    }
    if (attrs) {
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'html') el.innerHTML = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'class') el.className += (el.className ? ' ' : '') + v;
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'dataset') Object.assign(el.dataset, v);
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    U.append(el, kids);
    return el;
  };
  U.append = function (el, kids) {
    for (const k of kids) {
      if (k == null || k === false) continue;
      if (Array.isArray(k)) U.append(el, k);
      else el.appendChild(k instanceof Node ? k : document.createTextNode(String(k)));
    }
    return el;
  };
  U.$ = (s, root) => (root || document).querySelector(s);
  U.$$ = (s, root) => Array.from((root || document).querySelectorAll(s));
  U.clear = el => { while (el.firstChild) el.removeChild(el.firstChild); return el; };

  U.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Rich text ----------
     Content strings are Hebrew with embedded English terms and numbers. In an RTL paragraph,
     runs like "PR > 0.20 sec" or "0.12–0.20" can be reordered by the bidi algorithm, so every
     Latin/number run is isolated in <bdi dir="ltr">. Mini markup: **bold**, ==highlight==, \n. */
  const LTR_RUN = /([A-Za-z0-9][A-Za-z0-9 .,:;+\-–—\/%<>=≤≥×÷^'’°()²³µ↑↓→#]*[A-Za-z0-9)%°²³↑↓]|[A-Za-z0-9])/g;
  U.bidi = text => wrapRuns(String(text == null ? '' : text));
  U.rich = function (text) {
    if (text == null) return '';
    const parts = String(text).split(/(\*\*[^*]+\*\*|==[^=]+==|\n)/g);
    return parts.map(function (p) {
      if (p === '\n') return '<br>';
      if (/^\*\*[^*]+\*\*$/.test(p)) return '<strong>' + wrapRuns(p.slice(2, -2)) + '</strong>';
      if (/^==[^=]+==$/.test(p)) return '<mark>' + wrapRuns(p.slice(2, -2)) + '</mark>';
      return wrapRuns(p);
    }).join('');
  };
  // a run must not take a bracket whose partner is outside it: in "חדרית (VT)" the run is "VT" (not "VT)"),
  // so both brackets stay in the Hebrew text and the bidi algorithm mirrors them as a pair
  const END_OK = /[A-Za-z0-9)%°²³↑↓]/;
  function balanceRun(r) {
    const opens = [];
    let cut = r.length;
    for (let i = 0; i < r.length; i++) {
      if (r[i] === '(') opens.push(i);
      else if (r[i] === ')') { if (opens.length) opens.pop(); else { cut = i; break; } }
    }
    if (cut === r.length && opens.length) cut = opens[0];
    r = r.slice(0, cut);
    while (r.length > 1 && !END_OK.test(r[r.length - 1])) r = r.slice(0, -1);
    return r;
  }
  function wrapRuns(s) {
    let out = '', last = 0, m;
    LTR_RUN.lastIndex = 0;
    while ((m = LTR_RUN.exec(s))) {
      const run = balanceRun(m[0]);
      out += U.esc(s.slice(last, m.index)) + '<bdi dir="ltr">' + U.esc(run) + '</bdi>';
      last = m.index + run.length;
      LTR_RUN.lastIndex = last;
    }
    return out + U.esc(s.slice(last));
  }
  U.richEl = (tag, text, attrs) => U.h(tag, Object.assign({ html: U.rich(text) }, attrs || {}));

  /* ---------- Seeded RNG (mulberry32) ---------- */
  U.rng = function (seed) {
    let a = (seed >>> 0) || 0x9e3779b9;
    const r = function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.range = (lo, hi) => lo + (hi - lo) * r();
    r.int = (lo, hi) => Math.floor(lo + (hi - lo + 1) * r());
    r.pick = arr => arr[Math.floor(r() * arr.length)];
    r.chance = p => r() < p;
    r.normal = () => {
      let u = 0, v = 0;
      while (u === 0) u = r();
      while (v === 0) v = r();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    r.shuffle = arr => {
      const a2 = arr.slice();
      for (let i = a2.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        const tmp = a2[i]; a2[i] = a2[j]; a2[j] = tmp;
      }
      return a2;
    };
    return r;
  };
  U.newSeed = () => (Math.floor(Math.random() * 2147483646) + 1);

  /* ---------- misc ---------- */
  U.clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  U.uniq = arr => Array.from(new Set(arr));
  U.byId = (list, id) => (list || []).find(x => x.id === id);
  U.fmt = (x, d) => Number(x).toFixed(d == null ? 2 : d).replace(/\.?0+$/, m => (m.startsWith('.') ? '' : m));
  // Hebrew-friendly normalisation for search: drop niqqud/punctuation, unify final letters and geresh.
  U.norm = function (s) {
    return String(s || '').toLowerCase()
      .replace(/[֑-ׇ]/g, '')
      .replace(/[״"׳'`]/g, '')
      .replace(/ך/g, 'כ').replace(/ם/g, 'מ').replace(/ן/g, 'נ').replace(/ף/g, 'פ').replace(/ץ/g, 'צ')
      .replace(/[^\w֐-׿ ]+/g, ' ')
      .replace(/\s+/g, ' ').trim();
  };
  U.debounce = function (fn, ms) {
    let t;
    return function () { clearTimeout(t); const a = arguments; t = setTimeout(() => fn.apply(null, a), ms); };
  };
})();
