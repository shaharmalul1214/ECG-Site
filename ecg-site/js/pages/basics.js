/* ECG fundamentals: lesson list, lesson pages and interactive widgets. */
(function () {
  'use strict';
  const h = U.h;
  const P = (App.pages = App.pages || {});
  const W = (App.widgets = {});

  P.basicsIndex = function () {
    const lessons = App.C.lessons();
    const done = lessons.filter(l => Store.isLearned('basics:' + l.id)).length;
    const head = App.pageHead('📚 יסודות ופענוח אק״ג', 'מה האק״ג רושם, איך קוראים את הנייר, הגלים והמרווחים, איך מחשבים קצב – ושיטת הפענוח בשבעה שלבים. לפי הסדר של אק״ג 1.');
    const list = h('div.grid.cols-2', lessons.map(function (l, i) {
      const learned = Store.isLearned('basics:' + l.id);
      return h('a.card.link', { href: '#/basics/' + l.id },
        learned ? h('span.badge.ok.badge-learned', null, '✓ נלמד') : null,
        h('div.section-card', h('div.ico', { style: { background: '#fff1f3', color: 'var(--primary)', fontWeight: 800 } }, String(i + 1)),
          h('div', h('h3', { html: U.rich(l.title) }), l.intro ? h('div.sum', { html: U.rich(l.intro.length > 150 ? l.intro.slice(0, 147) + '…' : l.intro) }) : null)));
    }));
    App.render('יסודות ופענוח', head,
      h('div.row', { style: { marginBottom: '16px' } }, h('span.chip', null, lessons.length + ' שיעורים'), h('span.chip', null, '✓ ' + done + ' נלמדו'),
        h('a.btn.small.primary', { href: '#/game/steps' }, '🎮 לתרגול 7 השלבים')),
      lessons.length ? list : h('div.empty', null, 'התוכן בהכנה…'));
  };

  P.lesson = function (id) {
    const lessons = App.C.lessons();
    const idx = lessons.findIndex(l => l.id === id);
    const l = lessons[idx];
    if (!l) return P.notFound();
    const body = h('div');
    if (l.intro) body.appendChild(h('div.summary-box', h('span', { html: U.rich(l.intro) }), App.srcEl(l.src)));
    (l.blocks || []).forEach(function (b) {
      if (b.type === 'text') {
        body.appendChild(h('section.sec', b.title ? h('h2', null, h('span', { html: U.rich(b.title) })) : null,
          h('ul', (b.items || []).map(it => h('li', h('span', { html: U.rich(it.t) }), App.srcEl(it.src))))));
      } else if (b.type === 'table') {
        body.appendChild(h('section.sec', b.title ? h('h2', null, h('span', { html: U.rich(b.title) })) : null,
          h('div', { style: { overflowX: 'auto' } }, h('table.data',
            b.head ? h('thead', h('tr', b.head.map(c => h('th', { html: U.rich(c) })))) : null,
            h('tbody', (b.rows || []).map(r => h('tr', r.map(c => h('td', { html: U.rich(c) }))))))),
          h('div.sec-src', null, App.srcEl(b.src))));
      } else if (b.type === 'note') {
        body.appendChild(h('section.teacher', h('h2', null, '💡 לזכור'), h('p', { style: { margin: 0 } }, h('span', { html: U.rich(b.t) }), App.srcEl(b.src))));
      } else if (b.type === 'exercise') {
        const ans = h('div.feedback.ok.hidden', h('span', { html: U.rich('**תשובה:** ' + b.answer + (b.explain ? '\n' + b.explain : '')) }), App.srcEl(b.src));
        body.appendChild(h('section.quiz', h('h2', null, '✏️ תרגיל'), h('div.q', { html: U.rich(b.q) }),
          h('button.btn.small', { onclick: ev => { ans.classList.toggle('hidden'); ev.target.textContent = ans.classList.contains('hidden') ? 'הציגי תשובה' : 'הסתירי תשובה'; } }, 'הציגי תשובה'), ans));
      } else if (b.type === 'widget' && W[b.widget]) {
        body.appendChild(W[b.widget]());
      }
    });
    const quiz = App.quizEl('basics:' + l.id, l.quiz, 'בדיקה עצמית');
    if (quiz) body.appendChild(quiz);
    body.appendChild(h('div.row', { style: { margin: '14px 0' } }, App.learnBtn('basics:' + l.id)));
    body.appendChild(h('div.lesson-nav',
      idx > 0 ? h('a.btn.small', { href: '#/basics/' + lessons[idx - 1].id }, '→ ' + lessons[idx - 1].title) : h('span'),
      idx < lessons.length - 1 ? h('a.btn.small.primary', { href: '#/basics/' + lessons[idx + 1].id }, lessons[idx + 1].title + ' ←') : h('a.btn.small.primary', { href: '#/game/steps' }, 'לתרגול במשחק 🎮')));
    App.render(l.title, App.pageHead((idx + 1) + '. ' + l.title, null, [['יסודות ופענוח', '/basics'], [l.title]]), body);
  };

  /* ===================== widgets ===================== */
  function widgetBox(title, ...kids) { return h('div.widget', h('h3', null, '🧪 ', title), kids); }

  // 1) conduction system <-> ECG waves (wording from אק"ג 1, שקפים 2, 13, 14, 16, 18)
  const COND = [
    { id: 'sa', name: 'SA node', he: 'קוצב הלב – SA node', ov: { p: 1 }, t: 'הגל המייצג את ההולכה החשמלית המתחילה ב-SA node ומתפשטת בתוך העלייה: **גל P** = דה-פולריזציה (ובעקבותיה התכווצות) של שריר העליות.', src: ['ecg1-basics:p13'] },
    { id: 'av', name: 'AV node', he: 'AV node', ov: { pr: 1, p: 1 }, t: '**מרווח PR** – הזמן מגירוי ה-SA node, התכווצות העליות והולכה דרך ה-AV node (שם יש "האטה"), לפני התחלת התכווצות החדרים.', src: ['ecg1-basics:p18'] },
    { id: 'his', name: 'Bundle of His', he: 'צרור היס, הענפים וסיבי פורקינייה', ov: { qrs: 1 }, t: '**קומפלקס QRS** = דה-פולריזציה (ובעקבותיה התכווצות) בשריר החדר – "כיווץ של חדרים".', src: ['ecg1-basics:p14'] },
    { id: 'rep', name: 'Repolarization', he: 'רה-פולריזציה של החדרים', ov: { t: 1 }, t: '**גל T** = רה-פולריזציה (ובעקבותיה הרפיה) של החדר. בא אחרי קומפלקס QRS.', src: ['ecg1-basics:p16'] },
  ];
  W.conduction = function () {
    const spec = ECG.make('nsr', 4242, { duration: 4, noise: 0 });
    const stripHolder = h('div.ecg-scroll', { style: { maxWidth: '100%' } });
    const info = h('div.feedback.ok', { style: { minHeight: '64px' } }, 'לחצי על חלק במערכת ההולכה כדי לראות איזה חלק באק״ג הוא יוצר.');
    const svgNS = 'http://www.w3.org/2000/svg';
    const wrap = h('div', { style: { display: 'grid', gridTemplateColumns: 'minmax(220px, 340px) 1fr', gap: '14px', alignItems: 'center' } });
    const svgHolder = h('div');
    svgHolder.innerHTML =
      '<svg class="conduction-svg" viewBox="0 0 300 300" role="img" aria-label="מערכת ההולכה בלב">' +
      '<path d="M150 285 C 70 230, 22 170, 30 105 C 36 55, 85 30, 120 52 C 135 62, 145 74, 150 84 C 155 74, 165 62, 180 52 C 215 30, 264 55, 270 105 C 278 170, 230 230, 150 285 Z" fill="#ffe4e8" stroke="#f9a8b8" stroke-width="3"/>' +
      '<path d="M48 128 Q150 142 252 128" fill="none" stroke="#f9a8b8" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<g font-size="12" fill="#be123c" font-weight="700" text-anchor="middle"><text x="100" y="112">עלייה ימנית</text><text x="208" y="104">עלייה שמאלית</text>' +
      '<text x="86" y="186">חדר ימין</text><text x="222" y="180">חדר שמאל</text></g>' +
      '<g class="node" data-id="his"><path d="M150 136 L150 168" stroke="#7c3aed" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M150 168 Q140 210 112 250 M150 168 Q162 210 190 252" stroke="#7c3aed" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<path d="M112 250 q-18 -6 -28 -30 M112 250 q-30 -2 -50 -40 M190 252 q22 -8 34 -34 M190 252 q34 -4 52 -44 M120 238 q-14 -14 -16 -36 M182 240 q16 -14 20 -38" stroke="#a78bfa" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>' +
      '<path d="M86 76 Q118 100 140 128" stroke="#e11d48" stroke-width="2" fill="none" stroke-dasharray="4 4"/>' +
      '<g class="node" data-id="sa"><circle cx="82" cy="72" r="12" fill="#e11d48"/><text x="82" y="76" font-size="9" fill="#fff" text-anchor="middle" font-weight="800">SA</text></g>' +
      '<g class="node" data-id="av"><circle cx="146" cy="130" r="11" fill="#ea580c"/><text x="146" y="134" font-size="9" fill="#fff" text-anchor="middle" font-weight="800">AV</text></g>' +
      '<g class="node" data-id="rep"><rect x="210" y="236" width="62" height="24" rx="8" fill="#0d9488"/><text x="241" y="252" font-size="10" fill="#fff" text-anchor="middle" font-weight="700">הרפיה ←T</text></g>' +
      '</svg>';
    function select(id) {
      const c = COND.find(x => x.id === id);
      U.$$('.node', svgHolder).forEach(n => n.classList.toggle('hl-on', n.getAttribute('data-id') === id));
      U.clear(stripHolder);
      stripHolder.appendChild(ECG.strip(spec, { pxPerMm: 6, heightMm: 30, overlays: Object.assign({}, c.ov), calibration: false }));
      info.innerHTML = '';
      info.appendChild(h('span', { html: U.rich('**' + c.he + ':** ' + c.t) }));
      info.appendChild(App.srcEl(c.src));
    }
    U.$$('.node', svgHolder).forEach(n => n.addEventListener('click', () => select(n.getAttribute('data-id'))));
    stripHolder.appendChild(ECG.strip(spec, { pxPerMm: 6, heightMm: 30, calibration: false }));
    wrap.appendChild(svgHolder);
    wrap.appendChild(h('div', stripHolder, info,
      h('div.small.muted', { style: { marginTop: '6px' } }, 'מסלול ההולכה: SA node ← AV node ← Bundle of His ← Bundle Branches ← Purkinje fibers ', App.srcEl(['ecg1-basics:p2']))));
    const box = widgetBox('מערכת ההולכה ↔ גלי האק״ג', wrap);
    if (window.matchMedia && window.matchMedia('(max-width: 700px)').matches) wrap.style.gridTemplateColumns = '1fr';
    return box;
  };

  // 2) ECG paper explorer (אק"ג 1, שקף 5)
  W.paper = function () {
    const spec = { duration: 4, beats: [], pWaves: [], spikes: [], continuous: [], leads: ['II'] };
    const el = ECG.strip(spec, { pxPerMm: 7, heightMm: 30, calipers: true, showLead: false, calibration: false });
    const facts = h('div.grid.cols-4', { style: { marginTop: '10px' } },
      [['קובייה קטנה (אופקית)', '0.04 שניות'], ['קובייה גדולה (אופקית)', '0.20 שניות'], ['קובייה קטנה (אנכית)', '1 מילימטר'], ['קובייה גדולה (אנכית)', '5 מילימטר']]
        .map(f => h('div.stat', h('b', { html: U.rich(f[1]) }), h('span', null, f[0]))));
    return widgetBox('נייר האק״ג – גררי על הנייר כדי למדוד',
      h('div.ecg-scroll', el), facts,
      h('p.small.muted', { style: { marginTop: '8px', marginBottom: 0 } }, 'לזכור: כ-5 ריבועים גדולים = שנייה אחת · 300 ריבועים גדולים בדקה ', App.srcEl(['ecg1-basics:p5'])));
  };

  // 3) waves & intervals on one enlarged beat
  W.waves = function () {
    const spec = ECG.make('nsr', 777, { duration: 3.2, noise: 0 });
    const holder = h('div.ecg-scroll');
    const ov = { p: 1 };
    const toggles = h('div.toggle-row', { style: { marginTop: '8px' } });
    function draw() {
      U.clear(holder);
      holder.appendChild(ECG.strip(spec, { pxPerMm: 8, heightMm: 30, overlays: ov, calibration: true, focusBeat: 0 }));
      U.clear(toggles);
      [['p', 'גל P'], ['pr', 'מרווח PR'], ['qrs', 'QRS'], ['st', 'מקטע ST'], ['t', 'גל T'], ['qt', 'מרווח QT']].forEach(function (k) {
        const color = ECG.OVERLAY_STYLE[k[0]].stroke;
        toggles.appendChild(h('button.toggle' + (ov[k[0]] ? '.on' : ''), { style: ov[k[0]] ? { background: color } : { color }, onclick: () => { ov[k[0]] = !ov[k[0]]; draw(); } }, k[1]));
      });
    }
    draw();
    const norms = [['prMin', 'prMax', 'מרווח PR', 'שניות'], ['qtMin', 'qtMax', 'מרווח QT', 'שניות']];
    const rows = [];
    norms.forEach(n => { const a = App.C.norm(n[0]), b = App.C.norm(n[1]); if (a != null && b != null) rows.push(h('div.stat', h('b', { html: U.rich(a + '–' + b) }), h('span', null, n[2] + ' (' + n[3] + ')'))); });
    const qrsMax = App.C.norm('qrsMax'), pMax = App.C.norm('pMaxDur');
    if (qrsMax != null) rows.push(h('div.stat', h('b', { html: U.rich('< ' + qrsMax) }), h('span', null, 'רוחב QRS (שניות)')));
    if (pMax != null) rows.push(h('div.stat', h('b', { html: U.rich('≤ ' + pMax) }), h('span', null, 'אורך גל P (שניות)')));
    return widgetBox('הגלים והמרווחים – הדליקי סימון כדי לראות כל חלק', holder, toggles, rows.length ? h('div.grid.cols-4', { style: { marginTop: '10px' } }, rows) : null);
  };

  // 4) 12 leads
  W.leads = function () {
    const spec = ECG.make('nsr', 1212, { duration: 10, leads: ECG.LEADS, noise: 0.15 });
    spec.leads = ECG.LEADS;
    return widgetBox('אק״ג 12 לידים – כך נראה אק״ג תקין', h('div.ecg-scroll', ECG.twelve(spec, { pxPerMm: 3.2 })),
      h('p.small.muted', { style: { marginTop: '8px', marginBottom: 0 } }, 'לידים של הגפיים: I, II, III, aVR, aVL, aVF · לידים חזיים: V1–V6. בשורה התחתונה – ליד II לאורך 10 שניות (רצועת קצב).'));
  };

  // 5) rate calculation practice (אק"ג 1, שקפים 29–30)
  W.rate = function () {
    const holder = h('div.ecg-scroll');
    const q = h('div.q');
    const input = h('input.search', { type: 'number', inputmode: 'numeric', placeholder: 'הדופק שחישבת (לדקה)', style: { maxWidth: '220px' } });
    const fb = h('div');
    let spec, regular;
    function next() {
      regular = Math.random() < 0.6;
      const key = regular ? U.rng(U.newSeed()).pick(['nsr', 'sinus-brady', 'sinus-tachy', 'avb1']) : U.rng(U.newSeed()).pick(['afib', 'sinus-arrhythmia']);
      spec = ECG.make(key, U.newSeed(), { noise: 0.15 });
      U.clear(holder);
      holder.appendChild(ECG.strip(spec, { pxPerMm: 4.6, calipers: true, overlays: null }));
      q.innerHTML = U.rich(regular
        ? 'הקצב **סדיר**: ספרי כמה משבצות גדולות יש בין שני קומפלקסים רצופים, וחלקי את 300 במספר הזה.'
        : 'הקצב **לא סדיר**: ספרי כמה קומפלקסים של QRS יש ברצועה של 6 שניות (30 משבצות גדולות) והכפילי ב-10.');
      input.value = '';
      U.clear(fb);
    }
    function check() {
      const v = parseFloat(input.value);
      if (!isFinite(v)) return;
      const m = ECG.measure(spec);
      let truth, how;
      if (regular) {
        const rr = m.rr.reduce((a, b) => a + b, 0) / m.rr.length, big = rr / 0.2;
        truth = Math.round(300 / big);
        how = 'בין שני QRS יש בערך **' + U.fmt(big, 1) + '** משבצות גדולות ← 300 ÷ ' + U.fmt(big, 1) + ' ≈ **' + truth + ' לדקה**.';
      } else {
        const n = spec.beats.filter(b => b.t >= 0 && b.t < 6).length;
        truth = n * 10;
        how = 'ברצועה של 6 שניות יש **' + n + '** קומפלקסים ← ' + n + ' × 10 = **' + truth + ' לדקה**.';
      }
      const ok = Math.abs(v - truth) <= Math.max(8, truth * 0.1);
      U.clear(fb);
      fb.appendChild(h('div.feedback.' + (ok ? 'ok' : 'bad'), h('span', { html: U.rich((ok ? '✔ מצוין! ' : '✘ כמעט. ') + how) }), App.srcEl(['ecg1-basics:p29-p30'])));
    }
    input.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
    next();
    return widgetBox('תרגול חישוב קצב', q, holder, h('div.row', { style: { marginTop: '10px' } }, input, h('button.btn.primary.small', { onclick: check }, 'בדיקה'), h('button.btn.small', { onclick: next }, 'רצועה אחרת')), fb);
  };

  // 6) the 7 steps (אק"ג 1, שקף 26)
  W.steps = function () {
    const steps = ['קבעי את הקיצוב (סדיר / לא סדיר)', 'חשבי את הקצב', 'זהי את גלי P', 'מדדי את מרווח PR', 'זהי ומדדי את קומפלקס QRS', 'הערכי את מקטע ST וגל T', 'מדדי את מרווח QT'];
    return widgetBox('שלבי פענוח אק״ג',
      h('ol', { style: { margin: '0 0 10px', paddingInlineStart: '1.4em' } }, steps.map(s => h('li', { html: U.rich(s) }))),
      h('div.row', h('a.btn.primary.small', { href: '#/game/steps' }, '🎮 תרגלי את 7 השלבים על רצועות אמיתיות-למראה'), App.srcEl(['ecg1-basics:p26'])));
  };

  // 7) calipers practice
  W.calipers = function () {
    const spec = ECG.make('avb1', U.newSeed(), { noise: 0.1 });
    return widgetBox('קליפר – מדידת מרווחים', h('p.small', { style: { marginTop: 0 } }, 'גררי עם העכבר (או האצבע) מתחילת גל P ועד תחילת ה-QRS כדי למדוד מרווח PR. אפשר למדוד גם R-R ולקבל את הדופק.'),
      h('div.ecg-scroll', ECG.strip(spec, { pxPerMm: 6, calipers: true })));
  };
})();
