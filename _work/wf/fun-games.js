export const meta = {
  name: 'fun-corner-games',
  description: 'Build 7 funny ECG-themed mini-games for the fun corner: implement, comedy/juice punch-up, strict QA per game',
  phases: [
    { title: 'Build', detail: 'one implementer per game (owns js/fun/<id>.js)' },
    { title: 'Punch-up', detail: 'comedy writer + game-feel polish' },
    { title: 'QA', detail: 'strict adversarial QA with the last word' },
  ],
}

const ROOT = '/Users/smalul/Desktop/LeeOr'
const GEN_KEYS = 'nsr, sinus-brady, sinus-tachy, sinus-arrhythmia, sinus-arrest, pac, svt, aflutter, afib, junctional, mat, pvc (variants single/bigeminy/trigeminy/couplet/multifocal via opts.variant), vt, torsades, vf, asystole, idioventricular, avb1, avb2-mobitz1, avb2-mobitz2, avb3, paced-v, paced-a, paced-av, pace-fail-capture, pace-fail-sense, pace-fail-pace, hyperk, hypok, hyperca, hypoca, hypomg, hypermg, ischemia, old-mi, st-elevation, st-depression, artifact (12-lead MI keys exist too; avoid them)'
const RUNNER = '🏃\u200D♀\uFE0F'
const NURSE = '👩\u200D⚕\uFE0F'

const COMMON = `PROJECT: "הלב של לי אור" — an offline Hebrew/RTL ECG study website for לי אור, a nursing student, built as a surprise by Shachar (שחר). Source: ${ROOT}/ecg-site (vanilla JS, classic <script> tags, no build step, no modules; it must work from file:// in Chrome/Edge on Windows and is later bundled into one HTML file by tools/build_single_file.py).

The user asked for an extra section of REALLY FUNNY games ("🎈 פינת כיף"): not necessarily educational, related to the ECG / cardiac / nursing subjects, and reminiscent of well-known game GENRES. The scaffold exists — read ${ROOT}/ecg-site/js/pages/fun.js first: FUN.register({ id, icon, title, tagline, like, order, mount(stage, api) }), the api helpers (timeout / interval / raf(fn(dt, now)) / on(target, ev, fn) / fit(canvas, cssW, cssH) / sound.beep(freq, ms, {type, vol, slide, delay}) / sound.seq / best / setBest / load / save / love(p) / toast / confetti / num / rng / reducedMotion), and FUN.css(id, cssText). The hub is #/fun; a game page is #/fun/<id>. Above your stage the page already shows a header with a back button, the game title and a 🔊/🔇 toggle (api.sound respects it).

Useful code to read: ecg-site/js/core/dom.js (U.h element builder, U.rich for Hebrew text containing numbers/English, U.rng), ecg-site/js/app.js (App.toast, App.confetti, App.modal, App.C content access), ecg-site/js/ecg/rhythms.js + synth.js + render.js (ECG.make(key, seed, opts) → spec with .beats[{t, kind, qrsd...}], .pWaves, .truth{rate, ...}, .duration; ECG.synth(spec, 'II') → Float32Array of mV samples at ECG.FS = 500 Hz; ECG.strip(spec, opts) → SVG strip element (opts: pxPerMm, heightMm, calibration:false, showLead:false, theme:'monitor'|'paper', stroke, duration); ECG.loveStrip(opts) (heart-shaped complexes, easter egg); ECG.genMeta[key].he = Hebrew rhythm name). Generator keys: ${GEN_KEYS}. ecg-site/css/style.css has the CSS variables and .btn/.btn.primary/.chip/.card classes. ecg-site/js/easter.js shows the tone of the existing gentle Shachar easter eggs.

HARD RULES
1. Ownership: create/modify ONLY ecg-site/js/fun/<ID>.js (it currently holds a placeholder comment). Do not edit any other file (other agents are building the other games in parallel). Put screenshots in _work/qa/fun/. If you think a shared file needs a change, say so in your final report instead.
2. One IIFE with 'use strict'; register via FUN.register; CSS only via FUN.css('<ID>', \`...\`) with every class prefixed fx-<ID>-; no new globals. For QA, expose the live game object as stage._game (current state + a few debug helpers).
3. Lifecycle: every timer, animation loop and document/window listener goes through api.timeout / api.interval / api.raf / api.on, so leaving the page stops everything (listeners on elements inside the stage may be plain addEventListener).
4. Never write these strings anywhere in the file, not even in comments (the bundler rejects them): fetch( · XMLHttpRequest · serviceWorker · type="module" · </script . No external assets or URLs: draw with canvas/SVG/CSS/emoji; sounds only through api.sound.
5. Language & voice: all UI text in Hebrew. The player (לי אור) is addressed in FEMININE forms (את, לחצי, נסי, הצלחת, מוכנה?). Shachar (שחר), if mentioned at all, must be gender-NEUTRAL (nouns, first-person PAST tense like "בניתי", or slash forms) — never masculine or feminine verbs/adjectives about Shachar. Her name is written "לי אור" (two words, never "ליאור"); avoid gluing a Hebrew prefix letter onto it.
6. Humor: really funny but warm and gentle — nursing-student life (night shifts, the ward coffee machine, the head nurse, handwritten summaries, exams, call bells, "זה רק משחק"). No jokes about patients dying or suffering, nothing mocking patients or staff, nothing crude. Short punchy lines, several variants per situation (picked at random) so replays stay fresh.
7. Medical accuracy (very important): all the site's teaching comes ONLY from the college course. Any medical statement in the game (what a rhythm looks like, how something is or isn't treated, rate numbers) must be supported by the course transcripts in ${ROOT}/_work/transcripts/<lecture>/pXXX-pYYY.md (grep them; lectures: ecg1-basics, ecg2-atrial, ecg3-ventricular, ecg4-pacemakers-blocks, ecg5-electrolytes, cad6-coronary, hemodynamics-tests). Put a comment // src: <lecture>:p<N> next to each such string. If you cannot find support, rephrase as pure humor with no medical claim, or drop it. Mechanics may simplify, but must never teach something wrong.
8. Originality: evoke the GENRE only. Do NOT copy any specific existing game's name, characters, art, sounds, levels or look.
9. Quality bar: polished and delightful — a start screen (big icon + title, 1–2 lines of how to play, big start button, best score), juicy feedback (animations, particles, small screen shake, sounds), a clear end screen (score; best via api.setBest with "🏆 שיא חדש!" + api.confetti when beaten; a funny rank/verdict line; a "שוב 🔁" button, with Enter/Space also restarting; a link back to #/fun).
10. Controls & layout: mouse + touch (pointer events; touch-action: none on play areas) + keyboard. Responsive from 340px to 1280px wide with no horizontal page overflow (stage.clientWidth is the available width; the page column is max ~1150px). Canvases sized with api.fit and re-fitted on resize (api.on(window, 'resize', ...)). Prevent Space/arrow page scrolling only while the game is actively playing. Pause when the tab is hidden (api.on(document, 'visibilitychange', ...)). ECG drawings/canvases go in containers with dir="ltr"; mixed Hebrew + numbers/English via U.rich or <bdi>.
11. Performance: smooth 60 fps on a normal laptop; precompute waveforms; no big per-frame allocations; nothing grows without bound over minutes of play.

TESTING (mandatory — iterate until it is genuinely good):
- Run from ${ROOT}:  swift tools/snapshot.swift "ecg-site/index.html#/fun/<ID>" _work/qa/fun/<ID>-<name>.png <width> <delaySec>   (~5–10 s per shot). It prints "JS errors: ..." which must be "none". Env vars: SNAP_STEPS="js1;;;js2;;;js3" runs snippets one after another after the initial delay (SNAP_WAIT seconds between them, default 0.8) to simulate input, e.g. document.querySelector('.fx-<ID>-start').click() / document.dispatchEvent(new KeyboardEvent('keydown',{key:' ',code:'Space',bubbles:true})) / el.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:100,clientY:100})). SNAP_EVAL="expr" prints the JSON value of expr after the shot (e.g. document.querySelector('.fun-stage')._game.state). SNAP_VIEWPORT=844 captures only a phone-height viewport instead of the full page. requestAnimationFrame runs normally in this headless browser.
- Check desktop (1280) and phone (390) widths: start screen, mid-game, end screen. LOOK at every screenshot with the Read tool and fix anything ugly, cramped, overlapping, unreadable, misaligned in RTL, or not fun.
- Verify cleanup: start the game, then set location.hash='#/fun' and confirm (via a frame/tick counter you keep on stage._game, read through SNAP_EVAL on the saved object, e.g. window.__g = document.querySelector('.fun-stage')._game before leaving) that nothing keeps running.
- Also open the hub (#/fun) once to see your card.`

const GAMES = [
  {
    id: 'blocks', icon: '🧩', title: 'פאזל חסמים', order: 1, like: 'בסגנון פאזל בלוקים',
    tagline: 'מסדרים בלוקים על נייר אק״ג. שורה מלאה – וההולכה עוברת! נגמר המקום? חסם מלא 😵',
    spec: `GAME "פאזל חסמים" — a BLOCK PUZZLE (the placement genre: drag polyomino pieces onto a grid, full rows/columns clear; nothing falls). The user explicitly asked for this one, so it must be the most polished game of the set. The title is a pun: "חסם" is the Hebrew word for a (heart) block.
- Board: 8×8 grid styled as ECG paper (soft pink paper, thin red grid lines; each cell = one large box with faint small-box lines inside), a small neon "monitor" header strip above it showing a beating trace whose rate climbs with your combo streak ("קצב: 72" → "טכיקרדיה של הצלחה!").
- Tray: 3 pieces at a time below the board (a new set of 3 only after all 3 are placed). Use the classic block-puzzle piece set: 1×1, 1×2, 1×3, 1×4, 1×5 (both orientations), 2×2, 3×3, small L (3 cells), L/J tetrominoes (4 orientations), T, S/Z, big L (3×3 corner, 5 cells). Weighted random so it stays fair (more small pieces when the board is crowded is OK but subtle).
- Piece theming: each piece is drawn as glossy rounded blocks in a palette tied to the course world (e.g. atrial purple, ventricular red, blocks orange, medications violet, treatments blue, coronary crimson) with a tiny consistent emoji per piece type (🫀 💊 ⚡ 🩺 📈 …); pieces have funny names shown in a tooltip/aria-label (e.g. "קומפלקס QRS", "קטע ST", "גל P", "קוצב") — names only, no medical claims needed.
- Drag & drop with pointer events (mouse + touch): pick a piece from the tray, it scales up to board size and follows the pointer (on touch, offset above the finger so it stays visible), a ghost preview snaps to the grid showing a valid (tinted) or invalid placement, and the rows/columns that WOULD clear are highlighted in advance. Drop to place; invalid drop animates back to the tray. Also a keyboard mode: 1/2/3 selects a piece, arrows move a cursor on the board, Enter places, Escape cancels.
- Clearing: when a row or column is full it clears with a CONDUCTION animation — a neon P-QRS-T trace runs along the cleared line like an electrical impulse (with a monitor beep), then the cells pop with particles. Multiple lines at once = combo ("קומבו כפול! 💥", triple…), consecutive turns with clears = a streak ("רצף הולכה ×3"). A full-board clear gets a big celebration.
- Score: points per placed cell + line-clear bonus scaled by lines and streak (floating "+120" texts). Best score saved; also save the in-progress game with api.save so she can continue later ("להמשיך מאיפה שהפסקת?").
- Game over when none of the remaining tray pieces fits anywhere: a big "חסם מלא! 😵" moment (a pun on complete heart block — e.g. "אין יותר מעבר להולכה"), the board greys out row by row, then the end card with score, best, a funny rank ("בלוקיסטית מתחילה" → "מומחית הולכה" → "אדריכלית הלב 👑"), "שוב 🔁" (Enter/Space).
- Encouraging funny lines on clears (pools, random, short): e.g. "ההולכה עברה! ⚡", "השורה הזאת קיבלה קוצב והתיישרה", "שתי שורות בבת אחת? זה כבר ביגמיניה של הצלחה" — keep any medical wording as a pun, not a claim.
- Rare easter egg: if api.love(0.2) is true for a game, once mid-game the tray offers a special heart-shaped piece ("💌 חלק מיוחד משחר", gender-neutral) — e.g. the 5×4 heart .X.X. / XXXXX / .XXX. / ..X.. ; placing it gives a bonus and a burst of hearts. It must never cause a game over: the game-over check ignores it, and it can be dismissed (it fades out after two placements if unused).
- Layout: board as large as fits (cells ≥ 36px on a 340px phone; max ~520px board on desktop) with the tray below; no horizontal overflow; crisp on high-DPI screens.`,
  },
  {
    id: 'run', icon: RUNNER, title: 'ריצת דופק', order: 2, like: 'בסגנון משחקי ריצה אינסופיים',
    tagline: 'לב קטן רץ על המוניטור וקופץ מעל קומפלקסים. כמה פעימות תשרדי?',
    spec: `GAME "ריצת דופק" — an endless-runner on a bedside monitor.
- One canvas styled as a bedside monitor: near-black green background, faint grid, neon-green trace (#38f59a-ish), an HR readout ("♥ 72") in a corner, a small lead label. ~260px tall on desktop, ~200px on phones, full stage width.
- The trace scrolls right→left and IS the ground (baseline). Obstacles are QRS spikes drawn as part of the trace; P and T bumps are harmless decoration on the line.
- Hero: a cute little red heart with big eyes and tiny running legs, drawn with canvas paths (squash/stretch on jump; sweat drops when the rate is high), about 18% from the left.
- Jump: Space / ArrowUp / W, or click/tap the canvas. Holding longer = higher jump (variable height); one small mid-air double-jump. Tune physics so normal spikes need a normal jump and the occasional PVC obstacle (wider, taller, early, bizarre-looking) needs a well-timed big jump.
- The pace IS the heart rate: start ~70 bpm, slow and easy for the first ~10 s, then rise with score. Big centered banners at stage changes (fade in/out), e.g. calm sinus → "טכיקרדיה! ${RUNNER}💨" when >100 → a very fast stage with coffee jokes → an atrial-fibrillation stage where spacing becomes irregular and the baseline wobbles (only if the course supports "irregular" for AF; cite it) → a rare short flatline "intermission" (2 s, no obstacles: "…שקט מדי 😬" then "סתם! 😅 ממשיכים") → a short VF chaos stage (chaotic squiggly trace, small passable obstacles) during which a ⚡ floats at jump height ~1 s in: collecting it = "שוק! ⚡ חוזרים לסינוס" (rate resets to ~70, bonus points); missing it = game over ("פספסת את השוק! ⚡"). Before using "VF needs a shock" find it in the course transcripts (ecg3-ventricular) and cite it; if the course doesn't support it, drop the ⚡ mechanic.
- Collectibles: ☕ (+5, a short speed burst with a jittery hero, "קפאין!"). Rare Shachar easter egg: if api.love(0.25) returns true at the start of a run, one 💌 appears once mid-run; collecting it gives 5 s invulnerability, heart-shaped complexes on the trace, and a toast like "💌 הודעה משחר הגיעה – 5 שניות של לב בלתי שביר" (gender-neutral!).
- Score = QRS complexes passed ("פעימות: 37"); best saved. Monitor beep on each passing QRS (short, quiet), boing on jump, zap for ⚡, descending notes on game over (not a long flatline tone).
- Game over: dizzy hero, an overlay card "אופס!" + a random funny line from a pool of 10+ (gentle, e.g. "מעדת על גל R 🙃", "ה-PVC הזה הגיע מוקדם מדי. כמו תמיד.", "המטופל בסדר גמור, זה רק משחק 😅"), score, best ("🏆 שיא חדש!" + confetti), "שוב! 🔁" (Space/Enter restarts) and back link.
- P / Escape pauses ("הפסקה"); also pause when the tab is hidden. Always physically possible: enforce a minimum gap between obstacles relative to speed.
- Look must be an original medical-monitor look — no dinosaur/cactus/bird or any specific runner game's look.`,
  },
  {
    id: 'swipe', icon: '💘', title: 'שידוכי קצב', order: 3, like: 'בסגנון אפליקציות היכרויות',
    tagline: 'אפליקציית היכרויות לקצבי לב. התמונה באמת מתאימה לפרופיל – או שזה קאטפיש?',
    spec: `GAME "שידוכי קצב" — a dating-app parody where rhythms have profiles.
- A stack of profile cards (2–3 visible, offset). Each card: the "profile photo" is an ECG strip (ECG.make + ECG.strip, rounded like a photo), a name line "<rhythm nickname>, <heart rate>" (the rate plays the role of the age — make that joke land), a silly distance line ("במרחק שני חדרים ממך"), a 2–3 line first-person bio written by the rhythm, 3 funny interest chips, and a "מחפש:" line. Rhythms are characters; grammatical masculine for them is fine (קצב, פרפור, חסם...).
- Mechanic — catfish detection: the bio claims a rhythm; the photo is either that same rhythm (genuine, ~55%) or a DIFFERENT, clearly distinguishable rhythm (catfish, ~45%). She decides: swipe right / 💚 "אמיתי" = genuine; swipe left / 🚩 "קאטפיש" = catfish. Pointer drag (card follows the finger with rotation, commits past a threshold, springs back otherwise), the two buttons, or ArrowRight / ArrowLeft.
- After each decision, an overlay: correct genuine → "זה מאץ'! 💞" + a cute line; correct catfish → "תפסת קאטפיש! 🔍 בתמונה בכלל רואים: <actual>" + one short visual clue; wrong → "אוי 🙈" + what it really was + the clue. Clues and every rhythm fact must come from the course (cite). Tap/Enter to continue.
- 12 cards per round, then "מדד השידוך שלך: 9/12" + feminine rank (e.g. שדכנית מתלמדת / שדכנית מוסמכת / שדכנית בכירה במחלקה / "מלכת השידוכים 👑" for 12/12 + confetti).
- Roster: at least 14 rhythms with distinct personalities (e.g. nsr, sinus-brady, sinus-tachy, sinus-arrhythmia, pac, svt, aflutter, afib, junctional, pvc, vt, vf, asystole, avb1, avb2-mobitz1, avb2-mobitz2, avb3, paced-v, torsades). Catfish pairs must be visually distinguishable on a single lead II strip (avoid near-identical pairs such as sinus-tachy vs svt); build an explicit allowed-catfish map.
- Bio tone examples (write your own, better ones; each fact verified in the transcripts and cited): AF "אני ספונטני. אין לי תוכניות, ובטח שלא קצב סדיר."; complete block "ה-P וה-QRS שלי גרושים. כל אחד חי את החיים שלו."; Mobitz I "אני מתמהמה עוד ועוד… ואז פשוט נעלם 👻"; PVC "תמיד מגיע מוקדם למסיבה, רחב ומשונה, אבל עם לב טוב."; paced "יש לי ספייק לפני כל פעימה. קצת רובוטי, אבל תמיד בזמן 🤖". Careful with treatments (e.g. never imply that asystole is shocked unless the course says so).
- Rare easter egg: if api.love(0.3) is true for the round, one card at position 6–10 is "שחר, 150" with an ECG.loveStrip photo and a first-person PAST-tense bio (gender-neutral), e.g. "בניתי את האתר הזה בלילות 🌙", "הדופק שלי עלה ל-150 בפעם הראשונה שראיתי אותך"; interests "לי אור", "לי אור", "עוד קצת לי אור". Swipe right → "זה מאץ'! ❤\uFE0F (תמיד היה)" + heart confetti; swipe left → the card refuses and bounces back with "בטוחה? 🥺". Not scored.`,
  },
  {
    id: 'clicker', icon: '💓', title: 'קליקר הלב', order: 4, like: 'בסגנון משחקי קליקים',
    tagline: 'לוחצים על הלב, צוברים פעימות, קונים קפה ומשמרות לילה. אין סוף, אין היגיון.',
    spec: `GAME "קליקר הלב" — an idle clicker.
- A big heart (SVG) that beats on click (bounce), with floating "+1 ♥" particles at the pointer and a soft quiet lub-dub; Space/Enter also clicks.
- Counters: total beats (api.num formatting), beats per second, and a "heart rate" readout = bps × 60 ("קצב: X לדקה") with a changing funny verdict (e.g. slow → lazy-bradycardia joke, 60–100 → "קצב סינוס. מכובד.", >100 → tachycardia joke, absurd numbers → "זה כבר לא לב, זה תוף מרים 🥁", "האק״ג ביקש חופשה"). Any threshold you present as medical (60, 100) must be cited from the course.
- A small scrolling monitor strip whose speed follows bps (capped; no beeping).
- Shop of producers (cost ×1.15 per purchase, owned count, contribution, disabled when unaffordable), e.g.: ☕ קפה ממכונת המחלקה (15, +0.1/s, "טעים? לא. עובד? כן."), 🩺 סטטוסקופ חדש (100, +1/s), 📒 סיכום בכתב יד מהמחזור הקודם (1,100, +8/s, "חצי לא קריא, חצי זהב."), 🌙 משמרת לילה (12,000, +47/s, "אף אחד לא ישן. גם לא הלב."), 🍫 שוקולד ממשפחה של מטופל (130k, +260/s), ⚡ קוצב לב (1.4M, +1,400/s), 🎓 מבחן אק״ג (20M, +7,800/s, "הדופק עולה רק מלחשוב עליו."), ${NURSE} אחות אחראית במשמרת (330M, +44,000/s, "כולם פתאום עובדים מהר יותר."). Plus one-time click upgrades (×2 per click each), e.g. 🧤 כפפות חדשות, 💪 אצבע של סטודנטית שנה ג׳, ✨ טאץ' של אחות ותיקה. Improve the copy.
- Golden heart: every 45–150 s a sparkling 💖 floats for ~9 s; clicking it gives a random bonus ("פרץ אדרנלין! ×7 ל-30 שניות" or a lump sum worth ~15 minutes of production, "ארוחה בתחנת אחיות"). Rare Shachar variant: when a golden heart spawns, api.love(0.15) decides (at most once per session) whether it is "💌 הודעה משחר" → ×14 for 20 s with a toast like "💌 הודעה משחר הגיעה – הלב דופק פי 14!" (gender-neutral).
- 10+ achievements (toasts + a small trophy shelf), feminine phrasing, e.g. first click, 100 / 1,000 / 1M beats ("מיליון פעימות – בערך 10 ימים של לב אמיתי ❤\uFE0F"), first coffee ("התמכרות רשמית ☕").
- Persist with api.save every ~5 s and on cleanup (api.onCleanup); on return grant offline production (elapsed × bps × 0.5, capped at 2 h) with a toast "בזמן שלא היית, הלב המשיך לדפוק: +X 💓". A reset button with confirmation.
- Layout: heart + counters on one side and the shop on the other on desktop; stacked on phones. Numbers in Hebrew format via api.num.`,
  },
  {
    id: 'shock', icon: '⚡', title: 'תני שוק!', order: 5, like: 'בסגנון דו-קרב במערבון',
    tagline: 'המוניטור מתחלף כל כמה שניות. מופיע פרפור חדרים? שוק! על כל השאר – אסור לגעת.',
    spec: `GAME "תני שוק!" — a quick-draw reaction duel against the monitor.
- A bedside-monitor canvas with a classic SWEEP display (the trace is drawn left→right with an erase gap moving ahead of it), green on black, an HR number (from spec.truth.rate; show "---" or similar for VF/flat lines), a lead label.
- Western-duel parody framing at the start ("המוניטור בצד אחד, את בצד השני… מי תהיה מהירה יותר? 🤠", "מוכנה… מוכנה…").
- The rhythm switches every 2.5–5 s. When VF appears she must hit the big red "⚡ שוק!" button (or Space/Enter) as fast as possible. FIRST read the course transcripts (ecg3-ventricular and any defibrillation/treatment slides): VF and its treatment must be cited; if the course describes steps before the shock (e.g. charging / everyone clear), you may add a quick "טעינה" step (button or C key, ~1 s with a rising whine) — only if supported.
- Reaction time measured from VF onset, shown big ("0.62 שנ׳ ⚡") with a funny rating (<0.6 "מהירה יותר מהתורן 🏆" … slow → "המטופל כבר הספיק לפתור תשבץ 😅" — never morbid). After a correct shock: white flash + monitor shake, then the rhythm returns ("הקצב חזר! ✔") — keep wording non-committal unless the course says more.
- Shocking a non-VF rhythm: penalty + a funny line from a pool ("המטופל קפץ מהמיטה וביקש לדבר עם האחראית 😠", "זה היה סינוס תקין! עכשיו הוא ער לגמרי ☕"...). VF left unshocked ~4 s: "פספסת! (בשביל זה מתאמנים)" and move on.
- Distractors: ONLY rhythms where "do not defibrillate" is clearly right and course-supported: e.g. nsr, sinus-brady, sinus-tachy, sinus-arrhythmia, avb1, pac; artifact ("המטופלת רק מצחצחת שיניים 🪥") if the course covers artifacts; asystole only if the course says it is not shocked. Do NOT use VT, AF or flutter (their electrical-treatment nuances would teach something wrong).
- 10 VF events per game. Points per VF by speed (e.g. 100 − 30×seconds, min 10), −50 per wrong shock. End screen: total, best, average reaction time, wrong shocks, a feminine rank ("מתמחה מבוהלת" → … → "השריפית של חדר המיון 🤠⭐").
- Sounds: soft beep per QRS, a two-tone alarm while VF is on screen, zap on shock (and the charge whine if used).`,
  },
  {
    id: 'hangman', icon: '📟', title: 'המוניטור מצפצף', order: 6, like: 'בסגנון איש תלוי',
    tagline: 'נחשי את המילה מהחומר לפני שהאחות האחראית מגיעה לבדוק מי השאירה את המוניטור מצפצף.',
    spec: `GAME "המוניטור מצפצף" — hangman, where the threat is the head nurse coming down the corridor.
- Word pool built at runtime from the course content: Hebrew names from App.C.all('conditions' | 'treatments' | 'medications' | 'tests') (nameHe; take the part before "(" or "–"; drop Latin letters, digits and punctuation except spaces and maqaf/hyphen; collapse spaces) plus (window.CONTENT.glossary || []) Hebrew terms (g.he). Keep 3–18 Hebrew letters and ≤3 words; dedupe; label each with its category ("מחלה / הפרעה", "שיטת טיפול", "תרופה", "בדיקה / מושג", "מושג"). Fallback when fewer than 12 words exist: the Hebrew names in ECG.genMeta (category "קצב / הפרעה"). The course content files are being written right now, so the game must work with whatever is loaded (today it may be a tiny temporary stub).
- Word shown as slots in RTL order; spaces as gaps; maqaf shown. Final letters: guessing כ reveals both כ and ך (מ/ם, נ/ן, פ/ף, צ/ץ likewise); the keyboard shows only base letters.
- On-screen Hebrew keyboard (22 letters; used keys greyed and marked hit/miss) + physical keyboard: Hebrew characters directly, AND the standard Israeli layout mapping from English keys (t→א c→ב d→ג s→ד v→ה u→ו z→ז j→ח y→ט h→י f→כ k→ל n→מ b→נ x→ס g→ע p→פ m→צ e→ק r→ר a→ש ,→ת) so it works when her keyboard is in English mode.
- 7 wrong guesses allowed. The scene (CSS/SVG): a hospital corridor in perspective; the head nurse (${NURSE} or a drawn figure) walks closer and grows with each miss, while a bedside monitor's alarm escalates (faster beeps, yellow → red flashing). Each miss shows a funny line from her as she approaches ("אני שומעת צפצוף…", "מי במשמרת פה?", "אני כבר ליד תחנת האחיות!" …). Lose: she arrives — speech bubble "מי השאירה את המוניטור מצפצף?! 😤", the word is revealed. Win: "השקט חזר למחלקה 🤫✨ היא אפילו לא שמה לב." + confetti; a win streak, best streak saved.
- Hint button (costs one miss): shows the category and the first sentence of the entity's summary with the answer masked (___), when available.
- After each round: the full name (nameHe / nameEn), the summary if any, and a link "ללמוד על זה ←" to #/<collection>/<id> when the word came from content. "מילה חדשה 🔁" (Enter) for the next round.`,
  },
  {
    id: 'whack', icon: '🎯', title: 'תפסי את ה-PVC', order: 7, like: "בסגנון 'הכה בחפרפרת'",
    tagline: 'תשעה מוניטורים, הרבה סינוס, ומדי פעם פעימה מוקדמת ורחבה. תפסי אותה לפני שהיא בורחת!',
    spec: `GAME "תפסי את ה-PVC" — a whack-a-mole of premature beats.
- A 3×3 grid of mini monitors (green on black, each scrolling or sweeping a sinus rhythm at slightly different rates). At random times one monitor (later sometimes two) shows a PVC. First read the course (ecg3-ventricular) for how a PVC looks (and how a PAC differs, ecg2-atrial) and draw them accordingly — e.g. early, wide and bizarre without a preceding P, followed by a pause — with // src comments for anything you state in text.
- Tap/click a monitor while its PVC is visible (a window of ~1.6 s, shrinking with progress): +10, a "🎯" pop and a combo multiplier. Tap a monitor without a PVC: −5 and "זה סינוס תקין! 😅". A missed PVC resets the combo (small "פספוס").
- Later in the round add the twist: occasional PACs (early but narrow, with a P wave) — tapping one costs −5 with "זה היה PAC – צר! 😉" — only if the course supports the PAC vs PVC distinction.
- Keyboard: digits 1–9 map to the monitors (define and show a small mapping hint; use numpad-style layout 7 8 9 on top).
- A 45-second round with a timer bar; speed ramps up; the last 10 s are "שעת לחץ!" with double points.
- End: score, best, accuracy, feminine rank ("סטודנטית שנה א׳ 🐣" → "אחות מוניטור" → "צלפית PVC 🎯" → "מלכת המוניטורים 👑").
- Render all nine monitors in ONE api.raf loop; precompute waveform samples; keep it light on phones (the grid must fit a 340px-wide screen).`,
  },
]

function implPrompt(g) {
  return COMMON.split('<ID>').join(g.id) + `

YOUR TASK: implement the game "${g.title}" in ecg-site/js/fun/${g.id}.js and register it with:
  id: '${g.id}', icon: '${g.icon}', title: '${g.title}', order: ${g.order}, like: "${g.like}", tagline: '${g.tagline}'

${g.spec}

When it is done and tested, reply with a short report: what you built, how to play, every medical statement with its // src reference, test evidence (screenshots + "JS errors: none"), and any shared-file change you think is needed.`
}

function punchPrompt(g, prev) {
  return COMMON.split('<ID>').join(g.id) + `

YOUR TASK: you are the comedy writer and game-feel ("juice") polisher for the game "${g.title}" (ecg-site/js/fun/${g.id}.js), which another agent just built. Its report:
---
${String(prev || '').slice(0, 6000)}
---
Read the code and play it through screenshots + SNAP_STEPS. Then make it FUNNIER and more delightful without breaking anything:
- Rewrite and expand the Hebrew jokes so they really land for a nursing student: short, surprising, specific, several variants per situation; natural spoken Hebrew (not translated-sounding). Keep the feminine address, a strictly gender-neutral Shachar, the gentle tone, and the medical-accuracy rule (any medical claim keeps a // src comment you verified in the transcripts).
- Add juice where it is missing: micro-animations, particles, satisfying sounds, character reactions, a small shake on failure, a celebration on records, maybe one rare harmless surprise — while keeping the UI clean and readable on phones.
- Keep the code clean. Re-test everything (desktop 1280 + phone 390, no JS errors, cleanup after leaving) and LOOK at the screenshots.
Reply with a short report of what you changed.`
}

const QA_SCHEMA = {
  type: 'object',
  properties: {
    fixed: { type: 'array', items: { type: 'string' }, description: 'issues found and fixed' },
    remaining: { type: 'array', items: { type: 'string' }, description: 'issues you could not fix or that need a shared-file change' },
    medical_claims: { type: 'array', items: { type: 'object', properties: { text: { type: 'string' }, src: { type: 'string' }, verified: { type: 'boolean' } }, required: ['text', 'src', 'verified'] } },
    shakhar_mentions: { type: 'array', items: { type: 'string' }, description: 'every user-visible string mentioning Shachar, verbatim' },
    screenshots: { type: 'array', items: { type: 'string' } },
    verdict: { type: 'string', enum: ['ship', 'ship-with-notes', 'not-ready'] },
  },
  required: ['fixed', 'remaining', 'medical_claims', 'shakhar_mentions', 'screenshots', 'verdict'],
}

function qaPrompt(g, prev) {
  return COMMON.split('<ID>').join(g.id) + `

YOUR TASK: you are the strict FINAL QA for the game "${g.title}" (ecg-site/js/fun/${g.id}.js). Assume it has bugs; find them and FIX them in that file — you have the last word before it ships. The previous agent's report:
---
${String(prev || '').slice(0, 5000)}
---
Check with real evidence (screenshots + SNAP_STEPS / SNAP_EVAL):
1. Full flow at 1280 and 390 wide: start → play (simulate real inputs over several seconds) → lose/end → restart → back to the hub. No JS errors at any step.
2. Logic: scoring, collisions / hit-testing, difficulty ramp (fair, possible, not trivial), timers, best score (api.setBest / api.best), restart resets ALL state, no double start (start pressed twice, Enter spam), pause on hidden tab.
3. Cleanup: after navigating away nothing keeps running (rAF, timers, listeners, sounds), and re-entering the game works repeatedly.
4. Input: mouse, touch (pointer events), keyboard; no page-scroll hijacking outside active play; real <button>s with labels.
5. Layout: RTL correctness, no overflow at 340–390px, readable sizes, nothing overlapping, crisp canvases re-fitted on resize.
6. Hebrew: spelling and grammar, feminine address to the player, Shachar strictly gender-neutral, the name written "לי אור", natural phrasing. Humor gentle (no death/suffering jokes).
7. Medical claims: every medical statement must have a // src comment pointing to a transcript page that ACTUALLY supports it — open each cited transcript and verify; remove or rephrase anything unsupported. Mechanics must not teach anything wrong.
8. Originality: genre only; nothing copied from a specific game.
9. Forbidden strings absent (fetch( · XMLHttpRequest · serviceWorker · type="module" · </script), no external URLs or assets, no new globals, CSS classes prefixed fx-${g.id}-.
10. Performance: no heavy per-frame allocation, no unbounded arrays, no layout thrash inside the loop.
Fix everything you find, re-test, and return the structured report.`
}

const results = await pipeline(
  GAMES,
  g => agent(implPrompt(g), { label: `build:${g.id}`, phase: 'Build' }),
  (rep, g) => agent(punchPrompt(g, rep), { label: `punch:${g.id}`, phase: 'Punch-up' }),
  (rep, g) => agent(qaPrompt(g, rep), { label: `qa:${g.id}`, phase: 'QA', schema: QA_SCHEMA }).then(r => ({ id: g.id, title: g.title, qa: r })),
)
return results
