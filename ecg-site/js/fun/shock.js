/* 🎈 פינת כיף · תני שוק! — a quick-draw duel against a bedside monitor (western parody on a ward).
   Medical statements are limited to the college course (see // src: lines):
   VF needs an electrical reversal and is treated with defibrillation, everyone clears before a shock,
   artifacts come from patient movement / electrode problems. Only rhythms that are NOT VF are used as
   distractors, and the game never names a rhythm or teaches a treatment for them. */
(function () {
  'use strict';
  const ECG = window.ECG;
  const h = U.h;
  const SR = ECG.FS;            // 500 samples per second (ECG.synth output)
  const SWEEP = 4;              // seconds of trace across the screen
  const VF_LIMIT = 4;           // seconds before an unshocked VF counts as missed
  const TOTAL_VF = 10;
  const CAT_CHANCE = 0.05;      // rare harmless surprise: the ward cat crosses the screen
  const POOL = ['nsr', 'sinus-brady', 'sinus-tachy', 'sinus-arrhythmia', 'avb1', 'pac', 'artifact'];
  const COLS = ['#ffd166', '#ff5470', '#7cff9b', '#ffffff', '#6ec6ff'];
  const DUST = ['#8a96a3', '#5d6772', '#c3cbd3'];

  const T = {
    // src: ecg3-ventricular:p021 (VF = קיצוב מהיר ולא מאורגן, סכנת חיים מיידית, מחייב היפוך קצב חשמלי)
    howVF: 'פרפור חדרים? לחצי ⚡ שוק! מהר ככל שאפשר – כל שנייה נחשבת.',
    // src: ecg3-ventricular:p032 (למנוע נגיעה במטופל וסביבתו בזמן מתן מכה)
    howBefore: 'לפני השוק: כולם לאחור ✋ – לא נוגעים במטופל ובסביבתו בזמן המכה.',
    // src: ecg3-ventricular:p021 (הכפות מיועדות לפרפור חדרים; "רק דפיברילציה" מודפס בשקף)
    howRest: 'כל שאר הקצבים? הכפות נשארות במגירה 🧤 שוק על קצב אחר נספר נגדך.',
  };

  const START_NOTES = [
    'המוניטור כבר מחכה לך 👀',
    'הקפה חם, הכפות בידיים, והקצב עוד לא התחיל 🤠',
    'כמה שניות של מתח, ואחר כך הכי כיף בעולם 😎',
  ];
  const INTROS = [
    [[0, 'המוניטור בצד אחד, את בצד השני…'], [1.8, 'מי תהיה מהירה יותר? 🤠'], [3.4, 'מוכנה… מוכנה…']],
    [[0, 'הקפה התקרר. הכפות בתיק. נו…'], [1.8, 'המוניטור כבר ליד הכיסא שלך 🤠'], [3.4, 'מוכנה?']],
    [[0, 'רגע, מי הביא את הכפות לחדר?'], [1.8, 'אה, את. מצוין 🫡'], [3.4, 'שקט בחדר… בערך 🤠']],
  ];
  const GO_AT = 4.4;
  const EARLY = ['לא לפני הסימן! 🤠', 'הכפות עוד בדרך מהמגירה 🧤', 'שקט, המוניטור עוד מתכונן 👀'];

  // src: ecg3-ventricular:p021 (היפוך קצב חשמלי)
  const OK_TAGS = ['היפוך! הקו התייצב ✔', 'המוניטור נרגע. ככה עושים את זה ✔', 'שוק יפה – נשמעת כמו מנצחת ✔',
    'את הכוכבת של חדר ההחייאה 🌟 ✔'];
  const MISS_TAGS = ['פספסת!', 'הכפות הגיעו מאוחר 🧤', 'נשארה לך עוד הזדמנות 🔁'];
  const MISS_MID = ['הפרפור עוד כאן – הכפות מחכות ⚡', '(בשביל זה מתאמנים)', 'עוד סיבוב, בלי לחץ 🔁', 'הקפה התקרר, אבל את לא 😎', 'הכפות עוד בדרך מהמגירה 🧤'];
  const WRONG_LINES = [
    'המוניטור כותב תלונה למנהלת המחלקה 📝',
    'הקצב הביט בך בתדהמה. הוא היה בסדר גמור 🫠',
    'השוק הזה נשאר בחדר, בתור לקפה ☕',
    'הכפות נשארו באוויר. הקצב רק הרים גבה 🤨',
    'הטעות תירשם בדו״ח המשמרת. בכתב יד ✍️',
    'הכפות התביישו והתחבאו מאחורי העגלה 🛒',
    'הזמזום אומר: "רגע, מה?" 🤔',
  ];
  // src: ecg1-basics:p023 (הצגת תרשים אק"ג תקין)
  const WRONG_NSR = ['זה היה קצב תקין! המוניטור רק רצה לראות אותך 😊', 'התרשים היה תקין לגמרי. הכפות קצת מתלוננות 🧤'];
  // src: ecg1-basics:p022 (ארטיפקט = הפרעה חיצונית, למשל תזוזה או חיבור לא תקין של אלקטרודה)
  const WRONG_ART = ['זה היה רעש, לא קצב. המוניטור מתבייש 😳', 'רעש מחיבור רופף, לא קצב. הכפות נשארות במגירה 🧤'];
  const IDLE = ['מעקב פעיל… 👀', 'המוניטור מנגן לעצמו 🎵', 'שומרת עין על הקו 👀', 'הקפה של הבוקר עדיין חם… בערך ☕',
    'מחכה לסימן. לא מתפתה לכפות 🧤', 'שלוש, שתיים… לא, זה היה רק מישהו שמחפש עט 😮‍💨'];
  const CAT_LINES = ['🐈 החתול של המחלקה עבר בשקט', '🐈 החתול של המחלקה חצה את המסך. לא נגע בכלום'];
  const STREAK_LINES = ['רצף! 🔥', 'רצף מטורף 🔥🔥', 'אי אפשר לעצור אותך 🔥🔥🔥'];

  const RANKS = [
    [800, ['השריפית של חדר המיון 🤠⭐', 'הכפות שלך מקבלות משכורת נפרדת 🧤⭐']],
    [600, ['אחות ותיקה עם עיניים בגב הראש 👀', 'הקו בוהה בך ומתכנס 😎']],
    [400, ['אחות ברוכה – הקפה עוד חם ☕', 'מתחילה להרגיש כמו בית החולים 🏥']],
    [200, ['מתמחה רגועה, רק קצת מזיעה 💦', 'הכפות ליד, הלב מהיר 😅']],
    [-Infinity, ['מתמחה מבוהלת… אבל הכפות בידיים 😵', 'עוד סיבוב ותהפכי לוותיקה 🔁']],
  ];

  const CSS = `
.fx-shock{max-width:640px;margin:0 auto;text-align:center}
.fx-shock [hidden]{display:none !important}
.fx-shock-card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:20px 16px;margin-bottom:14px}
.fx-shock-ico{font-size:60px;line-height:1;display:inline-block;animation:fx-shock-bob 1.6s ease-in-out infinite}
@keyframes fx-shock-bob{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-6px) rotate(6deg)}}
.fx-shock-how{color:var(--ink-2);margin:8px auto;max-width:480px}
.fx-shock-note{color:var(--primary-2);font-weight:700;margin:4px 0}
.fx-shock-best{font-weight:700;color:var(--amber);margin:6px 0 12px}
.fx-shock-keys{color:var(--muted);font-size:.9rem;margin-top:10px}
.fx-shock-big-btn{font-size:1.2rem;padding:12px 28px;border-radius:999px}
.fx-shock-hud{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:10px}
.fx-shock-chip{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:4px 14px;font-weight:700}
.fx-shock-chip b{color:var(--primary-2);font-variant-numeric:tabular-nums}
.fx-shock-face{display:inline-block;font-size:22px;line-height:1;transition:transform .2s}
.fx-shock-face.fx-shock-pop{animation:fx-shock-facepop .45s ease-out}
@keyframes fx-shock-facepop{0%{transform:scale(.6) rotate(-14deg)}60%{transform:scale(1.25) rotate(6deg)}100%{transform:scale(1)}}
.fx-shock-bezel{position:relative;display:inline-block;max-width:100%;background:#262a31;border-radius:18px;padding:10px;box-shadow:0 10px 30px rgba(16,24,40,.25),inset 0 0 0 2px #3a404a;touch-action:none;transition:opacity .4s}
.fx-shock-bezel.fx-shock-dim{opacity:.85}
.fx-shock-bezel.fx-shock-on{box-shadow:0 0 0 3px #ff5b5b,0 10px 30px rgba(16,24,40,.25)}
.fx-shock-bar{display:flex;justify-content:space-between;align-items:center;font:700 13px/1.2 ui-monospace,Menlo,Consolas,monospace;color:#7dffa0;padding:2px 4px 8px}
.fx-shock-alarm{color:#ff5b5b;visibility:hidden}
.fx-shock-on .fx-shock-alarm{visibility:visible;animation:fx-shock-blink .6s steps(2,start) infinite}
@keyframes fx-shock-blink{to{visibility:hidden}}
.fx-shock-hr{font-size:14px}
.fx-shock-hrnum{font-size:30px;font-variant-numeric:tabular-nums}
.fx-shock-screen{position:relative;border-radius:10px;overflow:hidden;line-height:0}
.fx-shock-canvas{display:block;border-radius:10px;background:#02150b}
.fx-shock-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;border-radius:10px}
.fx-shock-pause{position:absolute;inset:0;border-radius:10px;background:rgba(2,21,11,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#7dffa0;font-weight:800;line-height:1.4;cursor:pointer}
.fx-shock-msg{min-height:132px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;margin:12px 0 6px;padding:0 6px}
.fx-shock-tag{font-weight:800;color:var(--ok);min-height:1.4em}
.fx-shock-msg.is-bad .fx-shock-tag{color:var(--bad)}
.fx-shock-big{font-size:clamp(34px,9vw,52px);font-weight:900;line-height:1.15;font-variant-numeric:tabular-nums;min-height:1.15em}
.fx-shock-msg.is-bad .fx-shock-big{color:var(--bad)}
.fx-shock-mid{color:var(--ink-2);font-weight:600;min-height:1.6em}
.fx-shock-msg.is-intro .fx-shock-mid{font-size:clamp(20px,5vw,28px);color:var(--ink);font-weight:800}
.fx-shock-btn{width:min(100%,380px);height:84px;border:0;border-radius:24px;background:linear-gradient(#e8485c,#c81d3a);color:#fff;font-family:inherit;font-size:30px;font-weight:900;cursor:pointer;touch-action:none;box-shadow:0 8px 0 #8d1028;transition:transform .05s}
.fx-shock-btn:active{transform:translateY(4px);box-shadow:0 4px 0 #8d1028}
.fx-shock-btn.fx-shock-hot{animation:fx-shock-pulse .7s ease-in-out infinite}
.fx-shock-btn.fx-shock-thump{animation:fx-shock-thump .3s ease-out}
@keyframes fx-shock-pulse{50%{box-shadow:0 8px 0 #8d1028,0 0 0 12px rgba(255,77,94,.25)}}
@keyframes fx-shock-thump{0%{transform:scale(.94)}45%{transform:scale(1.05)}100%{transform:scale(1)}}
.fx-shock-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0}
@media (max-width:460px){.fx-shock-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
.fx-shock-stat{background:var(--bg);border-radius:12px;padding:10px;font-size:.92rem;color:var(--muted)}
.fx-shock-stat b{display:block;font-size:1.5rem;color:var(--ink);font-variant-numeric:tabular-nums}
.fx-shock-rank{font-size:1.35rem;font-weight:900;color:var(--primary-2);margin:6px 0}
.fx-shock-rank.fx-shock-pop{animation:fx-shock-rankpop .6s cubic-bezier(.2,1.4,.4,1)}
@keyframes fx-shock-rankpop{0%{transform:scale(.4);opacity:0}100%{transform:scale(1);opacity:1}}
.fx-shock-newbest{display:inline-block;background:var(--amber-soft);color:var(--amber);border-radius:999px;padding:4px 14px;font-weight:800;margin-bottom:6px;animation:fx-shock-blink2 1s ease-in-out infinite}
@keyframes fx-shock-blink2{50%{transform:scale(1.08)}}
.fx-shock-actions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:10px}
`;

  FUN.register({
    id: 'shock', icon: '⚡', title: 'תני שוק!', order: 5,
    like: 'בסגנון דו-קרב במערבון',
    tagline: 'המוניטור מתחלף כל כמה שניות. מופיע פרפור חדרים? שוק! על כל השאר – אסור לגעת.',
    mount: function (stage, api) {
      FUN.css('shock', CSS);
      const rng = api.rng;
      const pick = arr => rng.pick(arr);
      const reduced = !!api.reducedMotion;

      // plain, serializable game state (QA reads it through stage._game.state)
      const G = {
        phase: 'start', clock: 0, paused: false, wr: 0, introIdx: 0, intro: INTROS[0], ticks: 0,
        queue: [], vfSpawned: 0, vfDone: 0, score: 0, wrong: 0, missed: 0, reactions: [], streak: 0, bestStreak: 0,
        lastFire: -1, flashT: 0, flashCol: '#fff', shakeT: 0, shakeAmp: 0, msgUntil: 0, alarmT: 0, endAt: 0,
        ringT: 0, ringX: 0, ringY: 0, popT: 0, popX: 0, popY: 0, popTxt: '', popCol: '#fff',
        catT: 0, catX: 0, catDir: 1, hr: '---',
      };
      let cur = null;                       // episode: { kind, key, y, start, len, beats, bp, rate, resolved, vfOnset }
      let W = 0, H = 0, gap = 3, ybuf = new Float32Array(0), ctx = null;
      const sparks = [];                    // bounded (<= 120), updated in place

      /* ---------- DOM ---------- */
      const UI = {};
      UI.bestLine = h('div.fx-shock-best');
      UI.startNote = h('p.fx-shock-note', null, pick(START_NOTES));
      UI.startBtn = h('button.btn.primary.fx-shock-start.fx-shock-big-btn', { type: 'button' }, '🤠 לדו-קרב!');
      UI.start = h('section.fx-shock-card.fx-shock-startcard', null,
        h('div.fx-shock-ico', null, '⚡'),
        h('h2', null, 'מוכנה לדו-קרב?'),
        UI.startNote,
        h('p.fx-shock-how', null, T.howVF),
        h('p.fx-shock-how', null, T.howBefore),
        h('p.fx-shock-how', null, T.howRest),
        UI.bestLine,
        UI.startBtn,
        h('div.fx-shock-keys', null, 'מקשים: רווח / Enter / לחיצה על הכפתור'));

      UI.face = h('span.fx-shock-face', { 'aria-hidden': 'true' }, '🤠');
      UI.sc = h('b', null, '0');
      UI.ev = h('b', null, '0/' + TOTAL_VF);
      UI.wrongEl = h('b', null, '0');
      UI.hud = h('div.fx-shock-hud', null,
        h('div.fx-shock-chip', null, UI.face),
        h('div.fx-shock-chip', null, 'ניקוד ', UI.sc),
        h('div.fx-shock-chip', null, 'אירועים ', UI.ev),
        h('div.fx-shock-chip', null, 'שוקים שגויים ', UI.wrongEl));

      UI.hrNum = h('span.fx-shock-hrnum', null, '---');
      UI.canvas = h('canvas.fx-shock-canvas');
      UI.flash = h('div.fx-shock-flash');
      UI.pause = h('div.fx-shock-pause', { hidden: true }, h('div', null, '⏸ הפסקה – הדו-קרב מחכה לך'), h('div', null, '▶ לחצי כדי להמשיך'));
      UI.bezel = h('div.fx-shock-bezel', { dir: 'ltr' },
        h('div.fx-shock-bar', null,
          h('span', null, 'II'),
          h('span.fx-shock-alarm', null, 'ALARM 🔔'),
          h('span.fx-shock-hr', null, 'HR ', UI.hrNum)),
        h('div.fx-shock-screen', null, UI.canvas, UI.flash, UI.pause));

      UI.tag = h('div.fx-shock-tag');
      UI.big = h('div.fx-shock-big');
      UI.mid = h('div.fx-shock-mid');
      UI.msg = h('div.fx-shock-msg', null, UI.tag, UI.big, UI.mid);
      UI.btn = h('button.fx-shock-btn', { type: 'button', 'aria-label': 'שוק' }, '⚡ שוק!');
      UI.hud.hidden = true; UI.msg.hidden = true; UI.btn.hidden = true;

      UI.newBest = h('div.fx-shock-newbest', { hidden: true }, '🏆 שיא חדש!');
      UI.stats = h('div.fx-shock-stats');
      UI.rank = h('div.fx-shock-rank');
      UI.verdict = h('p.fx-shock-how');
      UI.again = h('button.btn.primary.fx-shock-again', { type: 'button' }, 'שוב 🔁');
      UI.end = h('section.fx-shock-card.fx-shock-endcard', { hidden: true },
        h('h2', null, 'סיכום המשמרת 🧾'),
        UI.newBest, UI.stats, UI.rank, UI.verdict,
        h('div.fx-shock-actions', null, UI.again, h('a.btn.ghost', { href: '#/fun' }, '→ לפינת כיף')));
      UI.bezel.hidden = false;

      const root = h('div.fx-shock', null, UI.start, UI.hud, UI.bezel, UI.msg, UI.btn, UI.end);
      stage.appendChild(root);

      /* ---------- layout ---------- */
      function relayout() {
        const avail = Math.min(stage.clientWidth || 340, 640) - 24;
        const cw = Math.max(200, Math.floor(avail - 20));
        const ch = Math.round(Math.max(150, Math.min(260, cw * 0.46)));
        if (cw === W && ch === H) return;
        W = cw; H = ch;
        ctx = api.fit(UI.canvas, W, H);
        gap = Math.max(2, Math.round(W * 0.04));
        ybuf = new Float32Array(W).fill(NaN);
      }
      const colOf = s => Math.floor(s * W / (SR * SWEEP)) % W;

      /* ---------- episodes (all waveforms precomputed when an episode starts) ---------- */
      // the window to shock shrinks as the duel goes on (4 s down to 2.6 s): fair at the start, sharper at the end
      const vfLimit = () => Math.max(2.6, VF_LIMIT - 0.16 * G.vfDone);
      function makeEpisode(d, start) {
        if (d.kind === 'vf') {
          const spec = ECG.make('vf', d.seed, {});
          const y = ECG.synth(spec, 'II');
          // missed: false until the window closes; an unshocked VF keeps running on the monitor (see pump)
          return { kind: 'vf', key: 'vf', y: y, start: start, len: y.length,
            beats: [], bp: 0, rate: 0, resolved: false, missed: false, limit: vfLimit(), vfOnset: G.clock };
        }
        const spec = ECG.make(d.key, d.seed, { duration: d.dur + 0.2 });
        const len = Math.round(d.dur * SR);
        const beats = [];
        for (const b of spec.beats) {
          const li = Math.round((b.t + 0.04) * SR);     // approx. R peak
          if (b.t >= 0 && li < len) beats.push(li);
        }
        beats.sort((a, b) => a - b);
        return { kind: 'normal', key: d.key, y: ECG.synth(spec, 'II'), start: start, len: len, beats: beats, bp: 0,
          rate: spec.truth.rate, resolved: true, vfOnset: 0 };
      }
      function refill() {
        const live = G.phase === 'intro' || G.phase === 'play' || G.phase === 'wrap';
        const n = G.vfSpawned === 0 ? 2 : rng.int(1, 2);
        const k = Math.min(1, G.vfDone / (TOTAL_VF - 1));          // 0 at the start, 1 near the end: normal runs get shorter
        for (let i = 0; i < n; i++) G.queue.push({ kind: 'normal', key: pick(POOL), dur: rng.range(2.5 - 0.6 * k, 5 - 1.6 * k), seed: rng.int(1, 1e6) });
        if (live && G.vfSpawned < TOTAL_VF) { G.vfSpawned++; G.queue.push({ kind: 'vf', seed: rng.int(1, 1e6) }); }
      }
      function startNext() {
        if (!G.queue.length) refill();
        const d = G.queue.shift();
        cur = makeEpisode(d, G.wr);
        if (d.kind === 'vf') G.alarmT = 0;   // the alarm goes off right at onset
        else if (G.phase === 'play' && G.catT <= 0 && rng.chance(CAT_CHANCE)) {
          G.catT = 1.8; G.catX = -12; G.catDir = 1;
          popText(pick(CAT_LINES), '#ffd166', 0.5, H * 0.3);
        }
      }
      // the sweep: samples are written column by column; a dark gap sits just ahead of the cursor
      function pump(target) {
        const quiet = G.phase === 'start' || G.phase === 'end';
        while (G.wr < target) {
          if (!cur || G.wr - cur.start >= cur.len) {
            if (cur && cur.kind === 'vf' && !cur.resolved) {
              // an unshocked VF is still there: it keeps going on the monitor, same onset, until someone shocks it
              const more = makeEpisode({ kind: 'vf', seed: rng.int(1, 1e6) }, G.wr);
              more.vfOnset = cur.vfOnset; more.missed = cur.missed; more.limit = cur.limit;
              cur = more;
            } else startNext();
          }
          const li = G.wr - cur.start;
          const col = colOf(G.wr);
          ybuf[col] = li < cur.y.length ? cur.y[li] : 0;
          ybuf[(col + gap) % W] = NaN;
          while (cur.bp < cur.beats.length && cur.beats[cur.bp] <= li) {
            cur.bp++;
            if (!quiet) api.sound.beep(980, 40, { vol: 0.05 });   // soft beep per QRS
          }
          G.wr++;
        }
      }

      /* ---------- canvas popups (floating text, ring, cat) ---------- */
      function popText(txt, col, life, y) {
        G.popTxt = txt; G.popCol = col; G.popT = life || 0.9;
        G.popX = W / 2; G.popY = y || H * 0.35;
      }

      /* ---------- drawing (no per-frame allocations) ---------- */
      function draw() {
        if (!ctx) return;
        ctx.fillStyle = '#02150b';
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = 'rgba(80,255,140,0.09)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0.5; x < W; x += 20) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
        for (let y = 0.5; y < H; y += 20) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
        ctx.stroke();
        const base = H * 0.6, amp = H * 0.2;
        ctx.strokeStyle = '#6dff9a';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        let pen = false;
        for (let i = 0; i < W; i++) {
          const v = ybuf[i];
          if (v !== v) { pen = false; continue; }          // NaN = gap, lift the pen
          if (i === 0) pen = false;                         // do not join across the sweep wrap
          let y = base - v * amp;
          y = y < 2 ? 2 : (y > H - 2 ? H - 2 : y);
          if (pen) ctx.lineTo(i + 0.5, y); else ctx.moveTo(i + 0.5, y);
          pen = true;
        }
        ctx.stroke();
        ctx.fillStyle = 'rgba(190,255,210,0.55)';
        ctx.fillRect(colOf(G.wr), 0, 1.5, H);
        if (G.ringT > 0) {                                  // shock ring around the hit point
          const k = 1 - G.ringT / 0.6;
          ctx.strokeStyle = 'rgba(255,209,102,' + (G.ringT / 0.6).toFixed(2) + ')';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(G.ringX, G.ringY, 8 + k * W * 0.4, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (G.catT > 0) {                                   // the ward cat (harmless, decorative)
          ctx.font = '22px system-ui, "Segoe UI Emoji", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🐈', G.catX, H - 16);
        }
        if (G.popT > 0) {                                   // floating label, drifts up and fades
          const a = Math.min(1, G.popT * 2);
          ctx.globalAlpha = a;
          ctx.font = '800 17px system-ui, "Segoe UI Emoji", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = G.popCol;
          ctx.fillText(G.popTxt, G.popX, G.popY - (1 - G.popT) * 18);
          ctx.globalAlpha = 1;
        }
        for (let i = 0; i < sparks.length; i++) {
          const p = sparks[i];
          ctx.globalAlpha = Math.min(1, p.life);
          ctx.fillStyle = p.c;
          ctx.fillRect(p.x, p.y, p.s, p.s);
        }
        ctx.globalAlpha = 1;
      }

      /* ---------- sound helpers ---------- */
      const alarm = () => api.sound.seq([[880, 140, { type: 'square', vol: 0.05 }], [660, 220, { type: 'square', vol: 0.05 }]]);
      const zap = () => {
        api.sound.beep(1800, 160, { type: 'sawtooth', slide: 200, vol: 0.12 });
        api.sound.beep(120, 420, { type: 'square', slide: 60, vol: 0.12, delay: 40 });
      };
      const buzz = () => api.sound.beep(220, 380, { type: 'square', slide: 110, vol: 0.1 });
      const sadTrombone = () => api.sound.seq([[330, 160, { type: 'triangle', vol: 0.1 }], [294, 160, { type: 'triangle', vol: 0.1 }], [262, 380, { type: 'triangle', vol: 0.1 }]]);
      const fanfare = () => api.sound.seq([[523, 110, { type: 'triangle', vol: 0.12 }], [659, 110, { type: 'triangle', vol: 0.12 }],
        [784, 110, { type: 'triangle', vol: 0.12 }], [1046, 360, { type: 'triangle', vol: 0.12 }]]);
      const meow = () => api.sound.beep(900, 260, { type: 'triangle', slide: -260, vol: 0.06 });

      /* ---------- text & hud ---------- */
      // big: a constant or a number string (rendered through U.rich); mid/tag: plain text
      function say(tag, big, mid, dur, style) {
        UI.tag.textContent = tag || '';
        UI.big.innerHTML = big ? U.rich(big) : '';
        UI.mid.textContent = mid || '';
        UI.msg.classList.toggle('is-bad', style === 'bad');
        UI.msg.classList.toggle('is-intro', style === 'intro');
        G.msgUntil = dur ? G.clock + dur : 0;
      }
      // the duelist's face in the HUD reacts to the last thing that happened
      function face(e) {
        if (UI.face.textContent !== e) UI.face.textContent = e;
        UI.face.classList.remove('fx-shock-pop');
        void UI.face.offsetWidth;                         // restart the pop animation
        UI.face.classList.add('fx-shock-pop');
      }
      function rateLine(sec) {
        const L = sec < 0.6 ? ['מהירה מהקפה של הבוקר ☕⚡', 'מהירה יותר מהתורן שמחפש את העט 🏆', 'נו, הכפות כבר היו בידיים? 🧤']
          : sec < 1 ? ['מהירה מאוד! הכפות כבר היו בידיים 🧤', 'שלוף ושוק – מקצועי לגמרי 🤠', 'המוניטור עוד לא סיים לצפצף 😎']
          : sec < 1.6 ? ['יפה! בזמן שהמחלקה עוד מחפשת את הכפות 🔎', 'הספקת אפילו לחייך 😊', 'הקפה עוד לא התקרר, ואת כבר בעניינים ☕']
          : sec < 2.4 ? ['הגעת! קצת מאוחר, אבל בתוך הסיבוב 😅', 'הכפות הגיעו לפני שהקפה התקרר ☕', 'עוד רגע וזה היה נכנס לדוח הלילה 📝']
          : ['קצת לאט, אבל הכפות אוהבות אותך בכל זאת 💛', 'בפעם הבאה: הכפות ביד, לא בתיק 👜', 'ההבטחה: לפעם הבאה מוכנה מההתחלה 🫡'];
        return pick(L);
      }
      function syncUI() {
        const vf = !!(cur && cur.kind === 'vf' && !cur.resolved);
        if (vf !== UI.vf) {
          UI.vf = vf;
          UI.bezel.classList.toggle('fx-shock-on', vf);
          UI.btn.classList.toggle('fx-shock-hot', vf);
        }
        const hr = !cur || vf || !cur.rate ? '---' : String(cur.rate);
        if (hr !== UI.hrShown) { UI.hrShown = hr; UI.hrNum.textContent = hr; }
        G.hr = hr;
        const k = G.score + '|' + G.vfDone + '|' + G.wrong;
        if (k !== UI.hk) {
          UI.hk = k;
          UI.sc.textContent = api.num(G.score);
          UI.ev.textContent = G.vfDone + '/' + TOTAL_VF;
          UI.wrongEl.textContent = String(G.wrong);
        }
      }

      /* ---------- particles & screen effects ---------- */
      function burst(x, y, n, cols) {
        for (let i = 0; i < n && sparks.length < 120; i++) {
          const a = rng.range(0, Math.PI * 2), sp = rng.range(90, 300);
          sparks.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 80, life: rng.range(0.5, 1),
            s: rng.range(2, 4), c: pick(cols || COLS) });
        }
      }
      function effects(dt) {
        if (G.flashT > 0) {
          G.flashT -= dt;
          UI.flash.style.background = G.flashCol;
          UI.flash.style.opacity = G.flashT > 0 ? String(G.flashT / 0.35 * 0.85) : '0';
        }
        if (G.shakeT > 0) {
          G.shakeT -= dt;
          if (G.shakeT > 0) {
            const k = G.shakeT / 0.5 * G.shakeAmp;
            UI.bezel.style.transform = 'translate(' + (rng.range(-1, 1) * k).toFixed(1) + 'px,' + (rng.range(-1, 1) * k).toFixed(1) + 'px)';
          } else UI.bezel.style.transform = '';
        }
        if (G.ringT > 0) G.ringT -= dt;
        if (G.popT > 0) G.popT -= dt;
        if (G.catT > 0) {
          G.catT -= dt;
          G.catX += G.catDir * (W + 24) / 1.8 * dt;
        }
        for (let i = 0; i < sparks.length; i++) {
          const p = sparks[i];
          p.life -= dt;
          if (p.life <= 0) { sparks[i] = sparks[sparks.length - 1]; sparks.pop(); i--; continue; }
          p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 320 * dt;
        }
      }
      // a short CSS bump on the big button (the timer is owned by api, so leaving the page clears it)
      function thump() {
        UI.btn.classList.remove('fx-shock-thump');
        void UI.btn.offsetWidth;
        UI.btn.classList.add('fx-shock-thump');
        api.timeout(function () { UI.btn.classList.remove('fx-shock-thump'); }, 320);
      }

      /* ---------- game flow ---------- */
      function setPaused(v) {
        G.paused = !!v;
        UI.pause.hidden = !v;
      }
      function resolveVF() {
        cur.resolved = true;
        cur.len = G.wr - cur.start;     // the rhythm returns from the next sample
        G.vfDone++;
        if (G.vfDone >= TOTAL_VF) { G.phase = 'wrap'; G.endAt = G.clock + 1.8; }
      }
      // the window closed without a shock: a miss is counted once, but the rhythm does not go away
      function missVF() {
        cur.missed = true;
        G.missed++;
        G.streak = 0;
        face('🫠');
        G.flashCol = '#8a96a3'; G.flashT = 0.25;
        if (!reduced) burst(W / 2, H * 0.55, 14, DUST);
        sadTrombone();
        popText('💤 פספוס', '#c3cbd3', 1.2, H * 0.4);
        say(pick(MISS_TAGS), '', pick(MISS_MID), 2.4, 'bad');
      }
      function fire() {
        if (G.phase === 'intro') { say('', '', pick(EARLY), 1.2, 'intro'); return; }
        if (G.phase !== 'play' || G.paused) return;
        if (G.clock - G.lastFire < 0.25) return;      // one press = one shock (also guards key+click duplicates)
        G.lastFire = G.clock;
        thump();
        if (cur && cur.kind === 'vf' && !cur.resolved) {
          const sec = G.clock - cur.vfOnset;
          const pts = Math.max(10, Math.round(100 - 30 * sec));   // a late shock still works, it just scores less
          G.score += pts;
          G.reactions.push(sec);
          G.streak = sec < 1.5 ? G.streak + 1 : 1;
          if (G.streak > G.bestStreak) G.bestStreak = G.streak;
          resolveVF();
          G.flashCol = '#fff'; G.flashT = 0.35;
          G.shakeT = 0.5;
          G.shakeAmp = reduced ? 0 : 7;
          G.ringT = 0.6; G.ringX = W / 2; G.ringY = H * 0.6;
          popText('+' + pts, '#ffd166', 1.1, H * 0.3);
          if (!reduced) burst(W / 2, H * 0.6, 34);
          zap();
          face(sec < 1 ? '😎' : '😅');
          const streakTxt = G.streak >= 2 ? ' · ' + pick(STREAK_LINES) : '';
          const tag = sec < 0.5 && api.love(0.3) ? 'לי אור, את מהירה מהמוניטור 💛' : pick(OK_TAGS);
          say(tag + streakTxt, '**' + sec.toFixed(2) + '** שנ׳ ⚡', rateLine(sec) + ' · +' + pts, 2.6);
        } else {
          G.wrong++;
          G.score -= 50;
          G.streak = 0;
          G.shakeT = 0.35;
          G.shakeAmp = reduced ? 0 : 3;
          G.flashCol = '#ff5470'; G.flashT = 0.25;
          if (!reduced) burst(W / 2, H * 0.6, 12, ['#ff5470', '#ffffff']);
          popText('−50', '#ff5470', 1, H * 0.35);
          buzz();
          face('😬');
          const line = cur && cur.key === 'artifact' ? pick(WRONG_ART)
            : cur && cur.key === 'nsr' && rng.chance(0.5) ? pick(WRONG_NSR) : pick(WRONG_LINES);
          say('שוק שגוי ✖', '−50', line, 2.6, 'bad');
        }
      }

      function startGame() {
        if (G.phase !== 'start' && G.phase !== 'end') return;
        G.phase = 'intro';
        G.clock = 0; G.introIdx = 0; G.intro = pick(INTROS); G.wr = 0;
        G.queue = []; G.vfSpawned = 0; G.vfDone = 0; G.score = 0; G.wrong = 0; G.missed = 0; G.reactions = [];
        G.streak = 0; G.bestStreak = 0;
        G.lastFire = -1; G.flashT = 0; G.shakeT = 0; G.msgUntil = 0; G.alarmT = 0; G.endAt = 0; G.paused = false;
        G.ringT = 0; G.popT = 0; G.catT = 0;
        cur = null;
        sparks.length = 0;
        ybuf.fill(NaN);
        UI.bezel.style.transform = '';
        UI.flash.style.opacity = '0';
        UI.start.hidden = true;
        UI.end.hidden = true;
        UI.bezel.hidden = false;
        UI.bezel.classList.remove('fx-shock-dim');
        UI.hud.hidden = false; UI.msg.hidden = false; UI.btn.hidden = false;
        setPaused(false);
        face('🤠');
        say('', '', '', 0);
        syncUI();
      }

      function finish() {
        G.phase = 'end';
        const total = G.score, prev = api.best();
        const beat = total > 0 && total > prev;
        if (total > 0) api.setBest(total);      // a negative score must never become the record
        const avg = G.reactions.length ? (G.reactions.reduce((a, b) => a + b, 0) / G.reactions.length).toFixed(2) + ' שנ׳' : '—';
        U.clear(UI.stats);
        [['נקודות', api.num(total)], ['שיא', api.num(api.best())], ['זמן תגובה ממוצע', avg],
          ['רצף שיא', String(G.bestStreak)], ['שוקים שגויים', String(G.wrong)], ['פספוסים', String(G.missed)]].forEach(function (s) {
          UI.stats.appendChild(h('div.fx-shock-stat', null, s[0], h('b', null, s[1])));
        });
        const rank = RANKS.find(r => total >= r[0]);
        UI.rank.textContent = pick(rank[1]);
        UI.rank.classList.remove('fx-shock-pop');
        void UI.rank.offsetWidth;
        UI.rank.classList.add('fx-shock-pop');
        UI.verdict.textContent = G.wrong
          ? 'שוקים שגויים: ' + G.wrong + ' – נרשמו בדו״ח המשמרת ✍️'
          : pick(['בלי שוק שגוי אחד! 🧼', 'אפס שוקים שגויים. הכפות גאות בך 🧤']);
        UI.newBest.hidden = !beat;
        if (beat) {
          api.confetti(null, 26);
          fanfare();
          api.timeout(function () { if (G.phase === 'end') api.confetti(null, 14); }, 700);
        }
        UI.bezel.hidden = true; UI.hud.hidden = true; UI.msg.hidden = true; UI.btn.hidden = true;
        UI.end.hidden = false;
        UI.bestLine.textContent = bestText();
      }
      function bestText() {
        const b = api.best();
        return b ? '🏆 שיא: ' + api.num(b) : 'עוד אין שיא – הזמן לקחת את הכפות ✋';
      }

      /* ---------- main loop (api.raf: stopped automatically on leave) ---------- */
      api.raf(function (dt) {
        G.ticks++;
        if (G.phase === 'end') return;
        if (G.paused) { draw(); return; }
        G.clock += dt;
        if (G.phase === 'intro') {
          while (G.introIdx < G.intro.length && G.clock >= G.intro[G.introIdx][0]) {
            say('', '', G.intro[G.introIdx][1], 99, 'intro');
            G.introIdx++;
          }
          if (G.clock >= GO_AT) { G.phase = 'play'; say('', 'עכשיו! ⚡', '', 1); }
        }
        if (G.phase === 'play' || G.phase === 'wrap') {
          if (cur && cur.kind === 'vf' && !cur.resolved) {
            if (!cur.missed && G.clock - cur.vfOnset >= cur.limit) missVF();
            G.alarmT -= dt;
            if (G.alarmT <= 0 && G.phase === 'play' && !cur.missed) { alarm(); G.alarmT = 1; }   // alarm only while the shock window is open
          }
          if (G.endAt && G.clock >= G.endAt) { finish(); return; }
        }
        pump(Math.floor(G.clock * SR));
        if (G.msgUntil && G.clock >= G.msgUntil) say('', '', pick(IDLE), 0);
        effects(dt);
        syncUI();
        draw();
      });

      /* ---------- input ---------- */
      UI.startBtn.addEventListener('click', startGame);
      UI.again.addEventListener('click', startGame);
      // mouse/touch/pen fire on pointerdown; the click that follows is ignored. Keyboard activation (Space/Enter)
      // is already handled by the keydown listener, so a click shortly after a key press is ignored too
      // (otherwise a held Space would fire a second, wrong shock on keyup).
      let keyStamp = -1e9;
      UI.btn.addEventListener('pointerdown', function (e) { if (e.button === 0) fire(); });
      UI.btn.addEventListener('click', function (e) {
        if (e.detail === 0 && performance.now() - keyStamp > 600) fire();   // assistive tech click, no key involved
      });
      UI.pause.addEventListener('pointerdown', function () { setPaused(false); });

      api.on(window, 'resize', relayout);
      api.on(document, 'visibilitychange', function () {
        if (document.hidden && (G.phase === 'intro' || G.phase === 'play' || G.phase === 'wrap')) setPaused(true);
      });
      api.on(document, 'keydown', function (e) {
        const k = e.key || '';
        const sp = k === ' ' || k === 'Spacebar' || e.code === 'Space';
        const en = k === 'Enter';
        const arrow = k.indexOf('Arrow') === 0;
        if (!sp && !en && !arrow) return;
        const t = e.target;
        const inside = stage.contains(t) || t === document.body || t === document.documentElement;
        if (!inside) return;
        if (sp || en) keyStamp = performance.now();
        if (G.phase === 'start' || G.phase === 'end') {
          if (sp || en) { e.preventDefault(); startGame(); }
          return;
        }
        if (G.phase === 'intro' || G.phase === 'play' || G.phase === 'wrap') {
          if (sp || arrow) e.preventDefault();          // no page scrolling while the duel runs
          if (!(sp || en)) return;
          if (G.paused) { setPaused(false); return; }
          if (e.repeat) return;
          e.preventDefault();
          fire();
        }
      });

      /* ---------- start ---------- */
      relayout();
      UI.bezel.classList.add('fx-shock-dim');
      UI.bestLine.textContent = bestText();

      // leaving mid-duel keeps the points already earned as a record
      api.onLeave(function () { if ((G.phase === 'intro' || G.phase === 'play' || G.phase === 'wrap') && G.score > 0) api.setBest(G.score); });

      stage._game = {
        state: G,
        forceVF: function () {
          G.queue.unshift({ kind: 'vf', seed: rng.int(1, 1e6) });
          G.vfSpawned++;
          if (cur && cur.kind === 'normal') cur.len = G.wr - cur.start;
        },
        shock: fire,
        start: startGame,
      };
    },
  });
})();
