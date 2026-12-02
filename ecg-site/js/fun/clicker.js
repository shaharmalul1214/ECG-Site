/* 💓 קליקר הלב — an idle clicker. Tap the heart, buy producers, catch golden hearts.
   Everything time-based runs through api.raf / api.interval / api.on, so leaving the page stops it all. */
(function () {
  'use strict';
  const h = U.h;

  /* ---------- tuning ---------- */
  const COST_GROWTH = 1.15;             // each purchase makes the next one 15% dearer
  const OFFLINE_RATE = 0.5;             // share of production credited for time away
  const OFFLINE_CAP_S = 2 * 3600;       // at most 2 hours
  const OFFLINE_MIN_S = 10;             // short tab switches are not "away"
  const RATE_MIN = 0.5, RATE_MAX = 3.5; // heart / monitor beat clock, beats per second
  const TPL_N = 160;
  const COMBO_GAP = 700;                // ms between clicks that still count as one streak
  const LAYER_MAX = 24;                 // floating bits on screen at once
  const PENTA = [523, 587, 659, 784, 880];   // click ticks, always in tune
  const MOODS = ['sleepy', 'sweat', 'party'];
  const MOOD_OF = { slow: 'sleepy', fast: 'sweat', run: 'sweat', festival: 'party', drum: 'party', vacation: 'party' };

  const SHOP = [
    { id: 'coffee', icon: '☕', name: 'קפה ממכונת המחלקה', base: 15, cps: 0.1, line: 'טעים? לא. עובד? כן. זה כל מה שביקשנו מהחיים.',
      buy: ['קפה חדש בתור. המכונה כבר מזייפת חיוך.', 'עוד כוס! הידיים רועדות קצת, הלב מודה.', 'המכונה השמיעה נקישה. זה אומר "מוכנה"? נראה לי כן.'] },
    { id: 'stetho', icon: '🩺', name: 'סטטוסקופ חדש', base: 100, cps: 1, line: 'מקשיב לכל הפעימות. גם לאלה שלא שאלו.',
      buy: ['סטטוסקופ חדש! עכשיו רק צריך מישהו לשמוע.', 'הסטטוסקופ נכנס לתיק בחגיגיות. התיק כבר לא נסגר.', 'סטטוסקופ שלישי. מישהו בבית בטח מתחיל לשאול.'] },
    { id: 'notes', icon: '📒', name: 'סיכום בכתב יד מהמחזור הקודם', base: 1100, cps: 8, line: 'חצי לא קריא, חצי זהב. השוליים מצחיקים.',
      buy: ['הסיכום התקבל בהתרגשות. הכתב נשאר חידה.', 'סיכום חדש בתיק. ההערה "חשוב!!" מסתבר שחשובה לכולם.', 'סיכום מהשנה שעברה. נשארו בו שלושה קווים מודגשים ותקווה.'] },
    { id: 'night', icon: '🌙', name: 'משמרת לילה', base: 12000, cps: 47, line: 'אף אחד לא ישן. גם לא הלב.',
      buy: ['משמרת לילה נרשמה. קפה כפול, בבקשה.', 'עוד לילה בלוח. הכוכבים מסתכלים בהערכה.', 'משמרת נוספת. בחלום כבר מצלצל פעמון של חדר 4.'] },
    { id: 'choc', icon: '🍫', name: 'שוקולד תודה מהמחלקה', base: 130000, cps: 260, line: 'הוגש בתודה. נאכל בתודה. מי מתלונן?',
      buy: ['שוקולד בתיק! מסתבר שגם אחות צריכה דלק.', 'מישהו שלח שוקולד מהלב. נשמע הוגן.', 'שוקולד נוסף. הפרוסה הראשונה הולכת לאחות האחראית, כמובן.'] },
    // src: ecg4-pacemakers-blocks:p017 (a pacemaker keeps the rate going in severe bradycardia)
    { id: 'pacer', icon: '⚡', name: 'קוצב לב', base: 1400000, cps: 1400, line: 'בלי הפסקת קפה ובלי תלונות. מעורר קנאה.',
      buy: ['הקוצב הגיע. הוא לא מבקש הפסקת קפה.', 'עוד אחד! המחלקה כולה מתרגשת בשקט.', 'קוצב נוסף בלוח. הוא שומר על הקצב, והלב מודה לו.'] },
    { id: 'exam', icon: '🎓', name: 'מבחן אק״ג', base: 20000000, cps: 7800, line: 'הדופק עולה רק מלחשוב עליו.',
      buy: ['מבחן חדש בלוח. הלב כבר בלחץ, בטוב.', 'נכנסנו למבחן. נשימה עמוקה ודף נקי.', 'מבחן נוסף! השאלה הראשונה תמיד: "תזהי את הקצב".'] },
    { id: 'head', icon: '👩‍⚕️', name: 'אחות אחראית במשמרת', base: 330000000, cps: 44000, line: 'כולם פתאום עובדים מהר יותר. בלי מילה.',
      buy: ['האחות האחראית הגיעה. פתאום כולם עובדים מהר יותר.', 'יש מי שמחזיקה את המחלקה. תודה! 🙏', 'אחות אחראית נוספת? הפעמון כבר לא מצלצל לבד.'] },
  ];

  const UPGRADES = [
    { id: 'gloves', icon: '🧤', name: 'כפפות חדשות', cost: 50, line: 'בלי לכלוך, בלי תירוצים. ידיים נקיות, לב מאושר.' },
    { id: 'finger', icon: '💪', name: 'אצבע של סטודנטית שנה ג׳', cost: 600, line: 'שנה ג׳ זה לא תואר, זה אורח חיים.' },
    { id: 'touch', icon: '✨', name: 'טאץ׳ של אחות ותיקה', cost: 6000, line: 'לא ממהרת. פשוט כבר יודעת איפה הלב.' },
    { id: 'juice', icon: '🧃', name: 'מיץ מהמכונה של המחלקה', cost: 90000, line: 'אין לו השפעה על הלב. יש לו השפעה על המצב רוח.' },
  ];

  const ACH = [
    { id: 'first', icon: '👆', name: 'נקישה ראשונה', line: 'הלב מודה. בשקט, אבל מודה.', test: c => c.clicks >= 1 },
    { id: 'b100', icon: '🎵', name: 'מאה פעימות', line: 'יש כבר ריתמה. עוד לא ברור אם היא טובה.', test: c => c.total >= 100 },
    { id: 'b1k', icon: '🎶', name: 'אלף פעימות', line: 'את כבר בקצב. ברוכה הבאה למועדון.', test: c => c.total >= 1000 },
    // src: hemodynamics-tests:p061 (normal rate 60-100 per minute; at 60-100 per minute a million beats is about 7-12 days)
    { id: 'b1m', icon: '❤️', name: 'מיליון פעימות', line: 'מיליון פעימות – בערך שבוע עד שבועיים של לב אמיתי ❤️', test: c => c.total >= 1e6 },
    { id: 'b1b', icon: '🌌', name: 'מיליארד פעימות', line: 'בשלב הזה הלב כבר מכיר אותך בשם.', test: c => c.total >= 1e9 },
    { id: 'click500', icon: '🏋️', name: 'אצבע מתורגלת', line: '500 נקישות. הכפפות מבקשות חופש.', test: c => c.clicks >= 500 },
    { id: 'coffee', icon: '☕', name: 'התמכרות רשמית', line: 'התמכרות רשמית. המכונה שולחת ברכות.', test: c => c.coffee >= 1 },
    { id: 'night', icon: '🌙', name: 'לילה ראשון', line: 'משמרת לילה ראשונה. הכוכבים הבינו שהיום לא ייגמר.', test: c => c.night >= 1 },
    { id: 'team', icon: '👥', name: 'צוות שלם', line: '10 מכשירים ומשמרות בסך הכול. מישהו מביא עוגה?', test: c => c.owned >= 10 },
    { id: 'gloves', icon: '🧤', name: 'ציוד מוכן', line: 'הכפפות נקנו. עכשיו רק לחכות לתור.', test: c => c.ups >= 1 },
    // src: ecg2-atrial:p006 (sinus tachycardia is a rate above 100 per minute)
    { id: 'fast', icon: '🏃', name: 'מעל 100 לדקה', line: 'מעל 100 לדקה – נחשב טכיקרדיה 🏃', test: c => c.hr > 100 },
    { id: 'gold', icon: '💖', name: 'זהב מהשמיים', line: 'לחצת על לב מנצנץ. כבוד גדול.', test: c => c.golds >= 1 },
    { id: 'love', icon: '💌', name: 'הודעה התקבלה', line: 'מישהו חשב עליך בשעה הנכונה.', test: c => c.loves >= 1 },
    { id: 'ward', icon: '👩‍⚕️', name: 'אחות אחראית', line: 'יש לך כבר חצי מחלקה בתיק.', test: c => c.head >= 1 },
    { id: 'oops', icon: '🙃', name: 'לא נורא', line: 'שלוש פעמים בלי מספיק פעימות. כולנו שם. זה נקרא להתנסות.', test: c => c.fails >= 3 },
  ];

  const LINES = {
    start: ['המשמרת התחילה. הקפה כבר בדרך ☕', 'יאללה, לחצי. בעדינות, הלב רגיש 🙂', 'משמרת חדשה! הכפתור גדול, הכוונה ברורה 💓', 'אף פעמון קריאה לא צלצל עדיין. סימן טוב 🔔'],
    reset: ['הכול התחיל מחדש. הקפה כבר בתור ☕', 'נמחק הכול. התחילי מההתחלה, עם חיוך 😅', 'איפוס. כמו סיכום שנמחק לפני הבחינה, רק שהפעם בכוונה 📒'],
    poor: ['אין מספיק פעימות. הלב לא נותן הלוואות 💸', 'עוד קצת לחיצות ונגיע. הכפתור סבלני 🙂', 'הקופה ריקה, כמו המקרר של המחלקה ביום חמישי ☕'],
    meal: ['ארוחה בתחנת אחיות 🍱', 'מישהו הניח כריך על הדלפק. הלב מודה 🥪', 'הפסקה של עשר דקות שהפכה לחמש עשרה 🍱'],
    adrenaline: ['פרץ אדרנלין! ×7 ל-30 שניות ⚡', 'הקפה השלישי הגיע בזמן! ×7 ל-30 שניות ⚡', 'הכפפות נשארו נקיות, והלב בטורבו! ×7 ל-30 שניות ⚡'],
    love: ['💌 הודעה משחר הגיעה – הלב דופק פי 14!', '💌 הודעה משחר! שמחה מחלחלת לכל הפעימות.'],
    combo: {
      10: ['אצבע חמה 🔥', 'עשר ברצף. הכפתור מתחמם.'],
      25: ['הכפפות מזיעות 🔥', 'עשרים וחמש! הלב כבר לא מחזיק את הקצב... הוא מוביל אותו.'],
      50: ['רצף של משמרת. הכוכבים עוקבים 🌟', 'חמישים ברצף. המוניטור רוקד.'],
      100: ['עכשיו זה ספורט 🏅', 'מאה ברצף! מישהו מתעד את זה בכתב יד 📒'],
    },
    // src: ecg2-atrial:p009 (sinus bradycardia is a rate under 60 per minute)
    // src: ecg2-atrial:p002 (normal sinus rhythm), hemodynamics-tests:p061 (60-100 per minute)
    // src: ecg2-atrial:p006 (sinus tachycardia is a rate above 100 per minute)
    verdict: {
      zero: ['הלב עוד לא התחמם. לחצי עליו 👇', 'שקט מדי כאן. תני לו כפתור!', 'המוניטור ישן. תעירי אותו בלחיצה 👇'],
      slow: ['איטי, אבל בהפסקת צהריים מוקדמת 😴', 'הלב מתנמנם. קפה מהמכונה? בבקשה ☕', 'איטי, אבל לא עצלן. פשוט בתחנה אחרת.', 'מתחת ל-60? הלב בתורנות לילה, לאט ובטוח 🌙'],
      ok: ['קצב סינוס. מכובד.', 'בדיוק בטווח שבספר (60-100 לדקה). מותר להתגאות קצת 📚', 'הלב בקצב, והמשמרת בקצב. כמעט יום חופש.', 'בלי פאניקה, בלי קפה כפול. סתם לב טוב 🙂'],
      fast: ['מעל 100 – טכיקרדיה. כאילו מישהי נזכרה שיש מבחן מחר 🏃', 'מהיר! הלב כבר בדרך לחדר ההלבשה.', 'מעל 100 – הלב שמע על ההזמנה לקפה ורץ לתור ☕'],
      run: ['הלב רץ מרתון. הקפה כבר לא מספיק ☕🏃', 'נשימה עמוקה. הלב לא צריך אותך לרוץ איתו 🌬️', 'רצים? לא. הלב פשוט מתלהב מהחיים.'],
      festival: ['הלב הפך לפסטיבל 🎪', 'הקצב כבר במצב מסיבת שכונה.', 'הסטטוסקופ הוא לא מיקרופון. בינתיים 🎤'],
      drum: ['זה כבר לא לב, זה תוף מרים 🥁', 'תוף של פורים בשעות הבוקר 🥁', 'המוניטור מבקש הפסקה. בצדק.'],
      vacation: ['האק״ג ביקש חופשה 🏖️', 'הקו על המסך יצא לים 🌊', 'המוניטור כבר בחוף. יש לו שמש וקרם הגנה.'],
    },
    endVerdict: [
      ['לא נקשת בכלל? הלב מחכה בסבלנות 😌', 'משמרת של אפס. גם זה תיעוד, לא? 📋'],
      ['משמרת קצרה, אבל עם קפה. זה נחשב ☕', 'סיבוב ראשון. הלב מתחמם בהדרגה.', 'קפה אחד, ודף נקי. מעולה.'],
      ['משמרת סולידית. הדוחות כמעט נכתבו בכתב יד 📒', 'יפה מאוד. עכשיו לקפה, ולמשמרת הבאה.', 'אף אחד לא נרדם על הכיסא. מכובד מאוד 🪑'],
      ['את אחות אחראית במשמרת לילה. הלב כבר לא שואל מה הקצב 🌙', 'שיא של משמרת! הסטטוסקופ מבקש הפסקה 🩺', 'מחר בבוקר תתחילי מחדש, אבל בגאווה 💪'],
    ],
  };

  const RESET_LABEL = 'איפוס המשחק 🗑️';
  const RESET_ARM_LABEL = 'בטוחה? לחצי שוב 🙃';
  const SVG_HEART = '<svg viewBox="0 0 200 180" aria-hidden="true"><defs><linearGradient id="fx-clicker-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a95"/><stop offset="1" stop-color="#e11d48"/></linearGradient></defs>' +
    '<path class="fx-clicker-body" d="M100 170C30 115 5 80 5 50 5 22 27 5 52 5c22 0 38 13 48 30 10-17 26-30 48-30 25 0 47 17 47 45 0 30-25 65-95 120z" fill="url(#fx-clicker-grad)"/>' +
    '<ellipse cx="55" cy="40" rx="14" ry="8" fill="#fff" opacity=".35" transform="rotate(-25 55 40)"/>' +
    '<path d="M66 88Q76 78 86 88M114 88Q124 78 134 88" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M86 110Q100 124 114 110" stroke="#7f1d1d" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<circle cx="62" cy="106" r="7" fill="#fda4af" opacity=".7"/><circle cx="138" cy="106" r="7" fill="#fda4af" opacity=".7"/>' +
    '<text class="fx-clicker-zz" x="150" y="34" font-size="22" font-weight="900" fill="#6366f1">Zzz</text>' +
    '<path class="fx-clicker-sweat" d="M166 70q9 15 0 22q-9-7 0-22z" fill="#7dd3fc"/>' +
    '<text class="fx-clicker-party" x="4" y="34" font-size="22">✨</text><text class="fx-clicker-party" x="168" y="30" font-size="22">🎉</text></svg>';

  // one heartbeat as seen on a monitor: P wave, QRS spike, T wave (0 = baseline, 1 = R peak)
  const TPL = (function () {
    const g = (x, mu, s) => Math.exp(-((x - mu) * (x - mu)) / (2 * s * s));
    const a = new Float32Array(TPL_N);
    for (let i = 0; i < TPL_N; i++) {
      const x = i / TPL_N;
      a[i] = 0.12 * g(x, 0.16, 0.035) - 0.10 * g(x, 0.34, 0.012) + g(x, 0.38, 0.010) - 0.22 * g(x, 0.42, 0.012) + 0.28 * g(x, 0.62, 0.055);
    }
    return a;
  })();

  const CSS = `
.fx-clicker{direction:rtl;max-width:100%}
.fx-clicker *{box-sizing:border-box}
.fx-clicker [hidden]{display:none!important}
.fx-clicker-start,.fx-clicker-end{max-width:540px;margin:14px auto 0;text-align:center;padding:26px 22px}
.fx-clicker-big{font-size:4.2rem;line-height:1;animation:fx-clicker-idle 1.8s ease-in-out infinite}
.fx-clicker-start h3,.fx-clicker-end h3{font-size:1.6rem;margin:10px 0 6px}
.fx-clicker-how{font-size:1.05rem;margin:8px 0;color:var(--ink-2)}
.fx-clicker-hint{color:var(--muted);font-size:.9rem;margin:6px 0}
.fx-clicker-bestline{margin:14px 0 16px;font-weight:700;color:#92400e}
.fx-clicker-big-btn{font-size:1.15rem;padding:14px 26px;border-radius:14px}
.fx-clicker-endbtns{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px}
.fx-clicker-record{display:inline-block;margin:6px 0;padding:4px 12px;border-radius:999px;background:#fde68a;color:#78350f;font-weight:800;animation:fx-clicker-bump .5s ease-out 3}
.fx-clicker-play{display:grid;gap:14px;grid-template-columns:minmax(0,1fr);margin-top:12px}
@media (min-width:860px){.fx-clicker-play{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:start}}
.fx-clicker-main,.fx-clicker-side{min-width:0}
.fx-clicker-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.fx-clicker-stat{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px;min-width:0}
.fx-clicker-stat > span{display:block;color:var(--muted);font-size:.8rem}
.fx-clicker-stat > b{display:block;font-size:1.3rem;overflow-wrap:anywhere}
.fx-clicker-stat > small{display:block;color:var(--muted);font-size:.76rem;overflow-wrap:anywhere}
.fx-clicker-boost{margin-top:8px;font-weight:800;color:#be123c;text-align:center}
.fx-clicker-heartbox{position:relative;min-height:270px;margin-top:12px;border-radius:var(--radius);background:radial-gradient(circle at 50% 45%,#fff5f7 0%,#fde2e8 60%,#fbd0da 100%);border:1px solid #f9c6d1;display:grid;place-items:center;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;cursor:pointer}
.fx-clicker-readout{position:absolute;top:10px;left:0;right:0;text-align:center;font-weight:800;color:#9f1239;font-size:1.05rem;pointer-events:none}
.fx-clicker-combo{position:absolute;bottom:10px;left:0;right:0;text-align:center;font-weight:900;color:#e11d48;font-size:1.2rem;pointer-events:none}
.fx-clicker-heart{width:min(230px,62%);transform-origin:50% 60%}
.fx-clicker-heart svg{width:100%;height:auto;display:block;overflow:visible;filter:drop-shadow(0 10px 18px rgba(225,29,72,.25))}
.fx-clicker-body{transform-box:fill-box;transform-origin:50% 60%}
.fx-clicker-zz,.fx-clicker-sweat,.fx-clicker-party{opacity:0}
.fx-clicker-mood-sleepy .fx-clicker-zz{opacity:1;animation:fx-clicker-zzz 2.4s ease-in-out infinite}
.fx-clicker-mood-sweat .fx-clicker-sweat{opacity:1;animation:fx-clicker-drip 1.1s ease-in infinite}
.fx-clicker-mood-party .fx-clicker-party{opacity:1;animation:fx-clicker-idle 1s ease-in-out infinite}
.fx-clicker-mood-party .fx-clicker-body{animation:fx-clicker-wiggle .5s ease-in-out infinite}
.fx-clicker-bump{animation:fx-clicker-bump .2s ease-out}
.fx-clicker-layer{position:absolute;inset:0;pointer-events:none}
.fx-clicker-plus{position:absolute;transform:translate(-50%,-50%);font-weight:900;color:#be123c;font-size:1.25rem;white-space:nowrap;text-shadow:0 1px 0 #fff;animation:fx-clicker-float .9s ease-out forwards}
.fx-clicker-ring{position:absolute;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;border:4px solid #fb7185;animation:fx-clicker-ring .6s ease-out forwards}
.fx-clicker-burst{position:absolute;transform:translate(-50%,-50%);font-size:1.4rem;animation:fx-clicker-spray .7s ease-out forwards}
.fx-clicker-gold{position:absolute;font-size:2.4rem;cursor:pointer;transform:translate(-50%,-50%);animation:fx-clicker-gold 1.2s ease-in-out infinite;filter:drop-shadow(0 0 10px #fde047);z-index:2}
.fx-clicker-blink{animation:fx-clicker-blink .25s steps(2) infinite!important}
.fx-clicker-monitor{margin-top:12px;background:#0b1220;border-radius:12px;padding:8px}
.fx-clicker-monlabel{color:#86efac;font-size:.75rem;direction:ltr;text-align:left;margin-bottom:4px}
.fx-clicker-monitor canvas{display:block;max-width:100%}
.fx-clicker-verdict{margin-top:12px;font-size:1.08rem;font-weight:700;text-align:center;min-height:3.2em;display:flex;align-items:center;justify-content:center;padding:12px}
.fx-clicker-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-top:12px}
.fx-clicker-side{display:grid;gap:14px}
.fx-clicker-side h4{margin:0 0 4px;font-size:1.08rem}
.fx-clicker-side .sub{color:var(--muted);font-size:.84rem;margin:0 0 4px}
.fx-clicker-row{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px dashed var(--line);border-radius:10px}
.fx-clicker-ico{font-size:1.7rem;width:2.2rem;text-align:center;flex-shrink:0}
.fx-clicker-txt{flex:1;min-width:0}
.fx-clicker-txt b{display:block;font-size:.98rem}
.fx-clicker-txt small{display:block;color:var(--muted);font-size:.8rem;line-height:1.35}
.fx-clicker-meta{font-size:.76rem;color:var(--ink-2);margin-top:2px;display:flex;gap:8px;flex-wrap:wrap}
.fx-clicker-buy{padding:7px 10px;font-size:.88rem;white-space:nowrap;flex-shrink:0;transition:opacity .15s}
.fx-clicker-buy.fx-clicker-poor{opacity:.55}
.fx-clicker-buy:disabled{opacity:.45;cursor:not-allowed}
.fx-clicker-done{background:var(--ok-soft)!important;color:var(--ok)!important;border-color:#a7e3b9!important}
.fx-clicker-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:8px;margin-top:10px}
.fx-clicker-badge{aspect-ratio:1;display:grid;place-items:center;font-size:1.6rem;border-radius:12px;background:#f1f3f9;border:1px solid var(--line);filter:grayscale(1);opacity:.35}
.fx-clicker-badge.on{filter:none;opacity:1;background:var(--amber-soft);border-color:#f3c472}
.fx-clicker-badge.on.fx-clicker-new{animation:fx-clicker-bump .6s ease-out}
.fx-clicker-shelf-note{font-size:.85rem;color:var(--muted);margin-top:8px;min-height:1.4em}
.fx-clicker-shaking{animation:fx-clicker-shake .35s linear}
.fx-clicker-nope{animation:fx-clicker-shake .35s linear}
.fx-clicker-pop{animation:fx-clicker-pop .6s ease-out}
@keyframes fx-clicker-bump{0%{transform:scale(1)}35%{transform:scale(1.09,1.05)}100%{transform:scale(1)}}
@keyframes fx-clicker-float{0%{transform:translate(-50%,-50%) scale(.6);opacity:1}30%{transform:translate(-50%,calc(-50% - 30px)) scale(1.1);opacity:1}100%{transform:translate(-50%,calc(-50% - 80px)) scale(1);opacity:0}}
@keyframes fx-clicker-ring{0%{transform:scale(.3);opacity:.9}100%{transform:scale(1.7);opacity:0}}
@keyframes fx-clicker-spray{0%{transform:translate(-50%,-50%) scale(.4);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.1);opacity:0}}
@keyframes fx-clicker-gold{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.18) rotate(8deg)}}
@keyframes fx-clicker-blink{50%{opacity:.25}}
@keyframes fx-clicker-idle{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-6px) scale(1.06)}}
@keyframes fx-clicker-shake{0%,100%{transform:translate(0,0)}20%{transform:translate(-4px,2px)}40%{transform:translate(4px,-2px)}60%{transform:translate(-3px,-1px)}80%{transform:translate(2px,2px)}}
@keyframes fx-clicker-pop{0%{background:#fef3c7}100%{background:transparent}}
@keyframes fx-clicker-zzz{0%{opacity:0;transform:translate(0,4px)}50%{opacity:1}100%{opacity:0;transform:translate(8px,-14px)}}
@keyframes fx-clicker-drip{0%{opacity:0;transform:translateY(-4px)}30%{opacity:1}100%{opacity:0;transform:translateY(12px)}}
@keyframes fx-clicker-wiggle{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.fx-clicker-heartbox:focus{outline:none}
.fx-clicker-heartbox:focus-visible{outline:3px solid #fb7185;outline-offset:-5px}
@media (prefers-reduced-motion:reduce){.fx-clicker-mood-party .fx-clicker-body,.fx-clicker-mood-party .fx-clicker-party,.fx-clicker-big,.fx-clicker-gold,.fx-clicker-blink{animation:none!important}}
`;

  function normalize(v) {
    const s = Object.assign({ beats: 0, total: 0, clicks: 0, golds: 0, loves: 0, own: {}, ups: {}, ach: {}, last: Date.now() }, v || {});
    s.own = s.own || {}; s.ups = s.ups || {}; s.ach = s.ach || {};
    return s;
  }

  function tierOf(hr) {
    if (hr < 0.5) return 'zero';
    if (hr < 60) return 'slow';
    if (hr <= 100) return 'ok';
    if (hr <= 150) return 'fast';
    if (hr <= 300) return 'run';
    if (hr <= 1000) return 'festival';
    if (hr <= 5000) return 'drum';
    return 'vacation';
  }

  function fmtRate(x) {
    if (x <= 0) return '0';
    if (x < 10) return String(Math.round(x * 10) / 10);
    return FUN.num(x);
  }

  function setText(el, t) {
    if (el.__t !== t) { el.__t = t; el.textContent = t; }
  }

  function pick(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }

  // restart a CSS animation on an element
  function flash(el, cls, api) {
    if (api.reducedMotion) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
  }

  FUN.register({
    id: 'clicker', icon: '💓', title: 'קליקר הלב', order: 4,
    like: 'בסגנון משחקי קליקים',
    tagline: 'לוחצים על הלב, צוברים פעימות, קונים קפה ומשמרות לילה. אין סוף, אין היגיון.',
    mount: mount,
  });

  function mount(stage, api) {
    FUN.css('clicker', CSS);
    const rng = api.rng;
    let S = normalize(api.load(null));
    let screen = 'start';
    let shiftBeats = 0;
    let boost = { mult: 1, until: 0 };
    let paused = false, hiddenAt = 0;
    let recent = [];          // clicks of the last second: {t, v}
    let pps = 0;              // passive beats per second, before boosts
    let lastBps = 0, lastHr = 0;
    let ticks = 0;
    let beatAcc = 0, lastSnd = 0, lastUi = 0;
    let goldEl = null, goldUntil = 0, goldLove = false, nextGold = 0;
    let verdictKey = '', verdictLeft = 0, heartMood = '';
    let combo = 0, comboAt = 0, fails = 0;
    let resetArmed = 0, lastAchName = '';
    let mW = 0, mH = 90, mctx = null, mbuf = null, mhead = 0, mphase = 0, macc = 0;

    /* ---------- DOM ---------- */
    const vBeats = h('bdi'), vTotal = h('small'), vBps = h('bdi'), vMult = h('bdi');
    const boostEl = h('div.fx-clicker-boost', { hidden: true });
    const vHr = h('div.fx-clicker-readout');
    const comboEl = h('div.fx-clicker-combo', { hidden: true });
    const heartEl = h('div.fx-clicker-heart', { html: SVG_HEART });
    const layer = h('div.fx-clicker-layer');
    const heartbox = h('div.fx-clicker-heartbox', { title: 'לחצי כאן (או Space)', tabindex: '0', role: 'button', 'aria-label': 'הלב: לחצי כאן כדי לצבור פעימות' }, vHr, heartEl, comboEl, layer);
    const monCanvas = h('canvas');
    const monBox = h('div.fx-clicker-monitor', { dir: 'ltr' }, h('div.fx-clicker-monlabel', 'ECG ♥ · מוניטור'), monCanvas);
    const verdictEl = h('div.fx-clicker-verdict.card');
    const resetBtn = h('button.btn.small.ghost', { type: 'button' }, RESET_LABEL);
    const endBtn = h('button.btn.primary', { type: 'button' }, '🏁 סיום משמרת');
    const actions = h('div.fx-clicker-actions', endBtn, resetBtn);
    const mainCol = h('div.fx-clicker-main',
      h('div.fx-clicker-stats',
        h('div.fx-clicker-stat', h('span', '💓 פעימות לקנייה'), h('b', vBeats), vTotal),
        h('div.fx-clicker-stat', h('span', 'פעימות לשנייה'), h('b', vBps), h('small', 'כולל הלחיצות שלך 👆')),
        h('div.fx-clicker-stat', h('span', 'מכפיל'), h('b', vMult), h('small', 'לחיצה ×2 בכל שדרוג'))),
      boostEl, heartbox, monBox, verdictEl, actions);

    const shopRows = SHOP.map(function (p) {
      const costEl = h('bdi'), cnt = h('span'), contrib = h('span');
      const btn = h('button.btn.fx-clicker-buy', { type: 'button' }, 'קנייה · ', costEl);
      const row = h('div.fx-clicker-row', { title: p.line },
        h('div.fx-clicker-ico', null, p.icon),
        h('div.fx-clicker-txt', null, h('b', null, p.name), h('small', null, p.line),
          h('div.fx-clicker-meta', null, h('span', null, '+' + fmtRate(p.cps) + '/שנ׳'), cnt, contrib)),
        btn);
      btn.addEventListener('click', function (e) { buyProducer(p, row, btn); if (e.detail) btn.blur(); });
      return { p: p, row: row, btn: btn, costEl: costEl, cnt: cnt, contrib: contrib };
    });

    const upRows = UPGRADES.map(function (u) {
      const costEl = h('bdi'), label = h('span', null, 'קנייה · ', costEl);
      const btn = h('button.btn.fx-clicker-buy', { type: 'button' }, label);
      const row = h('div.fx-clicker-row', { title: u.line },
        h('div.fx-clicker-ico', null, u.icon),
        h('div.fx-clicker-txt', null, h('b', null, u.name), h('small', null, u.line)), btn);
      btn.addEventListener('click', function (e) { buyUpgrade(u, row, btn); if (e.detail) btn.blur(); });
      return { u: u, row: row, btn: btn, label: label, costEl: costEl };
    });

    const badges = ACH.map(function (a) {
      return { a: a, on: false, el: h('div.fx-clicker-badge', { title: a.name + ' – ' + a.line }, a.icon) };
    });
    const shelfCount = h('bdi');
    const shelfNote = h('div.fx-clicker-shelf-note');

    const side = h('aside.fx-clicker-side',
      h('section.card', null, h('h4', null, '🛒 חנות הלב'),
        h('p.sub', null, 'כל רכישה מייקרת את הבאה ב-15%. הקפה כבר בתור.'),
        shopRows.map(r => r.row)),
      h('section.card', null, h('h4', null, '🧰 שדרוגי לחיצה'),
        h('p.sub', null, 'כל שדרוג: כל לחיצה ×2. פעם אחת, לנצח (או עד איפוס).'),
        upRows.map(r => r.row)),
      h('section.card', null, h('h4', null, '🏆 מדף הישגים · ', shelfCount),
        h('div.fx-clicker-shelf', null, badges.map(b => b.el)), shelfNote));

    const playEl = h('div.fx-clicker-play', { hidden: true }, mainCol, side);

    const vStartBest = h('bdi');
    const startEl = h('section.card.fx-clicker-start', null,
      h('div.fx-clicker-big', null, '💓'),
      h('h3', null, 'קליקר הלב'),
      h('p.fx-clicker-how', null, 'לחצי על הלב כדי לצבור פעימות. בפעימות קונים קפה, סטטוסקופים ומשמרות לילה שעובדות במקומך (בערך).'),
      h('p.fx-clicker-hint', null, 'לחיצה, אצבע או Space. הלב עובד בלי הפסקת קפה, ואת מומלצת להחליף ידיים 😉'),
      h('div.fx-clicker-bestline', null, '🏆 שיא משמרת: ', vStartBest),
      h('button.btn.primary.fx-clicker-big-btn', { type: 'button' }, '▶ להתחיל משמרת'));

    const vEndScore = h('bdi'), vEndBest = h('bdi'), vEndVerdict = h('p.fx-clicker-how');
    const endIcon = h('div.fx-clicker-big', null, '🏁');
    const recordEl = h('div.fx-clicker-record', { hidden: true }, '🏆 שיא חדש!');
    const endEl = h('section.card.fx-clicker-end', { hidden: true },
      endIcon,
      h('h3', null, 'המשמרת נגמרה!'),
      recordEl,
      h('p.fx-clicker-how', null, 'בזמן המשמרת צברת ', vEndScore, ' פעימות 💓'),
      vEndVerdict,
      h('p.fx-clicker-hint', null, '🏆 שיא משמרת: ', vEndBest),
      h('div.fx-clicker-endbtns', null,
        h('button.btn.primary.fx-clicker-big-btn', { type: 'button' }, 'שוב 🔁'),
        h('a.btn', { href: '#/fun' }, '← לפינת כיף')));

    const root = h('div.fx-clicker', null, startEl, playEl, endEl);
    stage.appendChild(root);

    // wire the big buttons (start and end use the same handler; the first is inside startEl, the second inside endEl)
    startEl.querySelector('button').addEventListener('click', startShift);
    endEl.querySelector('button').addEventListener('click', startShift);
    endBtn.addEventListener('click', showEnd);
    resetBtn.addEventListener('click', onReset);
    heartbox.addEventListener('pointerdown', function (e) {
      if (screen !== 'play') return;
      const r = heartbox.getBoundingClientRect();
      heartClick(e.clientX - r.left, e.clientY - r.top);
    });

    /* ---------- helpers ---------- */
    function recalc() {
      pps = 0;
      for (const p of SHOP) pps += (S.own[p.id] || 0) * p.cps;
    }
    function upCount() {
      let n = 0;
      for (const u of UPGRADES) if (S.ups[u.id]) n++;
      return n;
    }
    function clickPower() { return Math.pow(2, upCount()); }
    function costOf(p, n) { return Math.floor(p.base * Math.pow(COST_GROWTH, n)); }
    function multAt(now) { return now < boost.until ? boost.mult : 1; }
    function setBoost(m, dur, now) {
      if (now < boost.until && boost.mult >= m) boost.until = Math.max(boost.until, now + dur);
      else boost = { mult: m, until: now + dur };
    }
    function addBeats(x) {
      if (!(x > 0)) return;
      S.beats += x; S.total += x;
      if (screen === 'play') shiftBeats += x;
    }
    function persist() {
      S.last = Date.now();
      api.save(S);
    }
    function bump(el) { flash(el, 'fx-clicker-bump', api); }
    function shake(el) { flash(el || playEl, 'fx-clicker-shaking', api); }
    // floating things share one layer; the oldest is dropped when it gets crowded
    function toLayer(el) {
      while (layer.childNodes.length >= LAYER_MAX) layer.firstChild.remove();
      el.addEventListener('animationend', function () { el.remove(); });
      layer.appendChild(el);
    }
    function plus(x, y, text) {
      toLayer(h('span.fx-clicker-plus', { style: { left: x + 'px', top: y + 'px' } }, text));
    }
    function ring(x, y) {
      if (api.reducedMotion || screen !== 'play') return;
      toLayer(h('span.fx-clicker-ring', { style: { left: x + 'px', top: y + 'px' } }));
    }
    function burst(x, y, icons) {
      if (api.reducedMotion) return;
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * Math.PI * 2 + rng() * 0.5, d = 70 + rng() * 50;
        const el = h('span.fx-clicker-burst', { style: { left: x + 'px', top: y + 'px' } }, pick(icons, rng));
        el.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px');
        el.style.setProperty('--dy', (Math.sin(a) * d).toFixed(0) + 'px');
        toLayer(el);
      }
    }
    function thump(now) {
      if (now - lastSnd < 120) return;
      lastSnd = now;
      api.sound.beep(118, 90, { type: 'sine', vol: 0.06, slide: 82 });   // lub
      api.sound.beep(96, 80, { type: 'sine', vol: 0.045, delay: 170 });  // dub
    }
    function setMood(m) {
      if (m === heartMood) return;
      heartMood = m;
      for (const x of MOODS) heartEl.classList.toggle('fx-clicker-mood-' + x, x === m);
    }
    // a failed purchase: the button wiggles, the sound says no, the heart says something kind
    function nope(btn) {
      fails++;
      flash(btn, 'fx-clicker-nope', api);
      api.sound.beep(180, 140, { type: 'square', vol: 0.03, slide: -40 });
      api.toast(pick(LINES.poor, rng));
    }

    /* ---------- actions ---------- */
    function heartClick(x, y) {
      const now = performance.now();
      if (now - comboAt > COMBO_GAP) combo = 0;
      combo++; comboAt = now;
      const gain = clickPower() * multAt(now);
      addBeats(gain);
      S.clicks++;
      recent.push({ t: now, v: gain });
      bump(heartEl);
      ring(x, y);
      plus(x, y, '+' + api.num(gain) + ' ♥');
      api.sound.beep(PENTA[S.clicks % PENTA.length], 60, { type: 'triangle', vol: 0.025 });
      thump(now);
      if (combo >= 5) {
        setText(comboEl, 'רצף ×' + combo + ' 🔥');
        if (comboEl.hidden) comboEl.hidden = false;
        bump(comboEl);
      } else if (!comboEl.hidden) {
        comboEl.hidden = true;   // a new streak starts below 5: never show the old count
      }
      const cl = LINES.combo[combo];
      if (cl) api.toast(pick(cl, rng));
      checkAch(now);
    }

    function buyProducer(p, row, btn) {
      const n = S.own[p.id] || 0, c = costOf(p, n);
      if (S.beats < c) return nope(btn);
      S.beats -= c;
      S.own[p.id] = n + 1;
      recalc();
      api.sound.seq([[660, 70], [990, 110]], { type: 'triangle', vol: 0.05 });
      api.toast(p.icon + ' ' + pick(p.buy, rng));
      flash(row, 'fx-clicker-pop', api);
      checkAch(performance.now());
      refresh(performance.now());
    }

    function buyUpgrade(u, row, btn) {
      if (S.ups[u.id]) return;
      if (S.beats < u.cost) return nope(btn);
      S.beats -= u.cost;
      S.ups[u.id] = true;
      api.sound.seq([[880, 60], [1320, 120]], { type: 'triangle', vol: 0.05 });
      api.toast(u.icon + ' ' + u.name + ': כל לחיצה ×2 מעכשיו');
      flash(row, 'fx-clicker-pop', api);
      checkAch(performance.now());
      refresh(performance.now());
    }

    function checkAch(now) {
      const c = {
        clicks: S.clicks, total: S.total, golds: S.golds, loves: S.loves, hr: lastHr, fails: fails,
        ups: upCount(), owned: 0, coffee: S.own.coffee || 0, night: S.own.night || 0, head: S.own.head || 0,
      };
      for (const p of SHOP) c.owned += (S.own[p.id] || 0);
      let got = null;
      for (const a of ACH) {
        if (!S.ach[a.id] && a.test(c)) { S.ach[a.id] = true; got = a; }
      }
      if (got) {
        lastAchName = got.icon + ' ' + got.name;
        api.toast('🏆 הישג חדש: ' + got.icon + ' ' + got.name + ' – ' + got.line);
        api.sound.seq([[523, 90], [659, 90], [784, 160]], { type: 'triangle', vol: 0.07 });
        shake();
      }
    }

    function spawnGold(now) {
      goldLove = api.love(0.15);   // at most once per session
      const el = h('div.fx-clicker-gold', { title: goldLove ? 'הודעה!' : 'לחצי!' }, goldLove ? '💌' : '💖');
      el.style.left = (14 + rng() * 72) + '%';
      el.style.top = (14 + rng() * 60) + '%';
      el.addEventListener('pointerdown', function (e) { e.stopPropagation(); collectGold(performance.now()); });
      heartbox.appendChild(el);
      goldEl = el;
      goldUntil = now + 9000;
    }

    function endGold(now) {
      if (goldEl) goldEl.remove();
      goldEl = null;
      nextGold = now + (45 + rng() * 105) * 1000;
    }

    function collectGold(now) {
      if (!goldEl) return;
      const el = goldEl, love = goldLove;
      const gx = el.offsetLeft + el.offsetWidth / 2, gy = el.offsetTop + el.offsetHeight / 2;
      endGold(now);
      S.golds++;
      bump(heartEl);
      if (love) {
        S.loves++;
        setBoost(14, 20000, now);
        api.toast(pick(LINES.love, rng));
        api.confetti(['💌', '💖', '✨'], 26);
        api.sound.seq([[880, 70], [1175, 70], [1568, 140]], { type: 'sine', vol: 0.06 });
        plus(gx, gy, '×14 💌');
        burst(gx, gy, ['💌', '💖', '✨']);
        shake();
      } else if (rng() < 0.5) {
        setBoost(7, 30000, now);
        api.toast(pick(LINES.adrenaline, rng));
        api.sound.seq([[880, 70], [1175, 70], [1568, 140]], { type: 'sine', vol: 0.06 });
        plus(gx, gy, '×7 ⚡');
        burst(gx, gy, ['⚡', '💖', '✨']);
      } else {
        const lump = Math.max(900 * pps, 200);   // about 15 minutes of production, with a floor
        addBeats(lump);
        api.toast(pick(LINES.meal, rng) + ' +' + api.num(lump) + ' 💓');
        api.sound.seq([[784, 70], [988, 120]], { type: 'sine', vol: 0.06 });
        plus(gx, gy, '+' + api.num(lump) + ' ♥');
        burst(gx, gy, ['🍱', '💖', '🥪']);
      }
      checkAch(now);
      refresh(now);
    }

    function grantOffline(sec) {
      if (sec < OFFLINE_MIN_S || pps <= 0) return;
      const g = Math.min(sec, OFFLINE_CAP_S) * pps * OFFLINE_RATE;
      if (g < 1) return;
      S.beats += g; S.total += g;
      persist();
      api.toast('בזמן שלא היית, הלב המשיך לדפוק: +' + api.num(g) + ' 💓');
    }

    function onReset() {
      const now = performance.now();
      if (resetArmed && now < resetArmed) {
        resetArmed = 0;
        endGold(now);
        S = normalize(null);
        boost = { mult: 1, until: 0 };
        shiftBeats = 0; combo = 0; comboAt = 0; fails = 0; goldLove = false;
        recent = []; lastAchName = ''; verdictKey = ''; verdictLeft = 0;
        comboEl.hidden = true;
        recalc();
        persist();
        setText(resetBtn, RESET_LABEL);
        api.toast(pick(LINES.reset, rng));
        refresh(now);
        return;
      }
      resetArmed = now + 4000;
      setText(resetBtn, RESET_ARM_LABEL);
    }

    function setScreen(name) {
      screen = name;
      startEl.hidden = name !== 'start';
      playEl.hidden = name !== 'play';
      endEl.hidden = name !== 'end';
      if (name === 'play') fitMonitor();
      refresh(performance.now());
    }

    function startShift() {
      if (screen === 'play') return;   // a second start (double click, Enter spam) must not wipe the shift
      shiftBeats = 0; combo = 0; comboEl.hidden = true;
      setScreen('play');
      api.toast(pick(LINES.start, rng));
    }

    function showEnd() {
      if (screen !== 'play') return;
      const score = Math.floor(shiftBeats);
      const isRecord = score > 0 && api.setBest(score);
      recordEl.hidden = !isRecord;
      setText(endIcon, isRecord ? '🏆' : '🏁');
      setText(vEndScore, api.num(score));
      setText(vEndBest, api.num(api.best()));
      const list = LINES.endVerdict;
      const idx = score === 0 ? 0 : score < 1000 ? 1 : score < 1e6 ? 2 : 3;
      setText(vEndVerdict, pick(list[idx], rng));
      setScreen('end');
      if (isRecord) {
        api.toast('🏆 שיא חדש!');
        api.confetti(null, 40);
        shake(endEl);
      }
    }

    /* ---------- monitor ---------- */
    function fitMonitor() {
      const w = Math.floor(monBox.clientWidth - 16);
      if (w < 40 || w === mW) return;
      mW = w;
      mctx = api.fit(monCanvas, w, mH);
      mbuf = new Float32Array(w);
      mhead = 0; macc = 0;
    }

    function drawMonitor(dt, rate, bps) {
      if (!mctx || screen !== 'play') return;   // the monitor is hidden on the other screens: no work for it
      const sweep = 70 + 25 * Math.min(bps, 4);   // px per second, follows the heart rate
      macc += dt * sweep;
      while (macc >= 1) {
        macc -= 1;
        mhead = (mhead + 1) % mW;
        mphase += rate / sweep;
        if (mphase >= 1) mphase -= 1;
        mbuf[mhead] = TPL[(mphase * TPL_N) | 0] + (rng() - 0.5) * 0.03;
      }
      const c = mctx;
      c.fillStyle = '#0b1220';
      c.fillRect(0, 0, mW, mH);
      c.strokeStyle = 'rgba(134,239,172,.12)';
      c.lineWidth = 1;
      c.beginPath();
      for (let x = 0; x < mW; x += 20) { c.moveTo(x + .5, 0); c.lineTo(x + .5, mH); }
      for (let y = 15; y < mH; y += 15) { c.moveTo(0, y + .5); c.lineTo(mW, y + .5); }
      c.stroke();
      const base = mH * 0.62, amp = mH * 0.5;
      c.strokeStyle = '#4ade80';
      c.lineWidth = 1.8;
      c.lineJoin = 'round';
      c.beginPath();
      for (let i = 0; i < mW; i++) {
        const y = base - mbuf[(mhead + 1 + i) % mW] * amp;
        if (i) c.lineTo(i, y); else c.moveTo(i, y);
      }
      c.stroke();
      c.fillStyle = '#bbf7d0';
      c.beginPath();
      c.arc(mW - 1.5, base - mbuf[mhead] * amp, 2.5, 0, Math.PI * 2);
      c.fill();
    }

    /* ---------- screen refresh (runs ~4 times a second, touches only changed text) ---------- */
    function refresh(now) {
      setText(vBeats, api.num(S.beats));
      setText(vTotal, 'סה״כ שנצברו: ' + api.num(S.total));
      setText(vBps, fmtRate(lastBps));
      setText(vHr, 'קצב: ' + api.num(Math.round(lastHr)) + ' לדקה');
      const m = multAt(now);
      setText(vMult, '×' + m);
      boostEl.hidden = m <= 1;
      if (m > 1) setText(boostEl, '⚡ ×' + m + ' · עוד ' + Math.ceil((boost.until - now) / 1000) + ' שנ׳');
      for (const r of shopRows) {
        const n = S.own[r.p.id] || 0, c = costOf(r.p, n);
        setText(r.cnt, 'בבעלותך: ' + n);
        setText(r.contrib, 'מייצר: ' + fmtRate(n * r.p.cps) + '/שנ׳');
        setText(r.costEl, api.num(c));
        r.btn.classList.toggle('fx-clicker-poor', S.beats < c);   // still clickable, so a no gets a reaction
      }
      for (const r of upRows) {
        const done = !!S.ups[r.u.id];
        if (done) {
          setText(r.label, 'נקנה ✔');
          r.btn.classList.add('fx-clicker-done');
          r.btn.disabled = true;
        } else {
          setText(r.costEl, api.num(r.u.cost));
          r.btn.classList.toggle('fx-clicker-poor', S.beats < r.u.cost);
        }
      }
      let got = 0;
      for (const b of badges) {
        const on = !!S.ach[b.a.id];
        if (on) got++;
        if (b.on !== on) { b.on = on; b.el.classList.toggle('on', on); if (on) flash(b.el, 'fx-clicker-new', api); }
      }
      setText(shelfCount, got + ' מתוך ' + ACH.length);
      setText(shelfNote, lastAchName ? 'האחרון שנפתח: ' + lastAchName : 'עוד אין הישגים. זה הזמן להתחיל.');
      setText(vStartBest, api.num(api.best()));
    }

    /* ---------- keyboard ---------- */
    api.on(document, 'keydown', function (e) {
      const t = e.target;
      const idle = !t || t === document || t === document.body || t === document.documentElement || t === heartbox;
      if (!idle) return;   // typing or a focused button keeps its own keys
      const k = e.key;
      if (k === ' ' || k === 'Spacebar' || k === 'Enter') {
        if (screen === 'play') {
          e.preventDefault();
          const r = heartbox.getBoundingClientRect();
          heartClick(r.width / 2, r.height / 2);
        } else if (screen === 'start' || screen === 'end') {
          e.preventDefault();
          if (!e.repeat) startShift();   // holding the key must not restart anything
        }
      } else if (screen === 'play' && k.indexOf('Arrow') === 0) {
        e.preventDefault();
      }
    });

    api.on(window, 'resize', fitMonitor);

    api.on(document, 'visibilitychange', function () {
      if (document.hidden) {
        if (!paused) { paused = true; hiddenAt = Date.now(); persist(); }
      } else if (paused) {
        paused = false;
        grantOffline((Date.now() - hiddenAt) / 1000);
      }
    });

    /* ---------- main loop ---------- */
    api.raf(function (dt, now) {
      ticks++;
      if (paused) return;
      if (combo && now - comboAt > 1200) { combo = 0; comboEl.hidden = true; }
      const m = multAt(now);
      const passive = pps * m;
      addBeats(passive * dt);
      while (recent.length && now - recent[0].t > 1000) recent.shift();
      let tempo = 0;
      for (let i = 0; i < recent.length; i++) tempo += recent[i].v;
      lastBps = passive + tempo;
      lastHr = lastBps * 60;

      const rate = Math.min(RATE_MAX, Math.max(RATE_MIN, lastBps));
      beatAcc += dt * rate;
      if (beatAcc >= 1) {
        beatAcc -= 1;
        bump(heartEl);
        if (screen === 'play') ring(heartbox.clientWidth / 2, heartbox.clientHeight / 2);
      }
      drawMonitor(dt, rate, lastBps);

      const tier = tierOf(lastHr);
      setMood(MOOD_OF[tier] || '');
      verdictLeft -= dt;
      if (tier !== verdictKey || verdictLeft <= 0) {
        verdictKey = tier;
        verdictLeft = 12;
        setText(verdictEl, pick(LINES.verdict[tier], rng));
      }

      if (goldEl) {
        if (now > goldUntil) endGold(now);
        else if (goldUntil - now < 2500) goldEl.classList.add('fx-clicker-blink');
      } else if (screen === 'play' && now >= nextGold) {
        spawnGold(now);
      }

      if (resetArmed && now >= resetArmed) { resetArmed = 0; setText(resetBtn, RESET_LABEL); }

      if (now - lastUi > 250) {
        lastUi = now;
        checkAch(now);
        refresh(now);
      }
    });

    api.interval(persist, 5000);
    api.onCleanup(persist);

    /* ---------- start ---------- */
    recalc();
    nextGold = performance.now() + (45 + rng() * 105) * 1000;
    fitMonitor();
    grantOffline((Date.now() - S.last) / 1000);
    persist();
    refresh(performance.now());

    // debug helpers for QA; they only read or poke this game's own state
    stage._game = {
      get state() { return S; },
      get ticks() { return ticks; },
      get screen() { return screen; },
      get bps() { return lastBps; },
      get combo() { return combo; },
      get mood() { return heartMood; },
      spawnGold: function () { spawnGold(performance.now()); },
      click: function (x, y) { heartClick(x || 100, y || 100); },
      grant: function (n) { addBeats(n); refresh(performance.now()); },
      buy: function (id) { const r = shopRows.find(x => x.p.id === id); if (r) buyProducer(r.p, r.row, r.btn); },
      start: startShift,
      end: showEnd,
    };
  }
})();
