/* 💘 שידוכי קצב — a dating-app parody. Every rhythm is a profile, its ECG strip is the "photo".
   She decides: is the photo genuine (matches the bio) or a catfish? 12 profiles per round, a rare
   special profile, and every medical line is taken from the course (// src: comments).
   Everything time-based runs through one api.raf loop (delayed jobs, tweens, particles) and api.on, so leaving the page stops it all. */
(function () {
  'use strict';
  const h = U.h;

  const ROUND = 12;
  const LECT = { 'ecg2-atrial': 'אק״ג 2', 'ecg3-ventricular': 'אק״ג 3', 'ecg4-pacemakers-blocks': 'אק״ג 4' };

  const CSS = `
.fx-swipe-wrap{max-width:430px;margin:0 auto;direction:rtl;user-select:none;-webkit-user-select:none}
.fx-swipe-wrap *{box-sizing:border-box}
.fx-swipe-start-screen{text-align:center;padding:14px 4px 6px}
.fx-swipe-big{font-size:4.2rem;line-height:1;display:inline-block;animation:fx-swipe-bob 1.6s ease-in-out infinite}
@keyframes fx-swipe-bob{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-8px) rotate(6deg)}}
.fx-swipe-start-screen h3{font-size:1.7rem;margin:.2em 0 .1em}
.fx-swipe-lead{color:var(--ink-2);font-size:1.02rem;margin:6px 0 12px;line-height:1.5}
.fx-swipe-rules{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:12px 14px;margin:0 auto 14px;max-width:360px;font-size:.96rem;line-height:1.6;text-align:start}
.fx-swipe-best{color:var(--amber);font-weight:700;margin:8px 0 16px}
.fx-swipe-start{font-size:1.15rem;padding:14px 26px}
.fx-swipe-hud{display:flex;align-items:center;gap:10px;margin:4px 2px 10px;font-weight:700;color:var(--ink-2);font-variant-numeric:tabular-nums;font-size:.95rem}
.fx-swipe-bar{flex:1;height:8px;border-radius:99px;background:#eceef6;overflow:hidden}
.fx-swipe-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#f472b6,#e11d48);border-radius:99px;transition:width .4s}
.fx-swipe-combo{min-width:0;white-space:nowrap;background:#fff1e6;color:#c2410c;border-radius:99px;padding:2px 10px;font-weight:800}
.fx-swipe-combo.off{visibility:hidden}
.fx-swipe-combo.pop{animation:fx-swipe-cpop .35s ease-out}
@keyframes fx-swipe-cpop{0%{transform:scale(1.6)}100%{transform:scale(1)}}
.fx-swipe-deck{position:relative;height:470px;touch-action:none;overflow:hidden;border-radius:18px}
.fx-swipe-card{position:absolute;top:6px;left:0;right:0;margin:0 auto;width:min(340px,calc(100% - 16px));height:462px;background:#fff;border-radius:20px;box-shadow:0 2px 4px rgba(16,24,40,.06),0 12px 28px rgba(16,24,40,.14);overflow:hidden;display:flex;flex-direction:column;cursor:grab;touch-action:none;will-change:transform}
.fx-swipe-card:active{cursor:grabbing}
.fx-swipe-card.fx-swipe-enter{animation:fx-swipe-enter .38s cubic-bezier(.2,1.3,.5,1)}
@keyframes fx-swipe-enter{from{transform:translateY(24px) scale(.9);opacity:.3}to{transform:none;opacity:1}}
.fx-swipe-photo{position:relative;height:150px;flex-shrink:0;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(120% 90% at 50% 25%,#0f3d2a,#04140c);color:#38f59a;border-bottom:1px solid #0b2e21}
.fx-swipe-photo.love{background:#fff6f5;color:#e11d48;border-bottom:1px solid #f6dcd9}
.fx-swipe-photo.scan::after{content:"";position:absolute;left:0;right:0;top:-30px;height:30px;background:linear-gradient(transparent,rgba(56,245,154,.26),transparent);animation:fx-swipe-scan 2.6s linear infinite;pointer-events:none}
.fx-swipe-photo.love.scan::after{background:linear-gradient(transparent,rgba(225,29,72,.16),transparent)}
@keyframes fx-swipe-scan{to{top:100%}}
.fx-swipe-photo .ecg-strip{width:100%;height:100%;display:flex;align-items:center;justify-content:center}
.fx-swipe-photo svg.ecg-svg{width:100%!important;height:100%!important;max-width:none!important;min-width:0!important}
.fx-swipe-photo-tag{position:absolute;top:8px;right:10px;font-size:.72rem;background:rgba(0,0,0,.42);color:#e5fff1;border-radius:99px;padding:2px 9px;direction:rtl;pointer-events:none}
.fx-swipe-photo.love .fx-swipe-photo-tag{background:rgba(225,29,72,.85);color:#fff}
.fx-swipe-body{padding:10px 16px 12px;display:flex;flex-direction:column;gap:4px;flex:1;min-height:0;overflow:hidden}
.fx-swipe-name{font-size:1.5rem;font-weight:800;line-height:1.2}
.fx-swipe-age{font-size:.78rem;color:var(--muted);font-weight:500;margin-inline-start:6px}
.fx-swipe-dist{color:var(--muted);font-size:.92rem}
.fx-swipe-bio{font-size:.94rem;line-height:1.5;color:var(--ink)}
.fx-swipe-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.fx-swipe-tag{font-size:.82rem;padding:3px 10px;border-radius:99px;background:#f1f3f9;color:var(--ink-2)}
.fx-swipe-wants{margin-top:auto;font-size:.88rem;background:var(--primary-soft);color:var(--primary-2);padding:8px 10px;border-radius:12px;line-height:1.4}
.fx-swipe-stamp{position:absolute;top:166px;font-weight:900;font-size:1.45rem;border:4px solid;border-radius:12px;padding:2px 12px;opacity:0;pointer-events:none;background:rgba(255,255,255,.75);z-index:4}
.fx-swipe-stamp-ok{right:14px;color:#15803d;border-color:#15803d;transform:rotate(-12deg)}
.fx-swipe-stamp-no{left:14px;color:#b91c1c;border-color:#b91c1c;transform:rotate(12deg)}
.fx-swipe-bubble{position:absolute;bottom:14px;left:50%;transform:translateX(-50%) scale(.6);background:#1d2433;color:#fff;padding:8px 14px;border-radius:14px;font-weight:700;opacity:0;transition:opacity .2s,transform .2s;white-space:nowrap;pointer-events:none;z-index:5}
.fx-swipe-bubble.on{opacity:1;transform:translateX(-50%) scale(1)}
.fx-swipe-fx{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:60}
.fx-swipe-flash{position:absolute;inset:0;pointer-events:none;opacity:0;z-index:48;background:radial-gradient(closest-side,rgba(220,38,38,0) 45%,rgba(220,38,38,.38))}
.fx-swipe-flash.on{animation:fx-swipe-flash .55s ease-out}
@keyframes fx-swipe-flash{0%{opacity:1}100%{opacity:0}}
.fx-swipe-banner{position:absolute;left:0;right:0;top:8px;text-align:center;pointer-events:none;z-index:80}
.fx-swipe-banner span{display:inline-block;max-width:92%;background:#1d2433;color:#fff;font-weight:800;padding:8px 16px;border-radius:99px;box-shadow:0 8px 20px rgba(0,0,0,.25);animation:fx-swipe-banner 1.3s ease-out forwards}
@keyframes fx-swipe-banner{0%{transform:scale(.4);opacity:0}14%{transform:scale(1.08);opacity:1}24%{transform:scale(1)}78%{opacity:1}100%{opacity:0;transform:translateY(-18px)}}
.fx-swipe-deck.fx-swipe-shake{animation:fx-swipe-shake .42s}
@keyframes fx-swipe-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(2px)}}
.fx-swipe-reveal{position:absolute;inset:0;z-index:70;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(15,20,35,.5)}
.fx-swipe-reveal.on{display:flex}
.fx-swipe-rbox{background:#fff;border-radius:22px;padding:20px 18px 18px;width:100%;max-width:340px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3);animation:fx-swipe-pop .35s cubic-bezier(.2,1.4,.5,1)}
@keyframes fx-swipe-pop{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}
.fx-swipe-remoji{font-size:3rem;line-height:1;display:inline-block;animation:fx-swipe-bob 1.2s ease-in-out infinite}
.fx-swipe-rtitle{font-size:1.45rem;font-weight:800;margin:6px 0 6px}
.fx-swipe-rbody{color:var(--ink-2);font-size:1rem;line-height:1.5;margin:0 0 10px}
.fx-swipe-clue{background:var(--accent-soft);border:1px dashed #8bd7cd;border-radius:12px;padding:10px 12px;font-size:.92rem;line-height:1.5;color:var(--ink);text-align:start;margin-bottom:12px}
.fx-swipe-src{display:block;color:var(--muted);font-size:.76rem;margin-top:4px}
.fx-swipe-actions{display:flex;justify-content:center;align-items:center;gap:34px;margin-top:12px;direction:ltr}
.fx-swipe-round{width:72px;height:72px;border-radius:50%;border:2px solid;display:grid;place-items:center;font-size:1.9rem;cursor:pointer;background:#fff;box-shadow:var(--shadow);transition:transform .1s;padding:0;font-family:inherit}
.fx-swipe-round:hover{transform:scale(1.06)}
.fx-swipe-round:active{transform:scale(.94)}
.fx-swipe-round-no{border-color:#f0a3a3}
.fx-swipe-round-ok{border-color:#86d9a2}
.fx-swipe-hint{display:flex;justify-content:center;gap:10px;color:var(--muted);font-size:.84rem;margin-top:8px;direction:ltr}
.fx-swipe-end{text-align:center;padding-top:6px}
.fx-swipe-score{font-size:3.4rem;font-weight:900;line-height:1;color:var(--primary-2);font-variant-numeric:tabular-nums;margin:4px 0}
.fx-swipe-rank{font-size:1.5rem;font-weight:800;margin:8px 0 4px}
.fx-swipe-stats{display:grid;gap:8px;max-width:330px;margin:14px auto}
.fx-swipe-stats span{background:#fff;border:1px solid var(--line);border-radius:12px;padding:8px 12px;font-size:.92rem;text-align:center}
.fx-swipe-newbest{color:var(--amber);font-weight:800;font-size:1.1rem;margin-bottom:6px}
.fx-swipe-endbtns{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}
@media (max-width:420px){
  .fx-swipe-deck{height:474px}
  .fx-swipe-card{height:452px}
  .fx-swipe-photo{height:124px}
  .fx-swipe-stamp{top:132px}
  .fx-swipe-round{width:62px;height:62px;font-size:1.6rem}
  .fx-swipe-actions{gap:26px}
  .fx-swipe-name{font-size:1.3rem}
}`;

  /* ---------- roster: each rhythm is a character ---------- */
  // catfish: photos that a bio could be mistaken for, but always visibly different on lead II
  const PROFILES = [
    { key: 'nsr', nick: 'סינוס', lab: 'קצב סינוס תקין', src: 'ecg2-atrial:p002',
      bios: [
        ['סדיר כמו שעון משמרות. גל P לפני כל QRS, בלי הפתעות 📋', 'הבטחתי לאמא שאהיה "נורמלי". עד עכשיו עובד 🙂'], // src: ecg2-atrial:p002
        ['גל P לפני כל QRS, והקצב סדיר. משעמם בחיוב, אני יודע 😌', 'אין לי ריגושים. יש לי מיטה שקטה, ופעמון שלא מצלצל בשתיים בלילה 🌙'], // src: ecg2-atrial:p002
      ],
      clue: 'גל P לפני כל QRS, והקצב סדיר', // src: ecg2-atrial:p002
      catfish: ['afib', 'vt', 'paced-v', 'avb2-mobitz2'],
      tags: ['📋 לו"ז מסודר', '📚 קריאה לפני השינה', '🥗 ארוחה בזמן'] },
    { key: 'sinus-brady', nick: 'איתן', lab: 'ברדיקרדיה סינוסית', src: 'ecg2-atrial:p009',
      bios: [
        ['פחות מ-60 פעימות בדקה, ואני מגיע בכבוד 🐢', 'כשכולם רצים לעמדה, אני עושה תה. בסוף כולם מגיעים אליי 🫖'], // src: ecg2-atrial:p009
        ['הקצב שלי נמוך והשקט שלי גבוה. אל תעירו אותי לפני הקפה 😴', 'תנומה של חמש דקות זה לא פרויקט, זה אורח חיים 🛋️'], // src: ecg2-atrial:p009
      ],
      clue: 'פחות מ-60 פעימות בדקה', // src: ecg2-atrial:p009
      catfish: ['sinus-tachy', 'afib', 'vt'],
      tags: ['🛋️ ספה', '🐢 צעידות איטיות', '🫖 תה ירוק'] },
    { key: 'sinus-tachy', nick: 'טל', lab: 'טכיקרדיה סינוסית', src: 'ecg2-atrial:p006',
      bios: [
        ['מעל 100 פעימות בדקה ואני עדיין מחייך. הקפה השלישי כבר בדרך ☕☕☕', 'רץ לתחנה לפני שהפעמון מספיק לצלצל פעמיים ⚡'], // src: ecg2-atrial:p006
        ['אני מהיר, נלהב, ותמיד בדרך למשהו. מעל 100 בדקה ועדיין מסכם את המשמרת 🏃', 'שאלו אותי אם אני בסדר. עניתי "אני בטכיקרדיה" כאילו זה מחמאה ✨'], // src: ecg2-atrial:p006
      ],
      clue: 'מעל 100 פעימות בדקה', // src: ecg2-atrial:p006
      catfish: ['sinus-brady', 'afib', 'paced-v'],
      tags: ['☕ קפאין', '🏃 ריצה', '⚡ קפה שלישי'] },
    { key: 'sinus-arrhythmia', nick: 'נועם', lab: 'הפרעת קצב סינוסית – סינוס ארריתמיה', src: 'ecg2-atrial:p012',
      bios: [
        ['הקצב שלי עולה עם כל שאיפה ויורד עם כל נשיפה. מדיטציה בלי מדריך 🧘', 'שואלים אותי מה הקצב שלי. אני עונה בשאיפה ונשיפה 🌬️'], // src: ecg2-atrial:p012
        ['בכל נשימה אני קצת אחר. חותם מסמכים באותה נשימה 🌿', 'שאפתי, נשפתי, והרווחים ביניהם שינו צורה. זה הכול 🎶'], // src: ecg2-atrial:p012
      ],
      clue: 'הרווחים בין הפעימות משתנים עם הנשימה', // src: ecg2-atrial:p012
      catfish: ['vt', 'paced-v', 'avb2-mobitz2'],
      tags: ['🧘 מדיטציה', '🌿 טיולים', '🎶 שירים בנסיעה'] },
    { key: 'pac', nick: 'פאקו', lab: 'PAC – פעימה עלייתית מוקדמת', src: 'ecg2-atrial:p016',
      bios: [
        ['תמיד מגיע קצת לפני הזמן שלי. פעימה מוקדמת, אבל עם לב טוב 🎈', 'לא מתכוון להפריע. פשוט הגעתי מוקדם לישיבת צוות 🗂️'], // src: ecg2-atrial:p016
        ['הקצב שלי רגיל, ואז פתאום אני מוקדם בשתי דקות. ככה אני מכיר את כולם 🙋', 'בדרך כלל אני מדויק. הפעם הייתי מדויק לפני שהגעתי 📞'], // src: ecg2-atrial:p016
      ],
      clue: 'פעימה מוקדמת אחת, שיוצרת רווח P-P קצר', // src: ecg2-atrial:p016
      catfish: ['afib', 'vt', 'avb2-mobitz2'],
      tags: ['🗂️ ישיבות צוות', '🔔 פעמונים', '🍕 פיצה'] },
    { key: 'pvc', nick: 'פיטר', lab: 'PVC – פעימה חדרית מוקדמת', src: 'ecg3-ventricular:p003',
      bios: [
        ['תמיד מגיע מוקדם למסיבה, רחב ומשונה, אבל עם לב טוב 🎉', 'בלי P לפני, בלי הזמנה, בלי בעיה. פשוט מופיע 🎈'], // src: ecg3-ventricular:p003
        ['לא מחכה לתור. רחב, חד, ומופיע עכשיו 🎤', 'אחרי כל הופעה אני מציע קפה לכולם. זה נימוס של פעם ☕'], // src: ecg3-ventricular:p003
      ],
      clue: 'QRS רחב ומוקדם, בלי גל P לפניו', // src: ecg3-ventricular:p003
      catfish: ['afib', 'paced-v', 'avb2-mobitz2'],
      tags: ['🎉 מסיבות', '🎤 קריוקי', '🌶️ טעם של פעם'] },
    { key: 'svt', nick: 'שרון', lab: 'SVT – טכיקרדיה על-חדרית', src: 'ecg2-atrial:p025',
      bios: [
        ['סדיר ומהיר, ובלי גלי P ברורים. תעשו מזה מה שאתם רוצים 🏃', 'יכול להגיע מכל מקום בפרוזדורים, ואין לי כתובת קבועה 🗺️'], // src: ecg2-atrial:p025
        ['מהיר וסדיר, והסיפור שלי קצר. הסוף תמיד מפתיע 🎢', 'מתפתח על הרצועה כמו סרט מתח, רק בלי הפרסומות 🎬'], // src: ecg2-atrial:p025
      ],
      clue: 'קצב מהיר וסדיר, בלי גלי P ברורים', // src: ecg2-atrial:p025
      catfish: ['afib', 'sinus-brady', 'avb2-mobitz1'],
      tags: ['🎬 סדרות מתח', '🏃 ספורט', '🧃 מיץ מהמקרר'] },
    { key: 'aflutter', nick: 'רוני', lab: 'רפרוף עליות – Atrial Flutter', src: 'ecg2-atrial:p026',
      bios: [
        ['יש לי "שיני מסור" לאורך כל הרצועה. אני לא עובד בשבילכם, אני עובד בשביל הפרוזדור 🪚', 'לא מתעייף. פשוט חוזר על עצמי במדויק 🔁'], // src: ecg2-atrial:p026
        ['הפרוזדורים שלי עובדים מהר מאוד. החדרים נעים בין 75 ל-150, בדרך כלל 🎢', 'לפעמים אני מסודר, לפעמים מסתובב. תלוי בכיוון הרוח 🌀'], // src: ecg2-atrial:p026
      ],
      clue: 'גלי F בצורת "שיני מסור" לאורך הרצועה', // src: ecg2-atrial:p026
      catfish: ['sinus-brady', 'vt', 'paced-v'],
      tags: ['🪚 מסורים', '🎢 רכבות הרים', '🔁 סדרות חוזרות'] },
    { key: 'afib', nick: 'אפי', lab: 'פרפור עליות – Atrial Fibrillation', src: 'ecg2-atrial:p040',
      bios: [
        ['אין לי תוכניות, ובטח שלא קצב סדיר 🎲', 'אין לי גל P ברור ואין לי לוח זמנים. מי צריך כאלה? 🌀'], // src: ecg2-atrial:p040
        ['היום הרווחים קצרים, מחר ארוכים. אף אחד לא יודע מה יהיה 🌪️', 'אני לא מתייגע מלהפתיע. הקצב שלי תמיד לא סדיר 😎'], // src: ecg2-atrial:p041
      ],
      clue: 'לא סדיר, ובלי גל P ברור', // src: ecg2-atrial:p040
      catfish: ['nsr', 'sinus-brady', 'svt'],
      tags: ['🎲 הפתעות', '🌀 ספונטניות', '🧭 בלי מפה'] },
    { key: 'avb1', nick: 'דני', lab: 'חסם AV דרגה ראשונה', src: 'ecg4-pacemakers-blocks:p005',
      bios: [
        ['אני תמיד קצת מאחר. הכול מגיע, רק בשנייה אחרי כולם ⏳', 'ה-PR שלי מעל 0.20 שניות, ואני אוהב לקחת את הזמן 🐌'], // src: ecg4-pacemakers-blocks:p005
        ['הקשר שלי נוסע בתחבורה ציבורית. מגיע, רק מאוחר 🚌', 'בכל פעימה אני מגיע, רק אחרי רגע ארוך יותר מהרגיל 🫠'], // src: ecg4-pacemakers-blocks:p005
      ],
      clue: 'מרווח PR מעל 0.20 שניות', // src: ecg4-pacemakers-blocks:p005
      catfish: ['vt', 'afib', 'paced-v'],
      tags: ['🚌 תחבורה ציבורית', '⏳ סבלנות', '🐌 טיולים בלי תכנון'] },
    { key: 'avb2-mobitz1', nick: 'מוטי', lab: 'חסם AV דרגה שנייה – מוביץ 1', src: 'ecg4-pacemakers-blocks:p007',
      bios: [
        ['כל פעימה מתארכת קצת יותר, ואז פתאום פעימה נעלמת 👻', 'אני לא בוגד, אני רק מתארך. ואז אני נשמט לרגע 🎞️'], // src: ecg4-pacemakers-blocks:p007
        ['יש לי מחזור קבוע של איחורים, וכל פעם הוא מפתיע מחדש 🔄', 'מי שסופר לי פעימות מבין למה אני הכי מסתורי 🕵️'], // src: ecg4-pacemakers-blocks:p007
      ],
      clue: 'ה-PR מתארך בכל פעימה, עד שפעימה נשמטת', // src: ecg4-pacemakers-blocks:p007
      catfish: ['afib', 'vt', 'paced-v'],
      tags: ['👻 הפתעות', '🎞️ סרטים ישנים', '🔄 שגרות'] },
    { key: 'avb2-mobitz2', nick: 'בני', lab: 'חסם AV דרגה שנייה – מוביץ 2', src: 'ecg4-pacemakers-blocks:p009',
      bios: [
        ['אני תמיד באותו זמן בדיוק, גם כשאני מפספס 🎯', 'ה-PR שלי קבוע, כמו שעון. רק לפעמים אני שוכח לשלוח QRS 🫠'], // src: ecg4-pacemakers-blocks:p009
        ['קבוע, מסודר, מדויק. והאמת? לפעמים פשוט מדלג 🙃', 'הרבה זמן לא שאלו אותי למה. ה-PR שלי נאמן לעצמו 📏'], // src: ecg4-pacemakers-blocks:p009
      ],
      clue: 'ה-PR קבוע, ולפעמים P בלי QRS אחריו', // src: ecg4-pacemakers-blocks:p009
      catfish: ['vt', 'afib', 'pvc'],
      tags: ['🎯 דיוק', '📏 מדידות', '🗓️ לוח שנה'] },
    { key: 'avb3', nick: 'גדי', lab: 'חסם AV מלא – דרגה שלישית', src: 'ecg4-pacemakers-blocks:p004',
      bios: [
        ['ה-P שלי וה-QRS שלי גרושים. כל אחד חי את החיים שלו 💔', 'שניהם שם, אבל לא מדברים. כמו משמרת לילה בלי תקשורת 🌙'], // src: ecg4-pacemakers-blocks:p004
        ['אני לא מחכה לאף אחד. הפרוזדור עושה את שלו, החדרים את שלהם 🎭', 'יש לי שני קצבים שלא נפגשים. סיפור ארוך, כוס קפה ארוכה 📖'], // src: ecg4-pacemakers-blocks:p004
      ],
      clue: 'ה-P לא מוביל ל-QRS, כל אחד בקצב שלו', // src: ecg4-pacemakers-blocks:p004
      catfish: ['sinus-tachy', 'afib', 'vt'],
      tags: ['🌙 לילות', '📖 סיפורים ארוכים', '🎭 דרמה'] },
    { key: 'paced-v', nick: 'רובי', lab: 'קצב קוצב חדרי – Ventricular Paced', src: 'ecg4-pacemakers-blocks:p038',
      bios: [
        ['יש לי ספייק לפני כל פעימה. קצת רובוטי, אבל תמיד בזמן 🤖', 'הקוצב מנהל את הקצב, ואני רק מגיב בהתאם 🎛️'], // src: ecg4-pacemakers-blocks:p038
        ['בזמן? אני תמיד בזמן. אפילו בחגים 🎄', 'לפני כל QRS יש לי ספייק. זה הסימן שלי, כמו חתימה 🖊️'], // src: ecg4-pacemakers-blocks:p038
      ],
      clue: 'ספייק (גירוי) לפני כל QRS', // src: ecg4-pacemakers-blocks:p038
      catfish: ['nsr', 'afib', 'sinus-brady'],
      tags: ['🤖 טכנולוגיה', '🎛️ כפתורים', '🎄 חגים'] },
    { key: 'vt', nick: 'ורדי', lab: 'טכיקרדיה חדרית – VT', src: 'ecg3-ventricular:p013',
      bios: [
        ['מהיר, רחב ודרמטי. שידוך רגוע? לא אצלי 💃', 'שלוש פעימות מוקדמות ברצף ואני כבר במרכז הבמה 🎭'], // src: ecg3-ventricular:p013
        ['מעל 100 בדקה, רחב, ובלי גלי P. אני לא נכנס בשקט 🎺', 'בלי התנצלות, עם הרבה אנרגיה, ועם כוכב אחד בכל מופע 🔥'], // src: ecg3-ventricular:p013
      ],
      clue: 'QRS רחב ומהיר, מעל 100 בדקה, בלי גלי P', // src: ecg3-ventricular:p013
      catfish: ['nsr', 'sinus-brady', 'afib'],
      tags: ['💃 ריקודים', '🎺 תזמורות', '🔥 אנרגיה'] },
  ];
  const PROFILE = {};
  PROFILES.forEach(p => { PROFILE[p.key] = p; });

  const TAGS_POOL = ['☕ קפה מהמכונה בלובי', '🌙 משמרות לילה', '📝 סיכומים בכתב יד', '🔔 פעמונים שקוראים', '🍕 פיצה ב-3 לפנות בוקר', '📚 ספרים עם הערות בשוליים', '😴 תנומה של חמש דקות', '🎧 פודקאסטים בנסיעה', '🗂️ טפסים מסודרים לפי צבע', '🧩 תשבצים בהפסקות', '📎 מחזיקה כל דף בסיכה', '🧦 גרביים מתאימות (לפעמים)'];
  const DIST = ['במרחק שני חדרים ממך', 'במרחק פרוזדור וחצי', 'במרחק משמרת לילה אחת', 'במרחק חדר המתנה אחד', 'במרחק עמדת האחיות', 'במרחק קוצב אחד', 'במרחק של לב אחד ממך', 'במרחק של מכונת קפה אחת (תקועה)'];
  const WANTS = ['קשר יציב, בלי הפתעות', 'מישהו שמגיע בזמן לכל משמרת', 'מישהו שיודע לקרוא רצועה', 'שותף/ה לקפה בהפסקה', 'מישהו שלא נבהל מפעמון', 'מישהו שמבין ש"עוד חצי שעה" זה בערך "בקרוב"', 'מישהו שמסכם בכתב יד ולא מתלונן על הכתב'];
  const START_LINES = [
    'כל פרופיל הוא קצב לב. השאלה היא אם הוא באמת מה שהוא כותב בביו 🔍',
    'אחרי שלוש משמרות לילה כל פרופיל נראה לך כמו קאטפיש. השאלה איזה ☕',
    'לא הכול מה שנראה ברצועה. במיוחד לא מי שכותב "אני סדיר" 😏',
    'שידוכים מתחילים בפרופיל. ולפעמים בעיניים עייפות של משמרת 🌙',
  ];
  const DRAG_R = ['אולי? אולי 👀', 'נראה לי אמיתי… 🤔', 'הביו נשמע טוב, בואי נבדוק 😏'];
  const DRAG_L = ['קאטפיש? 🕵️', 'הביו מחייך יותר מדי 😒', 'לא נראה לי… 🚩'];
  const STREAK = [
    ['🔥 שלוש ברצף! את בזרם', '🔥 שלוש ברצף. הקפה התחיל לעבוד'],
    ['🔥🔥 חמש ברצף! העמדה מתחילה לקנא', '🔥🔥 חמש! הרצועה כבר מחייכת אלייך'],
    ['🔥🔥🔥 שמונה! מישהו צריך לרשום את זה בדו"ח', '🔥🔥🔥 שמונה ברצף. זה כבר תורנות שלמה'],
  ];
  const STREAK_BIG = ['🔥🔥🔥 {n} ברצף! את על אש', '🔥🔥🔥 {n} ברצף. זו כבר משמרת של שיא'];
  const STREAK_BREAK = ['הרצף נשבר… קורה 🙈', 'הרצף נפל, הכבוד נשאר 🫡', 'נשבר הרצף. נשבר גם הקפה 😅'];

  const LINES = {
    good: [
      ['זה מאץ׳! 💞', 'הרצועה והביו מסתדרים. אפשר להזמין קפה ☕'],
      ['זה מאץ׳! 💞', 'פרופיל ישר ומדויק. מכבדים 👏'],
      ['זה מאץ׳! 💞', 'בלי קאטפיש הפעם. חכמה 🧠'],
      ['זה מאץ׳! 💞', 'הביו הבטיח, הרצועה אישרה. שידוך מוכח 📋'],
      ['זה מאץ׳! 💞', 'לא כל פרופיל משקר. את רואה? 😇'],
    ],
    catch: [
      ['תפסת קאטפיש! 🔍', 'יפה. הביו הבטיח משהו, והרצועה סיפרה סיפור אחר'],
      ['תפסת קאטפיש! 🔍', 'עין של שדכנית מוסמכת. כמעט מקצועית 📋'],
      ['תפסת קאטפיש! 🔍', 'הביו אמר "סדיר", הרצועה אמרה "ממש לא" 😏'],
      ['תפסת קאטפיש! 🔍', 'הפרופיל ניסה להיראות רגוע, אבל הרצועה לא קנתה את זה 🕵️'],
    ],
    miss: [
      ['אוי 🙈', 'טעות קורה לכל שדכנית, גם לוותיקות ☕'],
      ['אוי 🙈', 'נו, מתלמדת. הכול עוד לפניך 📝'],
      ['הרצועה שיחקה איתך 😵', 'בפעם הבאה קראי אותה פעמיים לפני שמחליקים 🙃'],
      ['אוף, לא הלך 🙈', 'קאטפיש הוא לא קללה. זה תחביב של פרופילים 😅'],
    ],
    refuse: ['בטוחה? 🥺', 'אני אחכה כאן 🥺', 'רק לחיצה אחת על הירוק 💚', 'הפרופיל ביקש שתחשבי על זה עוד דקה 🥺'],
    love: ['הרצועה הזאת שלך. ובעצם, גם הפרופיל 💗', 'תמיד היה. ולא נדרש אפילו קאטפיש אחד כדי להוכיח את זה 😉', 'הלב הזה כבר הוזמן לקפה. בשם שחר 💘'],
  };
  const RANKS = {
    12: { emoji: '👑', title: 'מלכת השידוכים 👑', lines: ['לא פספסת אף קאטפיש. הרצועה כבר מפחדת ממך.', 'מעכשיו כל מי שמחפש שידוך במחלקה מגיע אלייך 💘', 'מכונת הקפה מכבדת אותך עכשיו. זה רשמי ☕'] },
    9: { emoji: '🩺', title: 'שדכנית בכירה במחלקה 🩺', lines: ['כמעט מושלם. כמה קאטפישים חמקו, כמו הקפה האחרון של הלילה ☕', 'עוד קצת דיוק, והסיכום שלך יהיה מדויק יותר מהביו של כולם 📝'] },
    6: { emoji: '📋', title: 'שדכנית מוסמכת 📋', lines: ['לא רע בכלל. עוד כמה משמרות ואת נכנסת לתורנות שידוכים 🌙', 'כמה טעויות ועוד הרבה חיוכים. ככה מתחילים 🙂'] },
    0: { emoji: '📝', title: 'שדכנית מתלמדת 📝', lines: ['שלחי את הסיכום לראש המחלקה, בלי פחד, רק עם חיוך 📝', 'כל מומחית התחילה מכאן. גם הרצועה 🙃', 'הפעם הבאה תהיה טובה יותר. זה כמעט חוק טבע 😌'] },
  };
  const rankOf = s => (s === ROUND ? RANKS[12] : s >= 9 ? RANKS[9] : s >= 6 ? RANKS[6] : RANKS[0]);
  const streakTier = n => (n >= 8 ? 2 : n >= 5 ? 1 : 0);

  FUN.register({
    id: 'swipe', icon: '💘', title: 'שידוכי קצב', order: 3, like: 'בסגנון אפליקציות היכרויות',
    tagline: 'אפליקציית היכרויות לקצבי לב. התמונה באמת מתאימה לפרופיל – או שזה קאטפיש?',
    mount: function (stage, api) {
      FUN.css('swipe', CSS);
      const R = api.rng;
      const wrap = h('div.fx-swipe-wrap');
      stage.appendChild(wrap);

      const game = {
        phase: 'start', pos: 0, deck: [], scored: 0, score: 0, genTotal: 0, catTotal: 0, genHits: 0, catHits: 0,
        streak: 0, bestStreak: 0, rounds: 0, frames: 0, newBest: false, lastOutcome: null,
        debug: { forceLove: false },
      };
      let el = {}; // DOM refs of the current game screen
      let fxCtx = null, fxW = 0, fxH = 0, parts = [], dirty = false, paused = false, shownStreak = 0;

      /* ---------- sounds: every correct answer climbs a little higher ---------- */
      const SFX = {
        yes() { api.sound.seq([[523, 70], [659, 70], [784, 120]], { type: 'triangle', vol: 0.08 }); },
        no() { api.sound.beep(300, 160, { type: 'triangle', vol: 0.08, slide: 180 }); },
        hit() { api.sound.seq([[660, 80], [880, 80], [1320, 160]], { type: 'sine', vol: 0.09 }); },
        combo(n) { api.sound.beep(560 + Math.min(n, 10) * 70, 110, { type: 'triangle', vol: 0.07, slide: 900 + Math.min(n, 10) * 60 }); },
        miss() { api.sound.beep(190, 260, { type: 'sawtooth', vol: 0.06, slide: 120 }); },
        love() { api.sound.seq([[523, 90], [659, 90], [784, 90], [1046, 280]], { type: 'sine', vol: 0.1 }); },
        refuse() { api.sound.beep(220, 110, { type: 'square', vol: 0.04 }); api.sound.beep(180, 130, { type: 'square', vol: 0.04, delay: 130 }); },
        drag() { api.sound.beep(740, 40, { type: 'sine', vol: 0.03 }); },
        fanfare() { api.sound.seq([[523, 100], [659, 100], [784, 100], [1046, 320]], { vol: 0.09 }); },
        count() { api.sound.beep(880, 30, { type: 'square', vol: 0.02 }); },
      };

      /* ---------- particles (one shared canvas, one raf loop, capped) ---------- */
      const EMOJI = { good: ['💚', '✨', '💖', '⭐'], bad: ['🚩', '💥', '🙈'], love: ['❤️', '💗', '💖', '💘', '💞'], fire: ['🔥', '✨', '🔥'] };
      function burst(kind, n) {
        if (!fxCtx) return;
        const cx = fxW / 2, cy = fxH * 0.42, set = EMOJI[kind];
        for (let i = 0; i < n; i++) {
          const a = R.range(-Math.PI * 0.95, -Math.PI * 0.05), sp = R.range(160, 420);
          parts.push({ x: cx + R.range(-30, 30), y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: R.range(0.9, 1.5), max: 1.5, t: set[i % set.length], size: R.range(18, 28) });
        }
        if (parts.length > 160) parts.splice(0, parts.length - 160);
        dirty = true;
      }
      function shake() {
        const d = el.deck; if (!d) return;
        d.classList.remove('fx-swipe-shake'); void d.offsetWidth; d.classList.add('fx-swipe-shake');
        later(450, () => d.classList.remove('fx-swipe-shake'));
      }
      function flashRed() {
        const f = el.flash; if (!f) return;
        f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
      }
      // a short banner over the deck ("🔥 שלוש ברצף!"), removed by its own timer
      function banner(text, ms) {
        const d = el.deck; if (!d) return;
        const b = h('div.fx-swipe-banner', null, h('span', { html: U.rich(text) }));
        d.appendChild(b);
        later(ms || 1300, () => b.remove());
      }
      /* ONE animation loop drives everything: delayed jobs (later), score tweens and particles.
         Nothing is registered per event, so the page's cleanup list stays small however long she plays.
         When the tab is hidden the loop is paused and jobs resume where they left off. */
      let jobs = [], tweens = [];
      function later(ms, fn) { jobs.push({ left: ms / 1000, fn: fn }); }
      api.raf(function (dt) {
        game.frames++;
        if (paused) return;
        for (let i = jobs.length - 1; i >= 0; i--) {
          const j = jobs[i];
          j.left -= dt;
          if (j.left <= 0) { jobs.splice(i, 1); j.fn(); }
        }
        for (let i = tweens.length - 1; i >= 0; i--) { if (tweens[i](dt) === false) tweens.splice(i, 1); }
        if (!fxCtx) return;
        if (!parts.length) { if (dirty) { fxCtx.clearRect(0, 0, fxW, fxH); dirty = false; } return; }
        fxCtx.clearRect(0, 0, fxW, fxH);
        for (let i = parts.length - 1; i >= 0; i--) {
          const p = parts[i];
          p.life -= dt;
          if (p.life <= 0) { parts.splice(i, 1); continue; }
          p.vy += 620 * dt; p.vx *= 1 - 1.4 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          fxCtx.globalAlpha = Math.min(1, p.life / 0.4);
          fxCtx.font = p.size + 'px serif';
          fxCtx.fillText(p.t, p.x, p.y);
        }
        fxCtx.globalAlpha = 1;
        dirty = true;
      });
      // leaving mid-round keeps the matches already made as a record
      api.onLeave(function () { if (game.phase !== 'start' && game.phase !== 'end' && game.score > 0) api.setBest(game.score); });
      api.on(window, 'resize', fitFx);
      api.on(document, 'visibilitychange', function () {
        paused = document.hidden;
        if (paused) { const c = front(); if (c && c.dragging) springBack(c); }
      });
      function fitFx() {
        if (!el.deck || !el.fx) return;
        fxCtx = api.fit(el.fx, el.deck.clientWidth, el.deck.clientHeight);
        fxW = el.deck.clientWidth; fxH = el.deck.clientHeight;
        dirty = true;
      }

      /* ---------- deck building ---------- */
      function buildDeck(love) {
        const pool = R.shuffle(PROFILES).slice(0, ROUND);
        const nGen = R.chance(0.5) ? 7 : 6; // about 55% genuine
        const flags = R.shuffle(pool.map((_, i) => i < nGen));
        const cards = pool.map(function (p, i) {
          const genuine = flags[i];
          const claim = ECG.make(p.key, R.int(1, 999999999));
          // ramp: the first four catfish are the most obvious pair for each profile, later ones are any pair
          const photoKey = genuine ? p.key : (i < 4 ? p.catfish[0] : R.pick(p.catfish));
          const photo = genuine ? claim : ECG.make(photoKey, R.int(1, 999999999));
          return {
            love: false, genuine, nick: p.nick, src: p.src, clue: p.clue, lab: p.lab,
            rate: claim.truth.rate, dist: R.pick(DIST),
            bio: R.pick(p.bios), tags: R.shuffle(p.tags).slice(0, 2).concat([R.pick(TAGS_POOL)]),
            wants: R.pick(WANTS), wantLabel: 'מחפש:',
            photo, photoKey, photoLab: PROFILE[photoKey] ? PROFILE[photoKey].lab : '',
          };
        });
        if (love) {
          cards.splice(R.int(5, 9), 0, { // position 6-10 of 13
            love: true, genuine: true, nick: 'שחר', rate: 150, dist: 'במרחק של לב אחד ממך', src: '', clue: '', lab: '',
            bio: ['בניתי את האתר הזה בלילות, עם קפה ביד 🌙', 'בפעם הראשונה שראיתי אותך הדופק שלי הגיע ל-150 💓', 'והוא עדיין לא מתייצב. מסתבר שככה זה כשמסתכלים עלייך 💗'],
            tags: ['💗 לי אור', '💗 לי אור', '💗 עוד קצת לי אור'], wants: 'לי אור', wantLabel: 'מחפש/ת:',
          });
        }
        return cards;
      }

      /* ---------- card DOM ---------- */
      function makeEl(c) {
        const scan = api.reducedMotion ? '' : '.scan';
        const photoNode = c.love
          ? ECG.loveStrip({ pxPerMm: 3 })
          : ECG.strip(c.photo, { pxPerMm: 2.4, heightMm: 46, calibration: false, showLead: false, theme: 'monitor', stroke: 0.42, aria: 'תמונת פרופיל: רצועת אק״ג' });
        const photo = h('div.fx-swipe-photo' + (c.love ? '.love' : '') + scan, { dir: 'ltr' }, photoNode,
          h('span.fx-swipe-photo-tag', null, c.love ? '💗 תמונה מיוחדת' : '📸 תמונת פרופיל'));
        const body = h('div.fx-swipe-body', null,
          h('div.fx-swipe-name', null, c.nick + ', ', h('bdi', { dir: 'ltr' }, String(c.rate)), h('span.fx-swipe-age', null, '· הגיל שלי בפעימות')),
          h('div.fx-swipe-dist', null, '📍 ' + c.dist),
          h('div.fx-swipe-bio', null, c.bio.map(line => h('div', { html: U.rich(line) }))),
          h('div.fx-swipe-tags', null, c.tags.map(t => h('span.fx-swipe-tag', { html: U.rich(t) }))),
          h('div.fx-swipe-wants', { html: '<b>' + c.wantLabel + '</b> ' + U.rich(c.wants) }));
        const okSt = h('div.fx-swipe-stamp.fx-swipe-stamp-ok', null, 'אמיתי 💚');
        const noSt = h('div.fx-swipe-stamp.fx-swipe-stamp-no', null, 'קאטפיש 🚩');
        const bubble = h('div.fx-swipe-bubble', null, '');
        const card = h('div.fx-swipe-card', null, photo, body, okSt, noSt, bubble);
        c.el = card; c.okSt = okSt; c.noSt = noSt; c.bubble = bubble; c.said = false;
        bindDrag(card, c);
        return card;
      }
      // stack transform by depth: 0 = front, 1-2 = tucked behind
      const stackT = d => d === 0 ? 'translate(0px,0px) scale(1)' : d === 1 ? 'translate(0px,14px) scale(0.95)' : 'translate(0px,26px) scale(0.9)';
      function setStack() {
        for (let d = 0; d < 3; d++) {
          const c = game.deck[game.pos + d];
          if (!c) continue;
          if (!c.el) { el.deck.insertBefore(makeEl(c), el.flash); }
          c.el.style.zIndex = String(30 - d);
          c.el.style.transition = 'transform .35s cubic-bezier(.2,.9,.3,1.1)';
          c.el.style.transform = stackT(d);
          c.el.style.pointerEvents = d === 0 ? 'auto' : 'none';
          if (d === 0 && !c.entered && !api.reducedMotion) { // the new front card pops in
            c.entered = true;
            c.el.classList.add('fx-swipe-enter');
            later(420, () => { if (c.el) c.el.classList.remove('fx-swipe-enter'); });
          }
        }
      }
      function front() { return game.deck[game.pos]; }
      function removeCard(c) { if (c && c.el) { c.el.remove(); c.el = null; } }
      function springBack(c) {
        c.dragging = false;
        c.el.style.transition = 'transform .45s cubic-bezier(.3,1.5,.5,1)';
        c.el.style.transform = stackT(0);
        c.okSt.style.opacity = 0; c.noSt.style.opacity = 0;
        c.bubble.classList.remove('on');
        c.said = false;
      }
      // a speech bubble on the card (a refusal, or a reaction while dragging)
      function say(c, text, ms) {
        c.bubble.textContent = text;
        c.bubble.classList.add('on');
        later(ms || 1300, () => c.bubble.classList.remove('on'));
      }
      function refuse(c) {
        SFX.refuse();
        say(c, R.pick(LINES.refuse), 1500);
      }

      /* ---------- gestures: pointer drag on the front card ---------- */
      function bindDrag(card, c) {
        let sx = 0, sy = 0, dx = 0, id = null, lastX = 0, lastT = 0, vx = 0;
        card.addEventListener('pointerdown', function (e) {
          if (game.phase !== 'pick' || front() !== c || (e.button && e.button !== 0)) return;
          id = e.pointerId; sx = lastX = e.clientX; sy = e.clientY; dx = 0; lastT = performance.now(); vx = 0;
          c.dragging = false;
          card.classList.remove('fx-swipe-enter');
          try { card.setPointerCapture(id); } catch (err) { /* ignore */ }
        });
        card.addEventListener('pointermove', function (e) {
          if (id !== e.pointerId) return;
          dx = e.clientX - sx;
          const dy = e.clientY - sy;
          if (!c.dragging) { if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return; c.dragging = true; }
          const now = performance.now();
          vx = (e.clientX - lastX) / Math.max(1, now - lastT); lastX = e.clientX; lastT = now;
          card.style.transition = 'none';
          card.style.transform = 'translate(' + dx + 'px,' + (dy * 0.3) + 'px) rotate(' + (dx / 18) + 'deg)';
          const W = card.offsetWidth || 300, k = Math.min(1, Math.abs(dx) / (W * 0.25));
          c.okSt.style.opacity = dx > 0 ? k : 0;
          c.noSt.style.opacity = dx < 0 ? k : 0;
          if (!c.said && Math.abs(dx) > 70) { // one reaction per drag, when she commits to a direction
            c.said = true;
            SFX.drag();
            say(c, R.pick(dx > 0 ? DRAG_R : DRAG_L), 1100);
          }
        });
        const end = function (e) {
          if (id !== e.pointerId) return;
          id = null;
          if (!c.dragging) return;
          c.dragging = false;
          const W = card.offsetWidth || 300;
          if (performance.now() - lastT > 120) vx = 0; // held still before release: no flick
          if (dx > W * 0.25 || (dx > 30 && vx > 0.6)) commit('right');
          else if (dx < -W * 0.25 || (dx < -30 && vx < -0.6)) commit('left');
          else springBack(c);
        };
        card.addEventListener('pointerup', end);
        card.addEventListener('pointercancel', function (e) { if (id !== e.pointerId) return; id = null; if (c.dragging) springBack(c); });
      }

      // dir: 'right' = genuine (אמיתי), 'left' = catfish (קאטפיש)
      function commit(dir) {
        if (game.phase !== 'pick') return;
        const c = front();
        if (!c || !c.el) return;
        if (c.love && dir === 'left') { refuse(c); springBack(c); return; }
        game.phase = 'fly';
        c.el.classList.remove('fx-swipe-enter');
        c.bubble.classList.remove('on');
        const W = c.el.offsetWidth || 300, s = dir === 'right' ? 1 : -1;
        c.el.style.transition = 'transform .32s cubic-bezier(.4,0,.8,.4)';
        c.el.style.transform = 'translate(' + (s * 1.4 * W) + 'px,-30px) rotate(' + (s * 24) + 'deg)';
        (dir === 'right' ? SFX.yes : SFX.no)();
        later(300, () => decide(dir));
      }

      /* ---------- decisions and feedback ---------- */
      function decide(dir) {
        const c = front();
        const says = dir === 'right';
        removeCard(c);
        game.pos++;
        setStack();
        if (c.love) {
          if (says) {
            SFX.love(); burst('love', 26); api.confetti(['❤️', '💗', '💖', '💘'], 34);
            showReveal({ emoji: '❤️', title: 'זה מאץ׳! ❤️ (תמיד היה)', body: R.pick(LINES.love), clue: null });
          }
          return;
        }
        game.scored++;
        const correct = says === c.genuine;
        if (c.genuine) { game.genTotal++; if (says) game.genHits++; }
        else { game.catTotal++; if (!says) game.catHits++; }
        if (correct) game.score++;
        let box;
        if (correct) {
          game.streak++;
          if (game.streak > game.bestStreak) game.bestStreak = game.streak;
          if (c.genuine) { SFX.yes(); burst('good', 16); } else { SFX.hit(); burst('good', 22); }
          streakFx();
          if (c.genuine) {
            const g = R.pick(LINES.good);
            box = { emoji: '💞', title: g[0], body: g[1] };
          } else {
            const k = R.pick(LINES.catch);
            box = { emoji: '🔍', title: k[0], body: k[1] + ' · בתמונה רואים: ' + c.photoLab };
          }
        } else {
          const broke = game.streak >= 3;
          game.streak = 0;
          SFX.miss(); burst('bad', 14); shake(); flashRed();
          if (broke) banner(R.pick(STREAK_BREAK), 1500);
          const m = R.pick(LINES.miss);
          const body = c.genuine
            ? 'זה בכלל היה אמיתי. בתמונה רואים: ' + c.lab
            : 'זה קאטפיש! בתמונה בכלל רואים: ' + c.photoLab;
          box = { emoji: '🙈', title: m[0], body: body + ' · ' + m[1] };
        }
        updateHud();
        // the clue always describes the photo that was actually on screen
        const shown = PROFILE[c.photoKey];
        box.clue = { text: shown.clue, src: shown.src };
        showReveal(box);
      }
      // combo: a banner at 3 / 5 / 8 in a row, a rising blip for every hit, flames from 3 on
      function streakFx() {
        const n = game.streak;
        if (n >= 2) SFX.combo(n);
        if (n === 3 || n === 5 || n === 8 || (n > 8 && n % 4 === 0)) {
          banner(n > 8 ? R.pick(STREAK_BIG).replace('{n}', String(n)) : R.pick(STREAK[streakTier(n)]), 1500);
          burst('fire', 12);
        }
      }

      function showReveal(box) {
        game.phase = 'reveal';
        const rb = h('div.fx-swipe-rbox');
        rb.appendChild(h('div.fx-swipe-remoji', null, box.emoji));
        rb.appendChild(h('div.fx-swipe-rtitle', { html: U.rich(box.title) }));
        rb.appendChild(h('div.fx-swipe-rbody', { html: U.rich(box.body) }));
        if (box.clue) rb.appendChild(h('div.fx-swipe-clue', { html: '🩺 <b>מהחומר:</b> ' + U.rich(box.clue.text) + '<span class="fx-swipe-src">' + (LECT[box.clue.src.split(':')[0]] || '') + '</span>' }));
        rb.appendChild(h('button.btn.primary.fx-swipe-next', { onclick: afterReveal }, game.pos >= game.deck.length ? 'לתוצאה 🏁' : 'המשך 👉'));
        el.reveal.textContent = '';
        el.reveal.appendChild(rb);
        el.reveal.classList.add('on');
        updateHud();
      }
      function afterReveal() {
        if (game.phase !== 'reveal') return;
        el.reveal.classList.remove('on');
        if (game.pos >= game.deck.length) return finish();
        game.phase = 'pick';
        updateHud();
      }
      function updateHud() {
        if (!el.hud) return;
        el.count.textContent = 'כרטיס ' + Math.min(ROUND, game.scored + (front() && front().love ? 0 : 1)) + ' מתוך ' + ROUND;
        el.bar.style.width = (game.scored / ROUND * 100) + '%';
        el.score.textContent = '🎯 ' + game.score;
        const s = game.streak;
        el.combo.textContent = s >= 2 ? '🔥 ×' + s : '🔥';
        el.combo.classList.toggle('off', s < 2);
        if (s !== shownStreak && s >= 2) { el.combo.classList.remove('pop'); void el.combo.offsetWidth; el.combo.classList.add('pop'); }
        shownStreak = s;
      }

      /* ---------- screens ---------- */
      function startRound() {
        if (game.phase !== 'start' && game.phase !== 'end') return;
        const love = game.debug.forceLove || api.love(0.3);
        game.rounds++;
        game.deck = buildDeck(love);
        game.pos = 0; game.scored = 0; game.score = 0; game.genTotal = 0; game.catTotal = 0; game.genHits = 0; game.catHits = 0;
        game.streak = 0; game.bestStreak = 0; shownStreak = 0;
        game.newBest = false;
        game.phase = 'pick';
        renderGame();
        setStack();
        updateHud();
      }
      function renderStart() {
        game.phase = 'start';
        U.clear(wrap);
        const b = api.best();
        wrap.appendChild(h('div.fx-swipe-start-screen', null,
          h('div.fx-swipe-big', null, '💘'),
          h('h3', null, 'שידוכי קצב'),
          h('p.fx-swipe-lead', null, R.pick(START_LINES)),
          h('div.fx-swipe-rules', null,
            h('div', { html: U.rich('החליקי **ימינה** 💚 אם זה אמיתי, **שמאלה** 🚩 אם קאטפיש.') }),
            h('div', null, 'אפשר לגרור, ללחוץ על הכפתורים, או עם המקשים ← →. והמספר ליד השם? זה הגיל 😉')),
          h('div.fx-swipe-best', null, b ? '🏆 השיא שלך: ' + b + '/' + ROUND : 'עוד אין שיא. בואי נקבע אחד 💘'),
          h('button.btn.primary.fx-swipe-start', { onclick: startRound }, 'בואי נתחיל 💘')));
      }
      function renderGame() {
        U.clear(wrap);
        el.count = h('span');
        el.score = h('span');
        el.combo = h('span.fx-swipe-combo.off', null, '🔥');
        el.bar = h('i');
        el.hud = h('div.fx-swipe-hud', null, el.count, h('span.fx-swipe-bar', null, el.bar), el.combo, el.score);
        el.fx = h('canvas.fx-swipe-fx', { 'aria-hidden': 'true' });
        el.flash = h('div.fx-swipe-flash');
        el.reveal = h('div.fx-swipe-reveal');
        el.deck = h('div.fx-swipe-deck', null, el.flash, el.fx, el.reveal);
        const noBtn = h('button.fx-swipe-round.fx-swipe-round-no', { type: 'button', 'aria-label': 'קאטפיש', title: 'קאטפיש (חץ שמאלה)', onclick: () => commit('left') }, '🚩');
        const okBtn = h('button.fx-swipe-round.fx-swipe-round-ok', { type: 'button', 'aria-label': 'אמיתי', title: 'אמיתי (חץ ימינה)', onclick: () => commit('right') }, '💚');
        el.actions = h('div.fx-swipe-actions', null, noBtn, okBtn);
        wrap.appendChild(el.hud);
        wrap.appendChild(el.deck);
        wrap.appendChild(el.actions);
        wrap.appendChild(h('div.fx-swipe-hint', null, h('span', { dir: 'rtl' }, '🚩 קאטפיש'), h('span', { dir: 'rtl' }, 'אמיתי 💚')));
        fitFx();
      }
      let endAt = 0;
      function finish() {
        game.phase = 'end'; endAt = performance.now();
        el.reveal = null; el.deck = null; el.fx = null; el.hud = null; el.flash = null; el.combo = null;
        fxCtx = null; parts = [];
        const rk = rankOf(game.score);
        const prev = api.best();
        game.newBest = false;
        if (game.score > 0 && api.setBest(game.score)) game.newBest = true;
        if (game.score === ROUND) api.confetti(['💘', '💖', '👑', '✨', '🎉'], 46);
        else if (game.newBest) api.confetti(['💘', '💖', '✨'], 30);
        SFX.fanfare();
        U.clear(wrap);
        const scoreEl = h('bdi', { dir: 'ltr' }, '0/' + ROUND);
        wrap.appendChild(h('div.fx-swipe-end', null,
          h('div.fx-swipe-big', null, rk.emoji),
          h('div', { style: { color: 'var(--muted)', fontWeight: 700 } }, 'מדד השידוך שלך:'),
          h('div.fx-swipe-score', null, scoreEl),
          game.newBest ? h('div.fx-swipe-newbest', null, '🏆 שיא חדש!') : null,
          h('div.fx-swipe-rank', null, rk.title),
          h('p.fx-swipe-lead', null, R.pick(rk.lines)),
          h('div.fx-swipe-stats', null,
            h('span', null, '💚 אמיתיים שזיהית נכון: ' + game.genHits + '/' + game.genTotal),
            h('span', null, '🚩 קאטפישים שתפסת: ' + game.catHits + '/' + game.catTotal),
            h('span', null, '🔥 הרצף הכי ארוך: ' + game.bestStreak),
            h('span', null, '🏆 השיא: ' + (game.newBest ? game.score : Math.max(prev, game.score)))),
          h('div.fx-swipe-endbtns', null,
            h('button.btn.primary.fx-swipe-again', { onclick: restart }, 'שוב 🔁'),
            h('a.btn', { href: '#/fun' }, '→ לפינת כיף'))));
        // the score counts up to its value (stops by itself when the screen is gone)
        if (!api.reducedMotion) {
          let t = 0, last = -1;
          tweens.push(function (dt) {
            if (!scoreEl.isConnected) return false;
            t += dt;
            const k = Math.min(1, t / 0.9), v = Math.round(game.score * (1 - Math.pow(1 - k, 3)));
            if (v !== last) { scoreEl.textContent = v + '/' + ROUND; if (v !== game.score || k < 1) SFX.count(); last = v; }
            return k < 1;
          });
        } else {
          scoreEl.textContent = game.score + '/' + ROUND;
        }
      }
      function restart() {
        if (game.phase !== 'end' && game.phase !== 'start') return;
        startRound();
      }

      /* ---------- keyboard (only while a round is being played) ---------- */
      api.on(document, 'keydown', function (e) {
        const k = e.key;
        const isArrow = k === 'ArrowLeft' || k === 'ArrowRight';
        const isSpace = k === ' ' || k === 'Spacebar' || e.code === 'Space';
        const isEnter = k === 'Enter';
        if (game.phase === 'pick' && isArrow) {
          e.preventDefault();
          if (!e.repeat) commit(k === 'ArrowRight' ? 'right' : 'left');
        } else if (game.phase === 'reveal' && (isEnter || isSpace)) {
          e.preventDefault();
          if (!e.repeat) afterReveal();
        } else if (game.phase === 'end' && (isEnter || isSpace)) {
          e.preventDefault();
          // the end screen ignores a repeated key, and a short moment after it appears (no accidental restart)
          if (!e.repeat && performance.now() - endAt > 700) restart();
        } else if (game.phase === 'start' && (isEnter || isSpace) && !(e.target && e.target.closest && e.target.closest('a,button,input'))) {
          e.preventDefault();
          startRound();
        } else if ((game.phase === 'pick' || game.phase === 'fly' || game.phase === 'reveal') && (isSpace || isArrow)) {
          e.preventDefault();
        }
      });

      /* ---------- debug handle for QA ---------- */
      stage._game = {
        get state() {
          return { phase: game.phase, pos: game.pos, scored: game.scored, score: game.score, genTotal: game.genTotal, catTotal: game.catTotal, genHits: game.genHits, catHits: game.catHits, streak: game.streak, bestStreak: game.bestStreak, rounds: game.rounds, deckLen: game.deck.length, love: game.deck.findIndex(c => c.love), frames: game.frames, particles: parts.length, debug: game.debug };
        },
        debug: {
          get forceLove() { return game.debug.forceLove; },
          set forceLove(v) { game.debug.forceLove = !!v; },
          commit: commit,
          start: startRound,
          finish: function () { if (game.phase === 'pick') { game.pos = game.deck.length; finish(); } },
        },
        get frames() { return game.frames; },
      };

      renderStart();
    },
  });
})();
