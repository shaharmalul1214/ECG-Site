/* Progress storage in localStorage (works from file:// in Edge/Chrome/Firefox). Global: Store */
(function () {
  'use strict';
  const NS = 'leeor-ecg:v1:';
  const mem = {}; // fallback if localStorage is blocked
  function raw(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(NS + k);
      if (v === null) localStorage.removeItem(NS + k); else localStorage.setItem(NS + k, v);
    } catch (e) {
      if (v === undefined) return mem[k] == null ? null : mem[k];
      if (v === null) delete mem[k]; else mem[k] = v;
    }
    return null;
  }
  function get(k, def) {
    const s = raw(k);
    if (s == null) return def;
    try { return JSON.parse(s); } catch (e) { return def; }
  }
  function set(k, v) { raw(k, JSON.stringify(v)); }

  const Store = (window.Store = { get, set });

  /* learned topics */
  Store.isLearned = id => !!get('learned', {})[id];
  Store.setLearned = function (id, on) {
    const m = get('learned', {});
    if (on) m[id] = Date.now(); else delete m[id];
    set('learned', m);
  };
  Store.learnedCount = prefix => Object.keys(get('learned', {})).filter(k => !prefix || k.startsWith(prefix)).length;

  /* game answers: per-condition accuracy, per-mode best scores, mistakes for review */
  Store.recordAnswer = function (condId, correct, mode, replay) {
    const s = get('stats', {});
    const c = s[condId] || (s[condId] = { n: 0, ok: 0 });
    c.n++; if (correct) c.ok++;
    c.last = Date.now();
    set('stats', s);
    const tot = get('totals', { n: 0, ok: 0 });
    tot.n++; if (correct) tot.ok++;
    set('totals', tot);
    let mistakes = get('mistakes', []);
    if (!correct && replay) {
      mistakes = mistakes.filter(m => !(m.cond === condId && m.seed === replay.seed));
      mistakes.unshift(Object.assign({ cond: condId, mode, at: Date.now() }, replay));
      set('mistakes', mistakes.slice(0, 60));
    }
    if (correct && replay) {
      set('mistakes', mistakes.filter(m => !(m.cond === condId && m.seed === replay.seed)));
    }
  };
  Store.stats = () => get('stats', {});
  Store.totals = () => get('totals', { n: 0, ok: 0 });
  Store.mistakes = () => get('mistakes', []);
  Store.clearMistake = (cond, seed) => set('mistakes', get('mistakes', []).filter(m => !(m.cond === cond && m.seed === seed)));
  Store.best = mode => get('best', {})[mode] || 0;
  Store.setBest = function (mode, score) {
    const b = get('best', {});
    if (!b[mode] || score > b[mode]) { b[mode] = score; set('best', b); return true; }
    return false;
  };

  /* flashcards: Leitner boxes 1..5 */
  Store.card = id => get('cards', {})[id] || { box: 1, due: 0 };
  Store.gradeCard = function (id, knew) {
    const all = get('cards', {});
    const c = all[id] || { box: 1, due: 0 };
    c.box = knew ? Math.min(5, c.box + 1) : 1;
    const days = [0, 0, 1, 3, 7, 14][c.box];
    c.due = Date.now() + days * 864e5;
    all[id] = c;
    set('cards', all);
  };

  /* quiz results per topic */
  Store.quizScore = id => get('quiz', {})[id];
  Store.setQuizScore = function (id, ok, n) {
    const q = get('quiz', {});
    const prev = q[id];
    if (!prev || ok / n >= prev.ok / prev.n) q[id] = { ok, n, at: Date.now() };
    set('quiz', q);
  };

  /* small flags (settings, easter eggs) */
  Store.flag = (k, v) => {
    const f = get('flags', {});
    if (v === undefined) return f[k];
    f[k] = v; set('flags', f); return v;
  };

  // wipes EVERYTHING the site saved: learned topics, game stats/records/mistakes, flashcards, quiz scores,
  // settings, unlocked easter eggs and all fun-corner records and saved games
  Store.resetAll = function () {
    const wipe = function (st, prefix) {
      try {
        const ks = [];
        for (let i = 0; i < st.length; i++) { const k = st.key(i); if (k && k.indexOf(prefix) === 0) ks.push(k); }
        ks.forEach(k => st.removeItem(k));
      } catch (e) { /* storage blocked */ }
    };
    wipe(window.localStorage, 'leeor-ecg:');
    Object.keys(mem).forEach(k => { delete mem[k]; });
    wipe(window.sessionStorage, 'leeor-');   // per-session easter-egg limits
  };
})();
