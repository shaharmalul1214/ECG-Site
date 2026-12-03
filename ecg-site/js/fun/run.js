/* 🏃‍♀️ ריצת דופק — an endless runner on a bedside monitor (genre only; original art and rules).
   Game id: run. The trace is the ground; QRS spikes are the obstacles; the pace is the heart rate.
   Medical statements (all from the course transcripts, cited inline below):
   - sinus tachycardia: regular rhythm, rate above 100                 // src: ecg2-atrial:p006
   - atrial fibrillation: irregular R-R                                // src: ecg2-atrial:p033
   - PVC: early, wide QRS                                              // src: ecg3-ventricular:p003
   - VF: no identifiable QRS complexes                                 // src: ecg3-ventricular:p022
   - VF is treated with defibrillation                                 // src: ecg3-ventricular:p024 · ecg3-ventricular:p034 */
(function () {
  'use strict';
  const h = U.h;

  /* ---------- tuning. 1 unit = 1 css px on a 260px-tall monitor; phones scale the whole picture ---------- */
  const UH = 260;                       // logical monitor height
  const GROUND = 200;                   // the baseline (units from the top): the trace IS the ground
  const K = 2.6;                        // scroll speed = K * bpm, so neighbouring complexes stay ~156 units apart
  const GRAV = 3210, V_TAP = 578, V_DBL = 462; // tap jump ≈ 52 units high; held jump ≈ 102
  const HOLD_T = 0.3, HOLD_G = 0.5;     // holding the jump key halves gravity for up to 0.3 s
  const HALF = 11;                      // hero half-width (hit box)
  const UP = 17;                        // heart centre above the feet
  const NORMAL_H = 36, PVC_H = 80, BUMP_H = 22;
  const MIN_RR = 0.44, MIN_RR_AF = 0.5; // minimum time between complexes, so there is always a clean jump
  const PVC_COUPLING = 0.6;             // a PVC arrives 0.6 s after the previous complex (early)
  const STAGE_LEN = { calm: 16, tachy: 14, fast: 10, afib: 12 };
  const NEXT = { calm: 'tachy', tachy: 'fast', fast: 'afib', afib: 'vf' };
  const STAGE_LABEL = { calm: 'סינוס', tachy: 'טכיקרדיה', fast: 'סינוס מהיר', afib: 'פרפור עליות', vf: 'פרפור חדרים' };

  /* ---------- words (several variants each, picked at random) ---------- */
  const OVER_LINES = [
    'מעדת על גל R 🙃',
    'ה-PVC הזה הגיע מוקדם מדי. כמו תמיד.', // src: ecg3-ventricular:p003
    'המטופל בסדר גמור, זה רק משחק 😅',
    'הקפה נגמר באמצע המשחק. עצוב, אבל אמיתי ☕',
    'הפעמון מחדר 3 צלצל בדיוק באמצע הקפיצה 🔔',
    'הסיכום בכתב יד נשאר ריק. נסי שוב 📝',
    'הקפיצה הייתה מושלמת, הנחיתה פחות 🤸‍♀️',
    'האחות הראשית הרימה גבה. את לא יודעת למה 👀',
    'שלוש משמרות לילה ברצף, והרגליים כבר לא רוצות לרוץ 😴',
    'טעית בתזמון, הקומפלקס ידע את זה לפני 😬',
    'שכחת לנשום בין הקומפלקסים. זה קורה 💨',
    'ההפסקה לקפה נשארה בהבטחה בלבד ☕🙃',
    'הטופס של כניסת המשמרת נשאר חצי מלא 📋',
    'הרגל השמאלית החליטה להתחרות בימין. הפסדת 🦵',
    'ההנחיות עברו על הטלפון, הקפיצה עברה על הקומפלקס 📱',
    'המחשבה הייתה "אני מספיקה". הקומפלקס חשב אחרת 🙃',
  ];
  const OVER_NORMAL = [ // a regular complex caught the hero: nothing medical here, just timing
    'מעדת על גל R 🙃', 'הקפיצה הייתה מושלמת, הנחיתה פחות 🤸‍♀️',
    'הקומפלקס ידע את זה לפני שאת ידעת 😬', 'הלב קפץ. את לא. קורה לכולם, בעיקר בלילה 🌙',
    'הקפיצה נשארה בחוץ, ואת נשארת בפנים 🙃', 'שכחת לנשום בין הקומפלקסים. זה קורה 💨',
    'הקומפלקס ניצח בנקודה הזאת. זה רק האגו 😅',
  ];
  const OVER_PVC = [ // src: ecg3-ventricular:p003
    'ה-PVC הגיע מוקדם מדי. כמו תמיד.',
    'PVC הגיע לפני התור שלו, בדיוק כמו המעלית בשבע בבוקר 🛗',
    'PVC רחב ומוקדם. אף אחד לא הזמין אותו, והוא הגיע בכל זאת 🙃',
  ];
  const NEAR_LINES = ['כמעט! 😮‍💨', 'בול על הגבול! 🫣', 'ווהו, בקושי! 😳', 'נגעת באוויר 😮‍💨', 'הנעל כמעט נדבקה לקומפלקס 👟'];
  const START_TIPS = [
    '☕ קפה = +5 · 💌 נדיר · ⚡ הרטט לא מחכה',
    '☕ קפה במכונה · 💌 לפעמים מגיע פתק · ⚡ בזמן',
    '⚡ הרטט לא מחכה · ☕ קפה במכונה · 💌 נדיר',
  ];
  const PAUSE_LINES = ['הלב מחכה בסבלנות 💚', 'הקפה מחכה במכונה. הלב מחכה כאן 🫖', 'הפסקה קצרה, כמו בין שתי תורניות 🛋️'];
  const MILE = {
    10: ['10! חימום הושלם 🔥', '10! קצב המחלקה כבר מוכר 🎶'],
    20: ['20! הכפתורים בידיים שלך 🙌', '20! זה תרגול, לא מזל 🌙'],
    30: ['30! המשמרת נראית קלה יותר 💚', '30! המוניטור מתרגש ממך 📈'],
    40: ['40! המכונה מתרשמת ☕✨'],
    50: ['50! את רצה כמו מי שלא תישן עד הבוקר 🌙', '50! סיכום בכתב יד: מצוין ✍️'],
  };
  const MILE_GEN = ['{n}! ממשיכה כאילו זה שום דבר 💪', '{n}! בשביל זה יש קפה ☕'];
  const ZAP_MISS = ['פספסת את השוק! ⚡', 'פספסת את השוק! ⚡ הרטט לא מחכה לאף אחד']; // src: ecg3-ventricular:p024
  const VERDICTS = [
    [10, ['חימום טוב לפני משמרת 🔥', 'עוד לא הגעת לקפה השלישי, אבל הלכת בכיוון 🙂']],
    [25, ['משמרת לילה רגילה, בדיוק 🌙', 'הכל כמו שצריך, כולל ההפסקה שלא הייתה ☕']],
    [50, ['את רצה כמו מי שמחפשת את הטופס האחרון 📋', 'מישהי שיודעת איפה הקפה של המחלקה 🗺️']],
    [90, ['המוניטור מתרגש ממך 💚', 'האחות הראשית מרימה גבה בהערכה, וזה נדיר 👀']],
    [Infinity, ['תואר כבוד במחלקה: הלב שלך 🎓', 'רשמית: הלב הזה מגיע לסיכום בכתב יד מעולה ✍️']],
  ];
  const SAY = {
    calm: ['סינוס רגוע 😌', 'קצב מנומס ומסודר 😌'],
    tachy: ['טכיקרדיה! 🏃‍♀️💨', 'מעל 100! הקצב לקח אספרסו 🏃‍♀️💨'], // src: ecg2-atrial:p006
    fast: ['הקצב רץ לפני המשמרת 🏃‍♀️', 'הקצב מהיר והמשמרת עוד ארוכה 🌙', 'רצה מהר, הפתק עוד לא נכתב 📝'],
    afib: ['פרפור עליות 🌀 הקצב כבר לא עושה תורות', 'לא סדיר! 🌀 הקומפלקסים לא מתאמים שעון'], // src: ecg2-atrial:p033
    vf: ['פרפור חדרים! 😵‍💫 מחפשים את השוק ⚡', 'אין QRS ברור! 😵‍💫 קוראים לשוק ⚡'], // src: ecg3-ventricular:p022 · ecg3-ventricular:p024
    shock: ['שוק! ⚡ שורה חדשה במוניטור 📈', 'זאפ! ⚡ הבאנו את השוק, עכשיו בשקט 🙂', 'שוק! ⚡ מחכים לראות מה המוניטור מציג 👀'], // src: ecg3-ventricular:p024
    zap: ['השוק מוכן! תפסי אותו ⚡', 'השוק זמין, קפצי! ⚡'], // src: ecg3-ventricular:p024
    record: ['שיא אישי בדרך! 🏆 את עוברת את עצמך', '🏆 עוברת את השיא! הלב מחייך'],
    pvc: ['ה-PVC הגיע מוקדם מדי. כמו תמיד.', 'PVC! 🙃 רחב, מוקדם ומתנשא'], // src: ecg3-ventricular:p003
    coffee: ['קפאין! ☕', 'קפה נכנס, הרגליים יוצאות לדרך ☕🏃‍♀️', 'הקפה של המחלקה, בגרסה שמחזיקה מעמד ☕'],
  };
  const CSS = `
.fx-run-wrap { width: 100%; max-width: 100%; direction: rtl; }
.fx-run-screen { position: relative; overflow: hidden; border-radius: 16px; background: #010806; box-shadow: 0 0 0 6px #1b2530, 0 14px 34px rgba(3, 20, 11, .35); }
.fx-run-screen::after { content: ""; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
  background: repeating-linear-gradient(to bottom, rgba(255,255,255,.035) 0 1px, transparent 1px 3px); }
.fx-run-cv { display: block; touch-action: none; cursor: pointer; user-select: none; -webkit-user-select: none; outline: none; }
.fx-run-banner { position: absolute; left: 50%; top: 40%; transform: translate(-50%, -50%) scale(.92); opacity: 0;
  transition: opacity .25s ease, transform .25s ease; direction: rtl; text-align: center; width: max-content; max-width: 90%;
  font-weight: 900; font-size: clamp(17px, 3.6vw, 26px); line-height: 1.25; color: #eafff4; text-shadow: 0 0 14px #38f59a;
  background: rgba(2, 16, 10, .62); border: 1px solid rgba(56, 245, 154, .4); padding: 6px 16px; border-radius: 999px;
  pointer-events: none; z-index: 1; }
.fx-run-banner.on { opacity: 1; transform: translate(-50%, -50%) scale(1); }
.fx-run-pause { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; direction: rtl;
  background: rgba(1, 8, 6, .62); z-index: 2; cursor: pointer; }
.fx-run-pause[hidden] { display: none; }
.fx-run-pausecard { background: #06180f; border: 1px solid rgba(56, 245, 154, .35); border-radius: 16px; padding: 14px 20px; text-align: center; color: #eafff4; }
.fx-run-pt { font-size: 1.25rem; font-weight: 800; }
.fx-run-ph { font-size: .9rem; opacity: .8; margin: 4px 0 10px; }
.fx-run-keys { font-size: .75rem; opacity: .6; margin-top: 8px; direction: ltr; }
.fx-run-panel { direction: rtl; margin-top: 12px; }
.fx-run-card { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 18px 16px; text-align: center; box-shadow: var(--shadow); }
.fx-run-big { font-size: 3.4rem; line-height: 1.05; }
.fx-run-card h3 { margin: 6px 0 4px; font-size: 1.35rem; }
.fx-run-card p { margin: 6px auto; max-width: 52ch; color: var(--ink-2); line-height: 1.5; }
.fx-run-tip { font-size: .92rem; color: var(--muted) !important; }
.fx-run-start { font-size: 1.15rem; padding: 12px 28px; margin-top: 6px; }
.fx-run-best { margin-top: 10px; font-weight: 700; color: #92400e; }
.fx-run-help { font-size: .82rem; color: var(--muted); margin-top: 8px; }
.fx-run-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
  background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 10px 14px; }
.fx-run-bar .fx-run-help { margin: 0; }
.fx-run-score { color: var(--primary); font-size: 1.3rem; }
.fx-run-over-line { font-weight: 800; font-size: 1.1rem; color: var(--ink) !important; }
.fx-run-stats { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin: 10px 0; }
.fx-run-stat { background: var(--bg); border-radius: 12px; padding: 8px 16px; min-width: 110px; color: var(--muted); font-weight: 700; }
.fx-run-stat b { display: block; font-size: 1.5rem; color: var(--ink); }
.fx-run-new { display: inline-block; background: var(--amber-soft); color: #92400e; padding: 4px 14px; border-radius: 999px; font-weight: 800; margin: 4px 0; }
.fx-run-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 12px; }
@media (max-width: 420px) { .fx-run-big { font-size: 2.8rem; } .fx-run-card { padding: 14px 10px; } }
`;

  FUN.register({
    id: 'run', icon: '🏃‍♀️', title: 'ריצת דופק', order: 2,
    like: 'בסגנון משחקי ריצה אינסופיים',
    tagline: 'לב קטן רץ על המוניטור וקופץ מעל קומפלקסים. כמה פעימות תשרדי?',
    mount: function (stage, api) {
      FUN.css('run', CSS);
      const rng = api.rng;
      const pick = a => rng.pick(a);
      const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
      const shakeK = api.reducedMotion ? 0 : 1;
      const gauss = (x, s) => Math.exp(-(x * x) / (2 * s * s));

      const G = {
        state: 'start', t: 0, frames: 0, stage: 'calm', stageT: 0, bpm: 70, score: 0, best: api.best(), beaten: false,
        D: 0, lastX: 0, speed: K * 70, objs: [], items: [], parts: [], pops: [],
        h: 0, vy: 0, grounded: true, jumpDown: false, holdT: 0, dbl: false, sq: 0, run: 0,
        pendingExtra: 0, coffeeAt: 7, coffeeOn: false, loveRun: false, loveSpawned: false, invulUntil: 0,
        zapSpawned: false, pvcSaid: false, burstT: 0, dying: 0, deathLine: '', shake: 0,
        bannerOff: 0, overAt: 0, nextMile: 10, recSaid: false, wow: 0, flash: 0,
        W: 340, H: 200, S: 1, Wu: 340, heroX: 60, dpr: 1, ctx: null, bg: null, scoreEl: null,
      };
      stage._game = G;

      /* ---------- DOM ---------- */
      const host = h('div.fx-run-wrap');
      const screen = h('div.fx-run-screen', { dir: 'ltr' });
      const cv = h('canvas.fx-run-cv', { role: 'img', 'aria-label': 'מוניטור: הלב רץ. רווח, חץ למעלה או הקשה לקפיצה' });
      const banner = h('div.fx-run-banner', { role: 'status', 'aria-live': 'polite' });
      const pauseLayer = h('div.fx-run-pause', { hidden: true, onclick: resume },
        h('div.fx-run-pausecard', null,
          h('div.fx-run-pt', null, 'הפסקה ⏸️'),
          h('div.fx-run-ph', null, pick(PAUSE_LINES)),
          h('button.btn.primary', { onclick: function (e) { e.stopPropagation(); resume(); } }, 'המשך ▶'),
          h('div.fx-run-keys', null, 'P / Esc')));
      const panel = h('div.fx-run-panel');
      screen.appendChild(cv); screen.appendChild(banner); screen.appendChild(pauseLayer);
      host.appendChild(screen); host.appendChild(panel);
      stage.appendChild(host);

      /* ---------- layout (re-run on resize) ---------- */
      function layout() {
        const W = Math.max(200, Math.floor(host.clientWidth || 340));
        const H = W < 600 ? 200 : 260;
        G.W = W; G.H = H; G.S = H / UH; G.Wu = W / G.S; G.heroX = Math.round(G.Wu * 0.18);
        G.ctx = api.fit(cv, W, H);
        G.dpr = cv.width / W;
        makeBg();
      }
      function makeBg() {
        const bg = document.createElement('canvas');
        bg.width = Math.round(G.W * G.dpr); bg.height = Math.round(G.H * G.dpr);
        const g = bg.getContext('2d'), f = G.dpr * G.S;
        g.setTransform(f, 0, 0, f, 0, 0);
        const grad = g.createRadialGradient(G.Wu / 2, UH / 2, 10, G.Wu / 2, UH / 2, G.Wu * 0.7);
        grad.addColorStop(0, '#0c2e1d'); grad.addColorStop(1, '#010a06');
        g.fillStyle = grad; g.fillRect(0, 0, G.Wu, UH);
        g.beginPath();
        for (let x = 0; x <= G.Wu; x += 10) { g.moveTo(x, 0); g.lineTo(x, UH); }
        for (let y = 0; y <= UH; y += 10) { g.moveTo(0, y); g.lineTo(G.Wu, y); }
        g.strokeStyle = 'rgba(56,245,154,0.07)'; g.lineWidth = 1; g.stroke();
        g.beginPath();
        for (let x = 0; x <= G.Wu; x += 50) { g.moveTo(x, 0); g.lineTo(x, UH); }
        for (let y = 0; y <= UH; y += 50) { g.moveTo(0, y); g.lineTo(G.Wu, y); }
        g.strokeStyle = 'rgba(56,245,154,0.15)'; g.lineWidth = 1; g.stroke();
        G.bg = bg;
      }
      layout();
      api.on(window, 'resize', layout);

      /* ---------- helpers ---------- */
      function say(text, secs) {
        banner.textContent = text;
        banner.classList.remove('on'); void banner.offsetWidth; banner.classList.add('on');
        G.bannerOff = G.t + (secs || 2.2);
      }
      function setScore(n) { G.score = n; if (G.scoreEl) G.scoreEl.textContent = String(n); }
      function pop(text, x, y, c) { if (G.pops.length < 12) G.pops.push({ text, x, y, life: 1.2, c: c || '#ffffff' }); }
      function burst(x, y, n, colors, sp) {
        n = api.reducedMotion ? Math.ceil(n / 3) : n;
        for (let i = 0; i < n && G.parts.length < 90; i++) {
          const a = rng.range(0, 6.283), v = rng.range(0.3, 1) * sp;
          G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - sp * 0.4, life: rng.range(0.5, 0.9), s: rng.range(2, 4.5), c: pick(colors) });
        }
      }
      const HEARTS = ['#ff4d6d', '#ff8fab', '#ffd166', '#7dd3fc'];

      /* ---------- the trace: beat shapes ---------- */
      // height above the baseline of one beat at horizontal offset dx (units)
      function beatY(o, dx, noR) {
        if (o.k === 0) return 6 * gauss(dx + 20, 3.2) - 5 * gauss(dx + 3.5, 1) + (noR ? 0 : NORMAL_H * gauss(dx, 1.6)) - 8 * gauss(dx - 3.5, 1.2) + 12 * gauss(dx - 22, 6);
        if (o.k === 1) return (noR ? 0 : PVC_H * gauss(dx, 5.5)) - 38 * gauss(dx - 9, 4) - 22 * gauss(dx - 24, 9);
        return BUMP_H * Math.max(0, 1 - Math.abs(dx) / 8);
      }
      // only the spike itself can hit the hero (P and T are harmless decoration)
      function spikeH(o, dx) {
        if (o.k === 0) return NORMAL_H * gauss(dx, 1.6);
        if (o.k === 1) return PVC_H * gauss(dx, 5.5);
        return BUMP_H * Math.max(0, 1 - Math.abs(dx) / 8);
      }

      /* ---------- world generation ---------- */
      function targetBpm() {
        const b = Math.min(16, G.score * 0.3), s = G.stageT;
        switch (G.stage) {
          case 'calm': return s < 10 ? 70 + b * 0.2 : 70 + 22 * clamp((s - 10) / 4, 0, 1) + b;
          case 'tachy': return 106 + 12 * clamp(s / 8, 0, 1) + b * 0.4; // src: ecg2-atrial:p006
          case 'fast': return Math.min(124, 118 + b * 0.3);
          case 'afib': return 98 + b * 0.3;
          case 'vf': return 96;
          default: return G.bpm;
        }
      }
      function genBeats() {
        const v = K * G.bpm * (G.burstT > 0 ? 1.25 : 1);
        if (G.lastX < G.D + G.Wu * 0.95) G.lastX = G.D + G.Wu * 0.95;
        const end = G.D + G.Wu + 240;
        for (let guard = 0; G.lastX < end && guard < 24; guard++) {
          if (G.stage === 'vf') {
            G.lastX += rng.range(0.55, 0.8) * v;
            G.objs.push({ x: G.lastX, k: 2, done: false });
            continue;
          }
          let rr = 60 / G.bpm;
          if (G.stage === 'afib') rr = clamp(rr * rng.range(0.78, 1.22), 0.5, 1.1);
          rr = Math.max(rr, G.stage === 'afib' ? MIN_RR_AF : MIN_RR);
          const extra = G.pendingExtra; G.pendingExtra = 0;
          let gap = extra || rr, kind = 0;
          if (!extra && G.stage === 'calm' && G.score >= 6 && rr >= 0.7 && rng.chance(0.16)) {
            kind = 1; gap = PVC_COUPLING;
            G.pendingExtra = 2 * rr - PVC_COUPLING; // the next normal complex keeps its old schedule
          }
          const prev = G.lastX, x = prev + gap * v;
          G.objs.push({ x, k: kind, done: false });
          if (kind === 0) {
            if (!G.coffeeOn && G.t >= G.coffeeAt && G.score >= 2) {
              G.items.push({ k: 'coffee', x: (prev + x) / 2, y: 58, done: false });
              G.coffeeOn = true; G.coffeeAt = G.t + rng.range(10, 14);
            } else if (G.loveRun && !G.loveSpawned && G.score >= 16 && (G.stage === 'calm' || G.stage === 'tachy')) {
              G.items.push({ k: 'love', x: (prev + x) / 2, y: 70, done: false });
              G.loveSpawned = true;
            }
          }
          G.lastX = x;
        }
      }
      function spawnZap() {
        G.zapSpawned = true;
        const sx = Math.min(G.Wu - 30, G.heroX + 1.6 * K * G.bpm);
        G.items.push({ k: 'zap', x: G.D + sx, y: 80, done: false });
        say(pick(SAY.zap), 1.6);
      }
      // drop everything still ahead of the hero: used before the VF stage
      function trimAhead() {
        G.objs = G.objs.filter(o => o.x - G.D < G.Wu + 2);
        G.items = G.items.filter(it => it.x - G.D < G.Wu + 2);
        G.lastX = G.D + G.Wu * 0.95;
      }
      function enterStage(name, key) {
        G.stage = name; G.stageT = 0; G.pendingExtra = 0;
        if (name === 'vf') trimAhead();
        if (name === 'vf') G.zapSpawned = false;
        const k = key || name;
        if (SAY[k]) say(pick(SAY[k]), name === 'vf' ? 2.6 : 2.2);
      }

      /* ---------- hero ---------- */
      function pressJump() {
        if (G.state !== 'play' || G.jumpDown) return;
        G.jumpDown = true;
        if (G.grounded) {
          G.vy = V_TAP; G.grounded = false; G.holdT = 0; G.dbl = false; G.sq = 1;
          api.sound.beep(rng.range(200, 250), 150, { type: 'triangle', slide: 520, vol: 0.08 }); // boing, never the same twice
          burst(G.heroX, GROUND, 5, ['#9fb8ab'], 50);
        } else if (!G.dbl) {
          G.vy = V_DBL; G.dbl = true; G.sq = 1;
          api.sound.beep(360, 110, { type: 'triangle', slide: 700, vol: 0.06 });
        }
      }
      function releaseJump() { G.jumpDown = false; }
      function stepHero(dt) {
        if (G.grounded) G.run += dt * G.speed * 0.09;
        else {
          let g = GRAV;
          if (G.jumpDown && !G.dbl && G.holdT < HOLD_T && G.vy > 0) { g = GRAV * HOLD_G; G.holdT += dt; }
          G.vy -= g * dt; G.h += G.vy * dt;
          if (G.h <= 0) { G.h = 0; G.vy = 0; G.grounded = true; G.sq = -1; burst(G.heroX, GROUND, 4, ['#9fb8ab'], 40); }
        }
        if (G.sq > 0) G.sq = Math.max(0, G.sq - dt * 5);
        else if (G.sq < 0) G.sq = Math.min(0, G.sq + dt * 4);
      }

      /* ---------- collisions and scoring ---------- */
      function hit(line) {
        if (G.state !== 'play' || G.dying > 0) return;
        G.dying = 0.8; G.deathLine = line || pick(OVER_LINES); G.shake = 0.5 * shakeK; G.flash = 0.45;
        burst(G.heroX, GROUND - G.h - UP, 14, ['#ff4d6d', '#ffd166', '#ffffff'], 160);
        api.sound.beep(170, 140, { type: 'square', slide: 90, vol: 0.05 });
      }
      function passComplex(o) {
        setScore(G.score + 1);
        api.sound.beep(860 + rng.range(0, 80), 34, { type: 'sine', vol: 0.03 }); // monitor beep
        burst(o.x - G.D, GROUND - (o.k === 1 ? PVC_H : NORMAL_H) - 4, 3, ['#38f59a', '#d9ffe9'], 55);
        if (o.k === 1) {
          pop('PVC 🙃', G.heroX + 14, GROUND - PVC_H - 6, '#ffb74d');
          if (!G.pvcSaid) { G.pvcSaid = true; say(pick(SAY.pvc), 2.4); }
        }
      }
      function collectItem(it) {
        const hy = GROUND - G.h - UP;
        if (it.k === 'coffee') {
          setScore(G.score + 5); G.burstT = 1.6; G.coffeeOn = false;
          pop('+5 ☕', G.heroX, hy - 22, '#ffd166');
          burst(G.heroX, hy, 10, ['#ffd166', '#c97b3a', '#ffffff'], 120);
          say(pick(SAY.coffee), 1.4);
          api.sound.seq([[660, 70], [990, 110]], { type: 'sine', vol: 0.06 });
        } else if (it.k === 'love') {
          G.invulUntil = G.t + 5;
          burst(G.heroX, hy, 14, HEARTS, 150);
          api.toast('💌 הגיעה הודעה מ־שחר – 5 שניות של לב בלתי שביר', 4200);
          api.sound.seq([[523, 110], [659, 110], [784, 200]], { type: 'sine', vol: 0.07 });
        } else { // zap: the shock
          setScore(G.score + 25);
          G.objs = G.objs.filter(o => o.k !== 2);
          burst(G.heroX, hy, 18, ['#ffe066', '#ffffff', '#38f59a'], 180);
          pop('+25 ⚡', G.heroX, hy - 26, '#ffe066');
          enterStage('calm', 'shock');
          api.sound.seq([[1400, 40], [900, 60], [1800, 120]], { type: 'sawtooth', vol: 0.05 });
          api.confetti(['⚡', '💚', '✨'], 18);
        }
      }
      // a close call: the hero clears a spike by a hair. Little shake, a pop, and a wide-eyed face
      function nearMiss() {
        G.wow = 0.35; G.shake = Math.max(G.shake, 0.12 * shakeK);
        pop(pick(NEAR_LINES), G.heroX + 16, GROUND - G.h - 40, '#ffe066');
        burst(G.heroX + 10, GROUND - G.h, 4, ['#ffe066', '#ffffff'], 70);
        api.sound.beep(1180, 60, { type: 'sine', vol: 0.04 });
      }
      // every 10 points the monitor cheers (score can jump by 5 or 25, so one check per frame is enough)
      function checkMile() {
        if (G.score < G.nextMile) return;
        const n = Math.floor(G.score / 10) * 10; G.nextMile = n + 10;
        const lines = MILE[n];
        say(lines ? pick(lines) : pick(MILE_GEN).replace('{n}', String(n)), 2.4);
        burst(G.heroX, GROUND - G.h - UP, 12, HEARTS, 150);
        api.sound.seq([[784, 90], [988, 90], [1175, 160]], { type: 'triangle', vol: 0.06 });
      }
      // first time this run passes the saved best: one celebration, not a banner per point
      function checkRecord() {
        if (G.recSaid || !(G.best > 0) || G.score <= G.best) return;
        G.recSaid = true;
        say(pick(SAY.record), 2.6);
        burst(G.heroX, GROUND - G.h - UP, 16, ['#ffe066', '#38f59a', '#ffffff'], 170);
        api.sound.seq([[660, 80], [880, 80], [1320, 200]], { type: 'square', vol: 0.04 });
      }
      function collide() {
        const hx = G.heroX, hb = G.h, D = G.D, live = G.dying <= 0;
        const invul = G.t < G.invulUntil;
        for (const o of G.objs) {
          if (o.done) continue;
          const sx = o.x - D;
          if (sx < hx - 14) { o.done = true; if (o.k !== 2) passComplex(o); continue; }
          if (live && !invul && sx < hx + 30) {
            let top = 0;
            for (let k = -HALF; k <= HALF; k += 3.7) { const v = spikeH(o, hx + k - sx); if (v > top) top = v; }
            if (top > hb + 2) { hit(pick(o.k === 1 ? OVER_PVC : OVER_NORMAL)); break; }
            if (G.h > 3 && !o.near && top > hb - 7) { o.near = true; nearMiss(); }
          }
        }
        for (let i = G.items.length - 1; i >= 0; i--) {
          const it = G.items[i], sx = it.x - D;
          if (sx < hx - 40) {
            G.items.splice(i, 1);
            if (it.k === 'coffee') G.coffeeOn = false;
            if (it.k === 'zap') hit(pick(ZAP_MISS));
            continue;
          }
          if (live && Math.abs(sx - hx) < HALF + 13 && Math.abs(hb + UP - it.y) < 27) {
            G.items.splice(i, 1); collectItem(it);
          }
        }
      }
      function prune() {
        while (G.objs.length && G.objs[0].x - G.D < -120) G.objs.shift();
      }
      function stepFx(dt) {
        for (let i = G.pops.length - 1; i >= 0; i--) { const p = G.pops[i]; p.life -= dt; p.y -= 26 * dt; if (p.life <= 0) G.pops.splice(i, 1); }
        for (let i = G.parts.length - 1; i >= 0; i--) {
          const p = G.parts[i]; p.life -= dt; p.vy += 420 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.life <= 0) G.parts.splice(i, 1);
        }
        if (G.shake > 0) G.shake = Math.max(0, G.shake - dt);
        if (G.wow > 0) G.wow -= dt;
        if (G.flash > 0) G.flash = Math.max(0, G.flash - dt * 1.6);
      }

      /* ---------- simulation steps ---------- */
      function stepPlay(dt) {
        G.t += dt; G.stageT += dt;
        if (G.stage !== 'vf' && STAGE_LEN[G.stage] && G.stageT >= STAGE_LEN[G.stage]) enterStage(NEXT[G.stage]);
        if (G.stage === 'vf' && !G.zapSpawned && G.stageT >= 1.0) spawnZap();
        const tgt = targetBpm();
        if (tgt != null) G.bpm += (tgt - G.bpm) * Math.min(1, dt * 1.4);
        if (G.burstT > 0) G.burstT -= dt;
        const dying = G.dying > 0;
        G.speed = K * G.bpm * (G.burstT > 0 ? 1.25 : 1);
        G.D += G.speed * (dying ? G.dying / 0.8 : 1) * dt;
        if (dying) { G.dying -= dt; if (G.dying <= 0) { G.dying = 0; endGame(); return; } }
        stepHero(dt);
        if (!dying) genBeats();
        collide();
        checkRecord();
        checkMile();
        prune();
      }
      function stepAttract(dt) {
        G.D += K * G.bpm * dt;
        genBeats();
        prune();
      }
      function endGame() {
        G.state = 'over'; G.jumpDown = false; G.overAt = performance.now();
        banner.classList.remove('on'); G.bannerOff = 0;
        const prev = api.best();
        G.beaten = G.score > 0 && G.score > prev;
        if (G.beaten) { api.setBest(G.score); api.confetti(['🏆', '💚', '✨', '🎉'], 40); }
        G.best = api.best();
        api.sound.seq([[523, 110], [440, 110], [370, 130], [294, 240]], { type: 'triangle', vol: 0.07 });
        buildPanel();
      }

      /* ---------- run control ---------- */
      function resetWorld() {
        G.D = 0; G.objs = []; G.items = []; G.parts = []; G.pops = [];
        G.lastX = G.heroX + 200; G.pendingExtra = 0; G.coffeeOn = false; G.coffeeAt = 7;
        G.loveSpawned = false; G.zapSpawned = false; G.pvcSaid = false;
        G.stage = 'calm'; G.stageT = 0; G.bpm = 70; G.t = 0; setScore(0);
        G.h = 0; G.vy = 0; G.grounded = true; G.jumpDown = false; G.dbl = false; G.sq = 0;
        G.burstT = 0; G.dying = 0; G.invulUntil = 0; G.deathLine = ''; G.bannerOff = 0; G.beaten = false;
        G.nextMile = 10; G.recSaid = false; G.wow = 0; G.flash = 0; G.best = api.best();
        banner.classList.remove('on');
      }
      function start() {
        if (G.state === 'play' || G.state === 'pause') return;
        resetWorld();
        G.loveRun = api.love(0.25); // a rare Shachar moment, at most once per session
        G.state = 'play';
        pauseLayer.hidden = true;
        say(pick(SAY.calm), 2.2);
        api.sound.beep(523, 90, { type: 'triangle', vol: 0.05 });
        buildPanel();
      }
      function pause() {
        if (G.state !== 'play' || G.dying > 0) return;
        G.state = 'pause'; G.jumpDown = false; pauseLayer.hidden = false; buildPanel();
        pauseLayer.querySelector('.fx-run-ph').textContent = pick(PAUSE_LINES);
      }
      function resume() {
        if (G.state !== 'pause') return;
        G.state = 'play'; pauseLayer.hidden = true; buildPanel();
      }

      /* ---------- drawing ---------- */
      function drawTrace(c) {
        const D = G.D, Wu = G.Wu, love = G.t < G.invulUntil && G.state === 'play', st = G.stage;
        c.beginPath();
        let first = true;
        for (let sx = -2; sx <= Wu + 2; sx += 1.5) {
          const wx = sx + D;
          let y = GROUND;
          if (st === 'afib') y += 2.6 * Math.sin(wx * 0.07) + 1.5 * Math.sin(wx * 0.19 + 0.7);
          else if (st === 'vf') y += 7 * Math.sin(wx * 0.33) + 4 * Math.sin(wx * 0.91 + 1.7) + 3 * Math.sin(wx * 2.3);
          for (let i = 0; i < G.objs.length; i++) {
            const o = G.objs[i], dx = sx - (o.x - D);
            if (dx < -60) break;
            if (dx > 60) continue;
            y -= beatY(o, dx, love);
          }
          if (first) { c.moveTo(sx, y); first = false; } else c.lineTo(sx, y);
        }
        c.lineJoin = 'round'; c.lineCap = 'round';
        c.strokeStyle = love ? 'rgba(255,122,176,0.25)' : 'rgba(56,245,154,0.22)';
        c.lineWidth = 7; c.stroke();
        c.strokeStyle = love ? '#ff9ec4' : '#38f59a';
        c.lineWidth = 2.2; c.stroke();
        if (love) { // heart-shaped complexes while the love is on
          for (const o of G.objs) {
            if (o.k === 2) continue;
            const sx = o.x - D;
            if (sx < -20 || sx > Wu + 20) continue;
            heartPath(c, sx, GROUND - (o.k === 1 ? PVC_H : NORMAL_H) - 10, 0.75);
            c.fillStyle = '#ff7ab0'; c.fill();
          }
        }
      }
      function heartPath(c, cx, cy, k) {
        c.beginPath();
        c.moveTo(cx, cy + 6 * k);
        c.bezierCurveTo(cx - 14 * k, cy - 4 * k, cx - 8 * k, cy - 14 * k, cx, cy - 6 * k);
        c.bezierCurveTo(cx + 8 * k, cy - 14 * k, cx + 14 * k, cy - 4 * k, cx, cy + 6 * k);
        c.closePath();
      }
      function drawItems(c, now) {
        c.font = '26px "Apple Color Emoji","Segoe UI Emoji",system-ui,sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle';
        for (const it of G.items) {
          const sx = it.x - G.D;
          if (sx < -30 || sx > G.Wu + 30) continue;
          const y = it.y + Math.sin(now / 220 + it.x) * 2.5;
          if (it.k === 'zap') {
            c.beginPath(); c.arc(sx, y, 17 + Math.sin(now / 120) * 2, 0, 6.283);
            c.strokeStyle = 'rgba(255,230,80,0.65)'; c.lineWidth = 2; c.stroke();
            c.fillText('⚡', sx, y);
          } else if (it.k === 'love') c.fillText('💌', sx, y);
          else c.fillText('☕', sx, y);
        }
      }
      function drawHero(c, now) {
        const feet = GROUND - G.h, dizzy = G.state === 'over', k = 1.3, cy = -UP;
        let sx = 1, sy = 1;
        if (G.sq > 0) { sx = 1 - 0.14 * G.sq; sy = 1 + 0.2 * G.sq; }
        else if (G.sq < 0) { sx = 1 - 0.16 * G.sq; sy = 1 + 0.2 * G.sq; }
        if (G.state === 'start') sy += Math.sin(now / 300) * 0.03;
        const jx = G.burstT > 0 ? Math.sin(now * 0.09) * 1.6 : 0;
        const hurt = G.dying > 0 ? Math.sin(now * 0.6) * 2 : 0;
        c.save();
        c.translate(G.heroX + jx + hurt, feet);
        c.scale(sx, sy);
        if (G.t < G.invulUntil && G.state === 'play') {
          c.beginPath(); c.arc(0, cy, 24, 0, 6.283);
          c.strokeStyle = 'rgba(255,120,170,0.75)'; c.lineWidth = 2; c.stroke();
        }
        // legs
        c.strokeStyle = '#7a1028'; c.lineWidth = 2.4; c.lineCap = 'round';
        c.beginPath();
        if (G.grounded && !dizzy) {
          const a = Math.sin(G.run) * 3.4;
          c.moveTo(-3.5, -9); c.lineTo(-4.5 + a, 0);
          c.moveTo(3.5, -9); c.lineTo(4.5 - a, 0);
        } else {
          c.moveTo(-3.5, -9); c.lineTo(-7, -4);
          c.moveTo(3.5, -9); c.lineTo(6, -5);
        }
        c.stroke();
        // body
        heartPath(c, 0, cy, k);
        c.fillStyle = '#ff4d6d'; c.fill();
        c.strokeStyle = '#b3123f'; c.lineWidth = 1.4; c.stroke();
        // face
        const blink = !dizzy && G.dying <= 0 && now % 3200 < 120;
        c.beginPath();
        if (dizzy) {
          c.strokeStyle = '#3a0612'; c.lineWidth = 1.6;
          for (const ex of [-4.6, 4.6]) { c.moveTo(ex - 2.4, cy - 3.8); c.lineTo(ex + 2.4, cy + 1.2); c.moveTo(ex + 2.4, cy - 3.8); c.lineTo(ex - 2.4, cy + 1.2); }
          c.stroke();
        } else if (blink) {
          c.strokeStyle = '#3a0612'; c.lineWidth = 1.5;
          c.moveTo(-6.4, cy - 1); c.lineTo(-2.8, cy - 1); c.moveTo(2.8, cy - 1); c.lineTo(6.4, cy - 1);
          c.stroke();
        } else {
          c.fillStyle = '#ffffff';
          const ry = G.wow > 0 ? 5.2 : 4.2; // wide eyes after a close call
          c.ellipse(-4.6, cy - 1.5, 3.4, ry, 0, 0, 6.283); c.ellipse(4.6, cy - 1.5, 3.4, ry, 0, 0, 6.283);
          c.fill();
          c.beginPath();
          c.fillStyle = '#2a0410';
          c.arc(-4.0 + 0.8, cy - 1.2, 1.9, 0, 6.283); c.arc(5.2 + 0.8, cy - 1.2, 1.9, 0, 6.283);
          c.fill();
        }
        c.beginPath();
        c.fillStyle = 'rgba(255,160,180,0.75)';
        c.ellipse(-8.2, cy + 2.6, 2.6, 1.6, 0, 0, 6.283); c.ellipse(8.2, cy + 2.6, 2.6, 1.6, 0, 0, 6.283);
        c.fill();
        c.beginPath();
        if (G.wow > 0) { // surprised "O" mouth for a close call
          c.fillStyle = '#3a0612'; c.arc(0, cy + 5, 1.7, 0, 6.283); c.fill();
        } else {
          c.strokeStyle = '#3a0612'; c.lineWidth = 1.2;
          c.moveTo(-2.4, cy + 3.8); c.quadraticCurveTo(0, cy + (dizzy ? 1.8 : 5.4), 2.4, cy + 3.8);
          c.stroke();
        }
        // sweat when the rate is high
        if (G.bpm >= 110 && G.state === 'play') {
          const ph = (now / 520) % 1;
          c.fillStyle = 'rgba(125,211,252,' + (1 - ph).toFixed(2) + ')';
          c.beginPath(); c.arc(15, cy - 8 + ph * 12, 1.8, 0, 6.283); c.fill();
        }
        // dizzy stars
        if (dizzy) {
          c.font = '9px system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
          for (let i = 0; i < 3; i++) {
            const a = now / 220 + i * 2.1;
            c.fillText('⭐', Math.cos(a) * 17, cy - 20 + Math.sin(a) * 4);
          }
        }
        c.restore();
      }
      function drawFx(c) {
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.font = 'bold 15px system-ui,sans-serif';
        for (const p of G.pops) { c.globalAlpha = clamp(p.life, 0, 1); c.fillStyle = p.c; c.fillText(p.text, p.x, p.y); }
        for (const p of G.parts) { c.globalAlpha = clamp(p.life * 1.5, 0, 1); c.fillStyle = p.c; c.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
        c.globalAlpha = 1;
      }
      function drawHud(c) {
        const hr = G.stage === 'vf' ? '???' : String(Math.round(G.bpm));
        c.textAlign = 'left'; c.textBaseline = 'alphabetic';
        c.fillStyle = '#38f59a'; c.font = 'bold 22px ui-monospace,Menlo,Consolas,monospace';
        c.fillText('♥ ' + hr, 14, 30);
        c.font = '11px ui-monospace,Menlo,Consolas,monospace'; c.fillStyle = 'rgba(56,245,154,0.6)';
        c.fillText('bpm', 14, 44);
        c.textAlign = 'right';
        c.font = 'bold 13px system-ui,sans-serif'; c.fillStyle = 'rgba(190,255,220,0.85)';
        c.fillText('Lead II', G.Wu - 14, 26);
        c.font = '12px system-ui,sans-serif'; c.fillStyle = 'rgba(56,245,154,0.75)';
        c.fillText(STAGE_LABEL[G.stage] || '', G.Wu - 14, 42);
        if (G.t < G.invulUntil && G.state === 'play') {
          c.textAlign = 'center'; c.font = 'bold 12px system-ui,sans-serif'; c.fillStyle = '#ff9ec4';
          c.fillText('💗 כמעט בלתי שביר · ' + Math.ceil(G.invulUntil - G.t), G.Wu / 2, 28);
        }
      }
      function draw(now) {
        const c = G.ctx;
        if (!c || !G.bg) return;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.drawImage(G.bg, 0, 0);
        const f = G.dpr * G.S, sh = G.shake * 5 * shakeK;
        c.setTransform(f, 0, 0, f, Math.sin(now * 0.13) * sh * f, Math.cos(now * 0.17) * sh * f);
        drawTrace(c);
        drawItems(c, now);
        drawHero(c, now);
        drawFx(c);
        if (G.flash > 0) { // a red flash on every hit
          c.fillStyle = 'rgba(255,60,95,' + (G.flash * 0.9).toFixed(3) + ')';
          c.fillRect(-20, -20, G.Wu + 40, UH + 40);
        }
        drawHud(c);
      }

      /* ---------- panels (DOM, rebuilt on state change only) ---------- */
      function buildPanel() {
        panel.textContent = '';
        G.scoreEl = null;
        if (G.state === 'start') {
          panel.appendChild(h('div.fx-run-card', null,
            h('div.fx-run-big', null, '🏃‍♀️'),
            h('h3', null, 'ריצת דופק'),
            h('p', null, 'הלב הקטן רץ על המוניטור. קפצי מעל הקומפלקסים לפני שהם מגיעים אלייך. לחיצה ארוכה = קפיצה גבוהה יותר.'),
            h('p.fx-run-tip', null, pick(START_TIPS)),
            h('button.btn.primary.fx-run-start', { onclick: start }, 'בואי נרוץ ▶'),
            h('div.fx-run-best', null, '🏆 שיא: ', h('bdi', { dir: 'ltr' }, String(api.best()))),
            h('div.fx-run-help', null, 'מקלדת: רווח / ↑ / W · הקשה או קליק על המסך · P להפסקה'),
            h('p', { style: { marginTop: '10px' } }, h('a.btn.small.ghost', { href: '#/fun' }, '← לפינת כיף'))));
        } else if (G.state === 'over') {
          const verdict = pick(VERDICTS.find(v => G.score < v[0])[1]);
          panel.appendChild(h('div.fx-run-card', null,
            h('div.fx-run-big', null, '😵‍💫'),
            h('h3', null, 'אופס!'),
            h('p.fx-run-over-line', null, G.deathLine),
            h('div.fx-run-stats', null,
              h('div.fx-run-stat', null, 'פעימות', h('b', null, String(G.score))),
              h('div.fx-run-stat', null, 'שיא', h('b', null, String(G.best)))),
            G.beaten ? h('div.fx-run-new', null, '🏆 שיא חדש!') : null,
            h('p', null, verdict),
            h('div.fx-run-actions', null,
              h('button.btn.primary.fx-run-again', { onclick: start }, 'שוב! 🔁'),
              h('a.btn', { href: '#/fun' }, '← לפינת כיף'))));
        } else {
          G.scoreEl = h('b.fx-run-score', null, String(G.score));
          panel.appendChild(h('div.fx-run-bar', null,
            h('span', null, 'פעימות: ', G.scoreEl),
            h('span.fx-run-help', null, 'קפיצה: רווח / ↑ / W / הקשה'),
            G.state === 'pause'
              ? h('button.btn.small.primary', { onclick: resume }, 'המשך ▶')
              : h('button.btn.small.ghost', { onclick: pause }, '⏸ הפסקה')));
        }
      }

      /* ---------- input ---------- */
      const isJumpKey = k => k === ' ' || k === 'Spacebar' || k === 'ArrowUp' || k === 'w' || k === 'W';
      api.on(document, 'keydown', function (e) {
        const k = e.key, jump = isJumpKey(k), pk = k === 'p' || k === 'P' || k === 'Escape';
        const enter = k === 'Enter' && !(e.target && e.target.tagName === 'A');
        if (G.state === 'start') { if (jump || enter) { e.preventDefault(); start(); } return; }
        if (G.state === 'over') {
          if ((jump || enter) && !e.repeat && performance.now() - G.overAt > 700) { e.preventDefault(); start(); }
          return;
        }
        if (G.state === 'pause') { if (jump || pk || enter) { e.preventDefault(); resume(); } return; }
        if (G.state !== 'play') return;
        if (pk) { e.preventDefault(); pause(); return; }
        if (jump) { e.preventDefault(); if (!e.repeat) pressJump(); }
      });
      api.on(document, 'keyup', function (e) { if (isJumpKey(e.key)) releaseJump(); });
      api.on(document, 'visibilitychange', function () { if (document.hidden) pause(); });
      cv.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        if (G.state === 'start') start();
        else if (G.state === 'play') pressJump();
        else if (G.state === 'pause') resume();
        else if (G.state === 'over' && performance.now() - G.overAt > 700) start();
      });
      const up = () => releaseJump();
      cv.addEventListener('pointerup', up);
      cv.addEventListener('pointercancel', up);
      cv.addEventListener('pointerleave', up);

      /* ---------- loop (stops automatically when she leaves the page) ---------- */
      G.debug = {
        goto: function (name) { if (G.state !== 'play') start(); enterStage(name); },
        score: function (n) { setScore(n); },
        die: function () { hit('בדיקה'); },
        jump: pressJump, release: releaseJump,
        love: function () { G.invulUntil = G.t + 5; },
      };
      // leaving mid-run keeps the distance already covered as a record
      api.onLeave(function () { if ((G.state === 'play' || G.state === 'pause') && G.score > 0) api.setBest(G.score); });
      resetWorld();
      genBeats();
      buildPanel();
      api.raf(function (dt, now) {
        G.frames++;
        if (G.state === 'play') stepPlay(dt);
        else if (G.state === 'start') stepAttract(dt);
        if (G.state !== 'pause') stepFx(dt);
        if (G.bannerOff && G.t > G.bannerOff) { banner.classList.remove('on'); G.bannerOff = 0; }
        draw(now);
      });
    },
  });
})();
