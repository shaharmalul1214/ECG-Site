/* App shell + shared components. Global: App */
(function () {
  'use strict';
  const h = U.h;
  const App = (window.App = {});
  const CONTENT = (window.CONTENT = window.CONTENT || {});

  /* ---------- static labels ---------- */
  App.LECT = {
    'ecg1-basics': { pages: 42, short: 'אק״ג 1', title: 'אק״ג 1 – יסודות' },
    'ecg2-atrial': { pages: 45, short: 'אק״ג 2', title: 'אק״ג 2 – הפרעות קצב עלייתיות' },
    'ecg3-ventricular': { pages: 39, short: 'אק״ג 3', title: 'אק״ג 3 – הפרעות קצב חדריות' },
    'ecg4-pacemakers-blocks': { pages: 42, short: 'אק״ג 4', title: 'אק״ג 4 – חסמים וקוצבים' },
    'ecg5-electrolytes': { pages: 27, short: 'אק״ג 5', title: 'אק״ג 5 – הפרעות אלקטרוליטריות' },
    'cad6-coronary': { pages: 66, short: 'מחלות כליליות', title: 'מחלות לב כליליות – CAD/AP/ACS' },
    'hemodynamics-tests': { pages: 70, short: 'המודינמיקה', title: 'המודינמיקה של הלב ובדיקות אבחון' },
  };
  App.COLS = {
    conditions: { he: 'מחלות והפרעות', one: 'מחלה / הפרעה', icon: '🫀', path: 'conditions', tint: '#fff1f3' },
    treatments: { he: 'שיטות טיפול', one: 'שיטת טיפול', icon: '⚡', path: 'treatments', tint: '#eef6ff' },
    medications: { he: 'תרופות', one: 'תרופה', icon: '💊', path: 'medications', tint: '#f3efff' },
    tests: { he: 'בדיקות והמודינמיקה', one: 'בדיקה / מושג', icon: '🩺', path: 'tests', tint: '#e8f8f5' },
  };
  App.CATS = {
    conditions: {
      sinus: ['הפרעות קצב סינוסיות', 'var(--c-sinus)'], atrial: ['הפרעות קצב עלייתיות', 'var(--c-atrial)'],
      junctional: ['קצבים צמתיים', 'var(--c-junctional)'], ventricular: ['הפרעות קצב חדריות', 'var(--c-ventricular)'],
      blocks: ['חסמי הולכה', 'var(--c-blocks)'], pacemaker: ['קוצבים – תקלות וסיבוכים', 'var(--c-pacemaker)'],
      electrolytes: ['הפרעות אלקטרוליטריות', 'var(--c-electrolytes)'], coronary: ['מחלות לב כליליות', 'var(--c-coronary)'],
      other: ['נוספים', 'var(--c-other)'],
    },
    treatments: {
      maneuver: ['פעולות וגירוי וגאלי', '#0891b2'], electrical: ['טיפול חשמלי', '#d97706'], pacing: ['קיצוב', '#0d9488'],
      device: ['מכשירים מושתלים', '#4f46e5'], 'ablation-surgical': ['צריבה וניתוח', '#9333ea'], reperfusion: ['רה-פרפוזיה וצנתור', '#be123c'],
      resuscitation: ['החייאה', '#dc2626'], supportive: ['טיפול תומך', '#15803d'], nursing: ['טיפול סיעודי', '#db2777'], other: ['נוספים', '#475569'],
    },
    medications: {
      antiarrhythmic: ['אנטי-אריתמיות', '#7c3aed'], 'rate-control': ['האטת קצב', '#2563eb'], anticoagulant: ['נוגדי קרישה', '#b91c1c'],
      antiplatelet: ['נוגדי טסיות', '#e11d48'], thrombolytic: ['ממסי קרישים', '#c2410c'], nitrate: ['ניטרטים', '#0d9488'],
      analgesic: ['משככי כאב', '#64748b'], vasoactive: ['וזואקטיביות / החייאה', '#dc2626'], electrolyte: ['אלקטרוליטים', '#ca8a04'],
      lipid: ['הורדת שומנים', '#65a30d'], 'heart-failure': ['אי-ספיקת לב ולחץ דם', '#0891b2'], other: ['נוספות', '#475569'],
    },
    tests: {
      hemodynamics: ['המודינמיקה', '#0d9488'], 'ecg-monitoring': ['אק״ג וניטור', '#e11d48'], imaging: ['הדמיה', '#2563eb'],
      invasive: ['בדיקות פולשניות', '#7c3aed'], lab: ['בדיקות מעבדה', '#ca8a04'], other: ['נוספות', '#475569'],
    },
  };
  App.catLabel = (col, cat) => ((App.CATS[col] || {})[cat] || [cat, '#475569'])[0];
  App.catColor = (col, cat) => ((App.CATS[col] || {})[cat] || [cat, '#475569'])[1];

  /* ---------- content access ---------- */
  App.C = {
    all: col => CONTENT[col] || [],
    get: (col, id) => (CONTENT[col] || []).find(e => e.id === id),
    find: function (id) {
      for (const col of ['conditions', 'treatments', 'medications', 'tests']) {
        const e = App.C.get(col, id);
        if (e) return { col, e };
      }
      return null;
    },
    lessons: () => (CONTENT.basics || []).slice().sort((a, b) => (a.order || 99) - (b.order || 99)),
    norm: (k, def) => (CONTENT.norms && CONTENT.norms[k] && CONTENT.norms[k].v != null ? CONTENT.norms[k].v : def),
  };

  /* ---------- sources ---------- */
  function parseSrc(s) {
    const m = /^([a-z0-9-]+):p(\d+)(?:-p(\d+))?$/.exec(s || '');
    return m ? { lect: m[1], a: +m[2], b: m[3] ? +m[3] : +m[2] } : null;
  }
  App.srcText = function (srcs) {
    const by = {};
    (srcs || []).forEach(function (s) {
      const p = parseSrc(s);
      if (!p) return;
      (by[p.lect] = by[p.lect] || []).push(p.a === p.b ? String(p.a) : p.a + '–' + p.b);
    });
    return Object.keys(by).map(l => (App.LECT[l] ? App.LECT[l].short : l) + ' · שקף ' + U.uniq(by[l]).join(', ')).join(' | ');
  };
  // every reference is a button that opens the real slide (images live in slides/<lecture>/pNNN.png next to the site)
  App.srcEl = function (srcs) {
    if (!srcs || !srcs.length) return null;
    const by = {}, order = [];
    srcs.forEach(function (s) {
      const p = parseSrc(s);
      if (!p) return;
      if (!by[p.lect]) { by[p.lect] = []; order.push(p.lect); }
      by[p.lect].push(p);
    });
    if (!order.length) return null;
    const out = h('span.src', { title: 'לחצי כדי לראות את השקף במצגת' });
    order.forEach(function (l, i) {
      if (i) out.appendChild(document.createTextNode(' | '));
      out.appendChild(document.createTextNode((App.LECT[l] ? App.LECT[l].short : l) + ' · שקף '));
      const seen = {};
      let n = 0;
      by[l].forEach(function (p) {
        const key = p.a + '-' + p.b;
        if (seen[key]) return;
        seen[key] = 1;
        if (n++) out.appendChild(document.createTextNode(', '));
        out.appendChild(h('button.src-link', { type: 'button', 'aria-label': 'פתיחת שקף ' + p.a + ' במצגת',
          onclick: function (ev) { ev.preventDefault(); ev.stopPropagation(); App.slideViewer(l, p.a, p.b); } },
          p.a === p.b ? String(p.a) : p.a + '–' + p.b));
      });
    });
    return out;
  };

  /* ---------- slide viewer (lightbox) ---------- */
  App.slideViewer = function (lect, page, endPage) {
    const meta = App.LECT[lect] || {};
    const total = meta.pages || 99;
    const pad3 = n => ('00' + n).slice(-3);
    const url = n => 'slides/' + lect + '/p' + pad3(n) + '.png';
    let cur = Math.min(Math.max(1, page || 1), total);
    const lastFocus = document.activeElement;
    const img = h('img.sv-img', { alt: 'שקף מתוך המצגת', draggable: 'false' });
    const missing = h('div.sv-missing.hidden', 'תמונת השקף לא נמצאה. כדי לראות שקפים צריך להשאיר את התיקייה slides לצד קובץ האתר (אל תעתיקי את קובץ ה-HTML לבדו).');
    const count = h('div.sv-count'), range = h('div.sv-range');
    const closeBtn = h('button.btn.small', { type: 'button', 'aria-label': 'סגירה' }, '✕ סגירה');
    const prevBtn = h('button.btn.small', { type: 'button' }, '→ הקודם');
    const nextBtn = h('button.btn.small', { type: 'button' }, 'הבא ←');
    const stage = h('div.sv-stage', img, missing);
    const box = h('div.sv-box', h('div.sv-bar', h('div.sv-title', meta.title || lect), h('span.spacer'), count, closeBtn), range, stage,
      h('div.sv-nav', prevBtn, h('span.spacer'), h('span.small.muted', 'לחיצה על השקף מגדילה · חיצים במקלדת לדפדוף · Esc לסגירה'), h('span.spacer'), nextBtn));
    const ov = h('div.slide-viewer', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'שקף מהמצגת' }, box);
    function show() {
      img.classList.remove('zoom', 'hidden'); missing.classList.add('hidden');
      img.src = url(cur);
      count.textContent = 'שקף ' + cur + ' מתוך ' + total;
      const inRange = endPage && endPage > page && cur >= page && cur <= endPage;
      range.textContent = inRange ? 'חלק מהמקור המצוין: שקפים ' + page + '–' + endPage : '';
      range.style.display = inRange ? '' : 'none';
      prevBtn.disabled = cur <= 1; nextBtn.disabled = cur >= total;
      stage.scrollTop = 0; stage.scrollLeft = 0;
      [cur - 1, cur + 1].forEach(function (n) { if (n >= 1 && n <= total) (new Image()).src = url(n); });
    }
    img.addEventListener('error', function () { img.classList.add('hidden'); missing.classList.remove('hidden'); });
    img.addEventListener('click', function () { img.classList.toggle('zoom'); });
    function go(d) { const n = cur + d; if (n >= 1 && n <= total) { cur = n; show(); } }
    function close() {
      document.removeEventListener('keydown', onKey, true);
      window.removeEventListener('hashchange', close);
      document.body.style.overflow = '';
      ov.remove();
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { /* ignore */ } }
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(1); }     // RTL: left = forward
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(-1); }
    }
    prevBtn.addEventListener('click', () => go(-1));
    nextBtn.addEventListener('click', () => go(1));
    closeBtn.addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target === stage) close(); });
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('hashchange', close);
    document.body.style.overflow = 'hidden';
    document.body.appendChild(ov);
    show();
    closeBtn.focus();
  };

  /* ---------- page rendering ---------- */
  App.mount = document.getElementById('app');
  App.render = function (title, ...nodes) {
    U.clear(App.mount);
    U.append(App.mount, nodes);
    document.title = (title ? title + ' · ' : '') + 'הלב של לי אור · לומדים אק״ג';
    window.scrollTo(0, 0);
    App.markNav();
  };
  App.markNav = function () {
    const p = (Router.current && Router.current.path) || '/';
    U.$$('.nav a, .nav-search').forEach(function (a) {
      const sec = a.getAttribute('data-sec');
      a.classList.toggle('active', sec === '/' ? p === '/' : p.indexOf(sec) === 0);
    });
    // narrow screens: the nav scrolls sideways, so bring the active tab into view (relative scroll works in RTL too)
    const nav = document.querySelector('.nav'), act = document.querySelector('.nav a.active');
    if (!nav) return;
    if (act && nav.scrollWidth > nav.clientWidth + 2) {
      const nr = nav.getBoundingClientRect(), ar = act.getBoundingClientRect();
      if (ar.left < nr.left + 36) nav.scrollLeft -= nr.left + 36 - ar.left;
      else if (ar.right > nr.right - 10) nav.scrollLeft += ar.right - nr.right + 10;
    }
    // fade an edge only while tabs are still hidden beyond it (so "more" is visible, and gone once she reaches the end)
    const hint = function () {
      const max = nav.scrollWidth - nav.clientWidth, pos = Math.abs(nav.scrollLeft);
      nav.classList.toggle('more-end', max > 2 && pos < max - 2);
      nav.classList.toggle('more-start', max > 2 && pos > 2);
    };
    if (!nav._hint) { nav._hint = true; nav.addEventListener('scroll', hint, { passive: true }); window.addEventListener('resize', hint); }
    hint();
  };
  App.pageHead = (title, sub, crumbs) => h('div.page-head',
    crumbs ? h('div.crumbs', crumbs.map((c, i) => [i ? ' / ' : '', c[1] ? h('a', { href: '#' + c[1] }, c[0]) : c[0]])) : null,
    h('h1', { html: U.rich(title) }), sub ? h('p', { html: U.rich(sub) }) : null);

  /* ---------- small UI helpers ---------- */
  App.toast = function (msg, ms) {
    let t = U.$('.toast');
    if (!t) { t = h('div.toast', { role: 'status' }); document.body.appendChild(t); }
    t.innerHTML = U.rich(msg);
    t.classList.add('show');
    clearTimeout(t._tm);
    t._tm = setTimeout(() => t.classList.remove('show'), ms || 2600);
  };
  App.modal = function (content, opts) {
    const back = h('div.modal-back', { role: 'dialog', 'aria-modal': 'true' });
    const box = h('div.modal' + ((opts && opts.cls) ? '.' + opts.cls : ''));
    const close = () => { back.remove(); document.removeEventListener('keydown', esc); };
    const esc = ev => { if (ev.key === 'Escape') close(); };
    box.appendChild(h('button.x', { 'aria-label': 'סגירה', onclick: close }, '✕'));
    U.append(box, [content]);
    back.appendChild(box);
    back.addEventListener('click', ev => { if (ev.target === back) close(); });
    document.addEventListener('keydown', esc);
    document.body.appendChild(back);
    return { close, box };
  };
  App.confetti = function (emojis, n) {
    const wrap = h('div.confetti');
    const set = emojis || ['🎉', '❤️', '💖', '✨', '🎊', '💗'];
    for (let i = 0; i < (n || 46); i++) {
      wrap.appendChild(h('i', { style: { left: Math.random() * 100 + 'vw', fontSize: (14 + Math.random() * 18) + 'px', animationDuration: (2.2 + Math.random() * 2.2) + 's', animationDelay: (Math.random() * 0.6) + 's' } }, set[i % set.length]));
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 5200);
  };
  App.catChip = (col, cat) => h('span.chip.cat', { style: { background: App.catColor(col, cat) } }, App.catLabel(col, cat));

  /* ---------- entity card ---------- */
  App.entityCard = function (col, e, opts) {
    opts = opts || {};
    const learned = Store.isLearned(col + ':' + e.id);
    const card = h('a.card.link', { href: '#/' + App.COLS[col].path + '/' + e.id },
      learned ? h('span.badge.ok.badge-learned', null, '✓ נלמד') : null);
    if (opts.thumb && e.ecg && e.ecg.gen && ECG.gen[e.ecg.gen] && !ECG.genMeta[e.ecg.gen].twelve) {
      try {
        const s = ECG.make(e.ecg.gen, 1000 + (e.id.length * 97), { duration: 3.2, noise: 0.1, variant: e.ecg.variants && e.ecg.variants[0] });
        card.appendChild(h('div.thumb', ECG.strip(s, { pxPerMm: 3.4, heightMm: 24, calibration: false, showLead: false })));
      } catch (err) { /* thumbnail is decorative */ }
    }
    card.appendChild(h('h3', { html: U.rich(e.nameHe) }));
    if (e.nameEn) card.appendChild(h('div.en', null, e.nameEn));
    if (opts.cat !== false) card.appendChild(h('div', { style: { marginTop: '6px' } }, App.catChip(col, e.category)));
    if (e.summary && opts.summary !== false) card.appendChild(h('div.sum', { html: U.rich(e.summary.length > 140 ? e.summary.slice(0, 137) + '…' : e.summary) }));
    return card;
  };

  /* ---------- sections ---------- */
  const KIND_ICON = { definition: '📘', mechanism: '⚙️', causes: '🧩', types: '🗂️', symptoms: '🤒', ecg: '📈', complications: '⚠️', diagnosis: '🔎',
    treatment: '💉', nursing: '👩‍⚕️', notes: '📝', indications: '✅', contraindications: '⛔', procedure: '🛠️', 'nursing-before': '👩‍⚕️', 'nursing-during': '👩‍⚕️',
    'nursing-after': '👩‍⚕️', teaching: '🗣️', dosage: '💊', 'side-effects': '⚠️', antidote: '🧯', purpose: '🎯', 'normal-values': '📏', findings: '🔎', preparation: '📋' };
  App.sectionEl = function (s) {
    const ul = h('ul');
    (s.items || []).forEach(function (it) {
      ul.appendChild(h('li', h('span', { html: U.rich(it.t) }), App.srcEl(it.src)));
    });
    return h('section.sec', { id: 'sec-' + s.kind },
      h('h2', null, h('span', { 'aria-hidden': 'true' }, KIND_ICON[s.kind] || '•'), h('span', { html: U.rich(s.title) })), ul);
  };
  App.teacherEl = function (notes) {
    if (!notes || !notes.length) return null;
    return h('section.teacher',
      h('h2', null, '💡 דגשים וטיפים לזכור'),
      h('ul', notes.map(n => h('li', h('span', { html: U.rich(n.t) }), App.srcEl(n.src)))));
  };
  const STEP_NAMES = [['rhythm', 'קיצוב (סדיר / לא סדיר)'], ['rate', 'קצב (דופק)'], ['p', 'גלי P'], ['pr', 'מרווח PR'], ['qrs', 'קומפלקס QRS'], ['st', 'מקטע ST וגל T'], ['qt', 'מרווח QT'], ['other', 'מאפיינים נוספים']];
  App.STEP_NAMES = STEP_NAMES;
  App.criteriaEl = function (c, src) {
    if (!c) return null;
    const rows = STEP_NAMES.filter(s => c[s[0]]).map(function (s, i) {
      return h('tr', h('th', null, s[0] === 'other' ? null : h('span.step', null, String(STEP_NAMES.findIndex(x => x[0] === s[0]) + 1)), s[1]), h('td', { html: U.rich(c[s[0]]) }));
    });
    if (!rows.length) return null;
    return h('section.sec', { id: 'sec-criteria' }, h('h2', null, '📈', h('span', null, 'פענוח לפי 7 השלבים')),
      h('table.criteria', h('tbody', rows)), src ? h('div.sec-src', null, App.srcEl(src)) : null);
  };
  App.relatedEl = function (rel) {
    if (!rel) return null;
    const groups = [];
    ['conditions', 'treatments', 'medications', 'tests'].forEach(function (col) {
      const items = (rel[col] || []).map(id => App.C.get(col, id)).filter(Boolean);
      if (items.length) groups.push(h('div', { style: { marginBottom: '10px' } },
        h('div.small.muted', { style: { marginBottom: '4px' } }, App.COLS[col].icon + ' ' + App.COLS[col].he),
        h('div.related', items.map(e => h('a.chip', { href: '#/' + App.COLS[col].path + '/' + e.id }, h('span', { html: U.rich(e.nameHe) }))))));
    });
    return groups.length ? h('div.card', h('h3', null, '🔗 קשור לנושא'), groups) : null;
  };

  /* ---------- quiz ---------- */
  App.quizEl = function (id, quiz, title) {
    if (!quiz || !quiz.length) return null;
    const box = h('section.quiz', { id: 'quiz' });
    let i = 0, ok = 0;
    const order = U.rng(U.newSeed()).shuffle(quiz.map((_, k) => k));
    const head = h('h2', null, '🧠 ', title || 'בדיקה עצמית');
    const body = h('div');
    box.appendChild(head);
    box.appendChild(body);
    function show() {
      U.clear(body);
      if (i >= order.length) {
        Store.setQuizScore(id, ok, order.length);
        body.appendChild(h('div.feedback.' + (ok === order.length ? 'ok' : 'bad'), { html: U.rich('סיימת! **' + ok + ' / ' + order.length + '** תשובות נכונות' + (ok === order.length ? ' 🎉' : ' – שווה לעבור שוב על החומר.')) }));
        body.appendChild(h('div.row', { style: { marginTop: '10px' } }, h('button.btn.small', { onclick: () => { i = 0; ok = 0; show(); } }, '🔁 שוב')));
        if (ok === order.length && order.length >= 3) App.confetti(null, 26);
        return;
      }
      const q = quiz[order[i]];
      const opts = U.rng(U.newSeed()).shuffle(q.options.map((o, k) => ({ o, k })));
      body.appendChild(h('div.small.muted', null, 'שאלה ' + (i + 1) + ' מתוך ' + order.length));
      body.appendChild(h('div.q', { html: U.rich(q.q) }));
      const choices = h('div.choices');
      opts.forEach(function (op) {
        const b = h('button.choice', { html: U.rich(op.o) });
        b.addEventListener('click', function () {
          const right = op.k === q.answer;
          if (right) ok++;
          U.$$('.choice', choices).forEach(function (c, idx) {
            c.disabled = true;
            if (opts[idx].k === q.answer) c.classList.add('correct');
          });
          if (!right) b.classList.add('wrong');
          body.appendChild(h('div.feedback.' + (right ? 'ok' : 'bad'), h('span', { html: U.rich((right ? '✔ נכון! ' : '✘ לא בדיוק. ') + (q.explain || '')) }), App.srcEl(q.src)));
          body.appendChild(h('div.row', { style: { marginTop: '10px' } }, h('button.btn.primary.small', { onclick: () => { i++; show(); } }, i + 1 < order.length ? 'לשאלה הבאה ←' : 'לסיכום')));
        });
        choices.appendChild(b);
      });
      body.appendChild(choices);
    }
    show();
    return box;
  };

  /* ---------- ECG viewer ---------- */
  const OV_KEYS = [['p', 'P'], ['pr', 'PR'], ['qrs', 'QRS'], ['st', 'ST'], ['t', 'T'], ['qt', 'QT'], ['rr', 'R-R'], ['marks', 'סימונים']];
  App.ecgViewer = function (cfg) {
    cfg = cfg || {};
    const box = h('div.ecg-box');
    const meta = cfg.gen ? ECG.genMeta[cfg.gen] : null;
    const twelve = !!(meta && meta.twelve);
    const realList = (cfg.real && window.REAL_ECGS) ? window.REAL_ECGS.filter(r => r.labels.some(l => cfg.real.indexOf(l) >= 0)) : [];
    let mode = cfg.gen ? 'gen' : (realList.length ? 'real' : null);
    if (!mode) return null;
    let seed = cfg.seed || U.newSeed(), variant = cfg.variant || null, realIdx = 0;
    let px = twelve ? 3.4 : 4.6;
    const ov = Object.assign({}, cfg.overlays || {});
    let calipers = false;
    const tabs = h('div.ecg-tabs');
    const scroll = h('div.ecg-scroll');
    const controls = h('div.ecg-controls');
    const caption = h('div.ecg-caption');
    if (cfg.gen && realList.length) {
      tabs.appendChild(h('button.chip' + (mode === 'gen' ? '.on' : ''), { onclick: () => { mode = 'gen'; draw(true); } }, '🖥️ דוגמה ממוחשבת'));
      tabs.appendChild(h('button.chip' + (mode === 'real' ? '.on' : ''), { onclick: () => { mode = 'real'; draw(true); } }, '🏥 אק״ג אמיתי (' + realList.length + ')'));
      box.appendChild(tabs);
    }
    box.appendChild(scroll);
    box.appendChild(controls);
    box.appendChild(caption);

    function current() {
      if (mode === 'real') return window.ECG_REAL.spec(realList[realIdx % realList.length]);
      return ECG.make(cfg.gen, seed, { variant: variant || undefined, noise: cfg.noise == null ? 0.25 : cfg.noise });
    }
    function draw(rebuildControls) {
      U.$$('.ecg-tabs .chip', box).forEach((c, i) => c.classList.toggle('on', (i === 0) === (mode === 'gen')));
      const spec = current();
      box._spec = spec;
      U.clear(scroll);
      const isTwelve = spec.leads && spec.leads.length > 1;
      let el;
      if (isTwelve) {
        const hl = {};
        if (ov.marks && spec.truth) {
          (spec.truth.stUp || []).forEach(L => (hl[L] = 'up'));
          (spec.truth.stDown || []).forEach(L => (hl[L] = 'down'));
          (spec.truth.leads || []).forEach(L => (hl[L] = spec.truth.st === 'depressed' ? 'down' : 'up'));
        }
        el = ECG.twelve(spec, { pxPerMm: px, highlight: hl });
      } else {
        el = ECG.strip(spec, { pxPerMm: px, overlays: mode === 'gen' && anyOv() ? ov : null, calipers, lead: spec.real ? spec.real.mainLead : 'II', aria: cfg.title ? 'רצועת אק״ג: ' + cfg.title : null });
      }
      scroll.appendChild(el);
      if (rebuildControls !== false) buildControls(spec, isTwelve);
      caption.innerHTML = '';
      if (mode === 'real') {
        const r = realList[realIdx % realList.length];
        caption.appendChild(h('span', { html: U.rich('**הקלטה אמיתית** · ' + (r.title || '') + ' · מקור: ' + r.source + ' (רישיון ' + r.license + ') · רשומה ' + r.record) }));
      } else {
        caption.appendChild(h('span', null, (isTwelve ? 'אק״ג 12 לידים' : 'רצועת קצב · ליד II') + ' · 25 מ״מ/שנייה · 10 מ״מ/mV · ציור ממוחשב מקורי (לא מהמצגות)' + (spec.variant ? ' · וריאציה: ' : '')));
        if (spec.variant) caption.appendChild(h('bdi', { dir: 'ltr' }, spec.variant));
      }
      if (cfg.onDraw) cfg.onDraw(spec);
    }
    function anyOv() { return Object.keys(ov).some(k => ov[k]); }
    function buildControls(spec, isTwelve) {
      U.clear(controls);
      if (mode === 'gen') controls.appendChild(h('button.btn.small', { onclick: () => { seed = U.newSeed(); draw(false); } }, '🔄 דוגמה חדשה'));
      else if (realList.length > 1) controls.appendChild(h('button.btn.small', { onclick: () => { realIdx++; draw(false); } }, '➡️ הקלטה הבאה'));
      if (mode === 'gen' && cfg.variants && cfg.variants.length > 1) {
        cfg.variants.forEach(function (v) {
          const b = h('button.toggle' + (variant === v ? '.on' : ''), { style: variant === v ? { background: 'var(--ink)' } : null, onclick: () => { variant = variant === v ? null : v; seed = U.newSeed(); draw(true); } }, v);
          controls.appendChild(b);
        });
      }
      if (!isTwelve && mode === 'gen') {
        controls.appendChild(h('span.spacer'));
        OV_KEYS.forEach(function (k) {
          const st = ECG.OVERLAY_STYLE[k[0]];
          const color = st ? st.stroke : '#b91c1c';
          const b = h('button.toggle' + (ov[k[0]] ? '.on' : ''), { title: 'סימון ' + k[1], style: ov[k[0]] ? { background: color } : { color }, onclick: () => { ov[k[0]] = !ov[k[0]]; draw(true); } }, k[1]);
          controls.appendChild(b);
        });
      }
      if (isTwelve && mode === 'gen') {
        controls.appendChild(h('button.toggle' + (ov.marks ? '.on' : ''), { style: ov.marks ? { background: '#b91c1c' } : { color: '#b91c1c' }, onclick: () => { ov.marks = !ov.marks; draw(true); } }, 'סמני לידים עם שינויי ST'));
      }
      if (!isTwelve) controls.appendChild(h('button.toggle' + (calipers ? '.on' : ''), { style: calipers ? { background: '#7c3aed' } : { color: '#7c3aed' }, onclick: () => { calipers = !calipers; draw(true); } }, '📏 קליפר'));
      controls.appendChild(h('button.toggle', { title: 'הקטנה', onclick: () => { px = Math.max(2.4, px - 0.6); scroll.classList.add('zoomed'); draw(false); } }, '−'));
      controls.appendChild(h('button.toggle', { title: 'הגדלה', onclick: () => { px = Math.min(8, px + 0.6); scroll.classList.add('zoomed'); draw(false); } }, '+'));
    }
    draw(true);
    box.redraw = draw;
    return box;
  };

  /* ---------- learned toggle ---------- */
  App.learnBtn = function (key) {
    const b = h('button.btn.learn-btn');
    const paint = () => { const on = Store.isLearned(key); b.classList.toggle('on', on); b.textContent = on ? '✓ סימנתי כנלמד' : 'סמני כנלמד'; };
    b.addEventListener('click', () => { Store.setLearned(key, !Store.isLearned(key)); paint(); if (Store.isLearned(key)) App.toast('כל הכבוד! עוד נושא בכיס 💪'); });
    paint();
    return b;
  };
})();
