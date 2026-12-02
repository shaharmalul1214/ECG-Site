/* Home, flashcards, search, about. */
(function () {
  'use strict';
  const h = U.h;
  const P = (App.pages = App.pages || {});

  function greeting() {
    const hr = new Date().getHours();
    return hr < 5 ? 'לילה טוב' : hr < 12 ? 'בוקר טוב' : hr < 17 ? 'צהריים טובים' : hr < 21 ? 'ערב טוב' : 'לילה טוב';
  }
  function daySeed() { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }

  P.home = function () {
    const lessons = App.C.lessons();
    const counts = { basics: lessons.length };
    ['conditions', 'treatments', 'medications', 'tests'].forEach(c => (counts[c] = App.C.all(c).length));
    const learned = k => Store.learnedCount(k + ':');
    const tot = Store.totals();

    const heroStrip = (function () {
      try { return ECG.strip(ECG.make('nsr', daySeed(), { duration: 7, noise: 0.05 }), { pxPerMm: 4.2, heightMm: 26, calibration: false, showLead: false }); } catch (e) { return null; }
    })();
    const hero = h('div.hero',
      h('h1', null, greeting() + ', לי אור 👋'),
      h('p', { style: { fontSize: '1.08rem', margin: 0 } }, 'כל מה שצריך לאק״ג – הסברים מתוך מצגות הקורס, רצועות אינטראקטיביות ותרגילי פענוח.'),
      h('div.row', { style: { marginTop: '14px' } },
        h('a.btn.primary', { href: '#/game/quick' }, '⚡ תרגיל זיהוי מהיר'),
        h('a.btn', { href: '#/basics' }, '📚 מתחילים מהיסודות')),
      heroStrip ? h('div.ecg-scroll', { style: { marginTop: '16px' } }, heroStrip) : null);

    const sections = [
      ['basics', '📚', 'יסודות ופענוח אק״ג', 'מערכת ההולכה, נייר האק״ג, גלים ומרווחים, חישוב קצב ו-7 שלבי הפענוח', '#/basics', '#fff1f3'],
      ['conditions', '🫀', 'מחלות והפרעות', 'הפרעות קצב, חסמים, הפרעות אלקטרוליטריות ומחלות לב כליליות', '#/conditions', '#fff1f3'],
      ['treatments', '⚡', 'שיטות טיפול', 'גירוי וגאלי, היפוך חשמלי, דפיברילציה, קוצבים, צנתור ועוד', '#/treatments', '#eef6ff'],
      ['medications', '💊', 'תרופות', 'קבוצות התרופות, התוויות, תופעות לוואי ודגשים סיעודיים', '#/medications', '#f3efff'],
      ['tests', '🩺', 'בדיקות והמודינמיקה', 'המודינמיקה של הלב ובדיקות האבחון', '#/tests', '#e8f8f5'],
    ];
    const secCards = h('div.grid.cols-3', sections.filter(s => counts[s[0]]).map(function (s) {
      const n = counts[s[0]], l = learned(s[0]);
      return h('a.card.link', { href: s[4] },
        h('div.section-card', h('div.ico', { style: { background: s[5] } }, s[1]),
          h('div', { style: { flex: 1 } }, h('h3', null, s[2]), h('div.sum', null, s[3]),
            h('div.row', { style: { marginTop: '10px' } }, h('div.progress', { style: { flex: 1 } }, h('i', { style: { width: (n ? 100 * l / n : 0) + '%' } })), h('span.small.muted', null, l + '/' + n)))));
    }));

    // daily challenge
    const pool = App.game.genConds({ ignoreCats: true, noTwelve: true });
    let daily = null;
    if (pool.length >= 4) {
      const rng = U.rng(daySeed());
      const e = rng.pick(pool);
      const spec = ECG.make(e.ecg.gen, daySeed(), { noise: 0.2 });
      const opts = rng.shuffle([e].concat(rng.shuffle(pool.filter(x => x.id !== e.id)).slice(0, 3)));
      const qb = h('div');
      const key = 'daily-' + daySeed();
      const done = Store.flag(key);
      daily = h('div.card', { style: { marginTop: '18px' } }, h('div.row', h('h2', { style: { margin: 0 } }, '🗓️ האתגר היומי'), h('span.spacer'), done ? h('span.badge.ok', null, done === 'ok' ? '✓ פתרת היום' : 'נוסה היום') : null),
        h('div.ecg-scroll', { style: { margin: '10px 0' } }, ECG.strip(spec, { pxPerMm: 4.2, calipers: true })), qb);
      qb.appendChild(h('div.choices', { style: { gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' } }, opts.map(function (o) {
        const b = h('button.choice', { html: U.rich(o.nameHe) });
        b.addEventListener('click', function () {
          const ok = o === e;
          U.$$('.choice', qb).forEach(c => { c.disabled = true; });
          b.classList.add(ok ? 'correct' : 'wrong');
          if (!ok) U.$$('.choice', qb)[opts.indexOf(e)].classList.add('correct');
          if (!Store.flag(key)) { Store.flag(key, ok ? 'ok' : 'tried'); Store.recordAnswer(e.id, ok, 'daily', { gen: e.ecg.gen, seed: daySeed() }); }
          qb.appendChild(h('div.feedback.' + (ok ? 'ok' : 'bad'), h('span', { html: U.rich((ok ? '✔ נכון! ' : '✘ זה ') + '**' + e.nameHe + '**. ') }), h('a', { href: '#/conditions/' + e.id }, 'לעמוד הנושא ←')));
          if (ok) App.confetti(null, 24);
        });
        return b;
      })));
    }

    const stats = h('div.grid.cols-4', { style: { marginTop: '18px' } },
      h('div.stat', h('b', null, String(Store.learnedCount())), h('span', null, 'נושאים שסימנת כנלמדו')),
      h('div.stat', h('b', null, String(tot.n)), h('span', null, 'רצועות שפוענחו בתרגול')),
      h('div.stat', h('b', null, tot.n ? Math.round(100 * tot.ok / tot.n) + '%' : '—'), h('span', null, 'דיוק בתרגול')),
      h('a.stat', { href: '#/flashcards', style: { color: 'inherit', textDecoration: 'none' } }, h('b', null, '🃏'), h('span', null, 'כרטיסיות לחזרה מהירה')));

    const funCard = window.FUN && FUN.games.length ? h('a.card.link.fun-home', { href: '#/fun', style: { marginTop: '18px', display: 'flex' } },
      h('div.fun-ico', null, '🎈'), h('div', { style: { flex: 1 } }, h('h3', { style: { margin: 0 } }, 'צריכה הפסקה? פינת כיף'),
        h('div.sum', null, FUN.games.map(g => g.icon).join(' ') + ' · ' + FUN.games.length + ' משחקים מטופשים לגמרי, בלי ציונים ובלי לחץ'))) : null;
    App.render('', hero, secCards, funCard, daily, stats,
      h('p.small.muted.center', { style: { marginTop: '22px' } }, 'כל ההסברים מבוססים על חומר הקורס בלבד. רצועות האק״ג צוירו במחשב או נלקחו ממאגרים פתוחים – ראי ', h('a', { href: '#/about' }, 'אודות'), '.'));
  };

  /* ---------- flashcards ---------- */
  function decks() {
    const D = [];
    const meds = App.C.all('medications');
    if (meds.length) D.push({ id: 'meds', icon: '💊', title: 'תרופות', cards: meds.map(m => ({ id: 'med:' + m.id, front: m.nameHe + (m.nameEn && m.nameEn !== m.nameHe ? '\n' + m.nameEn : ''), back: backOf(m, ['mechanism', 'indications', 'side-effects', 'nursing']), link: '#/medications/' + m.id })) });
    const crit = App.C.all('conditions').filter(c => c.criteria);
    if (crit.length) D.push({ id: 'ecg', icon: '📈', title: 'מאפייני אק״ג', cards: crit.map(c => ({ id: 'crit:' + c.id, front: c.nameHe + (c.nameEn ? '\n' + c.nameEn : ''), back: App.STEP_NAMES.filter(s => c.criteria[s[0]]).map(s => '**' + s[1] + ':** ' + c.criteria[s[0]]).join('\n'), link: '#/conditions/' + c.id, gen: c.ecg && c.ecg.gen })) });
    const tr = App.C.all('treatments');
    if (tr.length) D.push({ id: 'treat', icon: '⚡', title: 'שיטות טיפול', cards: tr.map(t => ({ id: 'tr:' + t.id, front: t.nameHe + (t.nameEn ? '\n' + t.nameEn : ''), back: backOf(t, ['definition', 'indications', 'nursing-after', 'complications']), link: '#/treatments/' + t.id })) });
    const gl = (window.CONTENT.glossary || []);
    if (gl.length) D.push({ id: 'gloss', icon: '📖', title: 'מושגים', cards: gl.map((g, i) => ({ id: 'gl:' + i, front: g.he + (g.en ? '\n' + g.en : ''), back: g.def })) });
    const strips = App.C.all('conditions').filter(c => c.ecg && c.ecg.gen && ECG.gen[c.ecg.gen] && !ECG.genMeta[c.ecg.gen].twelve);
    if (strips.length) D.push({ id: 'strips', icon: '🫀', title: 'זיהוי רצועות', cards: strips.map(c => ({ id: 'st:' + c.id, frontStrip: c.ecg.gen, back: '**' + c.nameHe + '**' + (c.nameEn ? ' (' + c.nameEn + ')' : ''), link: '#/conditions/' + c.id })) });
    return D;
  }
  function backOf(e, kinds) {
    const out = [];
    if (e.summary) out.push(e.summary);
    (e.sections || []).filter(s => kinds.indexOf(s.kind) >= 0).forEach(s => out.push('**' + s.title + ':** ' + s.items.slice(0, 3).map(i => i.t).join(' · ')));
    return out.join('\n') || e.nameHe;
  }

  P.flashcards = function (deckId) {
    const D = decks();
    if (!deckId) {
      App.render('כרטיסיות', App.pageHead('🃏 כרטיסיות לחזרה', 'שיטת לייטנר: מה שידעת חוזר פחות, מה שלא – חוזר מהר. ההתקדמות נשמרת במחשב.'),
        h('div.grid.cols-3', D.map(function (d) {
          const due = d.cards.filter(c => Store.card(c.id).due <= Date.now()).length;
          const mastered = d.cards.filter(c => Store.card(c.id).box >= 4).length;
          return h('a.card.link', { href: '#/flashcards/' + d.id }, h('div', { style: { fontSize: '2rem' } }, d.icon), h('h3', null, d.title),
            h('div.small.muted', null, d.cards.length + ' כרטיסים · ' + due + ' לחזרה עכשיו · ' + mastered + ' נשלטו'));
        })));
      return;
    }
    const d = D.find(x => x.id === deckId);
    if (!d) return P.notFound();
    let queue = U.rng(U.newSeed()).shuffle(d.cards.filter(c => Store.card(c.id).due <= Date.now()));
    if (!queue.length) queue = U.rng(U.newSeed()).shuffle(d.cards).slice(0, 10);
    let i = 0;
    const holder = h('div');
    function show() {
      U.clear(holder);
      if (i >= queue.length) {
        holder.appendChild(h('div.card.center', h('div', { style: { fontSize: '2.6rem' } }, '🎉'), h('h2', null, 'סיימת את החבילה להיום!'), h('a.btn.primary', { href: '#/flashcards' }, 'לכל החבילות')));
        return;
      }
      const c = queue[i];
      const card = h('div.flash');
      const front = h('div.flash-face');
      if (c.frontStrip) {
        front.appendChild(h('div.small.muted', { style: { marginBottom: '8px' } }, 'מה הרצועה?'));
        front.appendChild(h('div.ecg-scroll', { style: { maxWidth: '100%' } }, ECG.strip(ECG.make(c.frontStrip, U.newSeed(), { duration: 4, noise: 0.15 }), { pxPerMm: 3.6, calibration: false })));
      } else front.appendChild(h('div.big', { html: U.rich(c.front) }));
      front.appendChild(h('div.small.muted', { style: { marginTop: '14px' } }, 'לחצי כדי להפוך'));
      const back = h('div.flash-face.back', h('div', { html: U.rich(c.back) }), c.link ? h('a.small', { href: c.link, style: { marginTop: '10px' }, onclick: ev => ev.stopPropagation() }, 'לעמוד המלא ←') : null);
      const inner = h('div.flash-inner', front, back);
      inner.addEventListener('click', () => card.classList.toggle('flipped'));
      card.appendChild(inner);
      holder.appendChild(h('div.center.small.muted', { style: { marginBottom: '8px' } }, (i + 1) + ' / ' + queue.length));
      holder.appendChild(card);
      holder.appendChild(h('div.row', { style: { justifyContent: 'center', marginTop: '16px' } },
        h('button.btn', { onclick: () => { Store.gradeCard(c.id, false); i++; show(); } }, '😕 עוד לא'),
        h('button.btn.primary', { onclick: () => { Store.gradeCard(c.id, true); i++; show(); } }, '😊 ידעתי')));
    }
    show();
    App.render(d.title, App.pageHead(d.icon + ' ' + d.title, null, [['כרטיסיות', '/flashcards'], [d.title]]), holder);
  };

  /* ---------- search ---------- */
  P.search = function (query) {
    const input = h('input.search', { type: 'search', placeholder: 'חפשי מושג, הפרעה, תרופה… (למשל: אדנוזין, PR, פרפור)', value: (query && query.q) || '', 'aria-label': 'חיפוש' });
    const out = h('div', { style: { marginTop: '16px' } });
    function run() {
      const q = U.norm(input.value);
      U.clear(out);
      if (q.length < 2) { out.appendChild(h('div.empty', null, 'הקלידי לפחות 2 אותיות')); return; }
      const words = q.split(' ');
      let total = 0;
      ['conditions', 'treatments', 'medications', 'tests'].forEach(function (col) {
        const res = App.C.all(col).map(function (e) {
          const name = U.norm([e.nameHe, e.nameEn, (e.aka || []).join(' ')].join(' '));
          const body = U.norm([e.summary, e.drugClass, (e.sections || []).map(s => s.items.map(i => i.t).join(' ')).join(' '), (e.teacherNotes || []).map(n => n.t).join(' ')].join(' '));
          let score = 0;
          words.forEach(w => { if (name.indexOf(w) >= 0) score += 10; else if (body.indexOf(w) >= 0) score += 1; else score -= 100; });
          return { e, score };
        }).filter(r => r.score > 0).sort((a, b) => b.score - a.score);
        if (!res.length) return;
        total += res.length;
        out.appendChild(h('h2', { style: { margin: '14px 0 8px' } }, App.COLS[col].icon + ' ' + App.COLS[col].he + ' (' + res.length + ')'));
        out.appendChild(h('div.grid.cols-3', res.slice(0, 12).map(r => App.entityCard(col, r.e, { summary: true }))));
      });
      const lessons = App.C.lessons().filter(l => U.norm(l.title + ' ' + (l.intro || '') + ' ' + JSON.stringify(l.blocks || [])).indexOf(words[0]) >= 0);
      if (lessons.length) {
        total += lessons.length;
        out.appendChild(h('h2', { style: { margin: '14px 0 8px' } }, '📚 שיעורי יסודות (' + lessons.length + ')'));
        out.appendChild(h('div.related', lessons.map(l => h('a.chip', { href: '#/basics/' + l.id }, l.title))));
      }
      const gl = (window.CONTENT.glossary || []).filter(g => U.norm(g.he + ' ' + (g.en || '') + ' ' + g.def).indexOf(words[0]) >= 0);
      if (gl.length) {
        total += gl.length;
        out.appendChild(h('h2', { style: { margin: '14px 0 8px' } }, '📖 מושגים'));
        out.appendChild(h('div.card', gl.slice(0, 15).map(g => h('p', null, h('b', { html: U.rich(g.he) }), g.en ? h('span.muted', null, ' (' + g.en + ')') : null, ' – ', h('span', { html: U.rich(g.def) }), App.srcEl(g.src)))));
      }
      if (!total) out.appendChild(h('div.empty', null, 'לא נמצא… נסי מילה אחרת 🙂'));
      if (window.Easter) Easter.searchHook(q, out);
    }
    input.addEventListener('input', U.debounce(run, 150));
    App.render('חיפוש', App.pageHead('🔎 חיפוש'), input, out);
    run();
    input.focus();
  };

  /* ---------- about ---------- */
  P.about = function () {
    const real = window.REAL_ECGS || [];
    App.render('אודות', App.pageHead('ℹ️ אודות האתר'),
      h('div.card', h('h3', null, '📚 מקור התוכן'),
        h('p', null, 'כל ההסברים, ההגדרות, הטיפולים והתרופות באתר מבוססים אך ורק על מצגות הקורס. ליד כל פריט מופיע מספר השקף במצגת המקורית – לחיצה על המספר פותחת את השקף עצמו, וגם אפשר לדפדף בין השקפים.'),
        h('p.small.muted', null, 'תמונות השקפים נמצאות בתיקייה slides שלצד קובץ האתר – חשוב להשאיר אותה שם.'),
        h('ul', Object.keys(App.LECT).map(k => h('li', null, App.LECT[k].title))),
        h('p.small.muted', null, 'האתר הוא כלי עזר ללמידה. במקרה של ספק – המצגות והמרצה הם המקור הקובע.')),
      h('div.card', { style: { marginTop: '14px' } }, h('h3', null, '📈 רצועות האק״ג'),
        h('p', null, 'הרצועות ב"דוגמה ממוחשבת" ובתרגילים נוצרות על ידי מנוע שנכתב במיוחד לאתר: הוא מצייר גלי P, QRS ו-T על נייר אק״ג סטנדרטי (25 מ״מ/שנייה, 10 מ״מ/mV), כך שכל רצועה שונה מהקודמת.'),
        real.length ? h('p', null, 'ההקלטות האמיתיות (' + real.length + ') נלקחו ממאגרי מחקר פתוחים של PhysioNet:') : null,
        real.length ? h('ul.small', null,
          h('li', null, 'PTB-XL: Wagner P, Strodthoff N, et al. PTB-XL, a large publicly available electrocardiography dataset. Scientific Data (2020). רישיון CC BY 4.0.'),
          h('li', null, 'MIT-BIH Malignant Ventricular Ectopy Database: Greenwald SD. (1986). רישיון ODC-BY 1.0.'),
          h('li', null, 'Goldberger AL, et al. PhysioBank, PhysioToolkit, and PhysioNet. Circulation 101(23):e215–e220 (2000).')) : null,
        real.length ? h('p.small.muted', null, 'שינויים שנעשו בהקלטות: נבחרו רק הקלטות שנבדקו חזותית, הוסרה תזוזת קו הבסיס, והאות הומר ל-250 דגימות בשנייה לצורך הצגה. תוויות האבחנה מבוססות על תיוג המאגרים.') : null),
      h('div.card', { style: { marginTop: '14px' } }, h('h3', null, '🔒 פרטיות'),
        h('p', { style: { margin: 0 } }, 'האתר עובד במלואו בלי אינטרנט. ההתקדמות (נושאים שנלמדו, ציונים בתרגילי הפענוח, כרטיסיות, שיאים ומשחקים שמורים בפינת כיף) נשמרת רק במחשב שלך.'),
        h('div.row', { style: { marginTop: '10px' } }, h('button.btn.small', { onclick: () => {
          if (!confirm('לאפס הכול? יימחקו הנושאים שסומנו כנלמדו, הציונים והטעויות בתרגילי הפענוח, הכרטיסיות, תוצאות החידונים, ההגדרות וכל השיאים והמשחקים השמורים בפינת כיף. אי אפשר לבטל.')) return;
          Store.resetAll();
          App.toast('הכול אופס – מתחילים מחדש ✨');
          Router.go('/');
        } }, '🗑️ איפוס הכול'))),
      h('div.card.love-card', { style: { marginTop: '14px' } }, h('h3', null, '💌 נבנה במיוחד בשביל לי אור'),
        h('p', { style: { margin: 0 } }, 'בהצלחה בלימודים ובמבחנים! ', h('span', { title: 'יש פה כמה הפתעות קטנות… 😉' }, '❤️'))),
      h('p.small.muted', { style: { marginTop: '14px' } }, 'גופן: Heebo (SIL Open Font License).'));
  };
})();
