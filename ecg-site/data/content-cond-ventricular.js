window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'pvc',
    nameHe: 'פעימה חדרית מוקדמת (PVC)',
    nameEn: 'Premature Ventricular Complex (PVC)',
    aka: ['PVC', 'VPB', 'פעימה חדרית מוקדמת', 'Premature Ventricular Contraction'],
    category: 'ventricular',
    summary: 'PVC הוא גירוי חשמלי מוקדם שמקורו בתאי שריר החדר. באק"ג קומפלקס ה-QRS המוקדם נראה שונה ורחב.',
    ecg: { gen: 'pvc', variants: ['single'], real: ['PVC'] },
    criteria: {
      rhythm: 'לא סדיר – הקומפלקס המוקדם יוצר מרווח R-R קצר מהאחרים',
      rate: 'תלוי בקצב הבסיסי – סינוס, פרפור עליות…',
      p: 'הופעת גל P תלויה בתזמון ה-PVC; יחס P:QRS: 0:1, 1:1',
      pr: 'אם גל P מופיע לפני ה-QRS – מרווח PR פחות מ-0.12 שניות',
      qrs: 'מעל 0.12 שניות; מבנה שונה מהפעימות ממקור עלייתי',
      other: 'פעימה מוקדמת ממוקד אוקטופי'
    },
    criteriaSrc: ['ecg3-ventricular:p3', 'ecg3-ventricular:p11'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'PVC הוא גירוי חשמלי מוקדם שמקורו בתאי שריר החדר. הגירוי מופיע לפני הגירוי התקין הבא מצומת ה-S.A (SA Node) וגורם להתכווצות החדרים.', src: ['ecg3-ventricular:p3'] },
          { t: 'נקרא גם Premature Ventricular Contraction (PVC).', src: ['ecg5-electrolytes:p15'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קומפלקס QRS מוקדם, **שונה ורחב**, עמוק (סטייה חד-כיוונית כלפי מטה), לעומת QRS צרים ברגילים.', src: ['ecg3-ventricular:p3', 'ecg3-ventricular:p4'] },
          { t: 'בקצב בסיסי סדיר יש גלי P לפני רוב ה-QRS הצרים.', src: ['ecg3-ventricular:p3', 'ecg3-ventricular:p11'] },
          { t: 'לפני ה-PVC לא נראה גל P ברור, ואחריו נראה גל T גבוה ורחב.', src: ['ecg3-ventricular:p3', 'ecg3-ventricular:p11'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'גורמים באורח החיים: קפאין, ניקוטין ואלכוהול.', src: ['ecg3-ventricular:p4'] },
          { t: 'גורמים לבביים: איסכמיה או אוטם לבבי; כשלון לבבי; טכיקרדיה; הרעלת דיגוקסין.', src: ['ecg3-ventricular:p4'] },
          { t: 'עומס ומצבים: עלייה בעומס העבודה של הלב (פעילות גופנית), חום והיפר-וולמיה.', src: ['ecg3-ventricular:p4'] },
          { t: 'גורמים מטבוליים: היפוקסיה, חמצת, הפרעה במאזן אלקטרוליטים (במיוחד **היפוקלמיה**) והיפומגנזמיה.', src: ['ecg3-ventricular:p4'] }
        ]
      },
      {
        kind: 'types', title: 'סוגים',
        items: [
          { t: '**Unifocal** – כל ה-PVC מאותו מוקד ובעלי אותה צורה.', src: ['ecg3-ventricular:p5', 'ecg3-ventricular:p7'] },
          { t: '**Multifocal (Polymorphic)** – PVC ממוקדים שונים, בעלי צורות שונות.', src: ['ecg3-ventricular:p6', 'ecg3-ventricular:p9'] },
          { t: 'לפי תדירות ההופעה: ביגמיני (כל פעימה שנייה), טריגמיני (אחרי כל 2 קומפלקסים תקינים), קוודריגמיני (אחרי כל 3 קומפלקסים תקינים) וצמדים (2 PVC ברצף).', src: ['ecg3-ventricular:p5', 'ecg3-ventricular:p7', 'ecg3-ventricular:p8', 'ecg3-ventricular:p9'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'לרוב אין צורך בטיפול.', src: ['ecg3-ventricular:p12'] },
          { t: 'אם ה-PVC קשור להפרעה אלקטרוליטית – יש לתקן את האלקטרוליטים.', src: ['ecg3-ventricular:p12'] },
          { t: 'PVC שנמשך יותר מ-24 שעות בשכיחות גבוהה מטופל ב-**Beta-blockers**.', src: ['ecg3-ventricular:p12'] }
        ]
      },
      {
        kind: 'notes', title: 'הקשר לתרופות ולסיווג',
        items: [
          { t: 'PVC מופיע בקבוצות Class I ו-Class III של התרופות האנטיאריתמיות, במצבים של הפרעות מסכנות חיים (מניעה).', src: ['ecg3-ventricular:p25'] },
          { t: 'בסיכום אק"ג 5 לפי מקור ההפרעה, PVC/VPB נמנה עם ההפרעות של מקור חדרי (Ventricular), יחד עם VT, VF ו-Asystole.', src: ['ecg5-electrolytes:p8'] }
        ]
      }
    ],
    related: {
      conditions: ['bigeminy', 'trigeminy', 'quadrigeminy', 'pvc-couplets', 'pvc-multifocal', 'r-on-t', 'vt', 'ischemia', 'mi', 'hypok', 'hypomg', 'digitalis-toxicity', 'heart-failure', 'dysrhythmia', 'electrolyte-disturbances', 'nsr', 'pac', 'smoking', 'svt', 'vf'],
      treatments: ['electrolyte-correction', 'ablation'],
      medications: ['beta-blockers', 'antiarrhythmic-classes', 'class-i-antiarrhythmics', 'class-iii-antiarrhythmics', 'digoxin', 'dronedarone', 'procainamide'],
      tests: ['ecg', 'cardiac-monitor']
    },
    quiz: [
      {
        q: 'מהו PVC?',
        options: ['גירוי מוקדם שמקורו בצומת ה-SA', 'קצב איטי ללא קומפלקס QRS', 'גירוי מוקדם שמקורו בתאי שריר החדר', 'הפסקת פעילות חשמלית בלב'],
        answer: 2,
        explain: 'PVC הוא גירוי חשמלי מוקדם שמקורו בתאי שריר החדר. הגירוי התקין הבא מגיע מצומת ה-SA.',
        src: ['ecg3-ventricular:p3']
      },
      {
        q: 'כיצד נראה קומפלקס PVC באק"ג?',
        options: ['צר ודומה לפעימה התקינה', 'שונה ורחב', 'ללא קומפלקס QRS כלל', 'עם גל P ברור לפניו'],
        answer: 1,
        explain: 'קומפלקס ה-QRS המוקדם נראה שונה ורחב, ולפניו לא נראה גל P ברור.',
        src: ['ecg3-ventricular:p3', 'ecg3-ventricular:p11']
      },
      {
        q: 'מה הטיפול ב-PVC שנמשך יותר מ-24 שעות בשכיחות גבוהה?',
        options: ['דפיברילציה', 'קוצב קבוע', 'Beta-blockers', 'מתן אטרופין'],
        answer: 2,
        explain: 'PVC שנמשך יותר מ-24 שעות בשכיחות גבוהה מטופל ב-Beta-blockers. לרוב אין צורך בטיפול.',
        src: ['ecg3-ventricular:p12']
      }
    ]
  },
  {
    id: 'bigeminy',
    nameHe: 'ביגמיני',
    nameEn: 'Bigeminy (Bigeminal PVCs)',
    aka: ['Bigemini', 'Bigeminal PVC'],
    category: 'ventricular',
    summary: 'ביגמיני הוא מצב שבו מופיע PVC לאחר כל קומפלקס QRS תקין – כלומר כל פעימה שנייה היא PVC.',
    ecg: { gen: 'pvc', variants: ['bigeminy'], real: ['BIGU'] },
    criteria: {
      other: 'לאחר כל קומפלקס QRS תקין מופיע PVC (every other beat is a PVC)'
    },
    criteriaSrc: ['ecg3-ventricular:p5'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'לאחר כל קומפלקס QRS תקין מופיע PVC, כלומר כל פעימה שנייה היא PVC (Bigeminal PVC\'s: every other beat is a PVC).', src: ['ecg3-ventricular:p5'] },
          { t: 'בביגמיני ה-PVC הם Unifocal – מאותו מוקד ובעלי אותה צורה.', src: ['ecg3-ventricular:p5', 'ecg3-ventricular:p7'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'פעימות לסירוגין: פעימה צרה ואחריה קומפלקס רחב ועמוק (PVC).', src: ['ecg3-ventricular:p5'] }
        ]
      }
    ],
    related: {
      conditions: ['pvc', 'trigeminy', 'quadrigeminy', 'pvc-multifocal'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'בביגמיני, מה מופיע לאחר כל קומפלקס QRS תקין?',
        options: ['גל P ללא QRS', 'פעימה תקינה נוספת', 'PVC', 'אסיסטולה'],
        answer: 2,
        explain: 'בביגמיני לאחר כל קומפלקס QRS תקין מופיע PVC.',
        src: ['ecg3-ventricular:p5']
      },
      {
        q: 'באיזו תדירות מופיע PVC בביגמיני?',
        options: ['כל פעימה שלישית', 'רק בקצב איטי', 'כל פעימה שנייה', 'פעם אחת בלבד'],
        answer: 2,
        explain: 'בביגמיני כל פעימה שנייה היא PVC (every other beat is a PVC).',
        src: ['ecg3-ventricular:p5']
      }
    ]
  },
  {
    id: 'trigeminy',
    nameHe: 'טריגמיני',
    nameEn: 'Trigeminy (Trigemini)',
    aka: ['Trigemini'],
    category: 'ventricular',
    summary: 'טריגמיני הוא מצב שבו מופיע PVC לאחר כל 2 קומפלקסים QRS תקינים.',
    ecg: { gen: 'pvc', variants: ['trigeminy'] },
    criteria: {
      other: 'לאחר כל 2 קומפלקסים QRS תקינים מופיע PVC'
    },
    criteriaSrc: ['ecg3-ventricular:p7'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'לאחר כל 2 קומפלקסים QRS תקינים מופיע PVC.', src: ['ecg3-ventricular:p7'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'דפוס של שתי פעימות צרות ואחריהן קומפלקס רחב (PVC), חוזר.', src: ['ecg3-ventricular:p7'] }
        ]
      },
      {
        kind: 'types', title: 'סוג המוקד',
        items: [
          { t: '**Unifocal** – כל ה-PVC באותה צורה.', src: ['ecg3-ventricular:p7'] }
        ]
      }
    ],
    related: {
      conditions: ['pvc', 'bigeminy', 'quadrigeminy'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'בטריגמיני, באיזו תדירות מופיע PVC?',
        options: ['לאחר כל קומפלקס תקין', 'לאחר כל 2 קומפלקסים תקינים', 'לאחר כל 3 קומפלקסים תקינים', 'פעם בדקה'],
        answer: 1,
        explain: 'בטריגמיני מופיע PVC לאחר כל 2 קומפלקסים QRS תקינים.',
        src: ['ecg3-ventricular:p7']
      },
      {
        q: 'מה ההבדל בין טריגמיני לקוודריגמיני?',
        options: ['טריגמיני: אחרי 3 תקינים; קוודריגמיני: אחרי 2 תקינים', 'שניהם אחרי קומפלקס תקין אחד', 'טריגמיני: PVC אחרי 2 תקינים; קוודריגמיני: אחרי 3 תקינים', 'שניהם מופיעים רק בקצב איטי'],
        answer: 2,
        explain: 'בטריגמיני PVC מופיע לאחר כל 2 קומפלקסים תקינים, ובקוודריגמיני לאחר כל 3 קומפלקסים תקינים.',
        src: ['ecg3-ventricular:p7', 'ecg3-ventricular:p8']
      }
    ]
  },
  {
    id: 'quadrigeminy',
    nameHe: 'קוודריגמיני',
    nameEn: 'Quadrigeminy (Quadrigemini)',
    aka: ['Quadrigemini', 'קוודרי'],
    category: 'ventricular',
    summary: 'קוודריגמיני הוא מצב שבו מופיע PVC לאחר כל 3 קומפלקסים QRS תקינים.',
    criteria: {
      other: 'לאחר כל 3 קומפלקסים QRS תקינים מופיע קומפלקס רביעי של PVC'
    },
    criteriaSrc: ['ecg3-ventricular:p8'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'לאחר כל 3 קומפלקסים QRS תקינים מופיע קומפלקס רביעי של PVC, רחב וגבוה.', src: ['ecg3-ventricular:p8'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'שלוש פעימות צרות, ואחריהן קומפלקס רביעי רחב וגבוה (PVC); הדפוס חוזר פעמיים.', src: ['ecg3-ventricular:p8'] },
          { t: 'נראה גל P קטן לפני כל QRS צר.', src: ['ecg3-ventricular:p8'] }
        ]
      }
    ],
    related: {
      conditions: ['pvc', 'bigeminy', 'trigeminy'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'בקוודריגמיני, באיזו תדירות מופיע PVC?',
        options: ['לאחר כל 2 קומפלקסים תקינים', 'לאחר כל קומפלקס תקין', 'לאחר כל 3 קומפלקסים תקינים', 'רק בצמדים'],
        answer: 2,
        explain: 'בקוודריגמיני מופיע PVC לאחר כל 3 קומפלקסים QRS תקינים.',
        src: ['ecg3-ventricular:p8']
      },
      {
        q: 'מה נראה לפני כל קומפלקס QRS צר בקוודריגמיני?',
        options: ['גל Q פתולוגי', 'גל P קטן', 'גל U גבוה', 'ST מוגבה'],
        answer: 1,
        explain: 'בקוודריגמיני נראה גל P קטן לפני כל QRS צר, והקומפלקס הרביעי הוא PVC רחב וגבוה.',
        src: ['ecg3-ventricular:p8']
      }
    ]
  },
  {
    id: 'pvc-couplets',
    nameHe: 'צמדי PVC (Couplets)',
    nameEn: 'PVC Couplets',
    aka: ['Couplets', 'צמד PVC', 'PVC כפול'],
    category: 'ventricular',
    summary: 'צמד PVC (Couplet) הוא שני PVC אחד אחרי השני. צמד כזה יכול להגיע מכמה מוקדים (Multifocal) או מאותו מוקד (Unifocal).',
    ecg: { gen: 'pvc', variants: ['couplet'] },
    criteria: {
      other: 'שני PVC ברצף (צמד)'
    },
    criteriaSrc: ['ecg3-ventricular:p9'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'צמד PVC הוא שני PVC אחד אחרי השני.', src: ['ecg3-ventricular:p9'] },
          { t: 'צמד מכמה מוקדים (Multifocal): שני הקומפלקסים הרחבים שונים זה מזה בצורתם.', src: ['ecg3-ventricular:p9'] },
          { t: 'צמד מאותו מוקד (Unifocal): שני הקומפלקסים הרחבים דומים זה לזה בצורתם.', src: ['ecg3-ventricular:p9'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שימי לב: בחומר הקורס צמד (couplet) הוא שני PVC ברצף, ואילו בהגדרת VT מופיע הסימון "couplet 3+", כלומר שלושה PVC ברצף ומעלה. יש להבחין בין צמד (2) לבין VT (3 ומעלה).', src: ['ecg3-ventricular:p9', 'ecg3-ventricular:p13'] }
    ],
    related: {
      conditions: ['pvc', 'pvc-multifocal', 'vt'],
      treatments: [],
      medications: [],
      tests: ['ecg', 'cardiac-monitor']
    },
    quiz: [
      {
        q: 'צמד PVC (couplet) הוא:',
        options: ['שלושה PVC ברצף', 'PVC לאחר כל קומפלקס תקין', 'שני PVC אחד אחרי השני', 'PVC שמתחיל בתוך גל T'],
        answer: 2,
        explain: 'צמד PVC (couplet) הוא שני PVC המופיעים אחד אחרי השני. שלושה PVC ברצף ומעלה מכונים VT.',
        src: ['ecg3-ventricular:p9', 'ecg3-ventricular:p13']
      },
      {
        q: 'מה מאפיין צמד PVC מאותו מוקד (Unifocal)?',
        options: ['מוקדים שונים ובעלי צורות שונות', 'אינם רחבים', 'מופיעים רק בקצב איטי', 'מאותו מוקד ובעלי אותה צורה'],
        answer: 3,
        explain: 'ב-Unifocal כל ה-PVC מאותו מוקד ובעלי אותה צורה, ולכן גם בצמד שני ה-PVC דומים זה לזה.',
        src: ['ecg3-ventricular:p9', 'ecg3-ventricular:p7']
      }
    ]
  },
  {
    id: 'pvc-multifocal',
    nameHe: 'PVC מולטיפוקלי (פולימורפי)',
    nameEn: 'Multifocal (Polymorphic) PVCs',
    aka: ['Polymorphic', 'Multifocal', 'PVC רב-מוקדי'],
    category: 'ventricular',
    summary: 'PVC מולטיפוקלי (Polymorphic) הוא PVC שמגיעים ממוקדים שונים, כך שלכל PVC צורה שונה.',
    ecg: { gen: 'pvc', variants: ['multifocal'] },
    criteria: {
      other: 'PVC מכמה מוקדים; הקומפלקסים הרחבים שונים זה מזה בצורתם (Polymorphic)'
    },
    criteriaSrc: ['ecg3-ventricular:p6'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: '**Multifocal (Polymorphic)** – PVC שמגיעים ממוקדים שונים, ולכל PVC צורה שונה.', src: ['ecg3-ventricular:p6'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קומפלקסים צרים לצד שני קומפלקסים רחבים ועמוקים; הקומפלקסים הרחבים שונים זה מזה בצורתם.', src: ['ecg3-ventricular:p6'] }
        ]
      },
      {
        kind: 'notes', title: 'הבחנה מ-Unifocal',
        items: [
          { t: 'Unifocal – אותו מוקד ואותה צורה.', src: ['ecg3-ventricular:p5', 'ecg3-ventricular:p7'] },
          { t: 'Multifocal – מוקדים שונים וצורות שונות.', src: ['ecg3-ventricular:p6', 'ecg3-ventricular:p9'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: ב-Multifocal שני PVC רחבים נראים שונה זה מזה, והמוקדים שונים.', src: ['ecg5-electrolytes:p15'] }
    ],
    related: {
      conditions: ['pvc', 'pvc-couplets', 'bigeminy'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'PVC מולטיפוקלי (Polymorphic) מתאפיין ב:',
        options: ['מוקד אחד ואותה צורה', 'מוקדים שונים ושונים בצורה', 'PVC לאחר כל 2 קומפלקסים תקינים', 'PVC שמתחיל בתוך גל T'],
        answer: 1,
        explain: 'ב-PVC מולטיפוקלי ה-PVC מגיעים ממוקדים שונים, והקומפלקסים הרחבים שונים זה מזה בצורתם.',
        src: ['ecg3-ventricular:p6']
      },
      {
        q: 'מה ההבדל בין Multifocal ל-Unifocal?',
        options: ['Multifocal: אותו מוקד; Unifocal: מוקדים שונים', 'אין הבדל – שתיהן מאותו מוקד', 'ההבדל הוא במספר הפעימות התקינות בין ה-PVC', 'Multifocal: מוקדים שונים וצורות שונות; Unifocal: אותו מוקד ואותה צורה'],
        answer: 3,
        explain: 'ב-Unifocal כל ה-PVC מאותו מוקד ובעלי אותה צורה. ב-Multifocal ה-PVC מגיעים ממוקדים שונים ובעלי צורות שונות.',
        src: ['ecg3-ventricular:p5', 'ecg3-ventricular:p6', 'ecg3-ventricular:p7']
      }
    ]
  },
  {
    id: 'r-on-t',
    nameHe: 'R on T',
    nameEn: 'R on T',
    aka: ['R on T', 'PVC בתוך גל T'],
    category: 'ventricular',
    summary: 'R on T הוא PVC שמתחיל בזמן הרפולריזציה של הלב, כלומר הקומפלקס מתחיל בתוך גל T.',
    criteria: {
      other: 'הקומפלקס המוקדם (PVC) מתחיל בתוך גל T'
    },
    criteriaSrc: ['ecg3-ventricular:p10'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'R on T – PVC שהתחיל בזמן הרפולריזציה של הלב, כלומר הקומפלקס מתחיל בתוך גל T.', src: ['ecg3-ventricular:p10'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'הקומפלקס המוקדם (PVC) נראה כשהוא מתחיל בתוך גל T.', src: ['ecg3-ventricular:p10', 'ecg5-electrolytes:p16'] }
        ]
      }
    ],
    related: {
      conditions: ['pvc', 'vt', 'vf'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'R on T הוא PVC ש:',
        options: ['מתחיל מיד אחרי גל P', 'מופיע רק בצמדים', 'מתחיל בתוך גל T', 'מופיע לאחר כל 3 קומפלקסים תקינים'],
        answer: 2,
        explain: 'ב-R on T הקומפלקס מתחיל בתוך גל T, כלומר בזמן הרפולריזציה של הלב.',
        src: ['ecg3-ventricular:p10']
      },
      {
        q: 'מה R on T מציין בעיקר?',
        options: ['את צורת ה-QRS בלבד', 'את תזמון ה-PVC ביחס לגל T', 'את מספר המוקדים', 'את קצב הסינוס'],
        answer: 1,
        explain: 'R on T מתאר את הזמן שבו מתחיל ה-PVC: בתוך גל T.',
        src: ['ecg3-ventricular:p10']
      }
    ]
  },
  {
    id: 'vt',
    nameHe: 'טכיקרדיה חדרית (VT)',
    nameEn: 'Ventricular Tachycardia (VT)',
    aka: ['VT', 'Ventricular Tachycardia', 'טכיקרדיה חדרית'],
    category: 'ventricular',
    summary: 'VT (טכיקרדיה חדרית) הוא רצף של שלושה PVC או יותר בקצב של מעל 100 פעימות בדקה. גלי P אינם מזוהים, וקומפלקס ה-QRS רחב ומהיר.',
    ecg: { gen: 'vt', real: ['VT'] },
    criteria: {
      rhythm: 'בד"כ סדיר',
      rate: 'חדרי – 100-200 פעימות בדקה',
      p: 'גל P אינו נראה באק"ג',
      pr: 'לא ניתן לזהות גלי P (מרווח PR לא נקבע)',
      qrs: 'צורה דומה או שונה, רחב – משך 0.12 שניות או יותר'
    },
    criteriaSrc: ['ecg3-ventricular:p13', 'ecg3-ventricular:p15'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'VT הוא רצף של 3 PVC או יותר (couplet 3+), בקצב מעל 100 פעימות בדקה.', src: ['ecg3-ventricular:p13'] },
          { t: 'גלי P אינם מזוהים, וקומפלקס ה-QRS רחב ובקצב מהיר.', src: ['ecg3-ventricular:p13'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קצב חדרי של 100-200 פעימות בדקה, בד"כ סדיר.', src: ['ecg3-ventricular:p15'] },
          { t: 'QRS רחב, בצורה דומה או שונה; גל P לא נראה באק"ג, ולכן יחס P:QRS קשה לקביעה.', src: ['ecg3-ventricular:p15'] },
          { t: 'ב-VT המחזורים רחבים, קצביים ומהירים, ובקירוב סדירים; לא נראים גלי P.', src: ['ecg5-electrolytes:p22'] },
          { t: 'בדוגמת VT מופיעים: Vent Rate 152, RR 393 msec ו-QRS 139 msec.', src: ['ecg5-electrolytes:p26'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'הגורמים דומים לאלה של PVC, וכן תרופות אנטיאריתמיות, תרופות אנטי-פסיכוטיות ו-MI רחב.', src: ['ecg3-ventricular:p14'] },
          { t: 'הפרעות באלקטרוליטים, QT ארוך ו-EF נמוך.', src: ['ecg3-ventricular:p14'] },
          { t: 'אוטם בעורק LAD (קידמי או ספטלי) – סיכון להפרעות קצב מסכנות חיים, ביניהן VT.', src: ['cad6-coronary:p27'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים',
        items: [
          { t: 'עלול לגרום בהמשך ל-VF (פרפור חדרים).', src: ['ecg3-ventricular:p14'] },
          { t: 'סיבוך של MI / ACS: הפרעות קצב עלייתיות וחדריות (VT, AF).', src: ['cad6-coronary:p30'] },
          { t: 'סיבוך בזמן התערבות PTCA / PCI: הפרעות קצב (VT).', src: ['cad6-coronary:p50'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'יש לבצע אק"ג 12 לידים.', src: ['ecg3-ventricular:p16'] },
          { t: 'VT מונו יציב, ללא MI או HF: Procainamide (Pronestil) או Sotalol.', src: ['ecg3-ventricular:p16'] },
          { t: 'VT מונו יציב כאשר יש HF או MI: Amiodarone (Procor).', src: ['ecg3-ventricular:p16'] },
          { t: 'VT מונו שאינו יציב: Cardioversion.', src: ['ecg3-ventricular:p16'] },
          { t: 'VT מונו או פולי שאינו יציב, ללא הכרה: Defibrillation.', src: ['ecg3-ventricular:p16'] },
          { t: 'VT מונו או פולי שאינו יציב: חבטת בית חזה פעם אחת, במקרה שאין Defibrillator במיידי.', src: ['ecg3-ventricular:p16'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול ארוך טווח',
        items: [
          { t: 'EF מעל 35% – טיפול ב-Amiodarone (Procor).', src: ['ecg3-ventricular:p18'] },
          { t: 'EF מתחת ל-35% – ICD.', src: ['ecg3-ventricular:p18'] },
          { t: 'הטיפול לטווח ארוך כולל גם Ablation.', src: ['ecg3-ventricular:p18'] },
          { t: 'כאשר פעילות החדרים אינה סדירה, בד"כ קיים AF ויש לטפל בו.', src: ['ecg3-ventricular:p18'] }
        ]
      },
      {
        kind: 'notes', title: 'תרופות וסיווג',
        items: [
          { t: 'VT מופיע בקבוצות Class I, Class II ו-Class III של התרופות האנטיאריתמיות, במצבים של הפרעות מסכנות חיים (מניעה).', src: ['ecg3-ventricular:p25'] },
          { t: 'בסיכום אק"ג 5 לפי מקור ההפרעה, VT נמנה עם ההפרעות של מקור חדרי (Ventricular), יחד עם PVC/VPB, VF ו-Asystole.', src: ['ecg5-electrolytes:p8'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: VT על המוניטור – הטיפולים הרלוונטיים הם Amiodarone, Cardioversion ו-Defibrillator.', src: ['ecg3-ventricular:p17', 'ecg3-ventricular:p16'] },
      { t: 'לזכור: ב-VT יש דופק, ובניגוד ל-VF שבו אין דופק.', src: ['ecg5-electrolytes:p22'] },
      { t: 'לזכור: Propranolol (Class II) ו-Amiodarone (Class III).', src: ['ecg3-ventricular:p25'] },
      { t: 'שימי לב: בחומר הקורס מופיע ערך PR של 360 msec בדוגמת VT, ואילו במאפייני VT מופיע שלא ניתן לזהות גלי P ומרווח PR. הערכים אינם מתיישבים.', src: ['ecg5-electrolytes:p26', 'ecg3-ventricular:p15'] }
    ],
    related: {
      conditions: ['pvc', 'vf', 'afib', 'long-qt', 'torsades', 'mi', 'electrolyte-disturbances', 'acs', 'anterior-mi', 'cardiac-arrest', 'cardiomyopathy', 'dysrhythmia', 'heart-failure', 'pvc-couplets', 'r-on-t'],
      treatments: ['cardioversion', 'defibrillation', 'precordial-thump', 'icd', 'ablation', 'maze', 'nursing-care-arrhythmia', 'pci', 'revascularization'],
      medications: ['procainamide', 'sotalol', 'amiodarone', 'dronedarone', 'class-i-antiarrhythmics', 'class-iii-antiarrhythmics', 'antiarrhythmic-classes', 'beta-blockers', 'isoproterenol'],
      tests: ['ecg', 'cardiac-monitor', 'ejection-fraction', 'eps']
    },
    quiz: [
      {
        q: 'טכיקרדיה חדרית (VT) מוגדרת כ:',
        options: ['PVC בודד לאחר כל קומפלקס תקין', 'PVC שמתחיל בתוך גל T', 'הפסקת פעילות חשמלית ללא QRS', '3 PVC ברצף או יותר, בקצב מעל 100 פעימות בדקה'],
        answer: 3,
        explain: 'VT הוא שלושה PVC או יותר ברצף, בקצב מעל 100 פעימות בדקה. גלי P אינם מזוהים.',
        src: ['ecg3-ventricular:p13']
      },
      {
        q: 'מה טווח קצב החדרים ב-VT?',
        options: ['60-100 פעימות בדקה', 'מעל 300 פעימות בדקה', '100-200 פעימות בדקה', '40-60 פעימות בדקה'],
        answer: 2,
        explain: 'קצב החדרים ב-VT הוא 100-200 פעימות בדקה. מעל 300 פעימות בדקה מאפיין VF.',
        src: ['ecg3-ventricular:p15', 'ecg3-ventricular:p23']
      },
      {
        q: 'איזה טיפול מתאים ל-VT יציב (מונו), ללא MI או HF?',
        options: ['Cardioversion מיידית', 'Procainamide או Sotalol', 'Defibrillation מיידית', 'Dronedarone (למטופלים עם HF)'],
        answer: 1,
        explain: 'ב-VT יציב (מונו) ללא MI או HF נותנים Procainamide (Pronestil) או Sotalol. Cardioversion ו-Defibrillation מיועדים למצבים לא יציבים, ו-Dronedarone אין לתת למטופלים עם HF.',
        src: ['ecg3-ventricular:p16', 'ecg3-ventricular:p25']
      },
      {
        q: 'מה הטיפול לטווח ארוך ב-VT כאשר EF נמוך מ-35%?',
        options: ['Amiodarone', 'תיקון אלקטרוליטים בלבד', 'ICD', 'Dronedarone'],
        answer: 2,
        explain: 'כאשר EF נמוך מ-35% מוצב ICD. כאשר EF מעל 35% מטפלים ב-Amiodarone.',
        src: ['ecg3-ventricular:p18']
      }
    ]
  },
  {
    id: 'vf',
    nameHe: 'פרפור חדרים (VF)',
    nameEn: 'Ventricular Fibrillation (VF)',
    aka: ['VF', 'Ventricular Fibrillation', 'פרפור חדרי'],
    category: 'ventricular',
    summary: 'VF (פרפור חדרים) הוא קצב חדרי מהיר ולא מאורגן, שגורם להתכווצות לא יעילה של החדרים. זוהי סכנת חיים מיידית, ולכן מחייבת היפוך קצב חשמלי (דפיברילציה).',
    ecg: { gen: 'vf', real: ['VF'] },
    criteria: {
      rhythm: 'לא סדיר, ללא תבנית ספציפית',
      rate: 'חדרי – מעל 300 פעימות בדקה',
      p: 'לא מזוהה',
      pr: 'לא קיים',
      qrs: 'לא מזוהה כקומפלקס QRS',
      other: 'לא ניתן לזהות קומפלקסים QRS או גלי P'
    },
    criteriaSrc: ['ecg3-ventricular:p22', 'ecg3-ventricular:p23'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'קצב חדרי מהיר ולא מאורגן, שגורם להתכווצות לא יעילה של החדרים.', src: ['ecg3-ventricular:p21'] },
          { t: '**סכנת חיים מיידית** – מחייב היפוך קצב חשמלי.', src: ['ecg3-ventricular:p21'] },
          { t: 'החדרים רועדים מהר ובאופן לא מסודר (Ventricles quiver fast and erratically).', src: ['ecg3-ventricular:p21'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'לא ניתן לזהות קומפלקסים QRS או גלי P.', src: ['ecg3-ventricular:p22'] },
          { t: 'רישום לא סדיר וכאוטי: גלים רצופים לא מוגדרים, ללא QRS נפרדים, והאמפליטודה משתנה לאורך הרישום.', src: ['ecg3-ventricular:p22', 'ecg5-electrolytes:p18'] },
          { t: 'בדוגמה נוספת נרשם VF במהלך PCI (VF During PCI).', src: ['ecg3-ventricular:p36'] }
        ]
      },
      {
        kind: 'causes', title: 'סיבות',
        items: [
          { t: 'סיבות: מחלות עורקים כליליים, MI, VT ו-Cardiomyopathy.', src: ['ecg3-ventricular:p22'] },
          { t: 'הפרעות אלקטרוליטיות, פגיעה במאזן חומצי-בסיס ו-electrical shock.', src: ['ecg3-ventricular:p22'] },
          { t: 'אוטם בעורק LAD (קידמי או ספטלי) – סיכון להפרעות קצב מסכנות חיים, ביניהן VF.', src: ['cad6-coronary:p27'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'הטיפול כולל CPR ו-Defibrillation, הנשמה וטיפול ב-ICU.', src: ['ecg3-ventricular:p24'] },
          { t: 'Hypothermia של 32–34 מעלות תוך שעה משיש דופק, למשך 12–24 שעות.', src: ['ecg3-ventricular:p24'] },
          { t: 'מעקב: חום הגוף; אומדן מע\' עצבים; ס.ח.; סוכר; ת.קרישה; אלקטרוליטים; וחיבור למוניטור.', src: ['ecg3-ventricular:p24'] },
          { t: 'דפיברילציה – מונופאזי: 360 J; ביפאזי: 150-200 J.', src: ['ecg3-ventricular:p34'] },
          { t: 'בין המכות מזריקים Epinephrine או vasopressin, ו-CPR לפי הצורך.', src: ['ecg3-ventricular:p34'] },
          { t: 'נתוני זמן: 1 דקה – 90%; 5 דקות – שמירה על פעילות מערכת העצבים; 12 דקות – 2-5%.', src: ['ecg3-ventricular:p34'] }
        ]
      },
      {
        kind: 'nursing', title: 'הכנה לדפיברילציה',
        items: [
          { t: 'יש לוודא מגע טוב של הכפות עם עור המטופל (ג\'ל והצמדה היטב).', src: ['ecg3-ventricular:p32'] },
          { t: 'בזמן מתן המכה אין לגעת במטופל או בסביבתו.', src: ['ecg3-ventricular:p32'] },
          { t: 'יש למנוע מגע של הכפות עם בגדים, תרופות או חבישות של המטופל.', src: ['ecg3-ventricular:p32'] },
          { t: 'יש לבדוק אם יש כוויות.', src: ['ecg3-ventricular:p32'] }
        ]
      },
      {
        kind: 'notes', title: 'תרופות וסיווג',
        items: [
          { t: 'VF מופיע בקבוצות Class I ו-Class III של התרופות האנטיאריתמיות, במצבים של הפרעות מסכנות חיים (מניעה).', src: ['ecg3-ventricular:p25'] },
          { t: 'בסיכום אק"ג 5 לפי מקור ההפרעה, VF נמנה עם ההפרעות של מקור חדרי (Ventricular), יחד עם PVC/VPB, VT ו-Asystole.', src: ['ecg5-electrolytes:p8'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: מונופאזי – יותר חשמל (בכיוון אחד); ביפאזי – פחות חשמל.', src: ['ecg3-ventricular:p31'] },
      { t: 'לזכור: ב-VF אין כיווץ של החדרים, והטיפול הוא דפיברילציה.', src: ['ecg3-ventricular:p21'] },
      { t: 'לזכור: ב-VF אין דופק ואין כיווץ של החדרים (לעומת VT שבו יש דופק).', src: ['ecg5-electrolytes:p22'] }
    ],
    related: {
      conditions: ['vt', 'mi', 'cad', 'cardiomyopathy', 'electrolyte-disturbances', 'pvc', 'acs', 'anterior-mi', 'cardiac-arrest', 'dysrhythmia', 'r-on-t', 'torsades'],
      treatments: ['defibrillation', 'cpr', 'icu-care-after-vf', 'therapeutic-hypothermia', 'icd', 'maze', 'revascularization'],
      medications: ['epinephrine', 'vasopressin', 'class-iii-antiarrhythmics', 'amiodarone', 'antiarrhythmic-classes', 'catecholamines', 'class-i-antiarrhythmics', 'dronedarone', 'procainamide'],
      tests: ['ecg', 'cardiac-monitor', 'vital-signs']
    },
    quiz: [
      {
        q: 'מה מחייב VF כטיפול מיידי?',
        options: ['מתן Digoxin', 'מעקב בלבד ללא התערבות', 'היפוך קצב חשמלי (דפיברילציה)', 'המתנה לירידת הקצב'],
        answer: 2,
        explain: 'VF הוא סכנת חיים מיידית ומחייב היפוך קצב חשמלי (דפיברילציה).',
        src: ['ecg3-ventricular:p21']
      },
      {
        q: 'מה מאפיין את קצב החדרים ב-VF?',
        options: ['100-200 פעימות בדקה, סדיר', 'מעל 300 פעימות בדקה, לא סדיר', '60-100 פעימות בדקה עם P ברור', 'ללא גלי P ובקצב של 40-60'],
        answer: 1,
        explain: 'ב-VF קצב החדרים מעל 300 פעימות בדקה, והקצב לא סדיר וללא תבנית. לא ניתן לזהות QRS.',
        src: ['ecg3-ventricular:p23']
      },
      {
        q: 'מה המינון של דפיברילציה ב-VF במכשיר מונופאזי ובמכשיר ביפאזי?',
        options: ['מונופאזי 150-200 J; ביפאזי 360 J', 'בשני המכשירים 360 J', 'בשני המכשירים 50 J', 'מונופאזי 360 J; ביפאזי 150-200 J'],
        answer: 3,
        explain: 'במכשיר מונופאזי נותנים 360 J, ובמכשיר ביפאזי 150-200 J.',
        src: ['ecg3-ventricular:p34']
      },
      {
        q: 'מה מזריקים בין מכות הדפיברילציה ב-VF?',
        options: ['Digoxin', 'Epinephrine או vasopressin (+ CPR, אם צריך)', 'Atropine בלבד', 'Sotalol'],
        answer: 1,
        explain: 'בין המכות מזריקים Epinephrine או vasopressin, ו-CPR לפי הצורך.',
        src: ['ecg3-ventricular:p34']
      }
    ]
  },
  {
    id: 'torsades',
    nameHe: 'טורסד דה פוינט',
    nameEn: 'Torsade de Pointes',
    aka: ['Torsade de Pointes', 'Polymorphic VT', 'טורסד'],
    category: 'ventricular',
    summary: 'טכיקרדיה חדרית פולימורפית (Polymorphic VT) המתחילה מ-QT מאורך.',
    ecg: { gen: 'torsades' },
    criteria: {
      p: 'לא מזוהים גלי P',
      qrs: 'קומפלקסים רחבים פולימורפיים (Polymorphic)',
      other: 'מתחיל מ-QT מאורך'
    },
    criteriaSrc: ['ecg3-ventricular:p19'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: '**Torsade de Pointes (Polymorphic VT)** – טכיקרדיה חדרית פולימורפית, המתחילה מ-QT מאורך.', src: ['ecg3-ventricular:p19'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'QT מאורך יכול להיות מולד.', src: ['ecg3-ventricular:p19'] },
          { t: 'QT מאורך נרכש עקב: מחלות מערכת עצבים מרכזית (CNS), תרופות, Hypokalemia, Hypomagnesemia ו-Hypocalcemia.', src: ['ecg3-ventricular:p19'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קומפלקסים רחבים ופולימורפיים, המשתנים בגובה ובכיוון (חיובי/שלילי) לאורך הרישום; לא מזוהים גלי P.', src: ['ecg3-ventricular:p19'] },
          { t: 'המתאר של הקומפלקסים דומה לסרט מסיבה (outline looks like a party streamer), והוא מדגים את שינוי המשרעת לאורך הרישום.', src: ['ecg3-ventricular:p20'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'הטיפול כולל IV Magnesium, IV Beta blockers וקוצב.', src: ['ecg3-ventricular:p20'] },
          { t: 'אין לתת IV Isoproterenol כאשר קיימת איסכמיה או HTN.', src: ['ecg3-ventricular:p20'] }
        ]
      }
    ],
    related: {
      conditions: ['long-qt', 'vt', 'vf', 'hypok', 'hypomg', 'hypoca', 'electrolyte-disturbances'],
      treatments: [],
      medications: ['magnesium', 'isoproterenol', 'beta-blockers'],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'Torsade de Pointes מתחיל מאיזה מצב באק"ג?',
        options: ['PR מאורך', 'QT מאורך', 'QRS צר', 'P ללא QRS'],
        answer: 1,
        explain: 'Torsade de Pointes (Polymorphic VT) מתחיל מ-QT מאורך.',
        src: ['ecg3-ventricular:p19']
      },
      {
        q: 'איך נראים הקומפלקסים ב-Torsade de Pointes?',
        options: ['צרים וסדירים', 'ללא קומפלקסים כלל', 'רחבים ופולימורפיים, משתנים בגובה ובכיוון', 'רחבים וזהים בכל פעימה'],
        answer: 2,
        explain: 'ב-Torsade de Pointes הקומפלקסים רחבים ופולימורפיים, משתנים בגובה ובכיוון לאורך הרצועה, ולא מזוהים גלי P.',
        src: ['ecg3-ventricular:p19']
      },
      {
        q: 'IV Isoproterenol אינו ניתן ב-Torsade de Pointes כאשר קיימת:',
        options: ['QT תקין', 'היפוקלמיה בלבד', 'איסכמיה או HTN', 'קוצב'],
        answer: 2,
        explain: 'IV Isoproterenol אינו ניתן במקרים של איסכמיה או HTN.',
        src: ['ecg3-ventricular:p20']
      },
      {
        q: 'אילו הפרעות הן גורמים נרכשים ל-QT מאורך?',
        options: ['Hyperkalemia בלבד', 'Hypokalemia, Hypomagnesemia ו-Hypocalcemia', 'Hyperglycemia', 'טכיקרדיה סינוסית'],
        answer: 1,
        explain: 'הגורמים הנרכשים ל-QT מאורך כוללים מחלות של מערכת העצבים המרכזית, תרופות, Hypokalemia, Hypomagnesemia ו-Hypocalcemia.',
        src: ['ecg3-ventricular:p19']
      }
    ]
  },
  {
    id: 'long-qt',
    nameHe: 'QT מאורך',
    nameEn: 'Long QT (prolonged QT)',
    aka: ['Long QT', 'QT ארוך', 'QT מאורך', 'prolonged QT'],
    category: 'other',
    summary: 'QT מאורך הוא מקור של Torsade de Pointes. הוא יכול להיות מולד או נרכש (מחלות מערכת עצבים מרכזית, תרופות, הפרעות אלקטרוליטיות).',
    ecg: { real: ['LNGQT'] },
    criteria: {
      qt: 'מאורך'
    },
    criteriaSrc: ['ecg5-electrolytes:p4', 'ecg3-ventricular:p19'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'QT מאורך הוא מקור של Torsade de Pointes (Polymorphic VT).', src: ['ecg3-ventricular:p19'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'QT מאורך יכול להיות מולד.', src: ['ecg3-ventricular:p19'] },
          { t: 'QT מאורך נרכש עקב: מחלות מערכת עצבים מרכזית (CNS), תרופות, Hypokalemia, Hypomagnesemia ו-Hypocalcemia.', src: ['ecg3-ventricular:p19'] },
          { t: 'QT ארוך מופיע גם כגורם ל-VT.', src: ['ecg3-ventricular:p14'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'היפוקלצמיה (Ca++ היפו) מאופיינת ב-QT מאורך, והיפרקלצמיה (Ca++ היפר) ב-QT קצר.', src: ['ecg5-electrolytes:p4'] }
        ]
      },
      {
        kind: 'notes', title: 'תרופות',
        items: [
          { t: 'בתרופות Class I יש סכנה של הארכת QT וברדיקרדיה.', src: ['ecg3-ventricular:p25'] }
        ]
      }
    ],
    related: {
      conditions: ['torsades', 'vt', 'hypok', 'hypomg', 'hypoca', 'hyperca', 'electrolyte-disturbances'],
      treatments: [],
      medications: ['class-i-antiarrhythmics', 'magnesium', 'isoproterenol'],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'איזה מהבאים הוא גורם נרכש ל-QT מאורך?',
        options: ['היפרקלמיה', 'טכיקרדיה סינוסית', 'היפרגליקמיה', 'היפומגנזמיה'],
        answer: 3,
        explain: 'גורמים נרכשים ל-QT מאורך: מחלות מערכת העצבים המרכזית, תרופות, Hypokalemia, Hypomagnesemia ו-Hypocalcemia. היפומגנזמיה היא אחד מהם.',
        src: ['ecg3-ventricular:p19']
      },
      {
        q: 'מה קורה ל-QT בהיפוקלצמיה (Ca++ נמוך)?',
        options: ['לא משתנה', 'מאורך', 'נעלם', 'מקוצר'],
        answer: 1,
        explain: 'בהיפוקלצמיה ה-QT מאורך. בהיפרקלצמיה ה-QT קצר.',
        src: ['ecg5-electrolytes:p4']
      }
    ]
  },
  {
    id: 'asystole',
    nameHe: 'אסיסטולה',
    nameEn: 'Asystole',
    aka: ['Asystole', 'Ventricular Asystole', 'אסיסטוליה'],
    category: 'ventricular',
    summary: 'באסיסטולה הרישום כמעט ישר, ללא קומפלקסים מזוהים. הטיפול כולל CPR והנשמה, וכן IV epinephrine, atropine ותרופות vasopressor.',
    ecg: { gen: 'asystole', real: ['ASYS'] },
    criteria: {
      rhythm: 'לא נקבע – אין קומפלקסים מזוהים',
      p: 'לא מזוהים',
      qrs: 'לא מזוהים',
      st: 'לא מזוהים'
    },
    criteriaSrc: ['ecg3-ventricular:p26', 'ecg3-ventricular:p27'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: '**Asystole** (אסיסטולה) – מצב שבו האק"ג כמעט ישר, ללא קומפלקסים מזוהים.', src: ['ecg3-ventricular:p26', 'ecg3-ventricular:p27'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'הרישום כמעט ישר, עם תנודות זעירות ורציפות.', src: ['ecg3-ventricular:p26', 'ecg3-ventricular:p27'] },
          { t: 'לא מזוהים קומפלקסים: לא P, לא QRS ולא ST/T.', src: ['ecg3-ventricular:p26', 'ecg3-ventricular:p27'] }
        ]
      },
      {
        kind: 'causes', title: 'סיבות',
        items: [
          { t: 'Toxins; Hypo- or Hyperkalemia; Trauma; Tamponade (cardiac); Tension pneumothorax; Thrombus (coronary or pulmonary).', src: ['ecg3-ventricular:p27'] },
          { t: 'סיבות נוספות: Hypoxia; Hypovolemia; acid–base imbalance (חמצת); Hyperthermia; Hypo- or Hyperglycemia.', src: ['ecg3-ventricular:p27'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'CPR והנשמה.', src: ['ecg3-ventricular:p26'] },
          { t: 'טיפול תרופתי: IV epinephrine, atropine ו-vasopressor medications.', src: ['ecg3-ventricular:p26'] }
        ]
      },
      {
        kind: 'notes', title: 'הקשר',
        items: [
          { t: 'בסיכום אק"ג 5 לפי מקור ההפרעה, Asystole נמנה עם ההפרעות של מקור חדרי (Ventricular), יחד עם PVC/VPB, VT ו-VF.', src: ['ecg5-electrolytes:p8'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: בטיפול באסיסטולה מנסים להפעיל את הלב.', src: ['ecg3-ventricular:p26'] },
      { t: 'לזכור: IV epinephrine – אפינפרין.', src: ['ecg3-ventricular:p26'] }
    ],
    related: {
      conditions: ['pea', 'idioventricular', 'hyperk', 'hypok', 'hypovolemia', 'cardiac-tamponade', 'pneumothorax', 'cardiac-arrest', 'dysrhythmia', 'electrolyte-disturbances'],
      treatments: ['cpr'],
      medications: ['epinephrine', 'atropine', 'vasopressin', 'catecholamines'],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'איזה רישום מתאים ל-Asystole?',
        options: ['קומפלקסים רחבים פולימורפיים', 'קומפלקסים צרים בקצב סדיר', 'קו כמעט ישר ללא קומפלקסים מזוהים', 'רישום כאוטי עם תנודות מהירות מעל 300'],
        answer: 2,
        explain: 'באסיסטולה הרישום כמעט ישר, ללא קומפלקסים מזוהים (P, QRS ו-ST/T).',
        src: ['ecg3-ventricular:p26-p27']
      },
      {
        q: 'מה כולל הטיפול ב-Asystole?',
        options: ['Digoxin בלבד', 'Cardioversion', 'Amiodarone בלבד', 'CPR + הנשמה ו-IV epinephrine, atropine ותרופות vasopressor'],
        answer: 3,
        explain: 'הטיפול באסיסטולה כולל CPR והנשמה, ו-IV epinephrine, atropine ותרופות vasopressor.',
        src: ['ecg3-ventricular:p26']
      },
      {
        q: 'אחד מגורמי האסיסטולה הוא:',
        options: ['QT מאורך', 'Sinus bradycardia', 'Hypoxia', 'Hypercalcemia'],
        answer: 2,
        explain: 'Hypoxia הוא אחד מגורמי האסיסטולה. QT מאורך קשור ל-Torsade de Pointes ול-VT, ו-Hypercalcemia מקצרת את ה-QT.',
        src: ['ecg3-ventricular:p27']
      }
    ]
  },
  {
    id: 'pea',
    nameHe: 'פעילות חשמלית ללא דופק (PEA)',
    nameEn: 'Pulseless Electrical Activity (PEA)',
    aka: ['PEA', 'Pulseless Electrical Activity'],
    category: 'other',
    summary: 'PEA הוא מצב שבו מופיעה תמונה חשמלית מכל סוג באק"ג, אך אין דופק. זהו מצב Non Shockable (לא ניתן להלם), והטיפול הוא CPR.',
    criteria: {
      other: 'כל צורה של אק"ג, אך אין דופק'
    },
    criteriaSrc: ['ecg3-ventricular:p28'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'PEA – יש תמונה חשמלית מכל סוג באק"ג, אך אין דופק. זהו מצב **Non Shockable**, כלומר לא ניתן להלם.', src: ['ecg3-ventricular:p28'] }
        ]
      },
      {
        kind: 'ecg', title: 'דוגמאות',
        items: [
          { t: 'דוגמה: Sinus tachycardia without a pulse – טכיקרדיה סינוסית ללא דופק.', src: ['ecg3-ventricular:p28'] },
          { t: 'דוגמה נוספת: Idioventricular rhythm without a pulse (also called slow PEA).', src: ['ecg3-ventricular:p28'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'טיפול ב-PEA הוא CPR.', src: ['ecg3-ventricular:p28'] },
          { t: 'קוראים לעזרה מיד, ומבצעים CPR מהר ככל האפשר: 5 מחזורים (15:2) במשך 2 דקות, ואז בודקים דופק.', src: ['ecg3-ventricular:p30'] }
        ]
      }
    ],
    related: {
      conditions: ['idioventricular', 'asystole', 'cardiac-arrest', 'sinus-tachy'],
      treatments: ['cpr'],
      medications: ['catecholamines', 'epinephrine', 'vasopressin'],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'PEA מוגדר כ:',
        options: ['אסיסטולה בלבד', 'כל צורות האק"ג ללא דופק', 'VF עם דופק', 'קצב סינוס תקין עם דופק'],
        answer: 1,
        explain: 'ב-PEA יש תמונה חשמלית מכל סוג על האק"ג, אך אין דופק.',
        src: ['ecg3-ventricular:p28']
      },
      {
        q: 'מה מאפיין את הטיפול ב-PEA?',
        options: ['מיד דפיברילציה', 'מיד Cardioversion', 'לא ניתן להלם; מטפלים ב-CPR', 'קיצוב חיצוני בלבד'],
        answer: 2,
        explain: 'PEA הוא Non Shockable, כלומר לא ניתן להלם, ולכן מטפלים ב-CPR.',
        src: ['ecg3-ventricular:p28']
      }
    ]
  },
  {
    id: 'idioventricular',
    nameHe: 'קצב אידיו-ונטריקולרי',
    nameEn: 'Idioventricular rhythm (slow PEA)',
    aka: ['Idioventricular rhythm', 'slow PEA', 'IVR'],
    category: 'ventricular',
    summary: 'קצב אידיו-ונטריקולרי ללא דופק, הנקרא גם slow PEA.',
    ecg: { gen: 'idioventricular', variants: ['ivr'] },
    criteria: {
      rhythm: 'נראה סדיר',
      rate: 'איטי',
      p: 'לא נראים גלי P',
      qrs: 'גבוהים',
      st: 'לאחר כל QRS – גל T רחב ומשרעת גבוהה'
    },
    criteriaSrc: ['ecg3-ventricular:p28'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: '**Idioventricular rhythm without a pulse** – נקרא גם slow PEA.', src: ['ecg3-ventricular:p28'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קצב איטי, ללא גלי P; בדוגמה נראים כשלושה קומפלקסים בלבד.', src: ['ecg3-ventricular:p28'] },
          { t: 'QRS גבוהים; לאחר כל QRS נראה גל T רחב ומשרעת גבוהה.', src: ['ecg3-ventricular:p28'] }
        ]
      }
    ],
    related: {
      conditions: ['pea', 'asystole'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'Idioventricular rhythm ללא דופק נקרא גם:',
        options: ['VF', 'Torsade de Pointes', 'Trigeminy', 'slow PEA'],
        answer: 3,
        explain: 'Idioventricular rhythm ללא דופק נקרא גם slow PEA.',
        src: ['ecg3-ventricular:p28']
      },
      {
        q: 'מה מאפיין את הקצב האידיו-ונטריקולרי באק"ג?',
        options: ['גלי P לפני כל QRS', 'לא נראים גלי P', 'QRS צר ומחודד בקצב מהיר', 'ללא גל T'],
        answer: 1,
        explain: 'הקצב האידיו-ונטריקולרי איטי וללא גלי P, עם QRS גבוהים וגל T רחב ומשרעת גבוהה אחרי כל QRS.',
        src: ['ecg3-ventricular:p28']
      }
    ]
  },
  {
    id: 'cardiac-arrest',
    nameHe: 'דום לב',
    nameEn: 'Cardiac arrest',
    aka: ['Cardiac arrest', 'דום לב'],
    category: 'other',
    summary: 'דום לב הוא סיבוך נדיר של צנתור ימני ושל התערבות PTCA / PCI. מטופלים שעברו דום לב הם אחת הקבוצות שלהן מיועדת בדיקת EPS.',
    sections: [
      {
        kind: 'complications', title: 'סיבוכים',
        items: [
          { t: 'סיבוכי צנתור ימני: הפרעות קצב, כיווץ ורידים, זיהום במקום הכנסת הקטטר והתנקבות שריר הלב.', src: ['hemodynamics-tests:p48'] },
          { t: 'דום לב הוא סיבוך נדיר של צנתור ימני.', src: ['hemodynamics-tests:p48'] },
          { t: 'בהתערבות PTCA / PCI דום לב הוא סיבוך, לצד הפרעות קצב כגון VT.', src: ['cad6-coronary:p50'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'בדיקת EPS',
        items: [
          { t: 'EPS (Electrophysiological Study) היא בדיקה פולשנית, שבה נותנים גירוי חשמלי ללב.', src: ['hemodynamics-tests:p56'] },
          { t: 'הבדיקה מיועדת למטופלים עם Syncope, Palpitation, למי שעבר דום לב, ולמטופלים עם הפרעות קצב מהירות.', src: ['hemodynamics-tests:p56'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול (CPR)',
        items: [
          { t: 'קוראים לעזרה מיד, וה-CPR מבוצע מהר ככל האפשר.', src: ['ecg3-ventricular:p30'] },
          { t: 'מבצעים 5 מחזורים (15:2) במשך 2 דקות ואז בודקים דופק.', src: ['ecg3-ventricular:p30'] }
        ]
      }
    ],
    related: {
      conditions: ['pea', 'vf', 'asystole', 'vt'],
      treatments: ['cpr', 'defibrillation', 'nursing-care-arrhythmia', 'icu-care-after-vf', 'pci', 'therapeutic-hypothermia'],
      medications: ['catecholamines', 'epinephrine', 'vasopressin'],
      tests: ['right-heart-catheterization', 'eps']
    },
    quiz: [
      {
        q: 'מה שכיחות דום לב כסיבוך של צנתור ימני?',
        options: ['סיבוך שכיח של צנתור ימני', 'סיבוך נדיר של צנתור ימני', 'תופעה של קוצב זמני בלבד', 'סימן לקצב סינוס תקין'],
        answer: 1,
        explain: 'סיבוכי הצנתור הימני כוללים הפרעות קצב, כיווץ ורידים, זיהום והתנקבות שריר הלב. דום לב הוא סיבוך נדיר.',
        src: ['hemodynamics-tests:p48']
      },
      {
        q: 'למי מיועדת בדיקת EPS?',
        options: ['מטופלים עם לחץ דם תקין בלבד', 'מטופלים עם לחץ דם נמוך בלבד', 'מטופלים שעברו דום לב', 'מטופלים עם אסתמה'],
        answer: 2,
        explain: 'EPS מיועדת למטופלים עם Syncope, Palpitation, למי שעבר דום לב, ולמטופלים עם הפרעות קצב מהירות.',
        src: ['hemodynamics-tests:p56']
      },
      {
        q: 'איך מבצעים CPR לפי החומר?',
        options: ['15 מחזורים (5:2) ללא בדיקת דופק', 'בדיקת דופק לאחר 10 דקות', 'הנשמה בלבד ללא לחיצות', '5 מחזורים (15:2) במשך 2 דקות ואז בודקים דופק'],
        answer: 3,
        explain: 'מבצעים 5 מחזורים של 15:2 במשך 2 דקות, ואז בודקים דופק.',
        src: ['ecg3-ventricular:p30']
      }
    ]
  }
);
