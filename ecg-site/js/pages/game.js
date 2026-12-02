/* The ECG interpretation game. Modes: quick, steps, treat, real, mi, measure, review. */
(function () {
  'use strict';
  const h = U.h;
  const P = (App.pages = App.pages || {});
  const G = (App.game = {});

  const MODES = [
    { id: 'quick', icon: '⚡', title: 'זיהוי מהיר', desc: 'רואים רצועה ובוחרים את האבחנה. 10 שאלות, עם הסבר אחרי כל תשובה.', rounds: 10 },
    { id: 'steps', icon: '🪜', title: 'פענוח ב-7 שלבים', desc: 'כמו בבחינה: קיצוב, קצב, P, PR, QRS, ST ו-T, QT – ורק אז אבחנה.', rounds: 5 },
    { id: 'treat', icon: '💉', title: 'מה הטיפול?', desc: 'מזהים את ההפרעה ובוחרים טיפול או תרופה שמופיעים בחומר.', rounds: 8 },
    { id: 'real', icon: '🏥', title: 'אק״ג אמיתי', desc: 'הקלטות אמיתיות של מטופלים ממאגרי מחקר פתוחים. השלב הקשה!', rounds: 8 },
    { id: 'mi', icon: '📍', title: 'איפה האוטם?', desc: 'אק״ג 12 לידים: מוצאים את הלידים עם עליית ST וקובעים את מיקום האוטם.', rounds: 6 },
    { id: 'measure', icon: '📏', title: 'מדידות', desc: 'מודדים דופק, PR ו-QRS עם הקליפר – וממש מתרגלים את הנייר.', rounds: 8 },
    { id: 'review', icon: '🔁', title: 'חזרה על טעויות', desc: 'הרצועות שטעית בהן – עד שהן יוצאות מהרשימה.', rounds: 10 },
    { id: 'exam', icon: '📝', title: 'מבחן תרגול', desc: 'שאלות אמריקאיות מכל החומר או ממצגת אחת, עם הסבר ומספר שקף אחרי כל תשובה.', rounds: 15 },
  ];

  // groups of look-alikes, used for "hard" distractors
  const CONFUSE = {
    nsr: ['sinus-brady', 'sinus-tachy', 'sinus-arrhythmia', 'avb1'], 'sinus-brady': ['nsr', 'junctional', 'avb1'], 'sinus-tachy': ['svt', 'nsr', 'aflutter'],
    'sinus-arrhythmia': ['afib', 'pac', 'nsr', 'mat'], 'sinus-arrest': ['avb2-mobitz2', 'sinus-arrhythmia', 'pac'], pac: ['pvc', 'sinus-arrhythmia', 'afib'],
    svt: ['sinus-tachy', 'aflutter', 'vt', 'afib'], aflutter: ['afib', 'svt', 'sinus-tachy'], afib: ['aflutter', 'mat', 'sinus-arrhythmia', 'pac'],
    junctional: ['sinus-brady', 'idioventricular', 'avb3', 'nsr'], mat: ['afib', 'pac', 'sinus-arrhythmia'], pvc: ['pac', 'vt', 'avb2-mobitz2'],
    vt: ['svt', 'torsades', 'vf', 'idioventricular'], torsades: ['vf', 'vt', 'artifact'], vf: ['torsades', 'asystole', 'artifact', 'vt'],
    asystole: ['vf', 'avb3', 'idioventricular'], idioventricular: ['avb3', 'junctional', 'vt', 'paced-v'], avb1: ['nsr', 'avb2-mobitz1', 'sinus-brady'],
    'avb2-mobitz1': ['avb2-mobitz2', 'avb1', 'avb3'], 'avb2-mobitz2': ['avb2-mobitz1', 'avb3', 'sinus-arrest'], avb3: ['avb2-mobitz2', 'idioventricular', 'junctional'],
    'paced-v': ['idioventricular', 'pace-fail-capture', 'lbbb'], 'paced-a': ['paced-av', 'nsr'], 'paced-av': ['paced-v', 'paced-a'],
    'pace-fail-capture': ['pace-fail-sense', 'pace-fail-pace', 'paced-v'], 'pace-fail-sense': ['pace-fail-capture', 'pvc', 'paced-v'], 'pace-fail-pace': ['pace-fail-capture', 'sinus-arrest', 'paced-v'],
    hyperk: ['hypok', 'st-elevation', 'hypoca'], hypok: ['hyperk', 'hypoca', 'hypomg', 'st-depression'], hyperca: ['hypoca', 'hyperk', 'nsr'], hypoca: ['hyperca', 'hypok', 'nsr'],
    'st-elevation': ['st-depression', 'hyperk'], 'st-depression': ['st-elevation', 'hypok'], artifact: ['vf', 'afib', 'torsades'],
  };

  /* ---------- settings ---------- */
  function settings() { return Object.assign({ level: 'mid', cats: null }, Store.flag('game') || {}); }
  function saveSettings(s) { Store.flag('game', s); }
  const LEVELS = { easy: { he: 'קל', noise: 0.05 }, mid: { he: 'בינוני', noise: 0.25 }, hard: { he: 'קשה', noise: 0.6 } };

  /* ---------- pools ---------- */
  function genConds(opts) {
    opts = opts || {};
    const s = settings();
    return App.C.all('conditions').filter(function (e) {
      if (!e.ecg || !e.ecg.gen || !ECG.gen[e.ecg.gen]) return false;
      const tw = !!ECG.genMeta[e.ecg.gen].twelve;
      if (opts.noTwelve && tw) return false;
      if (s.cats && s.cats.length && !opts.ignoreCats && s.cats.indexOf(e.category) < 0) return false;
      return true;
    });
  }
  function weightedPick(rng, items) {
    const st = Store.stats();
    const w = items.map(function (e) { const x = st[e.id]; return !x ? 2.2 : 1 + 2 * (1 - x.ok / x.n); });
    let r = rng() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < items.length; i++) { r -= w[i]; if (r <= 0) return items[i]; }
    return items[items.length - 1];
  }
  function distractors(rng, correct, pool, n) {
    const lvl = settings().level;
    const others = pool.filter(e => e.id !== correct.id && e.nameHe !== correct.nameHe);
    let picked = [];
    if (lvl !== 'easy') {
      const sim = (CONFUSE[correct.ecg.gen] || []).map(g => others.find(e => e.ecg && e.ecg.gen === g)).filter(Boolean);
      const sameCat = others.filter(e => e.category === correct.category);
      picked = rng.shuffle(U.uniq(sim.concat(lvl === 'hard' ? sameCat : []))).slice(0, lvl === 'hard' ? n : Math.ceil(n / 2));
    }
    const rest = rng.shuffle(others.filter(e => picked.indexOf(e) < 0));
    return picked.concat(rest).slice(0, n);
  }
  function makeSpec(e, seed, variant) {
    const v = variant || (e.ecg.variants && e.ecg.variants.length ? U.rng(seed ^ 0x5bd1e995).pick(e.ecg.variants) : undefined);
    return ECG.make(e.ecg.gen, seed, { variant: v, noise: LEVELS[settings().level].noise });
  }
  function stripEl(spec, ov, opts) {
    opts = opts || {};
    if (spec.leads && spec.leads.length > 1) {
      const hl = {};
      if (ov && ov.marks && spec.truth) {
        (spec.truth.stUp || []).forEach(L => (hl[L] = 'up'));
        (spec.truth.stDown || []).forEach(L => (hl[L] = 'down'));
        (spec.truth.leads || []).forEach(L => (hl[L] = spec.truth.st === 'depressed' ? 'down' : 'up'));
      }
      return h('div.ecg-scroll', ECG.twelve(spec, { pxPerMm: 3.4, highlight: hl }));
    }
    return h('div.ecg-scroll', ECG.strip(spec, { pxPerMm: opts.px || 4.6, overlays: ov || null, calipers: opts.calipers !== false, lead: spec.real ? spec.real.mainLead : 'II' }));
  }
  function criteriaSummary(e) {
    if (!e.criteria) return null;
    const rows = App.STEP_NAMES.filter(s => e.criteria[s[0]]).slice(0, 8);
    return h('table.criteria', { style: { marginTop: '8px' } }, h('tbody', rows.map(s => h('tr', h('th', null, s[1]), h('td', { html: U.rich(e.criteria[s[0]]) })))));
  }
  function numbersLine(spec) {
    const t = spec.truth || {};
    const parts = [];
    if (t.rate) parts.push('קצב ≈ ' + t.rate + ' לדקה');
    if (t.atrialRate && t.atrialRate !== t.rate) parts.push('קצב עליות ≈ ' + Math.round(t.atrialRate));
    if (t.prMs && t.pr !== 'none') parts.push('PR ≈ ' + (t.prMs / 1000).toFixed(2) + ' שנ׳');
    if (t.qrsMs && t.qrs !== 'none') parts.push('QRS ≈ ' + (t.qrsMs / 1000).toFixed(2) + ' שנ׳');
    return parts.length ? h('div.small.muted', { style: { marginTop: '6px' } }, 'מדידות ברצועה הזו: ', h('bdi', null, parts.join(' · '))) : null;
  }

  /* ---------- hub ---------- */
  P.gameHub = function () {
    const s = settings();
    const tot = Store.totals();
    const conds = genConds({ ignoreCats: true });
    const cats = U.uniq(conds.map(e => e.category));
    const real = window.REAL_ECGS ? realPool().length : 0;
    const mi = conds.filter(e => /^stemi-/.test(e.ecg.gen)).length;
    const treat = conds.filter(e => e.related && ((e.related.treatments || []).length || (e.related.medications || []).length)).length;
    const head = App.pageHead('📝 תרגילי פענוח אק״ג', 'מתרגלים זיהוי ופענוח של רצועות – כל רצועה נוצרת מחדש, אז אין שתי רצועות זהות.');
    const stats = h('div.grid.cols-4', { style: { marginBottom: '18px' } },
      h('div.stat', h('b', null, String(tot.n)), h('span', null, 'רצועות שפוענחו')),
      h('div.stat', h('b', null, tot.n ? Math.round(100 * tot.ok / tot.n) + '%' : '—'), h('span', null, 'דיוק כללי')),
      h('div.stat', h('b', null, String(Store.mistakes().length)), h('span', null, 'טעויות לחזרה')),
      h('div.stat', h('b', null, String(Store.best('quick') || 0)), h('span', null, 'שיא בזיהוי מהיר')));
    const avail = { quick: conds.length >= 4, steps: genConds({ noTwelve: true, ignoreCats: true }).length >= 4, treat: treat >= 3, real: real >= 4, mi: mi >= 2, measure: true, review: Store.mistakes().length > 0, exam: examPool().length >= 5 };
    const cards = h('div.grid.cols-3', MODES.map(m => avail[m.id]
      ? h('a.card.link.mode-card', { href: '#/game/' + m.id }, h('div.ico', null, m.icon), h('h3', null, m.title), h('div.sum', null, m.desc), Store.best(m.id) ? h('div.small.muted', { style: { marginTop: '6px' } }, 'שיא: ' + Store.best(m.id)) : null)
      : h('div.card.mode-card', { style: { opacity: 0.5 } }, h('div.ico', null, m.icon), h('h3', null, m.title), h('div.sum', null, m.id === 'review' ? 'אין כרגע טעויות לחזור עליהן 💪' : 'לא זמין עדיין'))));
    // settings
    const lvlRow = h('div.toggle-row');
    Object.keys(LEVELS).forEach(k => lvlRow.appendChild(h('button.chip' + (s.level === k ? '.on' : ''), { onclick: () => { s.level = k; saveSettings(s); P.gameHub(); } }, LEVELS[k].he)));
    const catRow = h('div.toggle-row');
    catRow.appendChild(h('button.chip' + (!s.cats || !s.cats.length ? '.on' : ''), { onclick: () => { s.cats = null; saveSettings(s); P.gameHub(); } }, 'כל הנושאים'));
    cats.forEach(c => {
      const on = s.cats && s.cats.indexOf(c) >= 0;
      catRow.appendChild(h('button.chip' + (on ? '.on' : ''), { onclick: () => { s.cats = (s.cats || []).slice(); if (on) s.cats.splice(s.cats.indexOf(c), 1); else s.cats.push(c); saveSettings(s); P.gameHub(); } },
        h('span.dot', { style: { color: App.catColor('conditions', c) } }), App.catLabel('conditions', c)));
    });
    const settingsCard = h('div.card', { style: { marginTop: '18px' } }, h('h3', null, '⚙️ הגדרות'),
      h('div.small.muted', { style: { margin: '6px 0' } }, 'רמת קושי (רעש ברצועה ודמיון בין התשובות):'), lvlRow,
      h('div.small.muted', { style: { margin: '12px 0 6px' } }, 'נושאים לתרגול:'), catRow);
    // per-condition accuracy
    const st = Store.stats();
    const weak = conds.filter(e => st[e.id] && st[e.id].n >= 2).sort((a, b) => st[a.id].ok / st[a.id].n - st[b.id].ok / st[b.id].n).slice(0, 8);
    const weakCard = weak.length ? h('div.card', { style: { marginTop: '18px' } }, h('h3', null, '📊 איפה כדאי להתחזק'),
      weak.map(e => h('div', { style: { margin: '8px 0' } }, h('div.row', h('a', { href: '#/conditions/' + e.id, html: U.rich(e.nameHe) }), h('span.spacer'), h('span.small.muted', null, st[e.id].ok + '/' + st[e.id].n)),
        h('div.progress', h('i', { style: { width: (100 * st[e.id].ok / st[e.id].n) + '%' } }))))) : null;
    App.render('תרגילים', head, stats, cards, settingsCard, weakCard);
  };

  /* ---------- session framework ---------- */
  function Session(mode) {
    this.mode = mode; this.meta = MODES.find(m => m.id === mode);
    this.round = 0; this.score = 0; this.max = 0; this.correct = 0; this.streak = 0; this.bestStreak = 0; this.log = [];
    this.rng = U.rng(U.newSeed());
    this.loveShown = false;
  }
  Session.prototype.top = function () {
    return h('div.game-top',
      h('a.btn.small.ghost', { href: '#/game' }, '→ לתרגילים'),
      h('h2', { style: { margin: 0 } }, this.meta.icon + ' ' + this.meta.title),
      h('span.spacer'),
      h('span.chip', null, 'שאלה ' + Math.min(this.round + 1, this.total) + '/' + this.total),
      this.streak >= 3 ? h('span.streak', null, '🔥 ' + this.streak + ' ברצף') : null,
      h('span.score', null, '⭐ ' + this.score));
  };
  Session.prototype.answer = function (condId, ok, pts, maxPts, replay) {
    this.max += maxPts;
    if (ok) { this.score += pts; this.correct++; this.streak++; this.bestStreak = Math.max(this.bestStreak, this.streak); }
    else this.streak = 0;
    this.log.push({ condId, ok });
    if (condId) Store.recordAnswer(condId, ok, this.mode, replay);
  };
  Session.prototype.finish = function () {
    const pct = this.max ? Math.round(100 * this.score / this.max) : 0;
    const best = Store.setBest(this.mode, this.score);
    const perfect = this.max > 0 && this.score === this.max;
    const body = h('div.card.center', { style: { padding: '30px' } },
      h('div', { style: { fontSize: '3rem' } }, perfect ? '🏆' : pct >= 70 ? '🎉' : '💪'),
      h('h2', null, perfect ? 'מושלם! ' + (window.Easter ? Easter.perfectLine() : '') : pct >= 70 ? 'יפה מאוד!' : 'ממשיכים להתאמן!'),
      h('p', { style: { fontSize: '1.2rem' } }, 'ניקוד: ', h('b', null, this.score + ' / ' + this.max), ' (' + pct + '%)'),
      best ? h('p', null, '🥇 שיא חדש!') : null,
      this.bestStreak >= 3 ? h('p.muted', null, 'רצף הכי ארוך: ' + this.bestStreak) : null,
      h('div.row', { style: { justifyContent: 'center', marginTop: '14px' } },
        h('button.btn.primary', { onclick: () => P.game(this.mode) }, '🔁 עוד תרגול'), h('a.btn', { href: '#/game' }, 'לכל התרגילים')));
    const missed = this.log.filter(l => !l.ok && l.condId).map(l => App.C.get('conditions', l.condId)).filter(Boolean);
    const missedCard = missed.length ? h('div.card', { style: { marginTop: '14px' } }, h('h3', null, 'כדאי לחזור על:'),
      h('div.related', U.uniq(missed).map(e => h('a.chip', { href: '#/conditions/' + e.id }, h('span', { html: U.rich(e.nameHe) }))))) : null;
    App.render('סיכום התרגול', this.top(), body, missedCard);
    if (perfect) App.confetti(['❤️', '💖', '🎉', '✨', '💗', '🫀'], 60);
  };

  // generic multiple-choice question; resolves with {ok, choice}
  function mcq(container, question, options, correctIdx, onDone, opts) {
    opts = opts || {};
    container.appendChild(h('div.q', { html: U.rich(question) }));
    const choices = h('div.choices', { style: opts.grid ? { gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' } : null });
    options.forEach(function (o, i) {
      const b = h('button.choice', { html: U.rich(o) });
      b.addEventListener('click', function () {
        const ok = opts.accept ? opts.accept.indexOf(i) >= 0 : i === correctIdx;
        U.$$('.choice', choices).forEach(function (c, j) {
          c.disabled = true;
          if (j === correctIdx || (opts.accept && opts.accept.indexOf(j) >= 0 && j === i)) c.classList.add('correct');
        });
        if (!ok) b.classList.add('wrong');
        onDone({ ok, choice: i });
      });
      choices.appendChild(b);
    });
    container.appendChild(choices);
  }

  /* ---------- entry ---------- */
  P.game = function (mode, query) {
    const m = MODES.find(x => x.id === mode);
    if (!m) return P.gameHub();
    const s = new Session(mode);
    s.total = m.rounds;
    s.focus = query && query.focus;
    if (mode === 'review') s.queue = Store.mistakes().slice(0, m.rounds);
    if (mode === 'review') s.total = Math.max(1, s.queue.length);
    nextRound(s);
  };
  function nextRound(s) {
    if (s.round >= s.total) return s.finish();
    // gentle easter egg: a very rare "special patient" round (never in review/measure, once per session)
    if (window.Easter && !s.loveShown && s.round >= 2 && ['quick', 'steps', 'treat'].indexOf(s.mode) >= 0 && Easter.rollLove()) {
      s.loveShown = true;
      return Easter.loveRound(s, () => nextRound(s));
    }
    ROUND[s.mode](s);
  }
  function roundShell(s, kids) {
    const wrap = h('div');
    App.render(s.meta.title, s.top(), wrap);
    U.append(wrap, kids);
    return wrap;
  }
  function nextBtn(s, label) {
    return h('div.row', { style: { marginTop: '12px' } }, h('button.btn.primary', { onclick: () => { s.round++; nextRound(s); } }, label || (s.round + 1 < s.total ? 'לרצועה הבאה ←' : 'לסיכום ←')));
  }

  const ROUND = {};

  /* ----- quick identification ----- */
  ROUND.quick = function (s, fixed) {
    const pool = genConds();
    if (pool.length < 4) return App.render('תרגילים', s.top(), h('div.empty', null, 'צריך לפחות 4 נושאים עם רצועות כדי להתאמן. בחרי עוד נושאים בהגדרות.'));
    let e = fixed ? fixed.e : (s.focus && s.round === 0 ? App.C.get('conditions', s.focus) : null) || weightedPick(s.rng, pool);
    const seed = fixed ? fixed.seed : U.newSeed();
    const spec = fixed ? makeSpec(e, seed, fixed.variant) : makeSpec(e, seed);
    const opts = s.rng.shuffle([e].concat(distractors(s.rng, e, pool.concat(genConds({ ignoreCats: true })).filter((x, i, a) => a.indexOf(x) === i), 3)));
    const holder = h('div', stripEl(spec, null));
    const qbox = h('div.quiz');
    const wrap = roundShell(s, [h('div.ecg-box', holder), qbox]);
    mcq(qbox, 'מה האבחנה?', opts.map(o => o.nameHe), opts.indexOf(e), function (r) {
      s.answer(e.id, r.ok, 10, 10, { gen: e.ecg.gen, seed, variant: spec.variant });
      if (fixed && r.ok) Store.clearMistake(e.id, seed);
      U.clear(holder);
      holder.appendChild(stripEl(spec, { p: 1, qrs: 1, marks: 1, pr: 1 }));
      qbox.appendChild(h('div.feedback.' + (r.ok ? 'ok' : 'bad'),
        h('div', { html: U.rich((r.ok ? '✔ נכון! ' : '✘ התשובה הנכונה: ') + '**' + e.nameHe + '**' + (e.nameEn ? ' (' + e.nameEn + ')' : '')) }),
        criteriaSummary(e), numbersLine(spec),
        h('div', { style: { marginTop: '6px' } }, h('a', { href: '#/conditions/' + e.id }, 'לעמוד הנושא ←'))));
      qbox.appendChild(nextBtn(s));
    });
    return wrap;
  };

  /* ----- 7 steps ----- */
  function stepDefs() {
    const prMin = App.C.norm('prMin', 0.12), prMax = App.C.norm('prMax', 0.2), qrsMax = App.C.norm('qrsMax', 0.12);
    return [
      { key: 'rhythm', title: 'קיצוב', q: 'שלב 1 – הקיצוב: האם המרווחים בין קומפלקסי ה-QRS (R-R) קבועים?', ov: { rr: 1 },
        opts: { regular: 'סדיר', irregular: 'לא סדיר', chaotic: 'לא ניתן לקבוע – פעילות כאוטית בלי קומפלקסים', none: 'אין קומפלקסים – כמעט קו ישר' } },
      { key: 'rate', title: 'קצב', q: 'שלב 2 – הקצב: מה הדופק (קצב החדרים)?', ov: { rr: 1 }, opts: { zero: 'אין קצב חדרים (0)', lt60: 'מתחת ל-60', n: '60–100', t: '100–150', gt150: 'מעל 150' } },
      { key: 'p', title: 'גלי P', q: 'שלב 3 – גלי P: מה רואים?', ov: { p: 1, marks: 1 },
        opts: { normal: 'תקינים – גל P אחד לפני כל QRS', absent: 'לא רואים גלי P', flutter: 'גלי F בצורת "שן מסור"', fib: 'קו בסיס "מפורפר" – אין גלי P ברורים',
          'more-than-qrs': 'יש יותר גלי P מקומפלקסים – חלקם לא מועברים', dissociated: 'גלי P סדירים, אבל בלי קשר ל-QRS', premature: 'גל P מוקדם ושונה בצורתו לפני חלק מהפעימות',
          inverted: 'גלי P הפוכים / צמודים ל-QRS', varying: 'גלי P משתנים בצורתם', paced: 'ספייק של קוצב לפני כל גל P', 'normal-except-premature': 'תקינים – אבל לפעימות המוקדמות הרחבות אין גל P',
          'p-only': 'יש גלי P – אבל אין אחריהם QRS', flat: 'גלי P נמוכים ושטוחים' } },
      { key: 'pr', title: 'PR', q: 'שלב 4 – מרווח PR:', ov: { p: 1, pr: 1, marks: 1 },
        opts: { normal: 'תקין (' + prMin + '–' + prMax + ' שניות)', prolonged: 'מוארך וקבוע (מעל ' + prMax + ' שניות)', progressive: 'מתארך בהדרגה עד שגל P לא מועבר',
          'constant-with-drops': 'קבוע – ופתאום גל P שלא מועבר', variable: 'משתנה – אין קשר בין P ל-QRS', short: 'קצר (פחות מ-' + prMin + ' שניות)', none: 'לא ניתן למדוד (אין גלי P ברורים)' } },
      { key: 'qrs', title: 'QRS', q: 'שלב 5 – קומפלקס QRS:', ov: { qrs: 1, marks: 1 },
        opts: { narrow: 'צר (פחות מ-' + qrsMax + ' שניות)', wide: 'רחב (' + qrsMax + ' שניות ומעלה)', mixed: 'רובם צרים, וחלק רחבים ומשונים', none: 'אין קומפלקסי QRS' } },
      { key: 'stt', title: 'ST ו-T', q: 'שלב 6 – מקטע ST וגל T:', ov: { st: 1, t: 1 },
        opts: { normal: 'ST איזואלקטרי וגל T תקין', elevated: 'עליית ST', depressed: 'ירידת ST', hypok: 'ירידת ST, גל T שטוח וגל U בולט', peaked: 'גל T גבוה ומחודד', inverted: 'גל T הפוך', na: 'לא ניתן להעריך' } },
      { key: 'qt', title: 'QT', q: 'שלב 7 – מרווח QT:', ov: { qt: 1 }, opts: { normal: 'תקין', long: 'מוארך', short: 'מקוצר', na: 'לא ניתן למדוד' } },
    ];
  }
  function stepTruth(step, t) {
    if (step.key === 'rate') {
      const r = t.rate || 0;
      if (t.rhythm === 'chaotic' || t.rhythm === 'none' || r === 0) return { correct: 'zero', accept: ['zero'] };
      const b = r < 60 ? 'lt60' : r <= 100 ? 'n' : r <= 150 ? 't' : 'gt150';
      const acc = [b];
      if (Math.abs(r - 60) <= 4) acc.push('lt60', 'n');
      if (Math.abs(r - 100) <= 5) acc.push('n', 't');
      if (Math.abs(r - 150) <= 7) acc.push('t', 'gt150');
      return { correct: b, accept: U.uniq(acc) };
    }
    if (step.key === 'stt') {
      let k = 'normal';
      if (t.st === 'na' || t.t === 'na') k = 'na';
      else if (t.st === 'elevated') k = 'elevated';
      else if (t.st === 'depressed' && t.u) k = 'hypok';
      else if (t.st === 'depressed') k = 'depressed';
      else if (t.t === 'peaked') k = 'peaked';
      else if (t.t === 'inverted') k = 'inverted';
      else if (t.t === 'flat' && t.u) k = 'hypok';
      return { correct: k, accept: [k] };
    }
    const v = step.key === 'rhythm' ? t.rhythm : t[step.key];
    return { correct: v, accept: [v] };
  }
  ROUND.steps = function (s) {
    const pool = genConds({ noTwelve: true });
    if (pool.length < 4) return App.render('תרגילים', s.top(), h('div.empty', null, 'צריך לפחות 4 נושאים עם רצועות. בחרי עוד נושאים בהגדרות.'));
    const e = (s.focus && s.round === 0 ? App.C.get('conditions', s.focus) : null) || weightedPick(s.rng, pool);
    const seed = U.newSeed();
    const spec = makeSpec(e, seed);
    const steps = stepDefs();
    const holder = h('div', stripEl(spec, null));
    const track = h('div.steps-track', steps.map(st => h('span', null, st.title)).concat([h('span', null, 'אבחנה')]));
    const qbox = h('div.quiz');
    roundShell(s, [track, h('div.ecg-box', holder), qbox]);
    let k = 0, stepOk = 0;
    function runStep() {
      U.clear(qbox);
      U.$$('span', track).forEach((x, i) => { if (i === k) x.classList.add('cur'); });
      if (k < steps.length) {
        const st = steps[k];
        const tr = stepTruth(st, spec.truth);
        if (!st.opts[tr.correct]) { k++; return runStep(); } // step not applicable for this generator
        const keys = Object.keys(st.opts);
        let chosen = [tr.correct].concat(s.rng.shuffle(keys.filter(x => x !== tr.correct && tr.accept.indexOf(x) < 0)).slice(0, st.key === 'rate' || st.key === 'qt' || st.key === 'rhythm' || st.key === 'qrs' ? 5 : 3));
        if (['rate', 'qt', 'rhythm', 'qrs'].indexOf(st.key) >= 0) chosen = keys.filter(x => chosen.indexOf(x) >= 0 || tr.accept.indexOf(x) >= 0); else chosen = s.rng.shuffle(chosen);
        const accept = chosen.map((x, i) => (tr.accept.indexOf(x) >= 0 ? i : -1)).filter(i => i >= 0);
        mcq(qbox, st.q, chosen.map(x => st.opts[x]), chosen.indexOf(tr.correct), function (r) {
          if (r.ok) stepOk++;
          U.$$('span', track)[k].classList.remove('cur');
          U.$$('span', track)[k].classList.add(r.ok ? 'ok' : 'bad');
          U.clear(holder);
          holder.appendChild(stripEl(spec, st.ov));
          qbox.appendChild(h('div.feedback.' + (r.ok ? 'ok' : 'bad'), h('span', { html: U.rich((r.ok ? '✔ נכון: ' : '✘ התשובה: ') + '**' + st.opts[tr.correct] + '**') }), numbersLine(spec)));
          qbox.appendChild(h('div.row', { style: { marginTop: '10px' } }, h('button.btn.primary.small', { onclick: () => { k++; runStep(); } }, 'לשלב הבא ←')));
        }, { accept });
      } else {
        const opts = s.rng.shuffle([e].concat(distractors(s.rng, e, pool, 3)));
        mcq(qbox, 'ולסיום – מה האבחנה?', opts.map(o => o.nameHe), opts.indexOf(e), function (r) {
          const pts = stepOk + (r.ok ? 5 : 0);
          s.answer(e.id, r.ok, pts, steps.length + 5, { gen: e.ecg.gen, seed, variant: spec.variant });
          s.score += 0; // already added by answer() only when ok; add partial step points
          if (!r.ok) s.score += stepOk;
          U.$$('span', track)[k].classList.add(r.ok ? 'ok' : 'bad');
          U.clear(holder);
          holder.appendChild(stripEl(spec, { p: 1, pr: 1, qrs: 1, marks: 1 }));
          qbox.appendChild(h('div.feedback.' + (r.ok ? 'ok' : 'bad'),
            h('div', { html: U.rich((r.ok ? '✔ נכון! ' : '✘ האבחנה: ') + '**' + e.nameHe + '** · שלבים נכונים: ' + stepOk + '/' + steps.length) }),
            criteriaSummary(e), h('div', { style: { marginTop: '6px' } }, h('a', { href: '#/conditions/' + e.id }, 'לעמוד הנושא ←'))));
          qbox.appendChild(nextBtn(s));
        });
      }
    }
    runStep();
  };

  /* ----- treatment ----- */
  ROUND.treat = function (s) {
    const pool = genConds().filter(e => e.related && ((e.related.treatments || []).length || (e.related.medications || []).length));
    if (pool.length < 3) return App.render('תרגילים', s.top(), h('div.empty', null, 'אין מספיק נושאים עם טיפולים מקושרים.'));
    const e = weightedPick(s.rng, pool);
    const seed = U.newSeed();
    const spec = makeSpec(e, seed);
    const holder = h('div', stripEl(spec, null));
    const qbox = h('div.quiz');
    roundShell(s, [h('div.ecg-box', holder), qbox]);
    const idPool = genConds({ ignoreCats: true });
    const opts = s.rng.shuffle([e].concat(distractors(s.rng, e, idPool, 3)));
    mcq(qbox, 'שלב א׳ – מה האבחנה?', opts.map(o => o.nameHe), opts.indexOf(e), function (r1) {
      qbox.appendChild(h('div.feedback.' + (r1.ok ? 'ok' : 'bad'), { html: U.rich((r1.ok ? '✔ נכון! ' : '✘ האבחנה: ') + '**' + e.nameHe + '**') }));
      const rel = [].concat((e.related.treatments || []).map(id => App.C.get('treatments', id)), (e.related.medications || []).map(id => App.C.get('medications', id))).filter(Boolean);
      const correct = s.rng.pick(rel);
      const relIds = rel.map(x => x.id);
      const others = s.rng.shuffle(App.C.all('treatments').concat(App.C.all('medications')).filter(x => relIds.indexOf(x.id) < 0 && !(x.related && (x.related.conditions || []).indexOf(e.id) >= 0)));
      const tOpts = s.rng.shuffle([correct].concat(others.slice(0, 3)));
      const q2 = h('div', { style: { marginTop: '14px' } });
      qbox.appendChild(q2);
      mcq(q2, 'שלב ב׳ – מה מהבאים מופיע בחומר כטיפול ב' + e.nameHe + '?', tOpts.map(o => o.nameHe), tOpts.indexOf(correct), function (r2) {
        s.answer(e.id, r1.ok && r2.ok, (r1.ok ? 5 : 0) + (r2.ok ? 5 : 0), 10, { gen: e.ecg.gen, seed, variant: spec.variant });
        if (!(r1.ok && r2.ok)) s.score += (r1.ok ? 5 : 0) + (r2.ok ? 5 : 0);
        const col = App.C.get('treatments', correct.id) ? 'treatments' : 'medications';
        q2.appendChild(h('div.feedback.' + (r2.ok ? 'ok' : 'bad'), h('div', { html: U.rich((r2.ok ? '✔ נכון! ' : '✘ התשובה: ') + '**' + correct.nameHe + '**') }),
          h('div.small', { style: { marginTop: '6px' } }, 'טיפולים שמופיעים בחומר עבור ' + e.nameHe + ': ', rel.map((x, i) => [i ? ' · ' : '', h('a', { href: '#/' + (App.C.get('treatments', x.id) ? 'treatments' : 'medications') + '/' + x.id, html: U.rich(x.nameHe) })]))));
        q2.appendChild(nextBtn(s));
        void col;
      });
    });
  };

  /* ----- real ECGs ----- */
  function realPool() {
    if (!window.REAL_ECGS) return [];
    const conds = App.C.all('conditions').filter(e => e.ecg && e.ecg.real && e.ecg.real.length);
    const out = [];
    window.REAL_ECGS.forEach(function (r) {
      // prefer the most specific label (e.g. "2AVB-M1" over "2AVB"); skip records that would have two right answers
      const score = c => Math.max.apply(null, r.labels.map(l => c.ecg.real.indexOf(l) >= 0 ? 1 + l.length : 0));
      const ranked = conds.map(c => ({ c, s: score(c) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
      if (!ranked.length || (ranked[1] && ranked[1].s === ranked[0].s)) return;
      out.push({ r, e: ranked[0].c });
    });
    return out;
  }
  ROUND.real = function (s) {
    const pool = realPool();
    if (pool.length < 4) return App.render('תרגילים', s.top(), h('div.empty', null, 'אין מספיק הקלטות אמיתיות.'));
    const item = s.rng.pick(pool);
    const e = item.e;
    const spec = window.ECG_REAL.spec(item.r);
    const conds = U.uniq(pool.map(x => x.e));
    const others = s.rng.shuffle(conds.filter(c => c.id !== e.id));
    const sim = (CONFUSE[e.ecg.gen] || []).map(g => others.find(c => c.ecg && c.ecg.gen === g)).filter(Boolean);
    const opts = s.rng.shuffle([e].concat(U.uniq(sim.concat(others)).slice(0, 3)));
    const qbox = h('div.quiz');
    roundShell(s, [h('div.ecg-box', stripEl(spec, null, { px: 4.2 }), h('div.ecg-caption', null, 'הקלטה אמיתית · ' + item.r.source + ' · רשומה ' + item.r.record)), qbox]);
    mcq(qbox, 'מה רואים בהקלטה האמיתית?', opts.map(o => o.nameHe), opts.indexOf(e), function (r) {
      s.answer(e.id, r.ok, 10, 10, null);
      qbox.appendChild(h('div.feedback.' + (r.ok ? 'ok' : 'bad'), h('div', { html: U.rich((r.ok ? '✔ נכון! ' : '✘ התשובה: ') + '**' + e.nameHe + '**' + (item.r.title ? ' · ' + item.r.title : '')) }),
        h('div.small.muted', null, 'בהקלטות אמיתיות יש רעש ותזוזות קו בסיס – בדיוק כמו במחלקה.'), criteriaSummary(e)));
      qbox.appendChild(nextBtn(s));
    });
  };

  /* ----- MI location (12-lead) ----- */
  ROUND.mi = function (s) {
    const pool = genConds({ ignoreCats: true }).filter(e => /^stemi-/.test(e.ecg.gen));
    if (pool.length < 2) return App.render('תרגילים', s.top(), h('div.empty', null, 'אין מספיק תכני אוטם.'));
    const e = s.rng.pick(pool);
    const seed = U.newSeed();
    const spec = makeSpec(e, seed);
    const holder = h('div', stripEl(spec, null));
    const qbox = h('div.quiz');
    roundShell(s, [h('div.ecg-box', holder), qbox]);
    const opts = s.rng.shuffle(pool.slice());
    mcq(qbox, 'באילו לידים יש עליית ST – ומה מיקום האוטם?', opts.map(o => o.nameHe), opts.indexOf(e), function (r) {
      s.answer(e.id, r.ok, 10, 10, { gen: e.ecg.gen, seed });
      U.clear(holder);
      holder.appendChild(stripEl(spec, { marks: 1 }));
      qbox.appendChild(h('div.feedback.' + (r.ok ? 'ok' : 'bad'),
        h('div', { html: U.rich((r.ok ? '✔ נכון! ' : '✘ התשובה: ') + '**' + e.nameHe + '**') }),
        h('div.small', null, 'עליית ST (מסומן באדום): ', h('bdi', { dir: 'ltr' }, (spec.truth.stUp || []).join(', ')),
          (spec.truth.stDown || []).length ? [' · ירידת ST (בכחול): ', h('bdi', { dir: 'ltr' }, spec.truth.stDown.join(', '))] : null),
        criteriaSummary(e), h('div', { style: { marginTop: '6px' } }, h('a', { href: '#/conditions/' + e.id }, 'לעמוד הנושא ←'))));
      qbox.appendChild(nextBtn(s));
    });
  };

  /* ----- measurement practice ----- */
  ROUND.measure = function (s) {
    const kinds = ['rate', 'pr', 'qrs'];
    const kind = kinds[s.round % 3];
    const gens = kind === 'pr' ? ['nsr', 'avb1', 'sinus-brady', 'hypermg'] : kind === 'qrs' ? ['nsr', 'idioventricular', 'paced-v', 'sinus-tachy', 'avb3'] : ['nsr', 'sinus-brady', 'sinus-tachy', 'avb3', 'svt'];
    const gen = s.rng.pick(gens.filter(g => ECG.gen[g]));
    const spec = ECG.make(gen, U.newSeed(), { noise: LEVELS[settings().level].noise * 0.6 });
    const t = spec.truth;
    const Q = {
      rate: ['מה הדופק? (לדקה)', 'מדדי מרווח R-R עם הקליפר, או ספרי משבצות גדולות וחלקי את 300.', t.rate, v => Math.abs(v - t.rate) <= Math.max(6, t.rate * 0.08), t.rate + ' לדקה'],
      pr: ['מה אורך מרווח PR? (בשניות, למשל 0.16)', 'מתחילת גל P ועד תחילת ה-QRS. כל משבצת קטנה = 0.04 שניות.', t.prMs / 1000, v => Math.abs(v - t.prMs / 1000) <= 0.03, (t.prMs / 1000).toFixed(2) + ' שניות'],
      qrs: ['מה רוחב ה-QRS? (בשניות, למשל 0.08)', 'מתחילת ה-QRS ועד סופו (J point).', t.qrsMs / 1000, v => Math.abs(v - t.qrsMs / 1000) <= 0.03, (t.qrsMs / 1000).toFixed(2) + ' שניות'],
    }[kind];
    const holder = h('div', stripEl(spec, null, { px: 5.2 }));
    const input = h('input.search', { type: 'number', step: 'any', inputmode: 'decimal', placeholder: 'התשובה שלך', style: { maxWidth: '200px' } });
    const fb = h('div');
    const btn = h('button.btn.primary.small', null, 'בדיקה');
    const qbox = h('div.quiz', h('div.q', null, Q[0]), h('p.small.muted', null, Q[1]), h('div.row', input, btn), fb);
    roundShell(s, [h('div.ecg-box', holder), qbox]);
    let done = false;
    const check = function () {
      if (done) return;
      const v = parseFloat(String(input.value).replace(',', '.'));
      if (!isFinite(v)) return;
      done = true;
      const ok = Q[3](v);
      s.answer(null, ok, 10, 10, null);
      U.clear(holder);
      holder.appendChild(stripEl(spec, kind === 'rate' ? { rr: 1 } : kind === 'pr' ? { p: 1, pr: 1 } : { qrs: 1 }, { px: 5.2 }));
      fb.appendChild(h('div.feedback.' + (ok ? 'ok' : 'bad'), { html: U.rich((ok ? '✔ מדויק! ' : '✘ לא בדיוק. ') + 'הערך הנכון: **' + Q[4] + '**') }));
      fb.appendChild(nextBtn(s));
      input.disabled = true; btn.disabled = true;
    };
    btn.addEventListener('click', check);
    input.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
    input.focus();
  };

  /* ----- review mistakes ----- */
  ROUND.review = function (s) {
    const m = s.queue[s.round];
    const e = m && App.C.get('conditions', m.cond);
    if (!e || !e.ecg || !ECG.gen[e.ecg.gen]) { s.round++; return nextRound(s); }
    ROUND.quick(s, { e, seed: m.seed, variant: m.variant });
  };

  /* ----- practice exam: MCQs from every topic quiz + the quiz bank ----- */
  const lectOf = q => String((q.src && q.src[0]) || '').split(':')[0];
  function examPool() {
    const out = [];
    ['conditions', 'treatments', 'medications', 'tests'].forEach(col => App.C.all(col).forEach(e => (e.quiz || []).forEach(q => out.push({ q, col, e }))));
    (App.C.lessons ? App.C.lessons() : []).forEach(l => (l.quiz || []).forEach(q => out.push({ q, col: 'basics', e: { id: l.id, nameHe: l.title } })));
    ((window.CONTENT && CONTENT.quizBank) || []).forEach(function (q) {
      let hit = null;
      ['conditions', 'treatments', 'medications', 'tests'].some(col => { const e = q.topic && App.C.get(col, q.topic); if (e) hit = { col, e }; return !!e; });
      out.push({ q, col: hit ? hit.col : null, e: hit ? hit.e : null });
    });
    return out.filter(x => x.q && x.q.options && x.q.options.length >= 2);
  }
  ROUND.exam = function (s) {
    if (!s.examQs) {
      const pool = examPool();
      const counts = {};
      pool.forEach(x => { const l = lectOf(x.q); counts[l] = (counts[l] || 0) + 1; });
      const start = function (lect) {
        const list = lect ? pool.filter(x => lectOf(x.q) === lect) : pool;
        const seen = {};   // the same question text never appears twice in one exam (a few topics share a stem)
        s.examQs = s.rng.shuffle(list.slice()).filter(x => !seen[x.q.q] && (seen[x.q.q] = 1)).slice(0, 15);
        s.total = s.examQs.length;
        ROUND.exam(s);
      };
      return App.render('מבחן תרגול', s.top(), h('div.card',
        h('h3', null, 'על איזה חומר להיבחן?'),
        h('p.small.muted', null, 'עד 15 שאלות בסדר אקראי. אחרי כל תשובה מופיע הסבר, יחד עם המצגת ומספר השקף.'),
        h('div.toggle-row', h('button.chip.on', { onclick: () => start(null) }, 'כל החומר (' + pool.length + ')'),
          Object.keys(App.LECT).filter(k => counts[k]).map(k => h('button.chip', { onclick: () => start(k) }, App.LECT[k].title + ' (' + counts[k] + ')')))));
    }
    const item = s.examQs[s.round];
    const order = s.rng.shuffle(item.q.options.map((o, i) => i));
    const qbox = h('div.quiz');
    const topic = item.e ? h('div.small.muted', { style: { marginBottom: '6px' } }, 'נושא: ', item.col && item.col !== 'basics'
      ? h('a', { href: '#/' + App.COLS[item.col].path + '/' + item.e.id, html: U.rich(item.e.nameHe) })
      : h('a', { href: '#/basics/' + item.e.id, html: U.rich(item.e.nameHe) })) : null;
    roundShell(s, [h('div.card', topic, qbox)]);
    mcq(qbox, item.q.q, order.map(i => item.q.options[i]), order.indexOf(item.q.answer), function (r) {
      s.answer(null, r.ok, 10, 10, null);
      qbox.appendChild(h('div.feedback.' + (r.ok ? 'ok' : 'bad'),
        h('div', { html: U.rich((r.ok ? '✔ נכון! ' : '✘ התשובה הנכונה: **' + item.q.options[item.q.answer] + '**') + (item.q.explain ? '\n' + item.q.explain : '')) }),
        item.q.src ? App.srcEl(item.q.src) : null));
      qbox.appendChild(nextBtn(s, s.round + 1 < s.total ? 'לשאלה הבאה ←' : 'לסיכום ←'));
    });
  };

  G.MODES = MODES;
  G.genConds = genConds;
})();
