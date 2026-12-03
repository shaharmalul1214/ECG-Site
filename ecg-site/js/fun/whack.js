/* פינת כיף – תפסי את ה-PVC: a whack-a-mole of premature beats on nine mini monitors. Registers via FUN.register only. */
(function () {
  'use strict';
  const h = U.h;
  const FS = 250;                  // template sample rate (Hz)
  const PRE = 0.25;                // a beat template spans [-0.25 s, +0.75 s] around its QRS peak
  const NT = 250;                  // (0.25 + 0.75) * 250
  const ROUND = 45, COUNT = 3, STRESS = 10, LEAD = 0.15, WIN = 3.0;
  const KEYS = '789456123';        // cell index 0..8 -> keyboard digit (numpad layout, 7 8 9 on top)
  const GOLD_CHANCE = 0.05;        // rare harmless surprise: a golden PVC (50 points before the multiplier)

  const pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };

  const TXT = {
    hit: ['תפסת! 🎯', 'נתפסה! הפעימה לא ידעה מה קרה 😲', 'הפעימה ברחה, ואת לא 🏃‍♀️', 'נקי ומדויק, כמו סיכום בכתב יד ✍️', 'עין של נץ ויד של אחות 🦅', 'כמו פעמון קריאה: הגעת לפני שהצליל נגמר 🔔'],
    milestone: ['שלוש ברצף! הקפה מתרגש ☕', 'שש ברצף! ערנית כמו משמרת לילה 🌙', 'תשע ברצף! הפעימות מתחילות לברוח ממך 😎'],
    gold: ['זהב! ✨', 'PVC זהובה, יאללה 🥇', 'הפתעה! מזל מקצועי ✨'],
    sinus: [
      'זה סינוס תקין! 😅',                  // src: ecg3-ventricular:p003 (narrow regular beats are the normal ones)
      'סינוס יפה, אבל לא זה 🙈',
      'הסינוס עובד בשקט 😌',
      'לא כל פעימה מוקדמת היא ציד 😅',
      'בואי לא נפריע ללב 🙂',
    ],
    pac: ['זה היה PAC – צר! 😉', 'PAC צר ונחמד, אבל לא זה 😉', 'הרוחב הוא הרמז, תסתכלי עליו 🔍', 'קרוב, אבל לא PVC. הקומפלקס צר 🤓'],
    miss: ['פספוס', 'פספוס 🏃', 'ברחה! 🏃‍♀️', 'פספוס, הקומבו נשבר 😬', 'הפעימה נעלמה, כמו הקפה של 7:30 ☕', 'נסי שוב, המוניטור לא כועס עליך 💚'],
    pause: ['⏸ בהפסקה. הקפה מחכה לך ☕', '⏸ הפסקה. המוניטורים מחכים בסבלנות 🙂', '⏸ עצרנו. הזיג-זג לא הולך לשום מקום 😌'],
    verdict: {
      0: ['עוד כמה משמרות לילה וזה יהיה טבעי 🌙', 'הקפה של המחלקה מחכה לך, והוא לא ממהר ☕', 'הפעם הראשונה תמיד הכי מבולבלת. השנייה כבר תהיה מרגשת 🐣', 'את עוד לומדת את המוניטור, והמוניטור עוד לומד אותך 😉'],
      1: ['מוניטור שמכיר אותך עכשיו 🩺', 'כבר לא נלחצת מכל זיג-זג 😌', 'מספיק ערנית בשביל הקפה של הבוקר ☕', 'עוד שתי משמרות והמוניטור יתחיל לבקש ממך עצות 😄'],
      2: ['העין שלך כבר מזהה PVC מרחוק 🎯', 'כמעט לא מפספסת. המוניטור מתחיל להיזהר 😎', 'PVC שמגיעה, PVC שנתפסת 🎯', 'הפעימה הרחבה כבר לא מצליחה להתחמק ממך 😉'],
      3: ['מלכת המוניטורים, כל הכבוד 👑', 'הפעימות המוקדמות כבר מבקשות רשות 😄', 'אפילו PAC צר יודע שהוא לא מוזמן 😉', 'המוניטור הזמין אותך לשיחת צוות 📋'],
    },
    slow: ['הפעימות ברחו יותר ממך הפעם. זה קורה, נסי שוב 😅', 'הרבה בריחות הפעם. קפה, נשימה, ותנסי שוב ☕'],
  };
  const RANKS = ['סטודנטית שנה א׳ 🐣', 'אחות מוניטור 🩺', 'צלפית PVC 🎯', 'מלכת המוניטורים 👑'];

  // waveform templates, precomputed once (sum of gaussians: [centre s, sigma s, amplitude])
  function tpl(parts) {
    const a = new Float32Array(NT);
    for (let i = 0; i < NT; i++) {
      const t = i / FS - PRE;
      let v = 0;
      for (let j = 0; j < parts.length; j++) {
        const p = parts[j], z = (t - p[0]) / p[1];
        v += p[2] * Math.exp(-0.5 * z * z);
      }
      a[i] = v;
    }
    return a;
  }
  const QRS_NARROW = [[-0.025, 0.008, -0.12], [0, 0.010, 1.0], [0.025, 0.010, -0.22]];
  const T_WAVE = [[0.20, 0.05, 0.28]];
  const TPL = {
    // sinus: small P before a narrow QRS // src: ecg3-ventricular:p003
    s: tpl([[-0.16, 0.022, 0.13]].concat(QRS_NARROW, T_WAVE)),
    // PAC: a different, notched P closer to the QRS (shorter PR), QRS still narrow // src: ecg2-atrial:p014 // src: ecg2-atrial:p016
    a: tpl([[-0.10, 0.018, 0.07], [-0.075, 0.016, -0.05]].concat(QRS_NARROW, T_WAVE)),
    // PVC: no P, wide deep QRS going down, big T in the opposite direction // src: ecg3-ventricular:p003 // src: ecg3-ventricular:p011
    v: tpl([[0.02, 0.04, -1.05], [-0.03, 0.02, 0.10], [0.19, 0.07, 0.45]]),
    x: new Float32Array(NT), // dismissed beat (caught or passed): drawn as nothing
  };

  function rrPath(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  FUN.css('whack', `
.fx-whack-root{max-width:560px;margin:0 auto;}
.fx-whack-screen,.fx-whack-end{text-align:center;padding:18px 14px 22px;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);}
.fx-whack-ico{font-size:64px;line-height:1;display:inline-block;animation:fx-whack-bob 1.6s ease-in-out infinite;}
@keyframes fx-whack-bob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(4deg)}}
.fx-whack-end .fx-whack-ico{animation:fx-whack-wobble .9s ease-in-out 2;}
@keyframes fx-whack-wobble{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg) scale(1.1)}75%{transform:rotate(12deg) scale(1.1)}}
.fx-whack-screen h2,.fx-whack-end h2{margin:8px 0 4px;font-size:clamp(22px,5vw,28px);}
.fx-whack-end h2{margin:4px 0 6px;}
.fx-whack-tag{margin:0 auto 12px;color:var(--ink-2);max-width:460px;line-height:1.6;}
.fx-whack-how{list-style:none;padding:0;margin:0 auto 14px;max-width:460px;text-align:right;display:grid;gap:6px;color:var(--ink-2);font-size:15px;line-height:1.5;}
.fx-whack-how li{background:var(--bg);border-radius:10px;padding:8px 12px;}
.fx-whack-big{font-size:18px;padding:12px 26px;}
.fx-whack-best{margin-top:12px;color:var(--muted);}
.fx-whack-hud{display:flex;gap:6px;justify-content:space-between;align-items:center;flex-wrap:wrap;margin-bottom:6px;}
.fx-whack-chip{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:4px 10px;font-size:14px;color:var(--ink-2);white-space:nowrap;}
.fx-whack-chip b{color:var(--ink);font-variant-numeric:tabular-nums;}
.fx-whack-chip.hot{border-color:#fb923c;color:#c2410c;}
.fx-whack-pause{font-size:16px;}
.fx-whack-bar{height:8px;border-radius:99px;background:var(--line);overflow:hidden;margin-bottom:8px;direction:ltr;}
.fx-whack-bar i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#f43f5e,#fb923c,#22c55e);transform-origin:left center;}
.fx-whack-stress{display:none;background:var(--primary-soft);color:var(--primary-2);font-weight:800;border-radius:10px;padding:6px;text-align:center;margin-bottom:6px;animation:fx-whack-pulse .5s infinite alternate;}
.fx-whack-stress.on{display:block;}
@keyframes fx-whack-pulse{from{opacity:1}to{opacity:.6}}
.fx-whack-wrap{position:relative;width:max-content;max-width:100%;margin:0 auto;touch-action:none;user-select:none;-webkit-user-select:none;}
.fx-whack-cv{display:block;max-width:100%;height:auto;touch-action:none;cursor:pointer;border-radius:14px;}
.fx-whack-pov{position:absolute;inset:0;display:none;align-items:center;justify-content:center;flex-direction:column;gap:10px;padding:12px;text-align:center;background:rgba(3,21,12,.84);color:#d1fae5;border-radius:14px;font-weight:700;font-size:20px;animation:fx-whack-fade .25s ease-out;}
@keyframes fx-whack-fade{from{opacity:0}to{opacity:1}}
.fx-whack-keys{text-align:center;color:var(--muted);font-size:13px;margin-top:8px;}
.fx-whack-kchip{display:inline-block;min-width:22px;padding:1px 6px;border-radius:6px;background:var(--card);border:1px solid var(--line);font-weight:700;color:var(--ink-2);margin:0 2px;}
.fx-whack-score{font-size:56px;font-weight:800;color:var(--primary);line-height:1;font-variant-numeric:tabular-nums;animation:fx-whack-pop .5s cubic-bezier(.2,1.6,.4,1);}
@keyframes fx-whack-pop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}
.fx-whack-rank{font-size:22px;font-weight:800;margin:10px 0 4px;}
.fx-whack-verdict{color:var(--ink-2);line-height:1.6;max-width:460px;margin:0 auto;}
.fx-whack-medic{color:var(--muted);font-size:13px;margin:12px auto 0;max-width:460px;line-height:1.5;}
.fx-whack-stats{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0;}
.fx-whack-stat{background:var(--bg);border-radius:10px;padding:6px 10px;font-size:14px;}
.fx-whack-newbest{color:var(--amber);font-weight:800;font-size:18px;min-height:24px;}
.fx-whack-newbest.shine{animation:fx-whack-shine .6s ease-in-out 3;}
@keyframes fx-whack-shine{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}
.fx-whack-btns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px;}
@media (max-width:380px){.fx-whack-how{font-size:14px;}.fx-whack-score{font-size:46px;}}
@media (prefers-reduced-motion:reduce){.fx-whack-ico,.fx-whack-stress,.fx-whack-end .fx-whack-ico,.fx-whack-newbest.shine{animation:none;}}
`);

  FUN.register({
    id: 'whack', icon: '🎯', title: 'תפסי את ה-PVC', order: 7,
    like: "בסגנון 'הכה בחפרפרת'",
    tagline: 'תשעה מוניטורים, הרבה סינוס, ומדי פעם פעימה מוקדמת ורחבה. תפסי אותה לפני שהיא בורחת!',
    mount: function (stage, api) {
      const R = api.rng;
      const mons = [];
      for (let i = 0; i < 9; i++) mons.push({ i: i, base: 0.8, scale: 1, next: 0, beats: [], ev: null, flash: 0, fc: 'rgba(74,222,128,', phase: 0, bpm: 75 });

      const G = {
        state: 'start', T: 0, dt: 0, paused: false, frames: 0,
        score: 0, combo: 0, bestCombo: 0, caught: 0, missed: 0, wrong: 0, pacTaps: 0, golds: 0,
        nextSpawn: 0.6, stress: false, lastSec: -1, shake: 0, pops: [], parts: [], endAt: 0,
      };
      let W = 340, H = 240, dpr = 1, ctx = null, cells = [];

      /* ---------- DOM ---------- */
      const root = h('div.fx-whack-root');
      const startScr = h('div.fx-whack-screen');
      const endScr = h('div.fx-whack-end', { style: { display: 'none' } });
      const bestLine = h('div.fx-whack-best');
      startScr.appendChild(h('div.fx-whack-ico', null, '🎯'));
      startScr.appendChild(h('h2', null, 'תפסי את ה-PVC'));
      startScr.appendChild(h('p.fx-whack-tag', null, 'תשעה מוניטורים, הרבה סינוס, ומדי פעם פעימה מוקדמת ורחבה. תפסי אותה לפני שהיא בורחת!'));
      startScr.appendChild(h('ul.fx-whack-how', null,
        h('li', null, 'מוניטור עם PVC: פעימה מוקדמת ורחבה, בלי גל P לפניה. לחצי עליו לפני שהיא בורחת 🏃‍♀️'),   // src: ecg3-ventricular:p003 // src: ecg3-ventricular:p011
        h('li', null, 'מוניטור עם סינוס רגיל? לא נוגעים, כי נגיעה עולה 5 נקודות 😅'),
        h('li', null, 'בסוף מגיע גם PAC: מוקדמת אבל צרה, עם P אחר. הרוחב הוא הרמז 😉'),                          // src: ecg2-atrial:p014
        h('li', null, 'מקלדת: ', h('bdi', { dir: 'ltr' }, '7 8 9 / 4 5 6 / 1 2 3'), ', כמו מקלדת מספרים. 45 שניות, והעשר האחרונות הן שעת לחץ 🌙')));
      const startBtn = h('button.btn.primary.fx-whack-big.fx-whack-start', { type: 'button' }, 'בואי נתחיל 🚀');
      startScr.appendChild(h('div', { style: { marginTop: '4px' } }, startBtn));
      startScr.appendChild(bestLine);
      const bestNow = Number(api.best()) || 0;
      bestLine.textContent = bestNow > 0 ? '🏆 השיא שלך: ' + bestNow : 'עוד אין שיא. זה הזמן להתחיל ☕';

      const el = {
        score: h('b', null, '0'), combo: h('b', null, '0'), time: h('b', null, '45'),
      };
      const comboChip = h('span.fx-whack-chip', null, '🔥 קומבו ', el.combo);
      const barIn = h('i');
      const bar = h('div.fx-whack-bar', { dir: 'ltr' }, barIn);
      const stressEl = h('div.fx-whack-stress', null, '⏰ שעת לחץ! נקודות כפולות, כמו משמרת לילה 🌙');
      const pauseBtn = h('button.btn.small.ghost.fx-whack-pause', { type: 'button', 'aria-label': 'הפסקה' }, '⏸');
      const hud = h('div.fx-whack-hud',
        h('span.fx-whack-chip', null, '⭐ ניקוד ', el.score),
        comboChip,
        h('span.fx-whack-chip', null, '⏱ ', el.time, ' שנ׳'),
        pauseBtn);
      const cv = h('canvas.fx-whack-cv', { 'aria-label': 'תשעה מוניטורים' });
      const resumeBtn = h('button.btn.primary.small', { type: 'button' }, '▶ המשך');
      const pauseMsg = h('div');
      const pov = h('div.fx-whack-pov', null, pauseMsg, resumeBtn);
      const wrap = h('div.fx-whack-wrap', { dir: 'ltr' }, cv, pov);
      const keyRow = h('div.fx-whack-keys', { dir: 'ltr' });
      for (let i = 0; i < 9; i++) keyRow.appendChild(h('span.fx-whack-kchip', null, KEYS[i]));
      const playEl = h('div.fx-whack-play', { style: { display: 'none' } },
        hud, bar, stressEl, wrap,
        h('div.fx-whack-keys', null, '🎯 PVC = פעימה מוקדמת ורחבה · מקשים: ', keyRow));
      root.appendChild(startScr);
      root.appendChild(endScr);
      root.appendChild(playEl);
      stage.appendChild(root);
      stage._game = G;

      /* ---------- layout ---------- */
      function layout() {
        const avail = Math.max(260, Math.min(stage.clientWidth || 340, 520));
        W = avail;
        const pad = 8, gap = 8;
        const cw = Math.floor((W - pad * 2 - gap * 2) / 3);
        const ch = Math.round(cw * 0.74);
        H = pad * 2 + ch * 3 + gap * 2;
        cells = [];
        for (let i = 0; i < 9; i++) {
          const r = (i / 3) | 0, c = i % 3;
          cells.push({ x: pad + c * (cw + gap), y: pad + r * (ch + gap), w: cw, h: ch });
        }
        dpr = Math.min(3, window.devicePixelRatio || 1);
        ctx = api.fit(cv, W, H);
      }
      layout();
      api.on(window, 'resize', layout);

      /* ---------- signal ---------- */
      function sample(m, t) {
        let v = 0.03 * Math.sin(t * 1.7 + m.phase);
        const bs = m.beats;
        for (let j = 0; j < bs.length; j++) {
          const b = bs[j], dt = t - b.t;
          if (dt >= -PRE && dt < 1 - PRE) v += TPL[b.k][((dt + PRE) * FS) | 0];
        }
        return v;
      }

      function resetMon(m) {
        m.beats.length = 0;
        m.base = 60 / R.range(62, 86);   // sinus 60-100 bpm // src: hemodynamics-tests:p061
        m.scale = 1;
        m.next = -2;
        m.ev = null;
        m.flash = 0;
        m.phase = R.range(0, 6.28);
        m.bpm = Math.round(60 / m.base);
      }

      function feedSinus(m) {
        while (m.next < G.T + LEAD + 1.0) {
          m.beats.push({ t: m.next, k: 's' });
          m.next += m.base * m.scale * (1 + (R() - 0.5) * 0.08);
        }
        m.bpm = Math.round(60 / (m.base * m.scale));
      }

      // index of the latest beat at or before t, only if it is a sinus beat (an ectopic or a tapped one right before means no new ectopic)
      function lastSinusBefore(m, t) {
        for (let i = m.beats.length - 1; i >= 0; i--) {
          const b = m.beats[i];
          if (b.t > t) continue;
          return b.k === 's' ? i : -1;
        }
        return -1;
      }

      // place an ectopic beat early (premature) after a sinus beat; PVC is followed by a pause, PAC is not
      function scheduleEctopic(m, kind, gold) {
        const si = lastSinusBefore(m, G.T + LEAD);
        if (si < 0) return false;
        const S = m.beats[si];
        while (m.beats.length && m.beats[m.beats.length - 1].t > G.T + LEAD) m.beats.pop();
        const p = Math.max(G.T + 0.2, S.t + 0.42);
        const rrNext = m.base * m.scale * (1 + (R() - 0.5) * 0.08);
        m.beats.push({ t: p, k: kind === 'pvc' ? 'v' : 'a' });
        m.next = kind === 'pvc' ? p + 0.75 : Math.max(S.t + rrNext, p + 0.4);
        m.ev = { kind: kind, on: p, live: false, dl: 0, win: 0, gold: !!gold };
        return true;
      }

      function winSec(el) { return Math.max(0.9, 1.6 - 0.7 * Math.min(1, el / ROUND)); }

      /* ---------- feedback ---------- */
      // fy: where in the monitor the text lands (0 top .. 1 bottom), so reactions and score pops do not overlap
      // long lines (Hebrew) are shrunk if needed and kept inside the canvas, so they never run off the edge
      function popAt(i, txt, col, big, fy) {
        const c = cells[i], k = big ? 1.6 : 1;
        ctx.font = big ? 'bold 22px Heebo, Arial, sans-serif' : 'bold 14px Heebo, Arial, sans-serif';
        const w = ctx.measureText(txt).width * k + 6;
        const sc = Math.min(1, (W - 16) / w), hw = w * sc / 2;
        const x = Math.min(W - 8 - hw, Math.max(8 + hw, c.x + c.w / 2));
        G.pops.push({ x: x, y: c.y + c.h * (fy == null ? 0.45 : fy), t: txt, col: col, life: 0, max: big ? 1.1 : 0.9, big: !!big, sc: sc });
        if (G.pops.length > 14) G.pops.shift();
      }
      // small bursts of particles; n controls the size of the celebration
      function burst(i, cols, n) {
        const c = cells[i], cx = c.x + c.w / 2, cy = c.y + c.h / 2;
        for (let k = 0; k < n; k++) {
          const a = R.range(0, 6.28), s = R.range(40, 150);
          G.parts.push({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, life: 0, max: R.range(0.4, 0.7), col: cols[k % cols.length] });
        }
        if (G.parts.length > 90) G.parts.splice(0, G.parts.length - 90);
      }
      function shakeNow(s) { G.shake = Math.max(G.shake, s); }
      function flashCell(i, good) { mons[i].flash = 1; mons[i].fc = good ? 'rgba(74,222,128,' : 'rgba(248,113,113,'; }

      function updateHud(e) {
        const mult = Math.min(4, 1 + Math.floor(G.combo / 3));
        const s = String(G.score), c = G.combo > 0 ? G.combo + ' (×' + mult + ')' : '0';
        const t = String(Math.max(0, Math.ceil(ROUND - e)));
        if (el0.score !== s) { el0.score = s; el.score.textContent = s; }
        if (el0.combo !== c) { el0.combo = c; el.combo.textContent = c; comboChip.classList.toggle('hot', mult > 1); }
        if (el0.time !== t) { el0.time = t; el.time.textContent = t; }
        const frac = Math.max(0, Math.min(1, (ROUND - e) / ROUND));
        barIn.style.transform = 'scaleX(' + frac.toFixed(4) + ')';
      }
      const el0 = { score: '', combo: '', time: '' };

      function setPaused(v) {
        G.paused = !!v;
        if (G.paused) pauseMsg.textContent = pick(TXT.pause);
        pov.style.display = G.paused ? 'flex' : 'none';
        pauseBtn.textContent = G.paused ? '▶' : '⏸';
      }

      /* ---------- game flow ---------- */
      function miss(i) {
        G.combo = 0;
        G.missed++;
        popAt(i, pick(TXT.miss), '#fbbf24');
        popAt(i, '💨', '#fbbf24', true, 0.8);
        flashCell(i, false);
        shakeNow(0.2);
        api.sound.beep(330, 160, { type: 'square', slide: 220, vol: 0.04 });
      }

      function tapCell(i) {
        if (G.state !== 'play' || G.paused) return;
        const m = mons[i], ev = m.ev;
        if (ev && ev.live && ev.kind === 'pvc') {
          G.combo++;
          G.bestCombo = Math.max(G.bestCombo, G.combo);
          const mult = Math.min(4, 1 + Math.floor(G.combo / 3));
          const gold = !!ev.gold;
          const pts = (gold ? 50 : 10) * mult * (G.stress ? 2 : 1);
          G.score += pts;
          G.caught++;
          if (gold) G.golds++;
          for (let j = m.beats.length - 1; j >= 0; j--) if (m.beats[j].k === 'v') { m.beats[j].k = 'x'; break; }
          m.ev = null;
          popAt(i, (gold ? pick(TXT.gold) + ' +' : '🎯 +') + pts + (mult > 1 ? '  🔥×' + mult : ''), gold ? '#fde68a' : '#4ade80', gold);
          if (G.combo % 3 === 0) {
            // milestone (every 3 in a row, the multiplier goes up): a bigger party and a bigger reaction
            const idx = G.combo / 3 - 1;
            popAt(i, idx < TXT.milestone.length ? TXT.milestone[idx] : 'רצף מטורף! את על המוניטור 🔥', '#fde68a', true, 0.15);
            burst(i, ['#fde68a', '#fb923c', '#f472b6'], 22);
            shakeNow(0.12);
          }
          burst(i, gold ? ['#fde68a', '#fef3c7', '#fbbf24'] : ['#fde68a', '#4ade80', '#f472b6', '#60a5fa'], gold ? 22 : 12);
          if (!gold && R.chance(0.5)) popAt(i, pick(TXT.hit), '#e2e8f0', false, 0.2);
          flashCell(i, true);
          if (gold) api.sound.seq([[784, 60], [988, 60], [1175, 60], [1568, 220, { type: 'triangle' }]]);
          else api.sound.seq([[523, 60], [784, 60, { type: 'triangle' }], [1046, 120, { type: 'triangle' }]]);
        } else if (ev && ev.live && ev.kind === 'pac') {
          G.wrong++; G.pacTaps++; G.combo = 0;
          G.score = Math.max(0, G.score - 5);
          for (let j = m.beats.length - 1; j >= 0; j--) if (m.beats[j].k === 'a') { m.beats[j].k = 'x'; break; }
          m.ev = null;
          popAt(i, pick(TXT.pac) + ' −5', '#fb923c');
          popAt(i, '🤨', '#fb923c', true, 0.8);
          flashCell(i, false); shakeNow(0.3);
          api.sound.beep(170, 180, { type: 'sawtooth', slide: 110, vol: 0.06 });
        } else {
          G.wrong++; G.combo = 0;
          G.score = Math.max(0, G.score - 5);
          popAt(i, pick(TXT.sinus) + ' −5', '#f87171');
          popAt(i, '🙈', '#f87171', true, 0.8);
          flashCell(i, false); shakeNow(0.35);
          api.sound.beep(170, 180, { type: 'sawtooth', slide: 110, vol: 0.06 });
        }
        updateHud(G.T - COUNT);
      }

      function spawnBatch(el) {
        const prog = Math.min(1, el / ROUND);
        let n = (el > 15 && R.chance(0.35)) ? 2 : 1;
        const free = mons.filter(function (m) { return !m.ev; });
        while (n > 0 && free.length) {
          const m = free.splice(R.int(0, free.length - 1), 1)[0];
          const kind = (el > 20 && R.chance(0.3)) ? 'pac' : 'pvc';
          const gold = kind === 'pvc' && el > 6 && R.chance(GOLD_CHANCE);
          if (scheduleEctopic(m, kind, gold)) n--;
        }
        G.nextSpawn = el + R.range(0.7, 1.3) * (1.7 - 0.85 * prog);
      }

      function endGame() {
        G.state = 'end';
        G.endAt = performance.now();
        playEl.style.display = 'none';
        endScr.style.display = '';
        setPaused(false);
        const total = G.caught + G.missed + G.wrong;
        const acc = total ? Math.round(100 * G.caught / total) : 0;
        let rank = G.caught >= 20 ? 3 : G.caught >= 12 ? 2 : G.caught >= 6 ? 1 : 0;
        if (acc < 50 && rank > 0) rank--;
        const prev = Number(api.best()) || 0;
        const isNew = G.score > 0 && api.setBest(G.score) && G.score > prev;
        const verdicts = G.missed > G.caught + 3 ? TXT.slow : TXT.verdict[rank];
        endScr.innerHTML = '';
        endScr.appendChild(h('div.fx-whack-ico', null, isNew ? '🏆' : '🏁'));
        endScr.appendChild(h('h2', null, isNew ? 'שיא! את על המוניטור 🎉' : 'סוף משמרת!'));
        endScr.appendChild(h('div.fx-whack-score', null, String(G.score)));
        const newBest = h('div.fx-whack-newbest', null, isNew ? '🏆 שיא חדש!' : (prev > 0 ? '🏆 השיא: ' + prev : ''));
        endScr.appendChild(newBest);
        endScr.appendChild(h('div.fx-whack-stats', null,
          h('span.fx-whack-stat', null, '🎯 תפסת ', h('b', null, String(G.caught))),
          h('span.fx-whack-stat', null, '🏃 פספסת ', h('b', null, String(G.missed))),
          h('span.fx-whack-stat', null, '❌ טעית ', h('b', null, String(G.wrong))),
          h('span.fx-whack-stat', null, '🎯 דיוק ', h('b', null, acc + '%')),
          h('span.fx-whack-stat', null, '🔥 קומבו שיא ', h('b', null, String(G.bestCombo))),
          G.golds ? h('span.fx-whack-stat', null, '✨ זהובות ', h('b', null, String(G.golds))) : null));
        endScr.appendChild(h('div.fx-whack-rank', null, RANKS[rank]));
        endScr.appendChild(h('div.fx-whack-verdict', null, pick(verdicts)));
        // src: ecg3-ventricular:p012 (for PVC, usually no treatment is needed)
        endScr.appendChild(h('div.fx-whack-medic', null, '💡 לרוב PVC לא דורשת טיפול, אבל לזהות אותה זה כבר שיעור בפני עצמו 😉'));
        const again = h('button.btn.primary.fx-whack-again', { type: 'button' }, 'שוב 🔁');
        again.addEventListener('click', function () { startGame(); });
        endScr.appendChild(h('div.fx-whack-btns', null, again, h('a.btn', { href: '#/fun' }, '← לפינת כיף')));
        if (isNew) {
          newBest.classList.add('shine');
          api.confetti(['🎯', '🏆', '⭐', '🎉', '✨'], 50);
          api.sound.seq([[660, 90], [880, 90], [1320, 200, { type: 'triangle' }]]);
        } else {
          api.sound.seq([[440, 90], [330, 140]]);
        }
      }

      function startGame() {
        if (G.state === 'play' || G.state === 'count') return;
        G.state = 'count';
        G.T = 0; G.score = 0; G.combo = 0; G.bestCombo = 0; G.caught = 0; G.missed = 0; G.wrong = 0; G.pacTaps = 0; G.golds = 0;
        G.nextSpawn = 0.6; G.stress = false; G.lastSec = -1; G.shake = 0; G.pops = []; G.parts = [];
        mons.forEach(resetMon);
        setPaused(false);
        startScr.style.display = 'none';
        endScr.style.display = 'none';
        playEl.style.display = '';
        stressEl.classList.remove('on');
        el0.score = el0.combo = el0.time = '';
        layout();
        updateHud(-COUNT);
        api.sound.seq([[523, 70], [659, 70], [784, 110, { type: 'triangle' }]]);
      }

      function update() {
        const el = G.T - COUNT;
        if (G.state === 'count' && el >= 0) G.state = 'play';
        const prog = Math.max(0, Math.min(1, el / ROUND));
        for (let k = 0; k < 9; k++) {
          const m = mons[k];
          m.scale = 1 / (1 + 0.1 * prog);
          feedSinus(m);
          while (m.beats.length && m.beats[0].t < G.T - WIN - 0.6) m.beats.shift();
          const ev = m.ev;
          if (ev) {
            // live as soon as its QRS reaches the trace edge (LEAD ahead of its peak), so what she sees is what she can tap
            if (!ev.live && G.T >= ev.on - LEAD) {
              ev.live = true;
              ev.win = winSec(el);
              ev.dl = G.T + ev.win;
              if (ev.gold) api.sound.seq([[1568, 50], [2093, 70]], { vol: 0.03 });
              else api.sound.beep(1320, 50, { vol: 0.03 });
            } else if (ev.live && G.T > ev.dl) {
              m.ev = null;
              if (ev.kind === 'pvc') miss(k);
            }
          }
        }
        if (el < 0) return;
        if (el >= ROUND) { endGame(); return; }
        if (el >= G.nextSpawn) spawnBatch(el);
        if (!G.stress && el >= ROUND - STRESS) {
          G.stress = true;
          stressEl.classList.add('on');
          // a little heartbeat thump, then the countdown chirp
          api.sound.seq([[110, 70, { type: 'sine', vol: 0.12 }], [80, 110, { type: 'sine', vol: 0.09 }], [110, 70, { type: 'sine', vol: 0.12 }], [80, 130, { type: 'sine', vol: 0.09 }], [880, 80, { type: 'triangle', vol: 0.05 }], [1320, 140, { type: 'triangle', vol: 0.05 }]]);
        }
        if (G.stress) {
          const sec = Math.ceil(ROUND - el);
          if (sec !== G.lastSec) { G.lastSec = sec; api.sound.beep(1200, 30, { vol: 0.02 }); }
        }
        updateHud(el);
      }

      function drawMon(i) {
        const c = ctx, cl = cells[i], m = mons[i];
        const x = cl.x, y = cl.y, w = cl.w, hh = cl.h;
        rrPath(c, x, y, w, hh, 12);
        c.fillStyle = '#2d333b'; c.fill();
        c.strokeStyle = '#4b5563'; c.lineWidth = 2; c.stroke();
        const sx = x + 7, sy = y + 7, sw = w - 14, sh = hh - 14;
        rrPath(c, sx, sy, sw, sh, 7);
        c.fillStyle = '#03150c'; c.fill();
        c.save(); c.clip();
        c.strokeStyle = 'rgba(34,197,94,0.12)'; c.lineWidth = 1; c.beginPath();
        for (let g = 1; g < 4; g++) { const gy = sy + sh * g / 4; c.moveTo(sx, gy); c.lineTo(sx + sw, gy); }
        c.stroke();
        if (m.flash > 0) { c.fillStyle = m.fc + (m.flash * 0.35).toFixed(3) + ')'; c.fillRect(sx, sy, sw, sh); }
        const gold = !!(m.ev && m.ev.gold);
        const pps = sw / WIN, tEnd = G.T + LEAD, base = sy + sh * 0.6, amp = sh * 0.46;
        c.beginPath();
        for (let px = 0; px <= sw; px += 2) {
          const t = tEnd - (sw - px) / pps;
          let yy = base - sample(m, t) * amp;
          if (yy < sy + 1) yy = sy + 1; else if (yy > sy + sh - 1) yy = sy + sh - 1;
          if (px === 0) c.moveTo(sx + px, yy); else c.lineTo(sx + px, yy);
        }
        c.strokeStyle = gold ? '#fde68a' : '#4ade80'; c.lineWidth = 1.6; c.lineJoin = 'round'; c.stroke();
        c.restore();
        // key label and heart rate
        rrPath(c, sx + 3, sy + 3, 16, 14, 5);
        c.fillStyle = '#16351f'; c.fill();
        c.fillStyle = '#d1fae5'; c.font = 'bold 10px Heebo, Arial, sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(KEYS[i], sx + 11, sy + 10.5);
        c.textAlign = 'right'; c.textBaseline = 'alphabetic';
        c.fillStyle = '#86efac'; c.font = 'bold 10px Heebo, Arial, sans-serif';
        c.fillText('♥ ' + m.bpm, sx + sw - 6, sy + sh - 5);
        // countdown ring for a live ectopic beat
        if (m.ev && m.ev.live) {
          const frac = Math.max(0, Math.min(1, (m.ev.dl - G.T) / m.ev.win));
          const cx = sx + sw - 12, cy = sy + 12;
          c.beginPath(); c.arc(cx, cy, 7, 0, 6.283);
          c.strokeStyle = gold ? 'rgba(253,230,138,0.3)' : 'rgba(248,113,113,0.25)'; c.lineWidth = 3; c.stroke();
          c.beginPath(); c.arc(cx, cy, 7, -1.571, -1.571 + 6.283 * frac);
          c.strokeStyle = gold ? '#fde68a' : '#f87171'; c.stroke();
        }
      }

      function drawFx() {
        const c = ctx;
        c.textAlign = 'center'; c.textBaseline = 'middle';
        for (let j = G.pops.length - 1; j >= 0; j--) {
          const p = G.pops[j];
          p.life += G.dt;
          if (p.life >= p.max) { G.pops.splice(j, 1); continue; }
          const k = p.life / p.max, a = 1 - k;
          // pop-in: overshoot at the start, then drift upward and fade
          const scale = (1 + 0.25 * Math.max(0, 1 - k * 4)) * (p.big ? 1.6 : 1) * p.sc;
          c.save();
          c.globalAlpha = a;
          c.translate(p.x, p.y - (p.big ? 34 : 26) * k);
          c.scale(scale, scale);
          c.direction = 'rtl';
          c.font = p.big ? 'bold 22px Heebo, Arial, sans-serif' : 'bold 14px Heebo, Arial, sans-serif';
          c.lineWidth = 3; c.strokeStyle = 'rgba(3,21,12,0.8)';
          c.strokeText(p.t, 0, 0);
          c.fillStyle = p.col; c.fillText(p.t, 0, 0);
          c.restore();
        }
        for (let j = G.parts.length - 1; j >= 0; j--) {
          const p = G.parts[j];
          p.life += G.dt;
          if (p.life >= p.max) { G.parts.splice(j, 1); continue; }
          p.x += p.vx * G.dt; p.y += p.vy * G.dt; p.vy += 260 * G.dt;
          c.globalAlpha = 1 - p.life / p.max;
          c.fillStyle = p.col;
          c.beginPath(); c.arc(p.x, p.y, 2.5, 0, 6.283); c.fill();
        }
        c.globalAlpha = 1;
      }

      function drawCount() {
        const c = ctx, t = G.T, txt = t < 0.9 ? 'מוכנה? 🩺' : t < 1.5 ? '3' : t < 2.1 ? '2' : t < 2.7 ? '1' : 'קדימה!';
        c.save();
        c.fillStyle = 'rgba(3,21,12,0.5)'; c.fillRect(0, 0, W, H);
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.font = 'bold 40px Heebo, Arial, sans-serif';
        c.lineWidth = 5; c.strokeStyle = 'rgba(3,21,12,0.9)';
        c.direction = 'rtl';
        c.strokeText(txt, W / 2, H / 2);
        c.fillStyle = '#d1fae5'; c.fillText(txt, W / 2, H / 2);
        c.restore();
      }

      function draw() {
        const c = ctx;
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        c.clearRect(0, 0, W, H);
        const k = Math.min(1, G.shake / 0.35);
        c.save();
        if (k > 0) c.translate(Math.sin(G.T * 80) * 6 * k, Math.cos(G.T * 95) * 4 * k);
        for (let i = 0; i < 9; i++) drawMon(i);
        drawFx();
        c.restore();
        if (G.state === 'count') drawCount();
      }

      /* ---------- input & lifecycle ---------- */
      startBtn.addEventListener('click', startGame);
      pauseBtn.addEventListener('click', function () { if (G.state === 'play' || G.state === 'count') setPaused(!G.paused); });
      resumeBtn.addEventListener('click', function () { setPaused(false); });
      cv.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        if (G.state !== 'play' || G.paused || (e.button != null && e.button > 0)) return;
        const r = cv.getBoundingClientRect();
        // map client pixels to canvas units (the canvas can be shown smaller than W when the column is narrow)
        const sx = W / (r.width || W), x = (e.clientX - r.left) * sx, y = (e.clientY - r.top) * sx;
        for (let i = 0; i < 9; i++) {
          const c = cells[i];
          if (x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h) { tapCell(i); return; }
        }
      });
      api.on(document, 'keydown', function (e) {
        if (e.target && e.target.tagName === 'A') return;
        const active = G.state === 'play' || G.state === 'count';
        if (!active) {
          // on the start/end screens only the game's own buttons react to Enter/Space (a focused sound toggle keeps its key)
          const own = e.target && e.target.classList && (e.target.classList.contains('fx-whack-start') || e.target.classList.contains('fx-whack-again'));
          if (e.target && e.target.tagName === 'BUTTON' && !own) return;
          if (e.key === 'Enter' || e.key === ' ') {
            // a short grace period after a game ends, so keys still held from the game do not restart it
            if (G.state === 'end' && performance.now() - G.endAt < 900) return;
            e.preventDefault(); startGame();
          }
          return;
        }
        if (e.key === 'Escape') { if (!e.repeat) setPaused(!G.paused); return; }
        if (!G.paused && (e.key === ' ' || e.key.indexOf('Arrow') === 0)) e.preventDefault();
        if (G.state === 'play' && !G.paused && !e.repeat && e.key.length === 1 && e.key >= '1' && e.key <= '9') tapCell(KEYS.indexOf(e.key));
      });
      api.on(document, 'visibilitychange', function () {
        if (document.hidden && (G.state === 'play' || G.state === 'count')) setPaused(true);
      });

      api.raf(function (dt) {
        G.frames++;
        if (G.state !== 'play' && G.state !== 'count') return;
        if (G.paused) return;
        G.dt = dt;
        G.T += dt;
        if (G.shake > 0) G.shake = Math.max(0, G.shake - dt);
        update();
        if (G.state === 'end') return;
        draw();
      });

      // leaving mid-shift keeps the points already earned as a record
      api.onLeave(function () { if (G.state === 'play' && G.score > 0) api.setBest(G.score); });

      // QA helpers
      G.tap = tapCell;
      G.forceEvent = function (i, kind, gold) { if (G.state === 'play' && !mons[i].ev) return scheduleEctopic(mons[i], kind, gold); return false; };
      G.monitors = function () { return mons.map(function (m) { return { bpm: m.bpm, ev: m.ev ? m.ev.kind : null, gold: !!(m.ev && m.ev.gold) }; }); };
      G.elapsed = function () { return Math.max(0, G.T - COUNT); };
      updateHud(-COUNT);
      setPaused(false);
    },
  });
})();
