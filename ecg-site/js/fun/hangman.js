/* פינת כיף – "המוניטור מצפצף": hangman where the threat is the head nurse coming down the corridor.
   Registers with FUN as game 'hangman'. Everything time-based runs through api.raf (one loop), so leaving the page stops it. */
(function () {
  'use strict';
  const h = U.h;

  const ALPHA = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ', 'ק', 'ר', 'ש', 'ת'];
  const ALPHA_SET = new Set(ALPHA);
  const FINAL_TO_BASE = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
  const BASE_TO_FINAL = { 'כ': 'ך', 'מ': 'ם', 'נ': 'ן', 'פ': 'ף', 'צ': 'ץ' };
  // standard Israeli layout, English-mode keys -> Hebrew (final-letter keys map to their base letter)
  const EN_KEYS = { t: 'א', c: 'ב', d: 'ג', s: 'ד', v: 'ה', u: 'ו', z: 'ז', j: 'ח', y: 'ט', h: 'י', f: 'כ', k: 'ל', n: 'מ', b: 'נ', x: 'ס', g: 'ע', p: 'פ', m: 'צ', e: 'ק', r: 'ר', a: 'ש', ',': 'ת', i: 'נ', o: 'מ', l: 'כ', ';': 'פ', '.': 'צ' };
  const CAT_GLOSS = 'מושג';
  const CAT_ECG = 'קצב / הפרעה';
  const MAQAF = '־';

  // miss 1..6 (index = misses so far); miss 7 is the lose screen
  const MISS_LINES = [
    [],
    ['אני שומעת צפצוף… 👂', 'מי השאירה את המוניטור על צפצוף?', 'זה המוניטור, או שזה הקפה במכונה שמתחרה בו? ☕', 'צפצוף ראשון. עוד לא דרמה, רק חזרה לדרמה 🎭'],
    ['מי במשמרת פה?', 'המכונה של הקפה שוב שרפה את החלב. כמובן שאני יודעת מי ☕', 'אני לא שמה לב לזה… ועכשיו אני שמה לב.', 'הסיכום בכתב יד מחכה לך על השולחן. בכתב יד, כמובן 📝'],
    ['אני כבר ליד תחנת האחיות!', 'הסיכום בכתב יד שלך כבר על השולחן שלי 📝', 'אני שומעת את העקבים שלי על הרצפה 👠', 'הדלת של חדר 3 נפתחה… לא, זה רק הרוח 😶'],
    ['הפעמון של חדר 3 מצלצל כבר שתי דקות. לא, אני לא מדברת על הקפה 🛎️', 'אני רואה את הדלת… והדלת רואה אותי 👀', 'רגע, אני מזהה את הנעליים שלך מפה 👟'],
    ['אל תזיזי כלום. אני כבר בקומה.', 'אני לא כועסת. אני רק מאוד מתקרבת.', 'את שומעת את הדלת שלי? בדיוק.', 'אני מביאה את הכוס שלי. זה ייקח עוד רגע ☕'],
    ['עוד צפצוף אחד ואני נכנסת בלי לדפוק! 🚪', 'את רואה את הידית? אני רואה אותה.', 'הקפה שלי כבר קר. עכשיו זה אישי 😤'],
  ];
  const HIT_LINES = [
    'יופי, את לא מפספסת 💪',
    'שקט, שקט… כן! 🎶',
    'המוניטור נרגע קצת. נמשיך? 😌',
    'כן! אותיות זה כמו תורנות, בדיוק כמו שצריך 😄',
    'יפה! הקפה במכונה עדיין חי ☕',
    'עוד אות, והמוניטור שותק קצת יותר 🤫',
    'את פותרת את המילה כמו מי שקוראת סיכום לפני משמרת 📖',
  ];
  const DUP_LINES = ['כבר ניחשת את האות הזאת 🙂', 'את האות הזאת כבר בדקנו.', 'אותה אות פעמיים? את כמו מכשיר שמצפצף על אותו צליל 😄'];
  const HINT_LINES = [
    'רמז נספר כטעות, את יודעת את זה? 😌',
    'נו טוב… קצת עזרה. היא זזה קדימה 🚶',
    'רמז! לא בוגדים בסיכום, רק קוראים אותו 😉',
    'אוקיי, רמז. ועכשיו בלי להסתיר את זה 🙈',
  ];
  const INTRO_LINES = [
    'בשקט… בשקט… 🤫',
    'אם שמעת צפצוף, זה לא אני. המוניטור עשה את זה 🙊',
    'מוכנה? הקפה במכונה כבר קר ☕',
    'שתי דקות של שקט, ואז נראה 👀',
    'זה רק משחק. ועדיין, בשקט 🤫',
  ];
  const WIN_LINES = [
    'השקט חזר למחלקה 🤫✨ היא אפילו לא שמה לב.',
    'המוניטור חזר לשתוק. את עשית את זה 🎉',
    'מילה שנחשה, תורנות נשמרה 😌',
    'הכל בסדר בחדר 3. אין צפצופים, יש רק קפה 🌟',
    'היא עברה במסדרון, ראתה שהכול בסדר, והמשיכה ✨',
  ];
  const LOSE_LINES = [
    'מי השאירה את המוניטור מצפצף?! 😤',
    'הדלת נפתחה. היא לא דפקה. 🚪',
    'סיכום בכתב יד, מחר בבוקר, בלי קפה ☕😤',
    'זה רק משחק, אבל היא אמיתית לגמרי 😅',
  ];
  const LOVE_LINES = [
    '💗 הפתעה קטנה: בניתי את המשחק הזה בשבילך, בשקט, בלילה, עם קפה קר.',
    '💗 הפתעה קטנה: את הכי רגועה שראיתי במסדרון הזה. בהצלחה במשמרת.',
  ];
  const START_LEADS = [
    'לי אור, את במשמרת. המוניטור ליד המיטה מצפצף, והאחות האחראית כבר בדרך לכאן 🚶',
    'לי אור, הקפה במכונה נשרף שוב, והמוניטור החליט להצטרף לשיחה 📟',
    'לי אור, יש צפצוף בחדר 3, ואת היחידה שעדיין עומדת על הרגליים 😅',
  ];
  // [min streak, lines]: the verdict is picked by how long the streak got
  const VERDICTS = [
    ['היא הגיעה לפני שהספקת להתחמם 😅', 'אפילו הקפה לא הספקת לשתות ☕', 'זה רק משחק, אבל היא הייתה מהירה 🏃'],
    ['ניצחון קטן, נזיפה גדולה 📝', 'שתי מילים שקטות… ועכשיו סיכום בכתב יד.', 'את מתחילה להכיר את המסדרון הזה טוב מדי 🚶'],
    ['שלוש מילים שקטות במחלקה. לא רע בכלל 🙂', 'עוד סיבוב ואת כבר יודעת איפה הקפה 😌', 'המוניטור מתחיל לשתוק כשרואה אותך 🤫'],
    ['מוכנה למשמרת לילה. ממש ממש 🌙', 'לא נשאר שום צפצוף שלא שמעת 🎧', 'את כמעט מדריכה של המוניטור 🏅'],
  ];
  const NURSE = '\u{1F469}‍⚕️';

  const EMOJI_FONT = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';

  const CSS = `
.fx-hangman-wrap{max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:12px;direction:rtl}
.fx-hangman-scene-wrap{position:relative;border-radius:18px;overflow:hidden;background:#0f172a;box-shadow:0 10px 30px rgba(15,23,42,.25);touch-action:none}
.fx-hangman-scene{direction:ltr;line-height:0}
.fx-hangman-canvas{display:block}
.fx-hangman-bubble{position:absolute;top:12px;left:12px;max-width:min(300px,46%);background:#fff;color:#1e293b;border-radius:16px;padding:10px 14px;font-weight:700;font-size:15px;line-height:1.45;text-align:right;direction:rtl;box-shadow:0 6px 18px rgba(0,0,0,.25);opacity:0;transform:translateY(-6px) scale(.96);transition:opacity .2s,transform .2s;pointer-events:none;z-index:2}
.fx-hangman-bubble.on{opacity:1;transform:none}
.fx-hangman-bubble.lose{background:#fee2e2;color:#7f1d1d}
.fx-hangman-counter{position:absolute;bottom:10px;left:12px;background:rgba(15,23,42,.72);color:#fff;border-radius:999px;padding:4px 12px;font-weight:700;font-size:14px;z-index:2;direction:rtl}
.fx-hangman-counter.warn{background:#a16207}
.fx-hangman-counter.red{background:#b91c1c}
.fx-hangman-panel{background:#fff;border:1px solid var(--line,#e5e8f1);border-radius:16px;padding:14px 16px;text-align:center;direction:rtl}
.fx-hangman-word{direction:rtl;display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:8px 6px;margin:8px 0 4px;min-height:52px}
.fx-hangman-slot{position:relative;display:inline-flex;justify-content:center;align-items:flex-end;width:clamp(18px,5.4vw,34px);height:46px;border-bottom:3px solid #334155;font-size:clamp(20px,5vw,32px);font-weight:800;line-height:1;color:#0f172a;padding-bottom:4px;box-sizing:border-box}
.fx-hangman-slot.open{animation:fx-hangman-pop .35s ease-out}
.fx-hangman-slot.missed{color:#b91c1c;border-color:#fca5a5}
.fx-hangman-gap{width:clamp(10px,3vw,22px)}
.fx-hangman-maqaf{font-size:clamp(20px,5vw,30px);color:#475569;line-height:1;align-self:center;font-weight:700}
.fx-hangman-spark{position:absolute;top:-22px;left:50%;transform:translateX(-50%);font-size:18px;pointer-events:none;animation:fx-hangman-float .9s ease-out forwards}
.fx-hangman-status{min-height:1.5em;font-weight:700;color:#334155;margin-top:6px}
.fx-hangman-hintbox{margin-top:8px;text-align:center}
.fx-hangman-hintbox:empty{display:none}
.fx-hangman-cat{display:inline-block;background:#eef2ff;color:#3730a3;border-radius:999px;padding:3px 12px;font-size:13px;font-weight:700;margin-bottom:6px}
.fx-hangman-hinttext{font-size:15px;color:#334155;line-height:1.6;max-width:640px;margin:0 auto}
.fx-hangman-row{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:10px;font-size:14px;color:#475569}
.fx-hangman-kb{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:6px;touch-action:none;user-select:none;-webkit-user-select:none;direction:rtl;transition:opacity .2s}
.fx-hangman-kb.fx-hangman-off{opacity:.55}
.fx-hangman-key{position:relative;height:44px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-family:inherit;font-size:19px;font-weight:700;cursor:pointer;padding:0;touch-action:none}
.fx-hangman-key:active{transform:scale(.94)}
.fx-hangman-key.used{opacity:.45;cursor:default}
.fx-hangman-key.hit{background:#dcfce7;border-color:#86efac;color:#166534}
.fx-hangman-key.miss{background:#fee2e2;border-color:#fca5a5;color:#991b1b}
.fx-hangman-key.hit::after,.fx-hangman-key.miss::after{position:absolute;top:1px;inset-inline-end:3px;font-size:10px;line-height:1}
.fx-hangman-key.hit,.fx-hangman-key.miss{animation:fx-hangman-keypop .32s ease-out}
.fx-hangman-key.hit::after{content:'✓'}
.fx-hangman-key.miss::after{content:'✕'}
.fx-hangman-info{background:#fff;border:1px solid var(--line,#e5e8f1);border-radius:16px;padding:16px;text-align:center;direction:rtl;animation:fx-hangman-rise .4s ease-out}
.fx-hangman-info:empty{display:none}
.fx-hangman-kicker{font-size:14px;color:#64748b;font-weight:700}
.fx-hangman-name{font-size:22px;font-weight:800;color:#0f172a;margin:4px 0}
.fx-hangman-name-en{font-size:15px;color:#475569;margin-bottom:4px}
.fx-hangman-sum{font-size:15px;color:#334155;max-width:640px;margin:8px auto;line-height:1.6}
.fx-hangman-verdict{font-size:20px;font-weight:800;color:#be123c;margin-bottom:6px}
.fx-hangman-newbest{font-size:18px;font-weight:800;color:#b45309;margin-bottom:4px}
.fx-hangman-score{font-size:15px;color:#475569;margin-bottom:6px}
.fx-hangman-actions{display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:12px}
.fx-hangman-start{text-align:center;direction:rtl;background:#fff;border:1px solid var(--line,#e5e8f1);border-radius:18px;padding:26px 18px;max-width:640px;margin:0 auto}
.fx-hangman-big{font-size:84px;line-height:1;animation:fx-hangman-bob 2.4s ease-in-out infinite}
.fx-hangman-title{font-size:28px;margin:10px 0 6px;color:#0f172a}
.fx-hangman-lead{font-size:17px;color:#1e293b;font-weight:700;line-height:1.6;margin:8px 0}
.fx-hangman-how{font-size:15px;color:#475569;line-height:1.6;margin:6px 0}
.fx-hangman-go{margin-top:14px;font-size:18px;padding:12px 26px}
.fx-hangman-best{margin-top:12px;font-size:14px;color:#64748b;font-weight:700}
@keyframes fx-hangman-pop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}
@keyframes fx-hangman-float{0%{opacity:1;transform:translate(-50%,0) scale(.6)}100%{opacity:0;transform:translate(-50%,-34px) scale(1.2)}}
@keyframes fx-hangman-rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes fx-hangman-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes fx-hangman-keypop{0%{transform:scale(.8)}60%{transform:scale(1.12)}100%{transform:scale(1)}}
@keyframes fx-hangman-wiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
.fx-hangman-love{margin-top:10px;background:#fdf2f8;color:#9d174d;border-radius:14px;padding:10px 14px;font-weight:700;line-height:1.6;animation:fx-hangman-rise .5s ease-out}
@media (max-width:520px){
  .fx-hangman-bubble{top:10px;left:10px;right:10px;max-width:none;font-size:14px;padding:8px 12px;opacity:.95}
  .fx-hangman-big{font-size:64px}
  .fx-hangman-title{font-size:23px}
  .fx-hangman-start{padding:20px 12px}
}
`;

  /* ---------- word pool (built from course content, falls back to the ECG generator names) ---------- */
  function cleanTerm(raw) {
    let s = String(raw == null ? '' : raw);
    s = s.split(/[(–—]/)[0];                       // before "(" or an en/em dash
    s = s.replace(/-/g, MAQAF);                             // hyphen -> maqaf
    s = s.replace(/[\/,]/g, ' ');                           // "a/b" is two words, not one glued word
    s = s.replace(/[^א-ת־ ]+/g, '');        // drop Latin, digits, punctuation, niqqud
    return s.replace(/\s+/g, ' ').trim();
  }
  function toEntry(raw, meta) {
    const w = cleanTerm(raw);
    if (!w) return null;
    const letters = w.replace(/[ ־]/g, '');
    if (letters.length < 3 || letters.length > 18) return null;
    if (w.split(' ').length > 3) return null;
    const key = Array.from(letters).map(c => FINAL_TO_BASE[c] || c).join('');
    return Object.assign({ w: w, key: key }, meta);
  }
  function buildPool() {
    const out = [], seen = new Set();
    const add = e => { if (e && !seen.has(e.key)) { seen.add(e.key); out.push(e); } };
    ['conditions', 'treatments', 'medications', 'tests'].forEach(col => {
      App.C.all(col).forEach(e => add(toEntry(e.nameHe, {
        col: col, id: e.id, href: '#/' + App.COLS[col].path + '/' + e.id,
        cat: App.COLS[col].one, nameHe: e.nameHe, nameEn: e.nameEn || '', summary: e.summary || '',
      })));
    });
    ((window.CONTENT && CONTENT.glossary) || []).forEach(g => add(toEntry(g.he, {
      col: null, href: null, cat: CAT_GLOSS, nameHe: g.he, nameEn: g.en || '', summary: g.def || '',
    })));
    if (out.length < 12 && window.ECG && ECG.genMeta) {
      Object.keys(ECG.genMeta).forEach(k => {
        const m = ECG.genMeta[k];
        add(toEntry(m.he, { col: null, href: null, cat: CAT_ECG, nameHe: m.he, nameEn: m.en || '', summary: '' }));
      });
    }
    return out;
  }

  /* ---------- hint helpers: mask the answer inside the summary ---------- */
  function maskRe(w) {
    let src = '';
    Array.from(w).forEach(c => {
      if (c === ' ' || c === MAQAF) src += '[^\\u05D0-\\u05EA]{1,12}';
      else if (BASE_TO_FINAL[c]) src += '[' + c + BASE_TO_FINAL[c] + ']';
      else if (FINAL_TO_BASE[c]) src += '[' + FINAL_TO_BASE[c] + c + ']';
      else src += c;
    });
    return new RegExp(src, 'g');
  }
  function maskText(text, e) {
    let out = String(text).replace(/\*\*|==/g, '');
    out = out.replace(maskRe(e.w), '___');
    if (e.nameEn) out = out.replace(new RegExp(e.nameEn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '___');
    return out;
  }
  function firstSentence(s) {
    const i = s.search(/\.(\s|$)/);
    let out = (i >= 0 ? s.slice(0, i) : s).trim();
    if (i >= 0) out += '.';
    if (out.length > 200) out = out.slice(0, 197) + '…';
    return out;
  }

  function lerp(a, b, t) { return a + (b - a) * t; }
  // corridor perspective: u lateral (-1..1), v vertical (-1 ceiling .. 1 floor), f depth (0 = camera, 1 = far wall)
  function persp(W, H, u, v, f) {
    const vx = W * 0.5, vy = H * 0.46, bw = W * 0.11, bh = H * 0.14;
    const cx = lerp(W / 2, vx, f), cy = lerp(H / 2, vy, f);
    return [cx + u * lerp(W / 2, bw, f), cy + v * lerp(H / 2, bh, f)];
  }
  function poly(ctx, pts, fill) {
    ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function roundRect(ctx, x, y, w, hh, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + hh, r);
    ctx.arcTo(x + w, y + hh, x, y + hh, r);
    ctx.arcTo(x, y + hh, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawCorridor(ctx, W, H) {
    const P = (u, v, f) => persp(W, H, u, v, f);
    poly(ctx, [P(-1, -1, 0), P(1, -1, 0), P(1, -1, 1), P(-1, -1, 1)], '#f8fafc');   // ceiling
    poly(ctx, [P(-1, 1, 0), P(1, 1, 0), P(1, 1, 1), P(-1, 1, 1)], '#cbd5e1');       // floor
    poly(ctx, [P(-1, -1, 0), P(-1, 1, 0), P(-1, 1, 1), P(-1, -1, 1)], '#bae6fd');   // left wall
    poly(ctx, [P(1, -1, 0), P(1, 1, 0), P(1, 1, 1), P(1, -1, 1)], '#c7d2fe');       // right wall
    poly(ctx, [P(-1, -1, 1), P(1, -1, 1), P(1, 1, 1), P(-1, 1, 1)], '#f1f5f9');     // far wall
    // ceiling lights
    [0.06, 0.28, 0.5, 0.72].forEach(f => {
      poly(ctx, [P(-0.35, -1, f), P(0.35, -1, f), P(0.35, -1, f + 0.07), P(-0.35, -1, f + 0.07)], '#fef9c3');
    });
    // floor tiles
    ctx.strokeStyle = 'rgba(100,116,139,.35)';
    ctx.lineWidth = 1;
    [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(f => {
      const a = P(-1, 1, f), b = P(1, 1, f);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    });
    [-0.6, -0.2, 0.2, 0.6].forEach(u => {
      const a = P(u, 1, 0), b = P(u, 1, 1);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    });
    // doors on the side walls
    poly(ctx, [P(-1, -0.55, 0.22), P(-1, 0.75, 0.22), P(-1, 0.75, 0.44), P(-1, -0.55, 0.44)], '#94a3b8');
    poly(ctx, [P(1, -0.55, 0.52), P(1, 0.75, 0.52), P(1, 0.75, 0.72), P(1, -0.55, 0.72)], '#a5b4fc');
    // nurses' station door at the end of the corridor, with its sign
    poly(ctx, [P(-0.36, -0.62, 1), P(0.36, -0.62, 1), P(0.36, 1, 1), P(-0.36, 1, 1)], '#7dd3fc');
    const sg = P(0, -0.82, 1);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold ' + Math.max(10, Math.round(H * 0.055)) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('תחנת האחיות', sg[0], sg[1]);
  }

  // precomputed one-beat trace for the monitor screen (visual only)
  const TN = 48;
  const TRACE = new Float32Array(TN);
  (function () {
    const gauss = (x, m, s) => { const d = (x - m) / s; return Math.exp(-0.5 * d * d); };
    for (let i = 0; i < TN; i++) {
      const p = i / TN;
      TRACE[i] = 0.12 * gauss(p, 0.12, 0.03) + 1.0 * gauss(p, 0.32, 0.012) - 0.35 * gauss(p, 0.345, 0.01) + 0.28 * gauss(p, 0.6, 0.06);
    }
  })();

  FUN.register({
    id: 'hangman',
    icon: '📟',
    title: 'המוניטור מצפצף',
    order: 6,
    like: 'בסגנון איש תלוי',
    tagline: 'נחשי את המילה מהחומר לפני שהאחות האחראית מגיעה לבדוק מי השאירה את המוניטור מצפצף.',
    mount: function (stage, api) {
      FUN.css('hangman', CSS);
      const pool = buildPool();
      const pick = arr => api.rng.pick(arr);
      const S = stage._game = {
        phase: 'start', frames: 0, paused: false, now: performance.now(),
        word: null, slots: [], opened: 0, guessed: {}, misses: 0, hinted: false,
        streak: 0, bestAtStart: api.best(), beatShown: false, recent: [],
        nurseTarget: 0, nurseShown: 0, shake: 0, alarmAcc: 0, lastGuessAt: 0, bubbleUntil: 0, endAt: 0, scroll: 0,
        parts: [], later: [], flash: 0, flashRGB: '239,68,68', jump: 0, love: false,
        poolSize: pool.length, debug: {},
      };
      const R = {};

      /* ---------- start screen ---------- */
      function showStart() {
        U.clear(stage);
        const kids = [
          h('div.fx-hangman-big', { 'aria-hidden': 'true' }, '📟'),
          h('h3.fx-hangman-title', null, 'המוניטור מצפצף'),
          h('p.fx-hangman-lead', null, pick(START_LEADS)),
          h('p.fx-hangman-how', null, 'נחשי את המילה מהחומר, אות אחרי אות. כל טעות מקרבת אותה למסדרון, ו-7 טעויות והיא כבר פה.'),
          h('p.fx-hangman-how', null, 'אפשר להקליד בעברית, ואפילו באנגלית אם המקלדת במצב אנגלי. רמז עולה טעות אחת 💡'),
        ];
        if (pool.length) kids.push(h('button.btn.primary.fx-hangman-go', { type: 'button', onclick: startRun }, 'בואי נתחיל 🎧'));
        else kids.push(h('p.fx-hangman-how', null, 'עוד אין מילים מהחומר 🙈 נסי שוב אחרי שהחומר יעלה.'));
        const best = api.best();
        kids.push(h('div.fx-hangman-best', null, best ? '🏆 שיא רצף: ' + best : 'עדיין בלי שיא. זה הזמן להתחיל 😉'));
        stage.appendChild(h('div.fx-hangman-start', null, kids));
      }

      /* ---------- board ---------- */
      function buildBoard() {
        U.clear(stage);
        R.wrap = h('div.fx-hangman-wrap');
        R.sceneWrap = h('div.fx-hangman-scene-wrap');
        R.scene = h('div.fx-hangman-scene', { dir: 'ltr' });
        R.canvas = h('canvas.fx-hangman-canvas', { role: 'img', 'aria-label': 'מסדרון בית חולים. האחות מתקרבת עם כל טעות' });
        R.bubble = h('div.fx-hangman-bubble', { dir: 'rtl', role: 'status', 'aria-live': 'polite' });
        R.counter = h('div.fx-hangman-counter', { dir: 'rtl' });
        R.scene.appendChild(R.canvas);
        R.sceneWrap.appendChild(R.scene);
        R.sceneWrap.appendChild(R.bubble);
        R.sceneWrap.appendChild(R.counter);

        R.word = h('div.fx-hangman-word', { dir: 'rtl' });
        R.status = h('div.fx-hangman-status', { 'aria-live': 'polite' });
        R.hintBox = h('div.fx-hangman-hintbox', { dir: 'rtl' });
        R.meta = h('span');
        R.hintBtn = h('button.btn.small.ghost', { type: 'button', onclick: hint }, '💡 רמז (עולה טעות)');
        const panel = h('div.fx-hangman-panel', { dir: 'rtl' }, R.word, R.status, R.hintBox,
          h('div.fx-hangman-row', null, R.meta, R.hintBtn));

        R.kb = h('div.fx-hangman-kb', { dir: 'rtl', role: 'group', 'aria-label': 'מקלדת עברית' });
        R.keys = {};
        ALPHA.forEach(ch => {
          const b = h('button.fx-hangman-key', { type: 'button', tabindex: '-1', 'data-l': ch, 'aria-label': 'אות ' + ch }, ch);
          b.addEventListener('pointerdown', ev => { ev.preventDefault(); guess(ch); });
          R.keys[ch] = b;
          R.kb.appendChild(b);
        });
        R.info = h('div.fx-hangman-info', { dir: 'rtl' });

        R.wrap.appendChild(R.sceneWrap);
        R.wrap.appendChild(panel);
        R.wrap.appendChild(R.kb);
        R.wrap.appendChild(R.info);
        stage.appendChild(R.wrap);
        layout();
      }

      function layout() {
        if (!R.canvas) return;
        const W = Math.max(260, Math.min(820, R.wrap.clientWidth || stage.clientWidth || 360));
        const H = W < 520 ? Math.round(W * 0.66) : Math.round(Math.min(330, W * 0.38));
        R.W = W; R.H = H;
        R.ctx = api.fit(R.canvas, W, H);
        R.bg = R.bg || document.createElement('canvas');
        drawCorridor(api.fit(R.bg, W, H), W, H);
      }

      function updateMeter() {
        R.counter.textContent = '🚨 טעויות ' + S.misses + '/7';
        R.counter.className = 'fx-hangman-counter' + (S.misses >= 4 ? ' red' : S.misses >= 1 ? ' warn' : '');
        R.hintBtn.disabled = S.phase !== 'play' || S.hinted || S.misses >= 6;
        R.meta.textContent = 'רצף: ' + S.streak + ' · שיא: ' + Math.max(api.best(), S.streak);
      }
      function setStatus(t) { R.status.textContent = t; }
      function say(text, sticky, lose) {
        R.bubble.textContent = text;
        R.bubble.className = 'fx-hangman-bubble' + (lose ? ' lose' : '');
        void R.bubble.offsetWidth;
        R.bubble.classList.add('on');
        S.bubbleUntil = sticky ? Infinity : S.now + 2800;
      }
      function setKey(ch, cls) { R.keys[ch].className = 'fx-hangman-key used ' + cls; }
      function spark(el) {
        const sp = h('span.fx-hangman-spark', null, pick(['✨', '💗', '⭐']));
        el.appendChild(sp);
        sp.addEventListener('animationend', () => sp.remove());
      }
      /* ---------- canvas particles (emoji bursts, capped so nothing piles up) ---------- */
      function monitorXY() { const mw = Math.min(R.W * 0.27, 160); return [R.W - mw / 2 - 14, R.H - mw * 0.4 - 16]; }
      function nurseXY() {
        const p = S.nurseShown, foot = persp(R.W, R.H, 0, 1, 0.85 - 0.45 * p);
        return [foot[0], foot[1] - R.H * (0.13 + 0.62 * Math.pow(p, 1.4)) * 0.5];
      }
      function burst(xy, n, chars, speed) {
        if (!R.ctx || api.reducedMotion || !xy) return;
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2, v = speed * (0.4 + Math.random() * 0.8), sz = 14 + Math.random() * 10;
          S.parts.push({ x: xy[0], y: xy[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v - speed * 0.5, life: 0.9 + Math.random() * 0.5, font: Math.round(sz) + 'px ' + EMOJI_FONT, ch: pick(chars) });
        }
        if (S.parts.length > 90) S.parts.splice(0, S.parts.length - 90);
      }
      // delayed effects are queued here and run from the one frame loop (no timers to leak)
      function later(ms, fn) { S.later.push({ at: S.now + ms, fn: fn }); }

      /* ---------- rounds ---------- */
      function newRound() {
        if (!pool.length) return;
        // difficulty ramp: short words first, longer ones as the streak grows (falls back to all words if few fit)
        const maxLen = 7 + S.streak * 2;
        const fits = pool.filter(e => e.key.length <= maxLen);
        const cands = fits.length >= 3 ? fits : pool;
        let word = null, tries = 0;
        do { word = api.rng.pick(cands); tries++; } while (S.recent.indexOf(word.key) >= 0 && tries < 25);
        S.recent.push(word.key);
        if (S.recent.length > 4) S.recent.shift();
        S.word = word;
        S.phase = 'play';
        S.guessed = {}; S.misses = 0; S.hinted = false; S.opened = 0;
        S.nurseTarget = 0; S.nurseShown = 0; S.alarmAcc = 0; S.endAt = 0; S.shake = 0; S.bubbleUntil = 0;
        S.parts.length = 0; S.later.length = 0; S.flash = 0; S.jump = 0; S.love = false;
        U.clear(R.word);
        S.slots = [];
        Array.from(S.word.w).forEach(c => {
          if (c === ' ') { R.word.appendChild(h('span.fx-hangman-gap')); return; }
          if (c === MAQAF) { R.word.appendChild(h('span.fx-hangman-maqaf', null, MAQAF)); return; }
          const el = h('span.fx-hangman-slot');
          R.word.appendChild(el);
          S.slots.push({ ch: c, base: FINAL_TO_BASE[c] || c, el: el, open: false });
        });
        R.kb.className = 'fx-hangman-kb';
        ALPHA.forEach(ch => { R.keys[ch].className = 'fx-hangman-key'; });
        U.clear(R.hintBox);
        U.clear(R.info);
        setStatus('נחשי אות… 👂');
        say(pick(INTRO_LINES), false);
        updateMeter();
      }
      function startRun() {
        if (S.phase !== 'start' || !pool.length) return;
        S.streak = 0; S.beatShown = false; S.bestAtStart = api.best();
        buildBoard();
        newRound();
      }
      function nextRound() { if (S.phase === 'won') newRound(); }
      function restartRun() {
        if (S.phase !== 'over') return;
        S.streak = 0; S.beatShown = false; S.bestAtStart = api.best();
        newRound();
      }

      function guess(ch) {
        if (S.phase !== 'play') return;
        S.lastGuessAt = performance.now();
        const base = FINAL_TO_BASE[ch] || ch;
        if (!ALPHA_SET.has(base)) return;
        if (S.guessed[base]) { setStatus(pick(DUP_LINES)); api.sound.beep(300, 120, { type: 'square', vol: 0.03 }); return; }
        api.sound.beep(1200, 25, { type: 'triangle', vol: 0.04 });
        let hits = 0;
        S.slots.forEach(s => {
          if (s.base === base && !s.open) {
            s.open = true;
            s.el.textContent = s.ch;
            s.el.classList.add('open');
            hits++;
            if (!api.reducedMotion) spark(s.el);
          }
        });
        if (hits) {
          S.guessed[base] = 'hit';
          S.opened += hits;
          setKey(base, 'hit');
          api.sound.seq([[660, 60], [990, 90]]);
          burst(monitorXY(), 6 + hits * 2, ['✨', '💚', '🎶'], 170);
          setStatus(pick(HIT_LINES));
          if (S.opened >= S.slots.length) { win(); return; }
          updateMeter();
        } else {
          S.guessed[base] = 'miss';
          setKey(base, 'miss');
          miss();
        }
      }

      function miss() {
        S.misses++;
        S.nurseTarget = S.misses / 7;
        S.shake = 0.4; S.flash = 0.5; S.flashRGB = '239,68,68'; S.jump = 0.35;
        api.sound.beep(180, 180, { type: 'sawtooth', vol: 0.06, slide: 110 });
        burst(nurseXY(), 5, ['💢', '❗', '💥'], 210);
        updateMeter();
        if (S.misses >= 7) { lose(); return; }
        say(pick(MISS_LINES[Math.min(S.misses, MISS_LINES.length - 1)]), false);
        setStatus('טעות! נשארו ' + (7 - S.misses) + ' עד שהיא פותחת את הדלת 🚪');
      }

      function hint() {
        if (S.phase !== 'play' || S.hinted) return;
        if (S.misses >= 6) { setStatus('לא עכשיו, היא כבר בקומה 😬'); return; }
        S.hinted = true;
        S.misses++;
        S.nurseTarget = S.misses / 7;
        S.shake = 0.25;
        const e = S.word;
        const body = e.summary ? firstSentence(maskText(e.summary, e)) : 'אין עליי הסבר מהחומר לזה עדיין. הקטגוריה כבר אמרה הרבה 🙂';
        U.clear(R.hintBox);
        R.hintBox.appendChild(h('span.fx-hangman-cat', null, 'קטגוריה: ' + e.cat));
        R.hintBox.appendChild(h('div.fx-hangman-hinttext', { html: U.rich(body) }));
        say(pick(HINT_LINES), false);
        api.sound.beep(520, 90, { type: 'triangle', vol: 0.06 });
        burst(monitorXY(), 8, ['💡', '✨'], 150);
        updateMeter();
      }

      function revealUnopened(cls) {
        S.slots.forEach(s => {
          if (!s.open) { s.open = true; s.el.textContent = s.ch; s.el.classList.add(cls); }
        });
      }
      function lose() {
        S.phase = 'over';
        S.nurseTarget = 1;
        S.endAt = S.now + 1500;
        S.alarmAcc = 0;
        S.shake = 0.6; S.flash = 0.8; S.flashRGB = '185,28,28'; S.jump = 0.5;
        revealUnopened('missed');
        say(pick(LOSE_LINES), true, true);
        setStatus('נגמרו הטעויות. היא כבר פה.');
        R.kb.className = 'fx-hangman-kb fx-hangman-off';
        api.sound.seq([[330, 140, { type: 'triangle' }], [262, 260, { type: 'triangle' }]]);
        updateMeter();
      }
      function win() {
        S.phase = 'won';
        S.streak++;
        S.nurseTarget = 0;
        S.alarmAcc = 0;
        S.flash = 0.6; S.flashRGB = '250,204,21';
        api.setBest(S.streak);
        say(pick(WIN_LINES), true);
        setStatus('שקט חזר למחלקה. 🤫');
        R.kb.className = 'fx-hangman-kb fx-hangman-off';
        api.sound.seq([[523, 90], [659, 90], [784, 90], [1047, 200]]);
        api.confetti(null, 28);
        burst([R.W / 2, R.H * 0.45], 26, ['🎉', '✨', '⭐', '🌟'], 330);
        later(220, () => burst([R.W * 0.25, R.H * 0.6], 14, ['🎈', '✨'], 240));
        later(380, () => burst([R.W * 0.75, R.H * 0.6], 14, ['🎈', '✨'], 240));
        S.love = api.love(0.15);
        if (S.love) { burst(monitorXY(), 12, ['💗', '💖', '💕'], 200); api.sound.seq([[784, 80], [988, 80], [1175, 160]]); }
        if (S.streak > S.bestAtStart && !S.beatShown) { S.beatShown = true; api.toast('🏆 שיא חדש!'); }
        updateMeter();
        showInfo('won');
      }

      function showInfo(kind) {
        const e = S.word;
        U.clear(R.info);
        const kids = [];
        if (kind === 'over') {
          const beaten = S.streak > 0 && S.streak > S.bestAtStart;
          kids.push(h('div.fx-hangman-verdict', null, pick(VERDICTS[Math.min(VERDICTS.length - 1, S.streak >= 6 ? 3 : S.streak >= 3 ? 2 : S.streak >= 1 ? 1 : 0)])));
          if (beaten) { kids.push(h('div.fx-hangman-newbest', null, '🏆 שיא חדש!')); api.confetti(null, 40); }
          kids.push(h('div.fx-hangman-score', null, 'רצף של ' + S.streak + ' מילים · שיא: ' + Math.max(api.best(), S.streak)));
        }
        if (kind === 'won' && S.love) kids.push(h('div.fx-hangman-love', null, pick(LOVE_LINES)));
        kids.push(h('div.fx-hangman-kicker', null, kind === 'won' ? '🎯 הנה המילה, בשקט:' : '📝 המילה שהייתה על המסך:'));
        kids.push(h('div.fx-hangman-name', { html: U.rich(e.nameHe) }));
        if (e.nameEn) kids.push(h('div.fx-hangman-name-en', null, h('bdi', { dir: 'ltr' }, e.nameEn)));
        kids.push(h('span.fx-hangman-cat', null, e.cat));
        if (e.summary) kids.push(h('p.fx-hangman-sum', { html: U.rich(e.summary) }));
        const actions = [];
        if (e.href) actions.push(h('a.btn.small', { href: e.href }, 'ללמוד על זה ←'));
        if (kind === 'won') actions.push(h('button.btn.primary', { type: 'button', onclick: nextRound }, 'מילה חדשה 🔁'));
        else actions.push(h('button.btn.primary', { type: 'button', onclick: restartRun }, 'שוב 🔁'));
        actions.push(h('a.btn.small.ghost', { href: '#/fun' }, '→ לפינת כיף'));
        kids.push(h('div.fx-hangman-actions', null, actions));
        kids.push(h('div.fx-hangman-kicker', null, 'אפשר גם Enter ⌨️'));
        R.info.appendChild(h('div', null, kids));
        updateMeter();
      }

      /* ---------- per-frame: nurse, alarm, shake, drawing ---------- */
      function drawScene(dt, now) {
        const ctx = R.ctx, W = R.W, H = R.H;
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(R.bg, 0, 0, W, H);

        // head nurse: her depth and size follow her progress down the corridor
        const p = S.nurseShown;
        const f = 0.85 - 0.45 * p;
        const size = H * (0.13 + 0.62 * Math.pow(p, 1.4));
        const foot = persp(W, H, 0, 1, f);
        const moving = Math.abs(S.nurseTarget - S.nurseShown) > 0.01;
        const bob = Math.sin(now / (moving ? 120 : 260)) * size * (moving ? 0.03 : 0.012);
        ctx.font = size + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        const jump = S.jump > 0 ? Math.sin((S.jump / 0.5) * Math.PI) * H * 0.06 : 0;
        ctx.fillText(NURSE, foot[0], foot[1] - size * 0.04 + bob - jump);

        // bedside monitor, close to the camera
        const mw = Math.min(W * 0.27, 160), mh = mw * 0.8;
        const mx = W - mw - 14, my = H - mh - 16;
        ctx.fillStyle = '#334155';
        ctx.fillRect(mx + mw / 2 - 5, my + mh, 10, H - my - mh);
        ctx.fillStyle = '#64748b';
        ctx.fillRect(mx + mw / 2 - 26, H - 6, 52, 6);
        ctx.fillStyle = '#1e293b';
        roundRect(ctx, mx, my, mw, mh, 10);
        ctx.fill();

        const sx = mx + 8, sy = my + 8, sw = mw - 16, sh = mh - 16;
        let scr = '#052e16', tr = '#4ade80', flashOn = false, red = false;
        if (S.phase !== 'won' && S.misses > 0) {
          red = S.misses >= 4 || S.phase === 'over';
          const per = red ? 0.3 : 0.9;
          flashOn = S.phase === 'over' || (now / 1000) % per < per / 2;
          if (flashOn) { scr = red ? '#ef4444' : '#fde047'; tr = '#111827'; }
        }
        ctx.fillStyle = scr;
        ctx.fillRect(sx, sy, sw, sh);
        S.scroll = (S.scroll + dt * 40) % TN;
        ctx.beginPath();
        for (let x = 0; x <= sw; x += 3) {
          const idx = Math.floor(x * 0.3 + S.scroll) % TN;
          const y = sy + sh * 0.55 - TRACE[idx] * sh * 0.38;
          if (x) ctx.lineTo(sx + x, y); else ctx.moveTo(sx + x, y);
        }
        ctx.strokeStyle = tr;
        ctx.lineWidth = 2;
        ctx.stroke();
        if (flashOn) {
          ctx.font = Math.round(sw * 0.22) + 'px "Segoe UI Emoji","Apple Color Emoji",sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('⚠️', sx + sw / 2, sy + sh * 0.25);
        }
        if (flashOn && (S.phase === 'play' || S.phase === 'over')) {
          ctx.fillStyle = red ? 'rgba(239,68,68,.10)' : 'rgba(250,204,21,.08)';
          ctx.fillRect(0, 0, W, H);
        }

        // one-off flash on a miss, a loss or a win
        if (S.flash > 0) {
          ctx.fillStyle = 'rgba(' + S.flashRGB + ',' + (S.flash * 0.45).toFixed(3) + ')';
          ctx.fillRect(0, 0, W, H);
        }
        // emoji particles
        if (S.parts.length) {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          for (let i = 0; i < S.parts.length; i++) {
            const q = S.parts[i];
            ctx.globalAlpha = Math.max(0, Math.min(1, q.life * 1.5));
            ctx.font = q.font;
            ctx.fillText(q.ch, q.x, q.y);
          }
          ctx.globalAlpha = 1;
        }
      }

      function frame(dt, now) {
        S.frames++;
        S.now = now;
        if (S.paused || !R.ctx) return;
        S.nurseShown += (S.nurseTarget - S.nurseShown) * (1 - Math.pow(0.12, dt));
        if (S.flash > 0) S.flash = Math.max(0, S.flash - dt * 2.2);
        if (S.jump > 0) S.jump = Math.max(0, S.jump - dt);
        for (let i = S.parts.length - 1; i >= 0; i--) {
          const q = S.parts[i];
          q.life -= dt; q.vy += 520 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
          if (q.life <= 0) S.parts.splice(i, 1);
        }
        for (let i = S.later.length - 1; i >= 0; i--) {
          const q = S.later[i];
          if (now >= q.at) { S.later.splice(i, 1); q.fn(); }
        }
        // the monitor alarm nags only for a few seconds after a guess, so a round left open goes quiet
        if (S.phase === 'play' && S.misses > 0 && now - S.lastGuessAt < 6000) {
          const period = Math.max(0.2, 1.1 - S.misses * 0.15);
          S.alarmAcc += dt;
          if (S.alarmAcc >= period) {
            S.alarmAcc -= period;
            api.sound.beep(S.misses >= 4 ? 1450 : 980, 80, { type: 'square', vol: 0.035 });
          }
        }
        if (S.bubbleUntil && now > S.bubbleUntil) { S.bubbleUntil = 0; R.bubble.classList.remove('on'); }
        if (S.endAt && now >= S.endAt) { S.endAt = 0; showInfo('over'); }
        if (S.shake > 0) {
          S.shake = Math.max(0, S.shake - dt);
          const a = api.reducedMotion ? 0 : S.shake * 14;
          R.sceneWrap.style.transform = a ? 'translate(' + ((Math.random() - 0.5) * a).toFixed(1) + 'px,' + ((Math.random() - 0.5) * a).toFixed(1) + 'px)' : '';
        } else if (R.sceneWrap.style.transform) {
          R.sceneWrap.style.transform = '';
        }
        drawScene(dt, now);
      }

      /* ---------- input ---------- */
      function onKey(e) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
        // a focused link or a button outside the game (header) keeps its own Enter/Space
        if (t && (t.tagName === 'A' || (t.tagName === 'BUTTON' && !stage.contains(t)))) return;
        const k = e.key;
        if (S.phase === 'play' && (k === ' ' || k.indexOf('Arrow') === 0)) e.preventDefault();
        if (k === 'Enter' || k === ' ') {
          if (S.phase === 'start') { e.preventDefault(); startRun(); }
          else if (S.phase === 'won') { e.preventDefault(); nextRound(); }
          else if (S.phase === 'over') { e.preventDefault(); restartRun(); }
          return;
        }
        if (e.repeat || S.phase !== 'play' || k.length !== 1) return;
        let ch = null;
        if (/^[א-ת]$/.test(k)) ch = k;
        else ch = EN_KEYS[k.toLowerCase()] || null;
        if (ch) guess(ch);
      }

      /* ---------- debug helpers for QA ---------- */
      S.debug.wrong = function () {
        const w = S.word && S.word.w;
        const pickCh = ALPHA.find(c => !S.guessed[c] && (!w || w.indexOf(c) < 0));
        if (pickCh && S.phase === 'play') guess(pickCh);
      };
      S.debug.right = function () {
        const s = S.slots.find(x => !x.open);
        if (s && S.phase === 'play') guess(s.base);
      };
      S.debug.hint = hint;
      S.debug.winAll = function () { let guard = 0; while (S.phase === 'play' && guard++ < 60) S.debug.right(); };
      S.debug.loseAll = function () { let guard = 0; while (S.phase === 'play' && guard++ < 10) S.debug.wrong(); };
      S.debug.word = () => (S.word ? S.word.w : null);

      api.on(document, 'keydown', onKey);
      api.on(document, 'visibilitychange', () => { S.paused = document.hidden; });
      api.on(window, 'resize', layout);
      api.raf(frame);
      showStart();
    },
  });
})();
