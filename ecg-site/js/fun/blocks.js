/* 🧩 פאזל חסמים – a block-placement puzzle on ECG paper. Pieces drop onto an 8×8 grid; full rows and columns clear with a conduction sweep.
   Registers through FUN.register (js/pages/fun.js). Medical wording is limited to names and puns; every such string has a // src line. */
(function () {
  'use strict';
  const h = U.h;
  const N = 8;
  const IMP_DUR = 0.5;            // conduction sweep duration (s)
  const MON_H = 76;               // score bar height (css px); the live ECG trace runs behind the numbers
  const PAL = ['#8b5cf6', '#f43f5e', '#fb923c', '#d946ef', '#3b82f6', '#10b981', '#06b6d4', '#f472b6'];
  const TPL_N = 256;
  const TPL = new Float32Array(TPL_N);        // one P-QRS-T beat, unit amplitude
  (function () {
    const g = (p, c, w, a) => a * Math.exp(-((p - c) / w) * ((p - c) / w));
    for (let i = 0; i < TPL_N; i++) {
      const p = i / TPL_N;
      TPL[i] = g(p, 0.12, 0.03, 0.16) + g(p, 0.27, 0.012, -0.2) + g(p, 0.30, 0.014, 1) + g(p, 0.33, 0.014, -0.28) + g(p, 0.56, 0.06, 0.3);
    }
  })();

  // piece set: names are the fun part; ECG words are only names (sources in comments)
  const DEFS = [
    { name: 'גל P', emoji: '🫧', col: 0, wt: 1.3, cells: [[0, 0]] },                                        // src: ecg1-basics:p034
    { name: 'הולכה', emoji: '🔌', col: 2, wt: 1.1, cells: [[0, 0], [1, 0]] },                              // src: ecg4-pacemakers-blocks:p001
    { name: 'קומפלקס QRS', emoji: '⚡', col: 1, wt: 1.0, cells: [[0, 0], [1, 0], [2, 0]] },                 // src: ecg1-basics:p034
    { name: 'קטע ST', emoji: '📈', col: 5, wt: 0.8, cells: [[0, 0], [1, 0], [2, 0], [3, 0]] },              // src: cad6-coronary:p023
    { name: 'גל T', emoji: '🌊', col: 6, wt: 0.6, cells: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]] },        // src: ecg1-basics:p023
    { name: 'קוצב', emoji: '🔋', col: 4, wt: 0.9, cells: [[0, 0], [1, 0], [0, 1], [1, 1]] },                // src: ecg4-pacemakers-blocks:p015
    { name: 'מוניטור', emoji: '📟', col: 4, wt: 0.45, cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [0, 2], [1, 2], [2, 2]] },
    { name: 'קפה של המחלקה', emoji: '☕', col: 3, wt: 1.1, cells: [[0, 0], [0, 1], [1, 1]] },
    { name: 'מנה של תרופה', emoji: '💊', col: 3, wt: 0.9, cells: [[0, 0], [0, 1], [0, 2], [1, 2]] },
    { name: 'טופס דיווח', emoji: '📋', col: 0, wt: 0.9, cells: [[1, 0], [1, 1], [1, 2], [0, 2]] },
    { name: 'מסדרון', emoji: '🚪', col: 6, wt: 0.8, cells: [[1, 0], [2, 0], [0, 1], [1, 1]] },
    { name: 'מעלית', emoji: '🛗', col: 2, wt: 0.8, cells: [[0, 0], [1, 0], [1, 1], [2, 1]] },
    { name: 'סטטוסקופ', emoji: '🩺', col: 4, wt: 0.8, cells: [[0, 0], [1, 0], [2, 0], [1, 1]] },
    { name: 'סיכום בכתב יד', emoji: '📝', col: 2, wt: 0.45, cells: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]] },
  ];
  const HEART_CELLS = [[1, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]];

  /* ---------- pure helpers ---------- */
  function normalize(cells) {
    let mx = Infinity, my = Infinity;
    cells.forEach(c => { mx = Math.min(mx, c[0]); my = Math.min(my, c[1]); });
    return cells.map(c => [c[0] - mx, c[1] - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  }
  // all distinct orientations (the 4 quarter turns, duplicates removed)
  function rotations(cells) {
    const seen = {}, out = [];
    let cur = cells;
    for (let i = 0; i < 4; i++) {
      const n = normalize(cur);
      const key = n.map(c => c.join(',')).join(';');
      if (!seen[key]) {
        seen[key] = 1;
        let w = 0, hh = 0;
        n.forEach(c => { w = Math.max(w, c[0] + 1); hh = Math.max(hh, c[1] + 1); });
        out.push({ cells: n, w: w, h: hh });
      }
      cur = cur.map(c => [-c[1], c[0]]);
    }
    return out;
  }
  const TYPES = DEFS.map(d => Object.assign({}, d, { rots: rotations(d.cells) }));
  const HEART_IDX = TYPES.length;
  const ALL = TYPES.concat([{ name: 'חלק מיוחד משחר', emoji: '💗', col: 7, special: true, wt: 0, rots: rotations(HEART_CELLS) }]);

  function fits(grid, rot, ox, oy) {
    if (ox < 0 || oy < 0 || ox + rot.w > N || oy + rot.h > N) return false;
    for (const c of rot.cells) if (grid[(oy + c[1]) * N + ox + c[0]]) return false;
    return true;
  }
  function fitsAnywhere(grid, type) {
    for (const rot of type.rots)
      for (let oy = 0; oy <= N - rot.h; oy++)
        for (let ox = 0; ox <= N - rot.w; ox++) if (fits(grid, rot, ox, oy)) return true;
    return false;
  }
  function rr(c, x, y, w, hh, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + hh - r); c.quadraticCurveTo(x + w, y + hh, x + w - r, y + hh);
    c.lineTo(x + r, y + hh); c.quadraticCurveTo(x, y + hh, x, y + hh - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  // mix a #rrggbb colour toward white (to=255) or black (to=0)
  function mixTo(hex, to, t) {
    const n = parseInt(hex.slice(1), 16);
    const f = v => Math.round(v + (to - v) * t);
    return 'rgb(' + f(n >> 16) + ',' + f((n >> 8) & 255) + ',' + f(n & 255) + ')';
  }
  function easeOutBack(t) { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
  function compact(arr, fn, dt) {
    let w = 0;
    for (let i = 0; i < arr.length; i++) { const o = arr[i]; if (fn(o, dt)) arr[w++] = o; }
    arr.length = w;
  }
  function isBtn(t) { return !!t && (t.tagName === 'BUTTON' || t.tagName === 'A'); }

  // rank by score; verdict lines are picked at random at game end
  const RANKS = [
    { min: 0, name: 'בלוקיסטית מתחילה 🧱', lines: ['הלב מתחיל לעבוד, ואת בדרך 💪', 'כל אדריכלית התחילה מבלוק אחד 🧱', 'בלי קפה, בלי תלונות, רק בלוקים 😇'] },
    { min: 800, name: 'מומחית הולכה ⚡', lines: ['ההולכה עוברת בך מהר מהקפה של הבוקר ☕', 'שלוש שורות ומעלה? את כבר לא מתחילה', 'מהירה יותר מהמזכירות בשבוע של בדיקות 🏃'] },
    { min: 2500, name: 'אדריכלית הלב 👑', lines: ['הלוח הזה מוכן לביקורת של ראש המחלקה 🧐', 'בקצב של מי שכבר מכירה את מכונת הקפה ☕ – בלי מילה נוספת', 'הקפה התקרר, אבל הלוח הזה עומד בזמן 🫀'] },
    { min: 6000, name: 'ראש המחלקה (בדמיון) 🧐', lines: ['את כבר יודעת איפה הקפה, איפה הטופס ואיפה הכול ☕', 'סוף משמרת מושלם. הניקוד הזה ייכנס לסיכום בכתב יד 📝', 'הפעם המחלקה תשאל אותך איך עשית את זה 😎'] },
  ];
  const WORDS = {
    single: [
      ['ההולכה עברה! ⚡', 'קו ישר, לב שמח 😄'],
      ['השורה הזאת קיבלה קצב והתיישרה 💓', 'ביקשנו קצב, קיבלנו קצב 🥁'],
      ['נקי ומסודר, כמו סיכום בכתב יד', 'שקשה לקרוא, אבל הפעם זה עבד 📝'],
      ['שורה אחת, אפס דרמה', 'מלא סיפוק, כמו לסגור את הסבב בזמן 😌'],
      ['הפעמון נשאר שקט 🔔', 'והקפה נשאר חם ☕'],
      ['עוד שורה, עוד חיוך 😊', 'הטרמפ של ההולכה ממשיך ⚡'],
    ],
    double: [
      ['קומבו כפול! 💥', 'שתי שורות בבת אחת – זה כבר דופק של הצלחה 😎'],
      ['דאבל! 💥', 'הכפילות הזאת מותרת, אפילו בהערות של המחלקה 📝'],
      ['שתיים בבת אחת! 💥', 'אפילו ראש המחלקה היה מרים גבה בהערכה 🧐'],
      ['שתיים! 💥', 'שתי משימות נסגרו, והקפה עוד חם ☕'],
    ],
    triple: [
      ['קומבו משולש! 🔥', 'שלוש שורות? המחלקה כולה מתרגשת ☕'],
      ['טריפל! 🔥', 'זה כבר מצב של משמרת מוצלחת 🏆'],
      ['שלושה! 🔥', 'מכונת הקפה נדלקה מרוב התרגשות ☕'],
    ],
    big: [
      ['קומבו ענק! 🌋', 'ארבע שורות ומעלה – המשמרת הזאת תיזכר לנצח 🏆'],
      ['ארבע שורות! 🌋', 'אין מילה לזה. יש רק קפה ☕'],
      ['וואו, כמעט לוח שלם! 🌋', 'הזמזום שמע את זה עד המסדרון 🔔'],
    ],
    streakMile: {
      3: 'שלוש ברצף! הלב כבר מתחיל להאמין בך 💓',
      5: 'חמש ברצף. ראש המחלקה עדיין לא יודע, אבל אנחנו כן 🧐',
      8: 'שמונה ברצף! שום מכונת קפה לא עומדת בזה ☕',
    },
    full: [
      ['לוח נקי!! 🫀✨', 'אפילו מכונת הקפה מתרגשת ☕'],
      ['לוח נקי לגמרי! ✨', 'ככה נראה סוף משמרת שהלך כמו שצריך 🎉'],
    ],
    over: ['לוח מלא! 😵', 'אין מקום לבלוק הזה 🙈', 'הלוח נתקע כמו המעלית ביום שישי 🛗'],
    overSub: ['אין יותר מעבר להולכה… לפחות יש קפה ☕', 'שלושה חלקים ואף אחד לא נכנס. זה לא את, זה הלוח 😅', 'הלוח הבא תמיד מחכה בפינה 🧩', 'שוב? המחלקה מחכה לך עם הקפה 💪', 'כמו לילה ארוך: הכול עובד, עד שמשהו לא נכנס 🌙'],
    nofit: ['לא נכנס כאן, נסי מקום אחר 🙃', 'הבלוק מתעקש, אבל הלוח לא מסכים 😅', 'כמעט נכנס, כמעט כמו בקשה לשתי משמרות 😬', 'המקום הזה תפוס בבלוק אחר 🙈', 'נסי לסובב אותו 🔄'],
  };
  const QUIPS = {
    'גל P': 'קטן, עגול, ובדיוק במקום 🫧',
    'הולכה': 'עוברת בלי לבקש רשות ⚡',
    'קומפלקס QRS': 'בום! המוניטור קופץ בשמחה ⚡',
    'קטע ST': 'יושב יפה, בלי שאלות 📈',
    'גל T': 'מסיים את הסבב בחן 🌊',
    'קוצב': 'הקצב בידיים טובות 🔋',
    'מוניטור': 'הביפים שלו מרגיעים את כולם 📟',
    'קפה של המחלקה': 'הפסקה? מגיע לך ☕',
    'מנה של תרופה': 'במינון מדויק, והטופס כבר מוכן 💊',
    'טופס דיווח': 'נכתב, נחתם, ונשלח בזמן 📋',
    'מסדרון': 'ארוך, אבל לפחות ישר 🚪',
    'מעלית': 'הגיעה לקומה הנכונה בפעם הראשונה 🛗',
    'סטטוסקופ': 'האזנה מוצלחת, כולם בשקט 🩺',
    'סיכום בכתב יד': 'קריא כמעט בכל שפה 📝',
  };
  const TIPS = ['טיפ: לחיצה על בלוק מסובבת אותו 🔄', 'טיפ: עמודה מלאה נמחקת בדיוק כמו משימה שסימנת ✅', 'טיפ: רצף שורות שווה יותר ממה שנראה 🚀', 'טיפ: אין בלוק מתאים? תמיד יש פינה אחרת 🧩', 'טיפ: נשימה עמוקה לפני הנחה, זה לא מבחן 😌', 'טיפ: הקפה קר, אבל הלוח מחכה לך ☕'];
  const INTRO_SUBS = ['בלוקים מסתדרים על נייר אק״ג. שורה מלאה – וההולכה עוברת!', 'משמרת לילה במשחק: הכול בלוקים, והקפה חם ☕', 'הלוח נראה קטן, אבל הוא כבר מכיר את כל המחלקה 🧩'];
  // medical wording used as puns only; the monitor label "טכיקרדיה" marks a rate above 100 // src: ecg2-atrial:p006
  // (no block or escape-rhythm pictures are drawn: the monitor only shows normal beats)

  const FUN = window.FUN;
  const LIGHT = PAL.map(c => mixTo(c, 255, 0.3));

  FUN.css('blocks', `
.fx-blocks{max-width:560px;margin:0 auto;color:var(--ink)}
@keyframes fx-blocks-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.fx-blocks-intro,.fx-blocks-area{background:linear-gradient(165deg,#272d5c 0%,#161a3a 55%,#101330 100%);border-radius:24px;box-shadow:0 14px 34px rgba(16,19,48,.28),inset 0 1px 0 rgba(255,255,255,.08)}
.fx-blocks-intro{text-align:center;padding:22px 18px 20px;color:#e8eaff}
.fx-blocks-hero{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;width:174px;margin:0 auto 16px;direction:ltr;padding:8px;border-radius:16px;background:#0c0f24;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
.fx-blocks-hero i{display:block;aspect-ratio:1;border-radius:24%;background-image:linear-gradient(180deg,rgba(255,255,255,.34),rgba(255,255,255,0) 55%,rgba(0,0,0,.14));box-shadow:inset 0 -2px 0 rgba(0,0,0,.2),inset 0 0 0 1px rgba(255,255,255,.2)}
.fx-blocks-hero i.e{background:#1c2148;box-shadow:none}
.fx-blocks-hero i.sweep{animation:fx-blocks-sweep 2.6s ease-in-out infinite}
@keyframes fx-blocks-sweep{0%,62%,100%{filter:none;transform:none}74%{filter:brightness(1.7) saturate(1.2);transform:scale(1.1)}}
.fx-blocks-intro h3{font-size:1.85rem;margin:0 0 4px;color:#fff;letter-spacing:.2px}
.fx-blocks-sub{color:#b7bde6;margin:0 0 16px;font-size:1rem}
.fx-blocks-how{list-style:none;margin:0 auto 16px;padding:0;max-width:380px;display:grid;gap:8px;text-align:start}
.fx-blocks-how li{display:flex;gap:11px;align-items:center;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:9px 12px;font-size:.97rem;line-height:1.45;color:#dfe3ff}
.fx-blocks-how li b{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-size:1.2rem;background:rgba(255,255,255,.09)}
.fx-blocks-keys{color:#8f96c9;font-size:.84rem;margin:-6px 0 14px}
@media (hover:none){.fx-blocks-keys{display:none}}
.fx-blocks-bestline{color:#c9cef2;margin-bottom:14px;font-weight:700}
.fx-blocks-start{font-size:1.2rem;padding:13px 40px;border-radius:16px;box-shadow:0 8px 22px rgba(244,63,94,.38);animation:fx-blocks-pulse 1.9s ease-in-out infinite}
@keyframes fx-blocks-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}
.fx-blocks-resume{margin-top:10px;display:block;margin-inline:auto;background:rgba(255,255,255,.08);color:#e8eaff;border-color:rgba(255,255,255,.14)}
.fx-blocks-resume:hover{background:rgba(255,255,255,.14)}
.fx-blocks-area{direction:ltr;max-width:560px;margin:0 auto;padding:10px}
.fx-blocks-hud{position:relative;height:76px;border-radius:16px;overflow:hidden;margin-bottom:8px;display:flex;align-items:flex-start;justify-content:space-between;padding:9px 16px 0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);color:#fff}
.fx-blocks-monc{position:absolute;left:0;top:0;display:block}
.fx-blocks-hs,.fx-blocks-hb{position:relative;display:flex;flex-direction:column;line-height:1.05;direction:rtl}
.fx-blocks-hs{align-items:flex-end}
.fx-blocks-hb{align-items:flex-start}
.fx-blocks-hl{font-size:.74rem;font-weight:700;color:#a9b0e0;letter-spacing:.3px;margin-bottom:3px}
.fx-blocks-num{font-size:2rem;font-weight:800;font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.45);display:inline-block}
.fx-blocks-hb .fx-blocks-num{font-size:1.35rem;color:#fcd34d;margin-top:4px}
.fx-blocks-num.bump{animation:fx-blocks-bump .32s ease-out}
@keyframes fx-blocks-bump{0%{transform:scale(1)}40%{transform:scale(1.22);color:#bbf7d0}100%{transform:scale(1)}}
.fx-blocks-streak{position:absolute;left:50%;top:10px;transform:translateX(-50%) scale(.85);opacity:0;transition:opacity .2s,transform .2s;background:linear-gradient(180deg,#fdba74,#f97316);color:#431407;font-weight:800;font-size:.95rem;border-radius:99px;padding:3px 12px;box-shadow:0 4px 14px rgba(249,115,22,.5);white-space:nowrap;direction:ltr}
.fx-blocks-streak.on{opacity:1;transform:translateX(-50%) scale(1)}
.fx-blocks-mon-label{position:absolute;left:50%;bottom:5px;transform:translateX(-50%);max-width:92%;overflow:hidden;text-overflow:ellipsis;background:rgba(8,10,28,.74);padding:2px 9px;border-radius:99px;font:700 10.5px/1.25 ui-monospace,Menlo,Consolas,monospace;color:#86efac;pointer-events:none;white-space:nowrap;text-align:center;direction:rtl}
.fx-blocks-mon-label:empty{display:none}
.fx-blocks-mon-label.hot{color:#fde68a;text-shadow:0 0 8px #f59e0b}
.fx-blocks-wrap{position:relative;border-radius:16px;overflow:hidden}
.fx-blocks-cv{display:block;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;cursor:pointer}
.fx-blocks-msg{position:absolute;left:0;right:0;top:22%;text-align:center;pointer-events:none;direction:rtl;opacity:0;padding:0 10px}
.fx-blocks-msg.show{animation:fx-blocks-msgin .5s cubic-bezier(.2,1.5,.4,1) forwards}
.fx-blocks-msg-t{font-size:2rem;font-weight:800;color:#fde047;text-shadow:0 2px 0 rgba(8,10,28,.75),0 0 20px rgba(253,224,71,.35)}
.fx-blocks-msg-s{font-size:.98rem;font-weight:700;color:#e8eaff;background:rgba(8,10,28,.78);display:inline-block;border-radius:12px;padding:5px 13px;margin-top:8px}
@keyframes fx-blocks-msgin{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
.fx-blocks-cap{min-height:44px;text-align:center;color:var(--ink-2);margin-top:10px;font-size:.95rem;line-height:1.5;padding:0 6px}
.fx-blocks-end{display:none;position:absolute;inset:0;align-items:center;justify-content:center;padding:14px;background:rgba(8,10,28,.62);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
.fx-blocks-end.show{display:flex;animation:fx-blocks-fade .3s ease-out}
@keyframes fx-blocks-fade{from{opacity:0}to{opacity:1}}
.fx-blocks-end-card{width:100%;max-width:330px;text-align:center;direction:rtl;background:linear-gradient(170deg,#2b3270,#191d45);color:#fff;border:1px solid rgba(255,255,255,.14);border-radius:22px;box-shadow:0 18px 44px rgba(0,0,0,.45);padding:18px 16px 16px;animation:fx-blocks-pop .45s cubic-bezier(.2,1.5,.4,1)}
@keyframes fx-blocks-pop{from{opacity:0;transform:translateY(16px) scale(.94)}to{opacity:1;transform:none}}
.fx-blocks-end-t{font-size:1.05rem;font-weight:700;color:#b7bde6}
.fx-blocks-end-score{font-size:2.7rem;font-weight:800;margin:2px 0;font-variant-numeric:tabular-nums;line-height:1.1}
.fx-blocks-end-new{color:#fcd34d;font-weight:800;font-size:1.1rem;animation:fx-blocks-bob 1.6s ease-in-out infinite}
.fx-blocks-end-best{color:#a9b0e0;font-weight:700}
.fx-blocks-end-rank{margin-top:10px;display:inline-block;background:rgba(244,63,94,.18);color:#fda4af;font-weight:800;border-radius:99px;padding:5px 14px;border:1px solid rgba(244,63,94,.35)}
.fx-blocks-end-line{margin:9px 0 4px;color:#dfe3ff;font-size:.98rem;line-height:1.45}
.fx-blocks-end-stats{color:#9aa1d2;font-size:.85rem;margin-bottom:13px}
.fx-blocks-end-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.fx-blocks-again{font-size:1.05rem;padding:10px 26px}
.fx-blocks-end-btns .btn.ghost{color:#dfe3ff;border-color:rgba(255,255,255,.18)}
@media (max-width:380px){.fx-blocks-intro{padding:18px 12px 16px}.fx-blocks-msg-t{font-size:1.6rem}.fx-blocks-num{font-size:1.7rem}.fx-blocks-end-score{font-size:2.3rem}}
`);

  FUN.register({
    id: 'blocks', icon: '🧩', title: 'פאזל חסמים', order: 1,
    like: 'בסגנון פאזל בלוקים',
    tagline: 'בלוקים מסתדרים על נייר אק״ג. שורה מלאה – וההולכה עוברת! נגמר המקום? לוח מלא 😵',
    mount: mount,
  });

  function mount(stage, api) {
    const R = () => api.rng();
    const pick = arr => arr[Math.floor(R() * arr.length)];
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    let DPR = Math.min(3, window.devicePixelRatio || 1);
    const best0 = api.best();
    // a short buzz on phones when a block lands or a line clears (follows the sound switch)
    function buzz(p) { try { if (api.sound.on && navigator.vibrate) navigator.vibrate(p); } catch (e) { /* ignore */ } }

    /* ---------- DOM ---------- */
    const intro = h('div.fx-blocks-intro');
    const hS = h('b.fx-blocks-num', null, '0'), hB = h('b.fx-blocks-num', null, '0'), hR = h('b', null, '×0');
    const mon = h('canvas.fx-blocks-monc', { 'aria-hidden': 'true' });
    const monLabel = h('div.fx-blocks-mon-label', { 'aria-hidden': 'true' }, '');
    const streakEl = h('div.fx-blocks-streak', { 'aria-hidden': 'true' }, '🔥 ', hR);
    const hudEl = h('div.fx-blocks-hud', mon,
      h('div.fx-blocks-hb', h('span.fx-blocks-hl', null, '🏆 שיא'), hB),
      streakEl,
      h('div.fx-blocks-hs', h('span.fx-blocks-hl', null, 'ניקוד'), hS),
      monLabel);
    const cv = h('canvas.fx-blocks-cv', { role: 'img', 'aria-label': 'לוח פאזל חסמים' });
    const msg = h('div.fx-blocks-msg');
    const endCard = h('div.fx-blocks-end', { style: { display: 'none' } });
    const wrap = h('div.fx-blocks-wrap', cv, msg, endCard);
    const area = h('div.fx-blocks-area', { style: { display: 'none' } }, hudEl, wrap);
    const capEl = h('div.fx-blocks-cap', { 'aria-live': 'polite' });
    const root = h('div.fx-blocks', intro, area, capEl);
    stage.appendChild(root);
    const FONT = getComputedStyle(root).fontFamily || 'sans-serif';

    // intro card
    const saved0 = api.load(null);
    // a tiny sample board: the top row is full, so it lights up in a sweep (what a cleared row looks like)
    const HERO = [[0, 1, 2, 3, 4, 5], [6, 2, 4, -1, -1, -1], [3, 0, -1, -1, 1, -1]];
    const hero = h('div.fx-blocks-hero', { 'aria-hidden': 'true' }, HERO.map((row, ri) => row.map((c, ci) =>
      c < 0 ? h('i.e') : h('i' + (ri === 0 ? '.sweep' : ''), { style: { backgroundColor: PAL[c], animationDelay: (ci * 0.09) + 's' } }))));
    U.append(intro, [
      hero,
      h('h3', null, 'פאזל חסמים'),
      h('p.fx-blocks-sub', null, pick(INTRO_SUBS)),
      h('ul.fx-blocks-how', null,
        h('li', null, h('b', null, '👆'), h('span', null, 'גוררים בלוק אל הלוח')),
        h('li', null, h('b', null, '⚡'), h('span', null, 'שורה או עמודה מלאה נמחקת בהולכה. רצף שורות נותן בונוס')),
        h('li', null, h('b', null, '🔄'), h('span', null, 'לחיצה על בלוק מסובבת אותו'))),
      h('div.fx-blocks-keys', null, 'מקלדת: 1–4 לבחירה · חצים להזזה · Enter להנחה · R לסיבוב'),
      h('div.fx-blocks-bestline', null, '🏆 שיא: ', h('bdi', null, api.num(best0))),
      h('button.btn.primary.fx-blocks-start', { onclick: () => begin(false) }, 'בואי נשחק! ▶'),
      saved0 ? h('button.btn.fx-blocks-resume', { onclick: () => begin(true) }, 'להמשיך מאיפה שהפסקת? ↩') : null,
    ]);

    /* ---------- state ---------- */
    let S = null, L = null, ctx = null, mctx = null;
    let drag = null, press = null, shake = 0, hoverSlot = -1, frames = 0;
    let quipUntil = 0, lastAct = 0;   // a piece's quip holds the caption for a moment; idle tips after 12 s of quiet
    let endShown = false, msgShown = false, overT = 0;
    const kb = { slot: -1, ox: 3, oy: 3, active: false };
    const M = { bpm: 72, target: 72, phase: 0, flash: 0, mode: 'beat', label: '' };
    const parts = [], pops = [], imps = [], floats = [];
    const ghost = { on: false, valid: false, ox: 0, oy: 0, rot: null, type: null, pr: new Uint8Array(N), pc: new Uint8Array(N) };
    const rc = new Uint8Array(N), cc = new Uint8Array(N);
    const sprites = new Map();

    function mkSlot(t, r, extra) {
      return Object.assign({ t: t, r: r, inT: 1, pop: 0, fade: -1, heart: false, life: 0 }, extra || {});
    }
    function weightedType(grid) {
      let filled = 0;
      for (let i = 0; i < 64; i++) if (grid[i]) filled++;
      const f = filled / 64;
      const w = TYPES.map(t => t.wt * (t.rots[0].cells.length <= 3 ? 1 + 1.2 * f : 1));
      let tot = 0; w.forEach(v => { tot += v; });
      let r = R() * tot;
      for (let i = 0; i < w.length; i++) { r -= w[i]; if (r <= 0) return i; }
      return w.length - 1;
    }
    // three fresh pieces; re-rolled a few times so the set always has at least one piece that fits somewhere
    function makeSet(grid) {
      let set = [];
      for (let tries = 0; tries < 25; tries++) {
        set = [];
        for (let i = 0; i < 3; i++) {
          const t = weightedType(grid);
          set.push(mkSlot(t, Math.floor(R() * ALL[t].rots.length)));
        }
        if (set.some(s => fitsAnywhere(grid, ALL[s.t]))) break;
      }
      set.forEach((s, i) => { s.inT = -i * 0.14; });
      return set;
    }
    function newState(saved) {
      const st = { phase: 'resolve', lock: 0, grid: new Int8Array(N * N), slots: [], score: 0, streak: 0, bestStreak: 0, lines: 0, placed: 0, heartDone: false, loveRoll: false };
      if (saved && Array.isArray(saved.grid) && saved.grid.length === N * N && saved.slots) {
        // a save from another build may hold unknown pieces: anything unreadable is treated as an empty tray slot
        st.grid.set(saved.grid.map(v => (v >= 1 && v <= 8 ? v | 0 : 0)));
        st.score = Number(saved.score) || 0; st.streak = Number(saved.streak) || 0; st.lines = Number(saved.lines) || 0; st.placed = Number(saved.placed) || 0;
        st.heartDone = !!saved.heartDone; st.loveRoll = !!saved.loveRoll;
        st.slots = saved.slots.map(s => {
          const T = s ? ALL[s.t] : null;
          if (!T) return null;
          const r = ((s.r | 0) % T.rots.length + T.rots.length) % T.rots.length;
          return mkSlot(s.t, r, s.heart ? { heart: true, life: s.life || 1 } : null);
        });
      } else {
        st.loveRoll = api.love(0.2);   // rare: a heart-shaped piece may show up mid-game
      }
      return st;
    }
    function saveNow() {
      if (!S || S.phase === 'over') return;
      api.save({
        grid: Array.from(S.grid), score: S.score, streak: S.streak, lines: S.lines, placed: S.placed,
        heartDone: S.heartDone, loveRoll: S.loveRoll,
        slots: S.slots.map(s => s && s.fade < 0 ? { t: s.t, r: s.r, heart: s.heart, life: s.life } : null),
      });
    }

    /* ---------- layout ---------- */
    function layout() {
      const W = Math.max(200, Math.floor(wrap.clientWidth || area.clientWidth || stage.clientWidth || 320));
      const pad = 6;                                   // room for the board plate's rim
      const cs = clamp(Math.floor((W - pad * 2) / N), 20, 62);
      const bp = cs * N;
      const bx = Math.round((W - bp) / 2), by = pad;
      const trayY = by + bp + pad + 10;
      const slotH = Math.round(cs * 2.4);
      L = { W: W, pad: pad, cs: cs, bp: bp, bx: bx, by: by, trayY: trayY, slotH: slotH, H: trayY + slotH + pad };
      ctx = api.fit(cv, W, L.H);
      mctx = api.fit(mon, W, MON_H);
      sprites.clear();
    }
    function slotRect(i) {
      const n = S.slots.length || 3;
      const sw = (L.W - L.pad * 2) / n;
      return { x: L.pad + sw * i, w: sw, cx: L.pad + sw * (i + 0.5), cy: L.trayY + L.slotH / 2, h: L.slotH, y: L.trayY };
    }
    // each tray piece is scaled to fit its own slot (small pieces stay big and easy to grab)
    function trayScale(rot) {
      const sw = (L.W - L.pad * 2) / (S.slots.length || 3);
      return Math.max(6, Math.min(L.cs * 0.72, (sw - 20) / (rot ? rot.w : 3), (L.slotH - 20) / (rot ? rot.h : 3)));
    }
    function slotAt(x, y) {
      if (!L || !S || y < L.trayY - 6 || y > L.trayY + L.slotH + 6) return -1;
      const n = S.slots.length;
      const i = Math.floor((x - L.pad) / ((L.W - L.pad * 2) / n));
      return i >= 0 && i < n ? i : -1;
    }
    function pt(e) {
      const r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (L.W / r.width), y: (e.clientY - r.top) * (L.H / r.height) };
    }
    function anchorFor(rot, px, py) {
      return [
        clamp(Math.round((px - rot.w * L.cs / 2 - L.bx) / L.cs), 0, N - rot.w),
        clamp(Math.round((py - rot.h * L.cs / 2 - L.by) / L.cs), 0, N - rot.h),
      ];
    }

    /* ---------- sprites (glossy blocks, cached per colour and size) ---------- */
    function sprite(col, s) {
      const q = Math.max(8, Math.round(s / 3) * 3);   // quantised so pulsing / easing sizes reuse the cache
      const d = Math.round(q * DPR);
      const key = col + ':' + d;
      let sp = sprites.get(key);
      if (sp) return sp;
      if (sprites.size > 160) sprites.clear();
      sp = document.createElement('canvas');
      sp.width = sp.height = d;
      const g = sp.getContext('2d');
      g.setTransform(d / 100, 0, 0, d / 100, 0, 0);
      const base = PAL[col];
      // a flat tile with a darker lower edge (depth), a soft top light and a thin inner rim
      rr(g, 4, 6, 92, 90, 24);
      g.fillStyle = mixTo(base, 0, 0.38); g.fill();
      rr(g, 4, 4, 92, 86, 24);
      const lg = g.createLinearGradient(0, 4, 0, 90);
      lg.addColorStop(0, mixTo(base, 255, 0.3));
      lg.addColorStop(0.55, base);
      lg.addColorStop(1, mixTo(base, 0, 0.12));
      g.fillStyle = lg; g.fill();
      rr(g, 13, 10, 50, 17, 8.5);
      g.fillStyle = 'rgba(255,255,255,.3)'; g.fill();
      rr(g, 5.5, 5.5, 89, 83, 22.5);
      g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.26)'; g.stroke();
      sprites.set(key, sp);
      return sp;
    }
    // draw one block at (x,y) with size s, using the sprite for size sz (keeps the cache small while pops shrink)
    function blk(c, col, x, y, s, sz) { c.drawImage(sprite(col, sz || s), x, y, s, s); }
    function drawPieceAt(c, type, rot, cx, cy, s) {
      const x0 = cx - rot.w * s / 2, y0 = cy - rot.h * s / 2;
      for (const cl of rot.cells) blk(c, type.col, x0 + cl[0] * s, y0 + cl[1] * s, s);
    }

    /* ---------- particles, floats, pops, conduction sweeps ---------- */
    function burst(x, y, col, n, kind) {
      for (let i = 0; i < n && parts.length < 260; i++) {
        const a = R() * Math.PI * 2, v = 60 + R() * 220;
        parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (kind === 'heart' ? 120 : 60), life: kind === 'heart' ? 1.3 : 0.55 + R() * 0.25, max: 0.8, kind: kind, col: col, size: kind === 'heart' ? 18 : 2 + R() * 2.5 });
      }
    }
    function addFloat(text, x, y, size, col, dur) {
      if (floats.length > 14) floats.shift();
      floats.push({ text: text, x: x, y: y, size: size, col: col, t: 0, dur: dur || 1.2 });
    }
    function say(pair, big) {
      const cx = L.bx + L.bp / 2, cy = L.by + L.bp * 0.42;
      addFloat(pair[0], cx, cy, big ? 26 : 20, '#fde047', 1.7);
      if (pair[1]) addFloat(pair[1], cx, cy + 30, 15, '#e2e8f0', 1.9);
    }
    function updPop(p, dt) {
      if (p.delay > 0) { p.delay -= dt; return true; }
      if (!p.sp) { p.sp = true; burst(p.x + L.cs / 2, p.y + L.cs / 2, p.col, 5, 'spark'); }
      p.t += dt;
      return p.t < p.dur;
    }
    function updPart(p, dt) {
      p.life -= dt; p.vy += 900 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      return p.life > 0;
    }
    function updImp(p, dt) { p.t += dt; return p.t < IMP_DUR + 0.05; }
    function updFloat(p, dt) { p.t += dt; return p.t < p.dur; }

    /* ---------- rules ---------- */
    function previewLines(rot, ox, oy) {
      rc.fill(0); cc.fill(0);
      for (let i = 0; i < 64; i++) if (S.grid[i]) { rc[i >> 3]++; cc[i & 7]++; }
      for (const cl of rot.cells) { rc[oy + cl[1]]++; cc[ox + cl[0]]++; }
      for (let r = 0; r < N; r++) ghost.pr[r] = rc[r] === N ? 1 : 0;
      for (let c = 0; c < N; c++) ghost.pc[c] = cc[c] === N ? 1 : 0;
    }
    function computeGhost() {
      ghost.on = false;
      let type = null, rot = null, ox = 0, oy = 0;
      if (drag && !drag.returning) {
        type = drag.type; rot = drag.rot;
        const a = anchorFor(rot, drag.tx, drag.ty); ox = a[0]; oy = a[1];
      } else if (kb.slot >= 0 && S.slots[kb.slot] && S.phase === 'play') {
        const sl = S.slots[kb.slot];
        type = ALL[sl.t]; rot = type.rots[sl.r];
        ox = clamp(kb.ox, 0, N - rot.w); oy = clamp(kb.oy, 0, N - rot.h);
      }
      if (!rot) return;
      ghost.on = true; ghost.type = type; ghost.rot = rot; ghost.ox = ox; ghost.oy = oy;
      ghost.valid = fits(S.grid, rot, ox, oy);
      if (ghost.valid) previewLines(rot, ox, oy);
      else { ghost.pr.fill(0); ghost.pc.fill(0); }
    }
    function tryPlace(si, ox, oy) {
      const sl = S.slots[si];
      if (!sl || sl.fade >= 0 || S.phase !== 'play') return false;
      const type = ALL[sl.t], rot = type.rots[sl.r];
      if (!fits(S.grid, rot, ox, oy)) return false;
      const val = type.col + 1;
      for (const cl of rot.cells) {
        const cx = ox + cl[0], cy = oy + cl[1];
        S.grid[cy * N + cx] = val;
        burst(L.bx + (cx + 0.5) * L.cs, L.by + (cy + 0.5) * L.cs, type.col, 3, 'spark');
      }
      S.placed++;
      S.score += rot.cells.length;
      if (type.special) {
        S.score += 200;
        const k = si;
        S.slots.splice(k, 1);
        for (let i = 0; i < 26; i++) burst(L.bx + L.bp / 2, L.by + L.bp / 2, 7, 1, 'heart');
        addFloat(pick(['💗 הלב נבנה! +200', '💗 הלב נבנה, והמחלקה כולה מסתכלת 😄 +200']), L.bx + L.bp / 2, L.by + L.bp * 0.5, 20, '#f9a8d4', 1.6);
        api.sound.seq([[660, 110], [880, 160], [1100, 200]], { type: 'sine', vol: 0.08 });
      } else {
        S.slots[si] = null;
        const hs = S.slots.find(s => s && s.heart && s.fade < 0);
        if (hs && --hs.life <= 0) hs.fade = 0;   // a heart piece that is not used fades after two placements
        api.sound.beep(300, 70, { type: 'square', vol: 0.05, slide: 260 });
      }
      if (!type.special) quip(type.name);
      const n = clearLines();
      buzz(n ? (n >= 2 ? [18, 40, 18] : 16) : 8);
      drag = null; press = null; kb.slot = -1;
      S.phase = 'resolve';
      S.lock = n ? IMP_DUR + 0.1 : 0.16;
      hud();
      return true;
    }
    function clearLines() {
      const rowsFull = [], colsFull = [];
      for (let r = 0; r < N; r++) { let k = 0; for (let c = 0; c < N; c++) if (S.grid[r * N + c]) k++; if (k === N) rowsFull.push(r); }
      for (let c = 0; c < N; c++) { let k = 0; for (let r = 0; r < N; r++) if (S.grid[r * N + c]) k++; if (k === N) colsFull.push(c); }
      const nL = rowsFull.length + colsFull.length;
      if (!nL) { S.streak = 0; return 0; }
      S.streak++;
      S.bestStreak = Math.max(S.bestStreak, S.streak);
      const mult = Math.min(3, 1 + 0.5 * (S.streak - 1));
      const rf = new Uint8Array(N), cf = new Uint8Array(N);
      rowsFull.forEach(r => { rf[r] = 1; });
      colsFull.forEach(c => { cf[c] = 1; });
      for (let i = 0; i < 64; i++) {
        const r = i >> 3, c = i & 7;
        if (!(rf[r] || cf[c])) continue;
        let d = Infinity;
        if (rf[r]) d = Math.min(d, c / N);
        if (cf[c]) d = Math.min(d, r / N);
        pops.push({ x: L.bx + c * L.cs, y: L.by + r * L.cs, col: S.grid[i] - 1, delay: d * IMP_DUR * 0.9, t: 0, dur: 0.34, sp: false });
        S.grid[i] = 0;
      }
      rowsFull.forEach(r => imps.push({ horiz: true, idx: r, t: 0 }));
      colsFull.forEach(c => imps.push({ horiz: false, idx: c, t: 0 }));
      const pts = Math.round(10 * nL * nL * mult);
      S.score += pts;
      if (!S.beat && api.best() > 0 && S.score > api.best()) {
        S.beat = true;   // first time this game passes the old record
        addFloat('🏆 עברת את השיא!', L.bx + L.bp / 2, L.by + L.bp * 0.3, 24, '#fcd34d', 2.2);
        api.confetti(null, 26);
        api.toast('🏆 שיא חדש בדרך! הלב פועם חזק');
        api.sound.seq([[784, 90], [988, 90], [1175, 180]], { type: 'triangle', vol: 0.07 });
      }
      S.lines += nL;
      let empty = true;
      for (let i = 0; i < 64; i++) if (S.grid[i]) { empty = false; break; }
      const pool = nL >= 4 ? WORDS.big : nL === 3 ? WORDS.triple : nL === 2 ? WORDS.double : WORDS.single;
      say(pick(pool), nL >= 2);
      if (empty) {
        S.score += Math.round(300 * mult);
        say(pick(WORDS.full), true);
        api.confetti(['🫀', '💗', '⚡', '✨'], 34);
      }
      if (S.streak >= 2) addFloat('רצף הולכה ×' + S.streak + ' 🚀', L.bx + L.bp / 2, L.by + L.bp * 0.78, 17, '#fdba74', 1.5);
      if (WORDS.streakMile[S.streak]) {
        addFloat(WORDS.streakMile[S.streak], L.bx + L.bp / 2, L.by + L.bp * 0.9, 15, '#fed7aa', 2.2);
        api.sound.seq([[523, 80], [659, 80], [784, 80], [1047, 160]], { type: 'triangle', vol: 0.06 });
      }
      addFloat('+' + pts, L.bx + L.bp / 2, L.by + L.bp * 0.1, 22, '#86efac', 1.3);
      shake = Math.max(shake, nL >= 3 ? 10 : 6);
      M.flash = 1;
      api.sound.beep(980, 70, { type: 'sine', vol: 0.08 });
      api.sound.seq([[660, 60], [990, 60], [1320, 110]], { type: 'triangle', vol: 0.06, gap: 20 });
      return nL;
    }
    // removing a tray slot shifts the ones after it, so any pointer / keyboard / hover index is moved along with it
    function dropSlot(i) {
      S.slots.splice(i, 1);
      if (press && press.slot > i) press.slot--;
      if (drag && drag.slot > i) drag.slot--;
      if (kb.slot > i) kb.slot--; else if (kb.slot === i) kb.slot = -1;
      if (hoverSlot > i) hoverSlot--;
    }
    function makeNewHeart() {
      S.heartDone = true;
      S.slots.push(mkSlot(HEART_IDX, 0, { heart: true, life: 2 }));
      api.toast(pick(['💌 חלק מיוחד משחר – בנוי במיוחד בשבילך', '💌 בלוק נדיר בדרך אלייך. מישהו בנה אותו במיוחד בשבילך']));
      api.sound.seq([[523, 90], [659, 90], [784, 150]], { type: 'sine', vol: 0.06 });
    }
    function refill() {
      S.slots = makeSet(S.grid);
      if (S.loveRoll && !S.heartDone && S.placed >= 6) makeNewHeart();
    }
    function settle() {
      if (!S.slots.some(s => s && !s.heart)) refill();
      if (!S.slots.some(s => s && !s.heart && fitsAnywhere(S.grid, ALL[s.t]))) { gameOver(); return; }
      S.phase = 'play';
      saveNow();
      hud();
      caption();
    }
    function gameOver() {
      S.phase = 'over';
      overT = 0;
      M.mode = 'block';
      drag = null; press = null; kb.slot = -1;
      api.save(null);
      const prev = api.best();
      const isNew = S.score > 0 && S.score > prev;
      if (S.score > 0) api.setBest(S.score);
      const rk = RANKS.slice().reverse().find(r => S.score >= r.min);
      endCard.textContent = '';
      endCard.append(h('div.fx-blocks-end-card', null,
        h('div.fx-blocks-end-t', null, 'הלוח נסגר 🏁'),
        h('div.fx-blocks-end-score', null, h('bdi', null, api.num(S.score))),
        isNew ? h('div.fx-blocks-end-new', null, '🏆 שיא חדש!') : h('div.fx-blocks-end-best', null, 'שיא: ', h('bdi', null, api.num(Math.max(prev, S.score)))),
        h('div.fx-blocks-end-rank', null, rk.name),
        h('div.fx-blocks-end-line', null, pick(rk.lines)),
        h('div.fx-blocks-end-stats', null, '🧱 ' + S.placed + ' בלוקים · ⚡ ' + S.lines + ' שורות · רצף מקסימלי ×' + S.bestStreak),
        h('div.fx-blocks-end-btns', null,
          h('button.btn.primary.fx-blocks-again', { onclick: () => begin(false) }, 'שוב 🔁'),
          h('a.btn.ghost', { href: '#/fun' }, '← לפינת כיף'))));
      endCard.dataset.isNew = isNew ? '1' : '';
      buzz(70);
      api.sound.seq([[392, 150, { type: 'square' }], [330, 150, { type: 'square' }], [262, 320, { type: 'triangle' }]], { vol: 0.07 });
      shake = 8;
      msg.textContent = '';
      msg.append(h('div.fx-blocks-msg-t', null, pick(WORDS.over)), h('div.fx-blocks-msg-s', null, pick(WORDS.overSub)));
      msgShown = false;
      hud();
    }
    function rotateSlot(si) {
      const sl = S.slots[si];
      if (!sl || sl.fade >= 0) return;
      const n = ALL[sl.t].rots.length;
      sl.r = (sl.r + 1) % n;
      sl.pop = 1;
      api.sound.beep(700, 45, { type: 'triangle', vol: 0.05 });
      caption();
    }

    /* ---------- HUD, caption, monitor label ---------- */
    function hud() {
      if (!S) return;
      const sc = api.num(S.score);
      if (hS.textContent !== sc) {
        hS.textContent = sc;
        if (S.score > 0) { hS.classList.remove('bump'); void hS.offsetWidth; hS.classList.add('bump'); }
      }
      hB.textContent = api.num(Math.max(api.best(), S.score));
      hR.textContent = '×' + S.streak;
      streakEl.classList.toggle('on', S.streak >= 2);
    }
    function cap(text) { if (capEl.textContent !== text) capEl.textContent = text; }
    function quip(name) {
      const q = QUIPS[name];
      if (!q) return;
      quipUntil = performance.now() + 2600;
      cap(q);
    }
    function caption() {
      if (!S || S.phase === 'over' || performance.now() < quipUntil) return;
      if (kb.slot >= 0 && S.slots[kb.slot]) {
        const t = ALL[S.slots[kb.slot].t];
        cap(t.emoji + ' ' + t.name + ' · חצים להזזה · Enter להנחה · R לסיבוב');
      } else {
        cap('גררי בלוק אל הלוח · לחיצה עליו מסובבת אותו 🔄');
      }
    }
    function hover(si) {
      if (si === hoverSlot) return;
      hoverSlot = si;
      const sl = si >= 0 && S ? S.slots[si] : null;
      if (sl && !drag && S.phase === 'play') {
        const t = ALL[sl.t];
        cv.title = t.emoji + ' ' + t.name;
        cap(t.emoji + ' ' + t.name + (sl.heart ? ' · מתפוגג אחרי שתי הנחות, אז אפשר להניח אותו מוקדם 💗' : ' · לחיצה מסובבת 🔄'));
      } else if (!drag) {
        cv.title = '';
        caption();
      }
    }

    /* ---------- drag ---------- */
    function startDrag(p) {
      const sl = S.slots[press.slot];
      if (!sl) return;
      const type = ALL[sl.t];
      const rect = slotRect(press.slot);
      const lift = press.touch ? -(type.rots[sl.r].h * L.cs / 2 + L.cs * 0.8) : 0;   // on touch the piece floats clear above the finger
      drag = { slot: press.slot, type: type, rot: type.rots[sl.r], lift: lift, tx: p.x, ty: p.y + lift, cx: rect.cx, cy: rect.cy, s: trayScale(type.rots[sl.r]), returning: false };
      cv.style.cursor = 'grabbing';
      api.sound.beep(520, 50, { type: 'triangle', vol: 0.05 });
      quipUntil = 0;
      cap('עוד לא לשחרר… ✋ גררי אותו למקום הנכון');
    }
    function cancelDrag() {
      press = null;
      if (drag) { drag.returning = true; const r = slotRect(drag.slot); drag.tx = r.cx; drag.ty = r.cy; drag.s = trayScale(drag.rot); }
      cv.style.cursor = '';
    }
    function endPress(e, cancel) {
      if (!press || e.pointerId !== press.id) return;
      const p0 = press;
      press = null;
      cv.style.cursor = '';
      if (drag) {
        if (!cancel) {
          const a = anchorFor(drag.rot, drag.tx, drag.ty);
          if (tryPlace(p0.slot, a[0], a[1])) return;
          api.sound.beep(160, 110, { type: 'sawtooth', vol: 0.05, slide: 90 });
          cap(pick(WORDS.nofit));
          shake = Math.max(shake, 4);
          addFloat('🙃', drag.tx, drag.ty, 26, '#be123c', 0.9);
        }
        drag.returning = true;
        const r = slotRect(drag.slot);
        drag.tx = r.cx; drag.ty = r.cy; drag.s = trayScale(drag.rot);
      } else if (!cancel) {
        rotateSlot(p0.slot);
      }
    }

    api.on(cv, 'pointerdown', e => {
      lastAct = performance.now();
      if (!S || !L || S.phase !== 'play' || drag) return;
      e.preventDefault();
      const p = pt(e);
      const si = slotAt(p.x, p.y);
      if (si < 0) return;
      const sl = S.slots[si];
      if (!sl || sl.inT < 1 || sl.fade >= 0) return;
      press = { slot: si, id: e.pointerId, x: p.x, y: p.y, touch: e.pointerType !== 'mouse' };
      kb.slot = -1; kb.active = false;
      try { cv.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    });
    api.on(cv, 'pointermove', e => {
      if (!S || !L) return;
      const p = pt(e);
      if (press && e.pointerId === press.id) {
        if (!drag && Math.hypot(p.x - press.x, p.y - press.y) > 7) startDrag(p);
        if (drag && !drag.returning) { drag.tx = p.x; drag.ty = p.y + drag.lift; }
      } else if (!press) {
        hover(slotAt(p.x, p.y));
      }
    });
    api.on(cv, 'pointerup', e => endPress(e, false));
    api.on(cv, 'pointercancel', e => endPress(e, true));
    api.on(cv, 'pointerleave', () => { if (!press) hover(-1); });

    /* ---------- keyboard ---------- */
    function onKey(e) {
      if (!S || !root.isConnected) return;
      const k = e.key;
      lastAct = performance.now();
      if (S.phase === 'start') return;
      if (S.phase === 'over') {
        if ((k === 'Enter' || k === ' ') && endShown && !isBtn(e.target)) { e.preventDefault(); begin(false); }
        return;
      }
      const isArrow = k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown';
      const onBtn = isBtn(e.target) && (k === 'Enter' || k === ' ');   // a focused button keeps its own Enter / Space
      if ((isArrow || k === ' ') && !onBtn && S.phase === 'play') e.preventDefault();   // no page scrolling while playing
      if (S.phase !== 'play' || drag || onBtn) return;
      if (k >= '1' && k <= '4') {
        const si = Number(k) - 1;
        const sl = S.slots[si];
        if (sl && sl.inT >= 1 && sl.fade < 0) { kb.slot = si; kb.active = true; caption(); }
        e.preventDefault();
      } else if (isArrow) {
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
        let w = 1, hh = 1;
        if (kb.slot >= 0 && S.slots[kb.slot]) { const rot = ALL[S.slots[kb.slot].t].rots[S.slots[kb.slot].r]; w = rot.w; hh = rot.h; }
        kb.ox = clamp(kb.ox + d[0], 0, N - w);
        kb.oy = clamp(kb.oy + d[1], 0, N - hh);
        kb.active = true;
      } else if (k === 'Enter' || k === ' ') {
        if (kb.slot >= 0) {
          const sl = S.slots[kb.slot];
          const rot = sl ? ALL[sl.t].rots[sl.r] : null;
          if (rot) {
            const ox = clamp(kb.ox, 0, N - rot.w), oy = clamp(kb.oy, 0, N - rot.h);
            if (!tryPlace(kb.slot, ox, oy)) { api.sound.beep(160, 110, { type: 'sawtooth', vol: 0.05, slide: 90 }); cap(pick(WORDS.nofit)); shake = Math.max(shake, 4); }
          }
        }
      } else if (k === 'Escape') {
        kb.slot = -1; caption();
      } else if (k === 'r' || k === 'R') {
        if (kb.slot >= 0) rotateSlot(kb.slot);
      }
    }
    api.on(document, 'keydown', onKey);
    api.on(window, 'resize', () => { if (S && area.style.display !== 'none') layout(); });
    api.on(document, 'visibilitychange', () => { if (document.hidden) cancelDrag(); });

    /* ---------- game flow ---------- */
    function begin(resume) {
      const saved = resume ? api.load(null) : null;
      intro.style.display = 'none';
      hudEl.style.display = '';
      area.style.display = '';
      endCard.style.display = 'none';
      endCard.classList.remove('show');
      msg.classList.remove('show');
      msg.textContent = '';
      endShown = false; msgShown = false; overT = 0;
      drag = null; press = null; hoverSlot = -1; shake = 0; cv.title = ''; cv.style.cursor = '';
      quipUntil = 0; lastAct = performance.now();
      kb.slot = -1; kb.active = false; kb.ox = 3; kb.oy = 3;
      pops.length = 0; imps.length = 0; parts.length = 0; floats.length = 0;
      M.mode = 'beat'; M.bpm = 72; M.target = 72; M.flash = 0;
      DPR = Math.min(3, window.devicePixelRatio || 1);
      S = newState(saved);
      layout();
      S.phase = 'resolve';
      S.lock = 0;   // settle on the next frame: refill, check for game over, save
      hud();
      cap('');
    }

    /* ---------- update ---------- */
    function update(dt) {
      for (let i = 0; i < S.slots.length; i++) {
        const s = S.slots[i];
        if (!s) continue;
        if (s.inT < 1) s.inT = Math.min(1, s.inT + dt * 3.2);
        if (s.pop > 0) s.pop = Math.max(0, s.pop - dt * 6);
      }
      for (let i = 0; i < S.slots.length; i++) {
        const s = S.slots[i];
        if (s && s.heart && s.fade >= 0) {
          s.fade += dt;
          if (s.fade >= 0.6) { dropSlot(i); break; }
        }
      }
      if (S.phase === 'resolve') { S.lock -= dt; if (S.lock <= 0) settle(); }
      if (S.phase === 'over') {
        overT += dt;
        if (!msgShown && overT > 1.5) { msgShown = true; msg.classList.add('show'); }
        if (!endShown && overT > 2.3) {
          endShown = true;
          endCard.style.display = '';
          endCard.classList.add('show');
          msg.classList.remove('show');   // the card carries the verdict now
          if (endCard.dataset.isNew) { api.confetti(null, 46); api.toast('🏆 שיא חדש! הלב שלך פועם חזק'); }
        }
      }
      if (drag) {
        const k = 1 - Math.exp(-dt * 22);
        drag.cx += (drag.tx - drag.cx) * k;
        drag.cy += (drag.ty - drag.cy) * k;
        const target = drag.returning ? trayScale(drag.rot) : L.cs;
        drag.s += (target - drag.s) * (1 - Math.exp(-dt * 16));
        if (drag.returning && Math.abs(drag.cx - drag.tx) < 0.8 && Math.abs(drag.cy - drag.ty) < 0.8) {
          drag = null;
          cv.style.cursor = '';
          caption();
        }
      }
      compact(pops, updPop, dt);
      compact(imps, updImp, dt);
      compact(parts, updPart, dt);
      compact(floats, updFloat, dt);
      shake *= Math.exp(-dt * 14);
      if (shake < 0.05) shake = 0;
      M.flash *= Math.exp(-dt * 5);
      M.phase += dt * 110;
      M.target = M.mode === 'block' ? 60 : Math.min(72 + Math.min(S.streak, 9) * 9, 153);
      M.bpm += (M.target - M.bpm) * (1 - Math.exp(-dt * 3));
      computeGhost();
      const tach = M.mode === 'beat' && M.bpm >= 100;
      const lab = M.mode === 'block' ? 'הלוח מלא 😵 · קצב ' + Math.round(M.bpm) + ' · נשארים רגועים' : 'קצב: ' + Math.round(M.bpm) + (tach ? ' · טכיקרדיה של הצלחה!' : '');
      if (lab !== M.label) { M.label = lab; monLabel.textContent = lab; monLabel.classList.toggle('hot', tach); }
    }

    /* ---------- draw ---------- */
    function drawMon() {
      const c = mctx, W = L.W, H = MON_H;
      const bg = c.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#1d2250'); bg.addColorStop(1, '#0d1130');
      c.fillStyle = bg; c.fillRect(0, 0, W, H);
      c.beginPath();
      for (let x = 0; x <= W; x += 14) { c.moveTo(x + 0.5, 0); c.lineTo(x + 0.5, H); }
      for (let y = 0; y <= H; y += 14) { c.moveTo(0, y + 0.5); c.lineTo(W, y + 0.5); }
      c.strokeStyle = 'rgba(134,239,172,.06)'; c.lineWidth = 1; c.stroke();
      const period = 60 / M.bpm * 110;
      const tpl = TPL;
      const base = H * 0.86, amp = H * 0.5;
      c.beginPath();
      for (let x = 0; x <= W; x += 2) {
        let p = ((x + M.phase) % period) / period;
        if (p < 0) p += 1;
        const y = base - tpl[(p * TPL_N) | 0] * amp;
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.lineWidth = 2;
      c.strokeStyle = M.flash > 0.2 ? '#d1fae5' : 'rgba(74,222,128,.9)';
      c.shadowColor = '#22c55e'; c.shadowBlur = 8;
      c.stroke();
      c.shadowBlur = 0;
    }
    function drawImpulse(c, im) {
      const p = Math.min(1, im.t / IMP_DUR);
      const e = 1 - (1 - p) * (1 - p);
      const len = L.bp * e, cs = L.cs, ampP = cs * 0.36, period = cs * 1.8;
      const along = im.horiz ? L.by + (im.idx + 0.5) * cs : L.bx + (im.idx + 0.5) * cs;
      c.beginPath();
      for (let d = 0; d <= len; d += 2) {
        const v = TPL[((d / period) % 1 * TPL_N) | 0] * ampP;
        const x = im.horiz ? L.bx + d : along + v;
        const y = im.horiz ? along - v : L.by + d;
        if (d === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.shadowColor = '#39ff88'; c.shadowBlur = 14;
      c.strokeStyle = 'rgba(57,255,136,.35)'; c.lineWidth = 8; c.stroke();
      c.shadowBlur = 0;
      c.strokeStyle = '#d7ffe8'; c.lineWidth = 2.2; c.stroke();
      const hx = im.horiz ? L.bx + len : along, hy = im.horiz ? along : L.by + len;
      c.beginPath(); c.arc(hx, hy, 4, 0, Math.PI * 2);
      c.fillStyle = '#eafff3'; c.shadowColor = '#39ff88'; c.shadowBlur = 12; c.fill(); c.shadowBlur = 0;
    }
    function drawPaper(c) {
      const bx = L.bx, by = L.by, bp = L.bp, cs = L.cs, rim = 5;
      rr(c, bx - rim, by - rim, bp + rim * 2, bp + rim * 2, cs * 0.36);
      c.fillStyle = '#0b0e22'; c.fill();
      c.lineWidth = 1; c.strokeStyle = 'rgba(255,255,255,.08)'; c.stroke();
      // empty cells; the four 4x4 quarters get slightly different tones so positions are easy to read
      const g = Math.max(1.2, cs * 0.05), rad = cs * 0.2;
      for (let r = 0; r < N; r++) {
        for (let k = 0; k < N; k++) {
          rr(c, bx + k * cs + g, by + r * cs + g, cs - g * 2, cs - g * 2, rad);
          c.fillStyle = (((r >> 2) + (k >> 2)) & 1) ? '#232a58' : '#1b2149';
          c.fill();
        }
      }
    }
    function drawGhostCells(c) {
      const cs = L.cs, bx = L.bx, by = L.by, g = ghost;
      for (const cl of g.rot.cells) {
        const gx = g.ox + cl[0], gy = g.oy + cl[1];
        const x = bx + gx * cs, y = by + gy * cs;
        const occupied = S.grid[gy * N + gx] !== 0;
        c.globalAlpha = g.valid ? 0.5 : 0.4;
        blk(c, g.type.col, x, y, cs);
        c.globalAlpha = 1;
        if (g.valid) { c.fillStyle = 'rgba(255,255,255,.2)'; rr(c, x + 3, y + 3, cs - 6, cs - 6, cs * 0.2); c.fill(); }
        else if (occupied) { c.fillStyle = 'rgba(244,63,94,.55)'; rr(c, x + 3, y + 3, cs - 6, cs - 6, cs * 0.2); c.fill(); }
      }
    }
    function drawBoard(c, now) {
      const bx = L.bx, by = L.by, bp = L.bp, cs = L.cs;
      drawPaper(c);
      // lines that would clear with the ghost are highlighted in advance
      if (ghost.on && ghost.valid) {
        const pulse = 0.5 + 0.5 * Math.sin(now / 120);
        c.fillStyle = 'rgba(253,224,71,' + (0.16 + 0.16 * pulse).toFixed(3) + ')';
        for (let r = 0; r < N; r++) if (ghost.pr[r]) { rr(c, bx, by + r * cs, bp, cs, cs * 0.24); c.fill(); }
        for (let k = 0; k < N; k++) if (ghost.pc[k]) { rr(c, bx + k * cs, by, cs, bp, cs * 0.24); c.fill(); }
      }
      for (let i = 0; i < 64; i++) {
        const v = S.grid[i];
        if (v) blk(c, v - 1, bx + (i & 7) * cs, by + (i >> 3) * cs, cs);
      }
      if (ghost.on) drawGhostCells(c);
      if (kb.active && kb.slot < 0 && S.phase === 'play') {
        c.strokeStyle = '#f59e0b'; c.lineWidth = 2.5;
        rr(c, bx + kb.ox * cs + 3, by + kb.oy * cs + 3, cs - 6, cs - 6, 10); c.stroke();
      }
      for (const p of pops) {
        if (p.delay > 0) continue;
        const q = Math.min(1, p.t / p.dur);
        const s = cs * (1 + 0.35 * q);
        c.globalAlpha = 1 - q;
        blk(c, p.col, p.x + (cs - s) / 2, p.y + (cs - s) / 2, s, cs);
        c.globalAlpha = 1;
      }
      for (const im of imps) drawImpulse(c, im);
      if (S.phase === 'over') {
        // the board locks row by row: a dark veil, clipped to the rounded plate
        c.save();
        rr(c, bx - 5, by - 5, bp + 10, bp + 10, cs * 0.36);
        c.clip();
        for (let r = 0; r < N; r++) {
          const gr = clamp((overT - 0.15 - r * 0.12) / 0.3, 0, 1);
          if (gr > 0) { c.fillStyle = 'rgba(8,10,28,' + (0.55 * gr).toFixed(3) + ')'; c.fillRect(bx - 5, by + r * cs, bp + 10, cs); }
        }
        c.restore();
      }
    }
    function drawTray(c, now) {
      for (let i = 0; i < S.slots.length; i++) {
        const r = slotRect(i), sl = S.slots[i];
        rr(c, r.x + 4, r.y + 3, r.w - 8, r.h - 6, 18);
        c.fillStyle = hoverSlot === i ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.065)';
        c.fill();
        c.strokeStyle = kb.slot === i ? '#fbbf24' : 'rgba(255,255,255,.1)';
        c.lineWidth = kb.slot === i ? 2.5 : 1;
        c.stroke();
        if (!sl || sl.inT <= 0) continue;
        if (drag && drag.slot === i) continue;   // the lifted piece is drawn on top instead
        const type = ALL[sl.t];
        let s = trayScale(type.rots[sl.r]) * easeOutBack(clamp(sl.inT, 0, 1)) * (1 + 0.14 * sl.pop);
        if (sl.heart) s *= 1 + 0.06 * Math.sin(now / 180);
        c.globalAlpha = sl.fade >= 0 ? clamp(1 - sl.fade / 0.6, 0, 1) : 1;
        drawPieceAt(c, type, type.rots[sl.r], r.cx, r.cy, s);
        c.globalAlpha = 1;
      }
    }
    function draw(now) {
      const c = ctx;
      c.clearRect(0, 0, L.W, L.H);
      c.save();
      if (shake > 0) c.translate((R() - 0.5) * shake, (R() - 0.5) * shake);
      drawBoard(c, now);
      c.restore();
      c.save();
      if (shake > 0) c.translate((R() - 0.5) * shake * 0.5, 0);
      drawTray(c, now);
      if (drag) {
        c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 16; c.shadowOffsetY = 8;
        drawPieceAt(c, drag.type, drag.rot, drag.cx, drag.cy, drag.s);
        c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0;
      }
      for (const p of parts) {
        const a = clamp(p.life / p.max, 0, 1);
        c.globalAlpha = a;
        if (p.kind === 'heart') { c.font = p.size + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('💗', p.x, p.y); }
        else { c.fillStyle = LIGHT[p.col]; c.beginPath(); c.arc(p.x, p.y, p.size, 0, Math.PI * 2); c.fill(); }
      }
      c.globalAlpha = 1;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      for (const f of floats) {
        const q = clamp(f.t / f.dur, 0, 1);
        c.globalAlpha = 1 - q * q;
        c.font = '800 ' + f.size + 'px ' + FONT;
        c.lineWidth = 4; c.strokeStyle = 'rgba(8,10,28,.88)'; c.lineJoin = 'round';
        const y = f.y - 42 * q;
        c.strokeText(f.text, f.x, y);
        c.fillStyle = f.col; c.fillText(f.text, f.x, y);
      }
      c.globalAlpha = 1;
      c.restore();
    }

    // idle tips: when nobody touches the board for a while, the caption offers a small tip
    api.interval(function () {
      if (!S || S.phase !== 'play' || drag || press || kb.slot >= 0 || document.hidden) return;
      const now = performance.now();
      if (now - lastAct < 12000 || now < quipUntil) return;
      lastAct = now;
      cap(pick(TIPS));
    }, 3000);

    api.raf(function (dt) {
      frames++;
      if (document.hidden || !S || !L || S.phase === 'start') return;
      update(dt);
      draw(performance.now());
      drawMon();
    });

    // leaving mid-game keeps the score as a record (the board itself is saved for resuming)
    api.onLeave(function () { if (S && S.phase !== 'over' && S.score > 0) api.setBest(S.score); });

    // QA hook: the live state plus a few debug helpers (no effect on normal play)
    stage._game = {
      get state() { return S; },
      get frames() { return frames; },
      get ghost() { return ghost; },
      debug: {
        place: (si, ox, oy) => (S ? tryPlace(si, ox, oy) : false),
        setHeart: () => { if (S) { S.loveRoll = true; S.placed = Math.max(S.placed, 6); S.heartDone = false; } },
        fillRows: k => { if (!S) return; for (let r = N - k; r < N; r++) for (let c = 0; c < N; c++) if (c !== 3) S.grid[r * N + c] = 1 + (r + c) % 7; },
        forceOver: () => { if (S) gameOver(); },
        // QA bot: places the first tray piece that fits anywhere (top-left first); returns true when it placed one
        auto: () => {
          if (!S || S.phase !== 'play') return false;
          for (let si = 0; si < S.slots.length; si++) {
            const sl = S.slots[si];
            if (!sl || sl.fade >= 0) continue;
            const type = ALL[sl.t];
            for (let r = 0; r < type.rots.length; r++) {
              const rot = type.rots[r];
              for (let oy = 0; oy <= N - rot.h; oy++)
                for (let ox = 0; ox <= N - rot.w; ox++)
                  if (fits(S.grid, rot, ox, oy)) { sl.r = r; return tryPlace(si, ox, oy); }
            }
          }
          return false;
        },
      },
    };
  }
})();
