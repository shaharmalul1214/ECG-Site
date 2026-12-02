/* Gentle easter eggs from Shachar 💗 — rare, clearly playful, never part of the study content or the score. Global: Easter */
(function () {
  'use strict';
  const h = U.h;
  const Easter = (window.Easter = {});

  /* --- 1. the rare "special patient" round in the game (≈1 in 40 rounds, at most once per browser session) --- */
  Easter.rollLove = function () {
    try { if (sessionStorage.getItem('leeor-love-shown')) return false; } catch (e) { /* ignore */ }
    return Math.random() < 1 / 40;
  };
  Easter.loveRound = function (session, next) {
    try { sessionStorage.setItem('leeor-love-shown', '1'); } catch (e) { /* ignore */ }
    const qbox = h('div.quiz');
    App.render('מקרה מיוחד', session.top(),
      h('div.case', { html: U.rich('🩺 **מקרה מיוחד במחלקה** · **המקרה:** שחר · **תלונה עיקרית:** דפיקות לב חזקות בכל חיוך של לי אור · **רקע:** אהבה גדולה, ללא מחלות רקע') }),
      h('div.ecg-box', h('div.ecg-scroll', ECG.loveStrip({ pxPerMm: 4.6 }))), qbox);
    const opts = ['פרפור עליות', 'טכיקרדיה סינוסית', '💘 התקף אהבה חריף', 'ארטיפקט'];
    qbox.appendChild(h('div.q', null, 'מה האבחנה?'));
    const choices = h('div.choices');
    opts.forEach(function (o, i) {
      const b = h('button.choice', null, o);
      b.addEventListener('click', function () {
        U.$$('.choice', choices).forEach(c => { c.disabled = true; });
        U.$$('.choice', choices)[2].classList.add('correct');
        qbox.appendChild(h('div.feedback.ok', { html: U.rich((i === 2 ? '✔ אבחנה מצוינת! ' : 'כמעט… 😉 ') +
          '\n**האבחנה: התקף אהבה חריף (Acute Love Attack)** 💘' +
          '\n• ממצאי האק״ג: כל קומפלקס בצורת לב; הקצב מואץ בנוכחות לי אור.' +
          '\n• הגורם: לי אור.' +
          '\n• טיפול: חיבוק אחד כל 4 שעות ולפי הצורך. תרופה: לי־אורין.' +
          '\n• פרוגנוזה: כרוני – ובלי שום רצון להחלים 😊' +
          '\n(הסבב הזה לא נספר בניקוד)') }));
        qbox.appendChild(h('div.row', { style: { marginTop: '12px' } }, h('button.btn.primary', { onclick: next }, 'חזרה לרצועות האמיתיות ←')));
        App.confetti(['💗', '💘', '❤️', '💖'], 30);
      });
      choices.appendChild(b);
    });
    qbox.appendChild(choices);
  };

  /* --- 2. secret medication: tap the heart logo 5 times quickly --- */
  let taps = [];
  Easter.logoTap = function () {
    const now = Date.now();
    taps = taps.filter(t => now - t < 2500);
    taps.push(now);
    if (taps.length >= 5) { taps = []; Easter.leeorin(true); }
  };
  Easter.leeorin = function (fresh) {
    if (fresh && !Store.flag('leeorin')) { Store.flag('leeorin', Date.now()); App.toast('🔓 גילית תרופה סודית!'); }
    App.modal(h('div',
      h('h2', null, '💊 לי־אורין ', h('bdi', { dir: 'ltr', class: 'muted' }, '(Lee-Orin)')),
      h('div', { html: U.rich(
        '**קבוצה:** תרופות לב-אהבה (Class ♥)' +
        '\n**מנגנון פעולה:** מעלה את רמת האושר תוך שניות ומייצבת את הלב.' +
        '\n**התוויות:** הכול – במיוחד ימים ארוכים של לימודים ומבחנים.' +
        '\n**מינון:** ללא הגבלה. מומלץ כמה פעמים ביום.' +
        '\n**תופעות לוואי:** חיוך בלתי נשלט, פרפרים בבטן (לא פרפור עליות! 🦋), דופק מואץ אצל שחר.' +
        '\n**התוויות נגד:** אין.' +
        '\n**דגש סיעודי:** לתת יחד עם חיבוק.') }),
      h('p.small.muted', { style: { marginTop: '14px', marginBottom: 0 } }, 'נרשם באהבה ע״י שחר 💗 · ללא צורך במרשם')), { cls: 'love-card' });
  };

  /* --- 3. a tiny secret heart at the bottom of the diseases page: "acute love attack" --- */
  Easter.collectionHook = function (col) {
    if (col === 'conditions') {
      const btn = h('button.secret-heart', { title: '…', 'aria-label': 'הפתעה', onclick: Easter.loveAttack }, '❤️');
      return h('div', { style: { position: 'relative', height: '34px', marginTop: '20px' } }, btn);
    }
    if (col === 'medications' && Store.flag('leeorin')) {
      return h('div.row', { style: { marginTop: '22px' } }, h('button.chip', { onclick: () => Easter.leeorin(false) }, '💊 לי־אורין (התרופה הסודית)'));
    }
    return null;
  };
  Easter.loveAttack = function () {
    App.modal(h('div',
      h('h2', null, '🚨 מקרה מיוחד: התקף אהבה חריף'),
      h('div.ecg-scroll', { style: { margin: '8px 0 12px' } }, ECG.loveStrip({ pxPerMm: 3, duration: 5, hr: 110 })),
      h('div', { html: U.rich(
        '**המקרה:** שחר' +
        '\n**סיפור המקרה:** הופעה פתאומית של דפיקות לב, הזעה קלה וחיוך גדול – עם כל כניסה של לי אור לחדר.' +
        '\n**אק״ג:** עלייה חדה… במצב הרוח 📈 וכל הקומפלקסים בצורת לב.' +
        '\n**מעבדה:** לי־אורונין – הרבה מעל הנורמה.' +
        '\n**טיפול:** חיבוקים, נשיקות וזמן ביחד. לא נדרש צנתור 🙂' +
        '\n**פרוגנוזה:** מצוינת. המצב כרוני – ואין שום כוונה לטפל בו 💗') })), { cls: 'love-card' });
  };

  /* --- 4. perfect score --- */
  Easter.perfectLine = () => 'שחר גאה בך! ❤️';

  /* --- 5. search for "שחר" / "לי אור" --- */
  Easter.searchHook = function (q, out) {
    let msg = null;
    if (q === 'שחר' || q === 'shachar') msg = '🔎 **שחר** · אבחנה: התקף אהבה כרוני כלפי לי אור · מצב: יציב, ומלא אהבה 💗';
    else if (q === 'לי אור' || q === 'ליאור' || q === 'leeor' || q === 'lee or' || q === 'lior') msg = '🔎 **לי אור** · הסיבה שהאתר הזה קיים 💗 · הדופק של שחר בנוכחותה: מעל 150 (טכיקרדיה רומנטית).';
    else if (q === 'אהבה' || q === 'love') msg = '🔎 נמצאה תוצאה אחת: **לי אור ושחר** 💞';
    if (msg) out.insertBefore(h('div.card.love-card', { style: { marginBottom: '12px' }, html: U.rich(msg) }), out.firstChild);
  };

  /* --- 6. type "שחר" (or the Konami code) anywhere: the header monitor beats in hearts --- */
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let keys = [];
  document.addEventListener('keydown', function (ev) {
    const t = ev.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    keys.push(ev.key);
    keys = keys.slice(-10);
    const tail = keys.slice(-3).join('');
    if (tail === 'שחר' || tail.toLowerCase() === 'ajr' || keys.join(',') === KONAMI.join(',')) { keys = []; Easter.heartMonitor(); }
  });
  Easter.heartMonitor = function () {
    const mon = document.getElementById('monitor');
    if (!mon || mon._love) return;
    mon._love = true;
    const old = Array.from(mon.childNodes);
    U.clear(mon);
    const row = h('div.ecg-strip', { style: { display: 'flex' } });
    for (let i = 0; i < 2; i++) row.appendChild(ECG.loveStrip({ pxPerMm: 1.9, duration: 4, hr: 120 }));
    row.style.position = 'absolute'; row.style.top = '-6px'; row.style.animation = 'scroll-ecg 3s linear infinite';
    mon.appendChild(h('span.hr', null, '♥ 150'));
    mon.appendChild(row);
    App.toast('💓 הלב מגיב לשם הזה…');
    setTimeout(function () { U.clear(mon); old.forEach(n => mon.appendChild(n)); mon._love = false; }, 6500);
  };
})();
