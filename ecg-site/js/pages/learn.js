/* Collection index pages + entity pages (conditions / treatments / medications / tests). */
(function () {
  'use strict';
  const h = U.h;
  const P = (App.pages = App.pages || {});

  const INTRO = {
    conditions: 'הפרעות הקצב, החסמים, ההפרעות האלקטרוליטריות ומחלות הלב הכליליות מהקורס – כל אחת עם רצועת אק״ג חיה, מאפייני פענוח, טיפול ודגשים לזכור.',
    treatments: 'שיטות הטיפול שנלמדו – מגירוי וגאלי והיפוך חשמלי ועד קוצבים, צנתורים והחייאה – כולל התוויות וטיפול סיעודי.',
    medications: 'התרופות שהוזכרו בקורס, מסודרות לפי קבוצות: מנגנון, התוויות, תופעות לוואי ודגשים סיעודיים – כפי שמופיעים במצגות.',
    tests: 'המודינמיקה של הלב ובדיקות האבחון – מה כל בדיקה בודקת, הכנה והשגחה סיעודית.',
  };

  P.collection = function (col, query) {
    const meta = App.COLS[col];
    const items = App.C.all(col);
    const cats = Object.keys(App.CATS[col]).filter(c => items.some(e => e.category === c));
    let activeCat = query && query.cat && cats.indexOf(query.cat) >= 0 ? query.cat : null;
    let q = '';
    const search = h('input.search', { type: 'search', placeholder: 'חיפוש ב' + meta.he + '…', 'aria-label': 'חיפוש' });
    const chips = h('div.toggle-row', { style: { margin: '12px 0 18px' } });
    const list = h('div');
    const learnedN = items.filter(e => Store.isLearned(col + ':' + e.id)).length;

    function paintChips() {
      U.clear(chips);
      chips.appendChild(h('button.chip' + (!activeCat ? '.on' : ''), { onclick: () => { activeCat = null; paint(); } }, 'הכול (' + items.length + ')'));
      cats.forEach(c => chips.appendChild(h('button.chip' + (activeCat === c ? '.on' : ''), { onclick: () => { activeCat = activeCat === c ? null : c; paint(); } },
        h('span.dot', { style: { color: App.catColor(col, c) } }), App.catLabel(col, c) + ' (' + items.filter(e => e.category === c).length + ')')));
    }
    function matches(e) {
      if (!q) return true;
      const hay = U.norm([e.nameHe, e.nameEn, (e.aka || []).join(' '), e.summary, e.drugClass].join(' '));
      return U.norm(q).split(' ').every(w => hay.indexOf(w) >= 0);
    }
    function paint() {
      paintChips();
      U.clear(list);
      const shown = cats.filter(c => !activeCat || c === activeCat);
      let total = 0;
      shown.forEach(function (c) {
        const es = items.filter(e => e.category === c && matches(e));
        if (!es.length) return;
        total += es.length;
        list.appendChild(h('h2', { style: { margin: '18px 0 10px', display: 'flex', alignItems: 'center', gap: '8px' } },
          h('span.legend-dot', { style: { background: App.catColor(col, c), width: '14px', height: '14px' } }), App.catLabel(col, c)));
        list.appendChild(h('div.grid.cols-3', es.map(e => App.entityCard(col, e, { thumb: col === 'conditions', cat: false }))));
      });
      if (!total) list.appendChild(h('div.empty', null, items.length ? 'לא נמצאו תוצאות 🤔' : 'הפרק הזה עוד בכתיבה מתוך המצגות ✍️ בקרוב יופיע כאן'));
    }
    search.addEventListener('input', U.debounce(() => { q = search.value.trim(); paint(); }, 120));
    paint();
    const head = App.pageHead(meta.icon + ' ' + meta.he, INTRO[col]);
    head.appendChild(h('div.row', { style: { marginTop: '10px' } },
      h('span.chip', null, items.length + ' נושאים'), h('span.chip', null, '✓ נלמדו ' + learnedN),
      h('div.progress', { style: { flex: '1', minWidth: '120px', maxWidth: '260px' } }, h('i', { style: { width: (items.length ? 100 * learnedN / items.length : 0) + '%' } }))));
    const page = [head, search, chips, list];
    if (window.Easter) { const egg = Easter.collectionHook(col); if (egg) page.push(egg); }
    App.render(meta.he, page);
  };

  P.entity = function (col, id) {
    const e = App.C.get(col, id);
    if (!e) return P.notFound();
    const meta = App.COLS[col];
    const key = col + ':' + e.id;
    const main = h('div');
    const side = h('aside.side');

    if (e.summary) main.appendChild(h('div.summary-box', { html: U.rich(e.summary) }));
    if (e.ecg && (e.ecg.gen || e.ecg.real)) {
      const v = App.ecgViewer({ gen: e.ecg.gen, variants: e.ecg.variants, real: e.ecg.real, title: e.nameHe });
      if (v) main.appendChild(v);
    }
    const crit = App.criteriaEl(e.criteria, e.criteriaSrc);
    if (crit) main.appendChild(crit);
    const teacher = App.teacherEl(e.teacherNotes);
    const secs = e.sections || [];
    // teacher notes right after the first section (definition) so they stay visible
    secs.forEach(function (s, i) {
      main.appendChild(App.sectionEl(s));
      if (i === 0 && teacher) main.appendChild(teacher);
    });
    if (!secs.length && teacher) main.appendChild(teacher);
    const quiz = App.quizEl(key, e.quiz, 'בדיקה עצמית – ' + e.nameHe);
    if (quiz) main.appendChild(quiz);

    // side: learned, facts, toc, related, prev/next
    side.appendChild(h('div.card', h('div.row', App.learnBtn(key)),
      e.drugClass ? h('p.small', { style: { marginTop: '10px', marginBottom: 0 }, html: U.rich('**קבוצה:** ' + e.drugClass) }) : null,
      (e.aka && e.aka.length) ? h('p.small.muted', { style: { marginTop: '8px', marginBottom: 0 }, html: U.rich('שמות נוספים: ' + e.aka.join(' · ')) }) : null,
      Store.quizScore(key) ? h('p.small.muted', { style: { marginTop: '8px', marginBottom: 0 } }, 'הציון הטוב שלך בבוחן: ' + Store.quizScore(key).ok + '/' + Store.quizScore(key).n) : null));
    const toc = h('div.card', h('h3', null, '📑 בעמוד הזה'));
    const tocList = h('div.related');
    if (crit) tocList.appendChild(h('a.chip', { href: 'javascript:void 0', onclick: () => document.getElementById('sec-criteria').scrollIntoView({ behavior: 'smooth' }) }, 'פענוח'));
    secs.forEach(s => tocList.appendChild(h('a.chip', { href: 'javascript:void 0', onclick: () => { const t = document.getElementById('sec-' + s.kind); if (t) t.scrollIntoView({ behavior: 'smooth' }); } }, s.title)));
    if (quiz) tocList.appendChild(h('a.chip', { href: 'javascript:void 0', onclick: () => document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' }) }, '🧠 בוחן'));
    toc.appendChild(tocList);
    side.appendChild(toc);
    const rel = App.relatedEl(e.related);
    if (rel) side.appendChild(rel);
    if (col === 'conditions' && e.ecg && e.ecg.gen) side.appendChild(h('a.card.link', { href: '#/game/quick?focus=' + e.id }, h('h3', null, '📝 תרגול זיהוי'), h('div.small.muted', null, 'זיהוי רצועות – כולל ' + e.nameHe)));
    const sameCat = App.C.all(col).filter(x => x.category === e.category);
    const idx = sameCat.indexOf(e);
    const nav = h('div.lesson-nav',
      idx > 0 ? h('a.btn.small', { href: '#/' + meta.path + '/' + sameCat[idx - 1].id }, '→ ' + sameCat[idx - 1].nameHe) : h('span'),
      idx < sameCat.length - 1 ? h('a.btn.small', { href: '#/' + meta.path + '/' + sameCat[idx + 1].id }, sameCat[idx + 1].nameHe + ' ←') : h('span'));
    main.appendChild(nav);

    const head = h('div.page-head',
      h('div.crumbs', h('a', { href: '#/' + meta.path }, meta.he), ' / ', h('a', { href: '#/' + meta.path + '?cat=' + e.category }, App.catLabel(col, e.category))),
      h('div.entity-head', h('div', h('h1', { html: U.rich(e.nameHe) }), e.nameEn ? h('div.en', null, e.nameEn) : null), h('span.spacer'), App.catChip(col, e.category)));
    App.render(e.nameHe, head, h('div.layout-2', main, side));
  };

  P.notFound = function () {
    App.render('לא נמצא', h('div.empty', h('div', { style: { fontSize: '3rem' } }, '🫥'),
      h('h2', null, 'הדף לא נמצא'),
      h('p', null, 'כמו גל P בפרפור עליות – חיפשנו, אבל הוא פשוט לא שם.'),
      h('a.btn.primary', { href: '#/' }, 'חזרה לדף הבית')));
  };
})();
