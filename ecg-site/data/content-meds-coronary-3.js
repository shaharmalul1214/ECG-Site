window.CONTENT = window.CONTENT || {};
(CONTENT.medications = CONTENT.medications || []).push(
  {
    id: 'radioisotopes',
    nameHe: 'רדיואיזוטופים (רדיו-טרייסרים)',
    nameEn: 'Radioisotopes (radiotracers)',
    aka: ['רדיו-טרייסרים', 'איזוטופים', 'Radionuclide', 'Radionuclide Imaging', 'gamma'],
    category: 'other',
    drugClass: 'רדיואיזוטופ (רדיו-טרייסר)',
    summary: 'אטומים לא יציבים המשחררים אנרגיה בצורת קרני gamma, שנקלטת במצלמה מיוחדת מעל גוף המטופל. משמשים בהדמיית הלב לזילוף דם בעורקים כליליים, לזיהוי מקומות איסכמיה ולהערכת פעילות חדר שמאלי.',
    sections: [
      {
        kind: 'mechanism', title: 'מהו ואיך זה עובד?',
        items: [
          { t: '**רדיואיזוטופים** הם אטומים לא יציבים המשחררים אנרגיה בצורת קרני gamma.', src: ['hemodynamics-tests:p32'] },
          { t: 'האנרגיה נקלטת על ידי **מצלמה מיוחדת** הנמצאת מעל גופו של המטופל.', src: ['hemodynamics-tests:p32'] }
        ]
      },
      {
        kind: 'indications', title: 'מטרות',
        items: [
          { t: 'זילוף דם בעורקים כליליים.', src: ['hemodynamics-tests:p32'] },
          { t: 'זיהוי מקומות איסכמיה.', src: ['hemodynamics-tests:p32'] },
          { t: 'הערכת פעילות חדר שמאלי.', src: ['hemodynamics-tests:p32'] }
        ]
      },
      {
        kind: 'mechanism', title: 'סוגי ההדמיה',
        items: [
          { t: '**MPI** – Myocardial Perfusion Imaging.', src: ['hemodynamics-tests:p33'] },
          { t: '**MUGA** – multiple-gated acquisition.', src: ['hemodynamics-tests:p33'] },
          { t: '**CT** – Computed Tomography.', src: ['hemodynamics-tests:p33'] },
          { t: '**PET** – Positron Emission Tomography.', src: ['hemodynamics-tests:p33'] },
          { t: '**MRA** – Magnetic Resonance Angiography.', src: ['hemodynamics-tests:p33'] }
        ]
      },
      {
        kind: 'mechanism', title: 'MPI – Myocardial Perfusion Imaging',
        items: [
          { t: 'בד"כ בשילוב עם מבחן מאמץ.', src: ['hemodynamics-tests:p34'] },
          { t: 'מטרה: להעריך את תפקוד לבבי לאחר MI בזמן פעילות גופנית.', src: ['hemodynamics-tests:p34'] },
          { t: 'מתקבל מידע על רמת הפגיעה בשריר הלב לאחר MI.', src: ['hemodynamics-tests:p34'] },
          { t: '**Fixed defect** – פגיעה לאחר MI.', src: ['hemodynamics-tests:p34'] },
          { t: '**Reversible defect** – איסכמיה.', src: ['hemodynamics-tests:p34'] }
        ]
      },
      {
        kind: 'mechanism', title: 'MUGA – multiple-gated acquisition',
        items: [
          { t: 'שם נוסף: Equilibrium radionuclide angiocardiography (ERNA).', src: ['hemodynamics-tests:p35'] },
          { t: 'מטרה: פעילות החדרים, במיוחד חדר שמאל, תנועת קיר הלב ו-**EF**.', src: ['hemodynamics-tests:p35'] },
          { t: 'בזמן הבדיקה המטופל חייב לשכב ללא תזוזה.', src: ['hemodynamics-tests:p35'] }
        ]
      },
      {
        kind: 'mechanism', title: 'PET – Positron Emission Tomography',
        items: [
          { t: 'הערכת חומרת מחלה כלילית (CAD) על ידי הערכת זילוף דם לשריר הלב.', src: ['hemodynamics-tests:p38'] },
          { t: 'בנוסף: הערכת תפקוד חדר שמאלי והיקף הנזק שנגרם על ידי MI.', src: ['hemodynamics-tests:p38'] },
          { t: 'מזליפים **שתי תמיסות**: האחת (איזוטופים) בודקת זילוף לשריר הלב, והשנייה (**גלוקוז**) – לבדיקת התפקוד המטבולי של הלב.', src: ['hemodynamics-tests:p39'] }
        ]
      },
      {
        kind: 'nursing', title: 'הכנה ומהלך בדיקת PET',
        items: [
          { t: 'לבדוק שאין למטופל קלאוסטרופוביה.', src: ['hemodynamics-tests:p39'] },
          { t: 'לבדוק שהמטופל קיבל תרופות הרגעה.', src: ['hemodynamics-tests:p39'] },
          { t: 'לבדוק שגובה ההקרנה נמצא בגבולות המאושרים.', src: ['hemodynamics-tests:p39'] },
          { t: 'להימנע מקופאין ועישון 4 שעות לפני הבדיקה.', src: ['hemodynamics-tests:p40'] },
          { t: 'המתנה של שעה אחת לאחר ההזרקה של האיזוטופים.', src: ['hemodynamics-tests:p40'] },
          { t: 'חיבור למוניטור.', src: ['hemodynamics-tests:p40'] },
          { t: 'הבדיקה נמשכת 90 דקות; בזמן זה המטופל צריך לשכב ללא תזוזה.', src: ['hemodynamics-tests:p40'] }
        ]
      },
      {
        kind: 'notes', title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס CT ו-MRA מופיעים ברשימת הסוגים של Radionuclide Imaging, אך מוצגים גם כשיטות הדמיה נפרדות ללא תיאור של רדיואיזוטופ.', src: ['hemodynamics-tests:p33', 'hemodynamics-tests:p36', 'hemodynamics-tests:p41'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'MPI הוא מיפוי צילום שריר הלב, ובודק את תפקוד הלב במנוחה ובמאמץ.', src: ['hemodynamics-tests:p33'] },
      { t: 'MRA היא בדיקת MRI שמיועדת להדמיית הלב.', src: ['hemodynamics-tests:p33'] }
    ],
    related: {
      conditions: ['cad', 'mi'],
      treatments: [],
      medications: ['dobutamine', 'dipyridamole', 'adenosine'],
      tests: ['exercise-stress-test', 'pharmacological-stress-test', 'mpi', 'muga', 'pet', 'cardiac-ct', 'mra', 'ejection-fraction', 'radionuclide-imaging']
    },
    quiz: [
      {
        q: 'מהם רדיואיזוטופים?',
        options: ['אטומים לא יציבים המשחררים אנרגיה בצורת קרני gamma', 'חומר ניגוד יודי המוזרק לעורקים', 'תרופה טרומבוליטית לפירוק קרישים', 'נוזל לניטור ל.ד. במהלך הבדיקה'],
        answer: 0,
        explain: 'רדיואיזוטופים הם אטומים לא יציבים שמשחררים אנרגיה בצורת קרני gamma. האנרגיה נקלטת על ידי מצלמה מיוחדת שנמצאת מעל גופו של המטופל.',
        src: ['hemodynamics-tests:p32']
      },
      {
        q: 'בבדיקת PET, כמה זמן ממתינים לאחר הזרקת האיזוטופ לפני התחלת הבדיקה?',
        options: ['30 דקות', 'שעה אחת', '4 שעות', '24–48 שעות'],
        answer: 1,
        explain: 'בבדיקת PET ממתינים שעה אחת לאחר הזרקת האיזוטופים.',
        src: ['hemodynamics-tests:p40']
      },
      {
        q: 'בבדיקת MPI, מה מציין Fixed defect?',
        options: ['איסכמיה הפיכה', 'זילוף תקין בזמן מאמץ', 'פגיעה לאחר MI', 'תוצאה תקינה ללא הפרעה'],
        answer: 2,
        explain: 'Fixed defect מציין פגיעה לאחר MI, ואילו Reversible defect מציין איסכמיה.',
        src: ['hemodynamics-tests:p34']
      },
      {
        q: 'בבדיקת PET מזליפים שתי תמיסות. מה נבדק בכל אחת מהן?',
        options: ['איזוטופים – תפקוד מטבולי; גלוקוז – זילוף לשריר הלב', 'איזוטופים – מדד חמצן; גלוקוז – קצב הלב', 'איזוטופים – קרישת דם; גלוקוז – מסתמי הלב', 'איזוטופים – זילוף לשריר הלב; גלוקוז – תפקוד מטבולי של הלב'],
        answer: 3,
        explain: 'התמיסה של האיזוטופים בודקת זילוף לשריר הלב, והתמיסה של הגלוקוז בודקת את התפקוד המטבולי של הלב.',
        src: ['hemodynamics-tests:p39']
      }
    ]
  },
  {
    id: 'iodinated-contrast',
    nameHe: 'חומר ניגוד (יודי)',
    nameEn: 'Iodinated contrast media',
    aka: ['חומר ניגוד', 'יוד', 'Contrast', 'Contrast media', 'רגישות ליוד'],
    category: 'other',
    drugClass: 'חומר ניגוד (יודי)',
    summary: 'חומר שמזריקים לכלי הדם או לחדרי הלב בזמן צנתור ובזמן בדיקת CT, כדי לראות את העורקים ואת מבנה הלב. למטופל עם רגישות ליוד נדרשת הכנה מראש בסטרואידים ובאנטיהיסטמינים.',
    sections: [
      {
        kind: 'mechanism', title: 'שימוש ומטרה',
        items: [
          { t: 'בצנתור מכניסים צנתר ומתקדמים לאורך כלי הדם, תוך **הזרקת חומרי ניגוד** (תחת פלורוסקופיה).', src: ['hemodynamics-tests:p42'] },
          { t: 'בצנתור מזריקים חומר ניגוד לתוך העורקים או לתוך חדרי הלב.', src: ['hemodynamics-tests:p50'] },
          { t: 'חומר הניגוד מאפשר לראות את חומרת תרשת העורקים, ואת מבנה ותפקוד הלב.', src: ['hemodynamics-tests:p50'] }
        ]
      },
      {
        kind: 'contraindications', title: 'רגישות ואזהרות',
        items: [
          { t: 'במטופל עם רגישות ליוד חייבים הכנה ע"י **סטרואידים ואנטיהיסטמינים**, לפני CT או לפני צנתור.', src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p45'] },
          { t: 'לפעמים מוסיפים **חוסמי בטא** (בהקשר CT).', src: ['hemodynamics-tests:p37'] },
          { t: 'בבדיקת CT אסור לנשים הרות ולמטופלים עם אי ספיקת כליות.', src: ['hemodynamics-tests:p36'] }
        ]
      },
      {
        kind: 'side-effects', title: 'תופעות בזמן הזרקה',
        items: [
          { t: '**גל חום** בכל הגוף, טעם מתחתי ובחילות.', src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p51'] },
          { t: 'ירידה בדופק.', src: ['hemodynamics-tests:p37'] },
          { t: 'יכול לגרום לעליית דופק, אך רק לדקה-שתיים.', src: ['hemodynamics-tests:p51'] },
          { t: 'בסיבוכים של הצנתור מופיעה **תגובה לחומר ניגוד**.', src: ['hemodynamics-tests:p47'] }
        ]
      },
      {
        kind: 'nursing', title: 'הדרכת המטופל והכנה',
        items: [
          { t: 'בבדיקת CT, להדריך את המטופל על טעם מתחתי, גל חום, בחילות וירידה בדופק בזמן הזרקת חומר הניגוד.', src: ['hemodynamics-tests:p37'] },
          { t: 'לפני צנתור במטופל עם רגישות ליוד – הכנה ע"י סטרואידים ואנטיהיסטמינים.', src: ['hemodynamics-tests:p45'] }
        ]
      },
      {
        kind: 'notes', title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעה ירידה בדופק בזמן הזרקת חומר ניגוד, ואילו במקום אחר מופיע שחומר הניגוד יכול לגרום לעליית דופק, אך רק לדקה-שתיים.', src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p51'] }
        ]
      }
    ],
    related: {
      conditions: ['renal-failure', 'bradycardia'],
      treatments: ['nursing-before-catheterization', 'nursing-after-catheterization', 'pci'],
      medications: ['corticosteroids', 'antihistamines', 'beta-blockers'],
      tests: ['cardiac-ct', 'cardiac-catheterization', 'left-heart-catheterization', 'right-heart-catheterization', 'renal-function']
    },
    quiz: [
      {
        q: 'איזו מהתופעות הבאות עלולה להתרחש בזמן הזרקת חומר ניגוד ב-CT?',
        options: ['הפרעת קצב חדרית (VT)', 'גל חום', 'קרע בעורק', 'בצקת ריאות'],
        answer: 1,
        explain: 'בזמן הזרקת חומר ניגוד ב-CT עלולים להופיע גל חום בכל הגוף, טעם מתחתי ובחילות. VT, קרע בעורק ובצקת ריאות הם סיבוכים של צנתור או PCI לפי החומר.',
        src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p51', 'hemodynamics-tests:p47', 'cad6-coronary:p50']
      },
      {
        q: 'מי אסור לבצע לו בדיקת CT?',
        options: ['מטופל שמקבל חוסמי בטא', 'מטופל לאחר צנתור ימני', 'אישה הרה', 'מטופל עם רגישות ליוד (לאחר הכנה)'],
        answer: 2,
        explain: 'בבדיקת CT אסור לבצע בדיקה לנשים הרות.',
        src: ['hemodynamics-tests:p36']
      },
      {
        q: 'מה חומר הניגוד בצנתור מאפשר לראות?',
        options: ['למנוע קרישי דם בעורקים', 'להפחית את דופק המטופל', 'להרגיע את המטופל לפני הבדיקה', 'את חומרת תרשת העורקים ואת מבנה ותפקוד הלב'],
        answer: 3,
        explain: 'חומר הניגוד מאפשר לראות את חומרת תרשת העורקים ואת מבנה ותפקוד הלב.',
        src: ['hemodynamics-tests:p50']
      },
      {
        q: 'בצנתור, לאן מזריקים את חומר הניגוד?',
        options: ['לתוך העורקים או לתוך חדרי הלב', 'לתוך הוורידים הפריפריים בלבד', 'לתוך השרירים', 'לתוך מערכת העיכול'],
        answer: 0,
        explain: 'בצנתור מזריקים חומר ניגוד לתוך העורקים או לתוך חדרי הלב.',
        src: ['hemodynamics-tests:p50']
      }
    ]
  },
  {
    id: 'antihistamines',
    nameHe: 'אנטיהיסטמינים (premedication לחומר ניגוד)',
    nameEn: 'Antihistamines (contrast-allergy premedication)',
    aka: ['אנטיהיסטמין', 'Antihistamine', 'premedication', 'הכנה לחומר ניגוד'],
    category: 'other',
    drugClass: 'אנטיהיסטמין',
    summary: 'תרופה המשמשת להכנת מטופל עם רגישות ליוד לפני בדיקה עם חומר ניגוד (CT או צנתור). ההכנה נעשית יחד עם סטרואידים.',
    sections: [
      {
        kind: 'indications', title: 'שימוש',
        items: [
          { t: 'הכנה לפני בדיקה עם חומר ניגוד (CT או צנתור) במטופל עם רגישות ליוד.', src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p45'] },
          { t: 'ההכנה נעשית יחד עם סטרואידים.', src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p45'] }
        ]
      },
      {
        kind: 'nursing', title: 'הכנה לפני הבדיקה',
        items: [
          { t: 'להכין מטופל עם רגישות ליוד לפני CT או צנתור, ע"י סטרואידים ואנטיהיסטמינים.', src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p45'] }
        ]
      }
    ],
    related: {
      conditions: [],
      treatments: ['nursing-before-catheterization'],
      medications: ['corticosteroids', 'iodinated-contrast'],
      tests: ['cardiac-ct', 'cardiac-catheterization', 'left-heart-catheterization']
    },
    quiz: [
      {
        q: 'עם איזו תרופה ניתנים אנטיהיסטמינים כהכנה לחומר ניגוד במטופל רגיש?',
        options: ['Nitroglycerin', 'Heparin', 'סטרואידים', 'Colchicine'],
        answer: 2,
        explain: 'ההכנה למטופל רגיש ליוד נעשית ע"י סטרואידים ואנטיהיסטמינים יחד.',
        src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p45']
      },
      {
        q: 'לפני איזו בדיקה נדרשת הכנה באנטיהיסטמינים במטופל רגיש ליוד?',
        options: ['מבחן מאמץ', 'MUGA', 'PET', 'CT או צנתור'],
        answer: 3,
        explain: 'במטופל רגיש ליוד נדרשת הכנה באנטיהיסטמינים וסטרואידים לפני CT ולפני צנתור.',
        src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p45']
      }
    ]
  },
  {
    id: 'corticosteroids',
    nameHe: 'סטרואידים (premedication לחומר ניגוד)',
    nameEn: 'Corticosteroids (contrast-allergy premedication)',
    aka: ['סטרואידים', 'Steroids', 'Corticosteroid', 'premedication'],
    category: 'other',
    drugClass: 'סטרואידים (Corticosteroid)',
    summary: 'סטרואידים (Steroids) מופיעים בשני הקשרים: כטיפול תרופתי אפשרי ב-Dressler syndrome (יחד עם Colchicine ו-NSAIDs), וכהכנה למטופל עם רגישות ליוד לפני CT או צנתור (יחד עם אנטיהיסטמינים).',
    sections: [
      {
        kind: 'indications', title: 'ב-Dressler syndrome',
        items: [
          { t: 'Dressler syndrome מופיע 2–10 שבועות לאחר AMI, ובד"כ עובר ללא התערבות.', src: ['cad6-coronary:p31'] },
          { t: 'אם הוא דורש התערבות תרופתית: **Colchicine**, **Steroids** או **NSAIDs**.', src: ['cad6-coronary:p31'] }
        ]
      },
      {
        kind: 'indications', title: 'הכנה לחומר ניגוד',
        items: [
          { t: 'מטופל עם רגישות ליוד מקבל הכנה לפני CT ע"י סטרואידים ואנטיהיסטמינים יחד.', src: ['hemodynamics-tests:p37'] }
        ]
      },
      {
        kind: 'nursing', title: 'הכנה לפני הבדיקה',
        items: [
          { t: 'לפני צנתור במטופל עם רגישות ליוד – הכנה ע"י סטרואידים ואנטיהיסטמינים.', src: ['hemodynamics-tests:p45'] }
        ]
      }
    ],
    related: {
      conditions: ['dressler-syndrome', 'pericarditis'],
      treatments: ['nursing-before-catheterization'],
      medications: ['colchicine', 'nsaids', 'antihistamines', 'iodinated-contrast'],
      tests: ['cardiac-ct', 'cardiac-catheterization', 'left-heart-catheterization']
    },
    quiz: [
      {
        q: 'אם Dressler syndrome דורש התערבות תרופתית, איזו תרופה מהבאות אפשרית?',
        options: ['Dobutamine', 'Dipyridamole', 'Adenosine', 'Steroids'],
        answer: 3,
        explain: 'כאשר Dressler syndrome דורש התערבות תרופתית, ניתנים Colchicine, Steroids או NSAIDs.',
        src: ['cad6-coronary:p31']
      },
      {
        q: 'למי מיועדת הכנה בסטרואידים לפני חומר ניגוד?',
        options: ['מטופל עם רגישות ליוד', 'מטופל שצריך צום של 4 שעות', 'מטופלת הרה', 'מטופל לאחר טרומבוליזה'],
        answer: 0,
        explain: 'למטופל עם רגישות ליוד נדרשת הכנה בסטרואידים ואנטיהיסטמינים לפני CT או צנתור.',
        src: ['hemodynamics-tests:p37', 'hemodynamics-tests:p45']
      }
    ]
  },
  {
    id: 'thrombolytics',
    nameHe: 'תרופות טרומבוליטיות (פיברינוליטיות)',
    nameEn: 'Thrombolytic agents (fibrinolytics)',
    aka: ['טרומבוליטיות', 'פיברינוליטיות', 'טיפול טרומבוליטי', 'TPA', 'Activase', 'TNKase', 'r-PA', 'Thrombolysis', 'Fibrinolytic'],
    category: 'thrombolytic',
    drugClass: 'תרופה טרומבוליטית (פיברינוליטית)',
    summary: 'תרופות טרומבוליטיות (פיברינוליטיות) שמפרקות קרישי דם. הן מופיעות בהקשר של ACS, והסכנה העיקרית שלהן היא דימום.',
    sections: [
      {
        kind: 'mechanism', title: 'התרופות ופעולתן',
        items: [
          { t: '**alteplase (Activase)** (TPA).', src: ['cad6-coronary:p44'] },
          { t: '**reteplase (r-PA)**.', src: ['cad6-coronary:p44'] },
          { t: '**tenecteplase (TNKase)**.', src: ['cad6-coronary:p44'] },
          { t: 'התרופות מפרקות קריש (Blood clot) וניתנות דרך וריד.', src: ['cad6-coronary:p44'] }
        ]
      },
      {
        kind: 'indications', title: 'תנאי התחלה',
        items: [
          { t: 'כאב בבית החזה מעל 20 דקות שאינו מגיב לטיפול ב-Nitroglycerin.', src: ['cad6-coronary:p45'] },
          { t: 'עליות ST.', src: ['cad6-coronary:p45'] },
          { t: 'פחות מ-6 שעות מתחילת הכאב.', src: ['cad6-coronary:p45'] }
        ]
      },
      {
        kind: 'contraindications', title: 'התוויות נגד',
        items: [
          { t: 'דימום פעיל או ידוע על נטייה לדימום.', src: ['cad6-coronary:p45'] },
          { t: 'בעבר: hemorrhagic stroke או intracranial vessel malformation (חיבור לא תקין של עורקים וורידים).', src: ['cad6-coronary:p45'] },
          { t: 'ניתוח גדול או טראומה שהמטופל עבר לא מזמן.', src: ['cad6-coronary:p45'] },
          { t: 'HTN לא מאוזן – ניתן אחרי איזון.', src: ['cad6-coronary:p45'] },
          { t: '**הריון**.', src: ['cad6-coronary:p45'] }
        ]
      },
      {
        kind: 'side-effects', title: 'סכנות',
        items: [
          { t: '**הסכנה העיקרית: דימום**.', src: ['cad6-coronary:p44'] }
        ]
      },
      {
        kind: 'nursing', title: 'טיפול סיעודי',
        items: [
          { t: 'להכניס VL 2 ולקחת דם לבדיקות.', src: ['cad6-coronary:p46'] },
          { t: 'למנוע אומדן רציף של ל.ד. (הניסוח כפי שבחומר הקורס, ללא הסבר נוסף).', src: ['cad6-coronary:p46'] },
          { t: 'חיבור למוניטור.', src: ['cad6-coronary:p46'] },
          { t: 'מעקב ספירת דם: HCT ו-HB.', src: ['cad6-coronary:p46'] },
          { t: 'סימני דימום: דימומים תת-עוריים, כאבי גב או ראש, חולשת שרירים ומצב הכרה (דימום במערכת עצבית מרכזית).', src: ['cad6-coronary:p46'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: התוויות הנגד שברשימה הן מוחלטות.', src: ['cad6-coronary:p45'] }
    ],
    related: {
      conditions: ['acs', 'stemi', 'mi', 'atherosclerosis', 'bleeding-hematoma'],
      treatments: ['thrombolysis', 'pci', 'cabg', 'acs-immediate-care'],
      medications: ['nitroglycerin'],
      tests: ['ecg', 'laboratory-tests']
    },
    quiz: [
      {
        q: 'מהי הסכנה העיקרית בטיפול טרומבוליטי?',
        options: ['דימום', 'הפרעות קצב חדריות (VT)', 'בצקת ריאות', 'סגירה פתאומית של כלי דם'],
        answer: 0,
        explain: 'הסכנה העיקרית בטיפול טרומבוליטי היא דימום.',
        src: ['cad6-coronary:p44']
      },
      {
        q: 'איזו מהאפשרויות היא התווית נגד לטיפול טרומבוליטי?',
        options: ['עליות ST', 'דימום פעיל או ידוע על נטייה לדימום', 'כאב בחזה מעל 20 דקות שאינו מגיב ל-Nitroglycerin', 'פחות מ-6 שעות מתחילת הכאב'],
        answer: 1,
        explain: 'דימום פעיל או ידוע על נטייה לדימום הם התווית נגד לטיפול טרומבוליטי. עליות ST, כאב מעל 20 דקות שאינו מגיב ל-Nitroglycerin ופחות מ-6 שעות מתחילת הכאב הם תנאים להתחלת הטיפול.',
        src: ['cad6-coronary:p45']
      },
      {
        q: 'עד כמה שעות מתחילת הכאב ניתן להתחיל טיפול טרומבוליטי?',
        options: ['מעל 24 שעות מתחילת הכאב', 'מעל 48 שעות מתחילת הכאב', 'פחות מ-6 שעות מתחילת הכאב', 'רק לאחר 12 שעות מתחילת הכאב'],
        answer: 2,
        explain: 'טיפול טרומבוליטי מתחילים כשמתחילת הכאב עברו פחות מ-6 שעות.',
        src: ['cad6-coronary:p45']
      },
      {
        q: 'איזו מהתרופות הבאות היא תרופה טרומבוליטית?',
        options: ['Colchicine', 'Dipyridamole', 'IV Heparin', 'alteplase (Activase)'],
        answer: 3,
        explain: 'alteplase (Activase) היא תרופה טרומבוליטית. לצדה נמנים גם reteplase ו-tenecteplase (TNKase).',
        src: ['cad6-coronary:p44']
      }
    ]
  },
  {
    id: 'dobutamine',
    nameHe: 'דובוטמין',
    nameEn: 'Dobutamine',
    aka: ['Dobutamine', 'אקו-סטרס תרופתי', 'מבחן מאמץ תרופתי', 'Pharmacological stress'],
    category: 'vasoactive',
    drugClass: 'תרופה לאקו-סטרס תרופתי',
    summary: 'דובוטמין (Dobutamine) הוא תרופה שמזריקים כחלק מאקו-סטרס תרופתי למטופלים שאינם יכולים לבצע פעילות גופנית. לפי החומר, Dobutamine ו-Adenosine מעלות את הדופק.',
    sections: [
      {
        kind: 'indications', title: 'שימוש',
        items: [
          { t: 'אקו-סטרס תרופתי למטופלים שאינם יכולים לבצע פעילות פיזית: Dobutamine (בהזרקה).', src: ['hemodynamics-tests:p25'] },
          { t: 'אפשרויות נוספות לאקו-סטרס תרופתי: Dipyridamole, Adenosine או regadenoson.', src: ['hemodynamics-tests:p25'] }
        ]
      },
      {
        kind: 'mechanism', title: 'השפעה',
        items: [
          { t: 'Dobutamine ו-Adenosine – עלייה בדופק.', src: ['hemodynamics-tests:p25'] }
        ]
      },
      {
        kind: 'notes', title: 'מעקב וסיום הבדיקה',
        items: [
          { t: 'מעקב: אק"ג, ל.ד., חום העור ומראה המטופל.', src: ['hemodynamics-tests:p25'] },
          { t: 'הבדיקה מסתיימת כאשר יש סימני איסכמיה לבבית, או כאשר דופק המטופל הגיע למקסימום המתוכנן.', src: ['hemodynamics-tests:p25'] }
        ]
      },
      {
        kind: 'notes', title: 'הכנה למבחן מאמץ',
        items: [
          { t: 'להפסיק את Aminophylline, Theophylline ו-Dipyridamole 24–48 שעות לפני הבדיקה.', src: ['hemodynamics-tests:p26'] }
        ]
      }
    ],
    related: {
      conditions: ['cad', 'ischemia'],
      treatments: [],
      medications: ['dipyridamole', 'adenosine', 'theophylline', 'radioisotopes', 'catecholamines'],
      tests: ['pharmacological-stress-test', 'exercise-stress-test', 'mpi']
    },
    quiz: [
      {
        q: 'למי מיועד אקו-סטרס תרופתי עם דובוטמין?',
        options: ['מטופל שצריך להפסיק קפאין', 'מטופל שלא יכול לבצע פעילות פיזית', 'מטופל עם רגישות ליוד', 'מטופלת הרה'],
        answer: 1,
        explain: 'אקו-סטרס תרופתי מיועד למטופלים שלא יכולים לבצע פעילות פיזית, והם מקבלים Dobutamine.',
        src: ['hemodynamics-tests:p25']
      },
      {
        q: 'מה מנטרים במעקב במבחן מאמץ, פיזי או תרופתי?',
        options: ['HCT ו-HB', 'מדד חמצן בדם בלבד', 'אק"ג, ל.ד., חום של העור ומראה המטופל', 'רמת סוכר בדם'],
        answer: 2,
        explain: 'במעקב במבחן מאמץ, פיזי או תרופתי, מנטרים אק"ג, ל.ד., חום של העור ומראה המטופל.',
        src: ['hemodynamics-tests:p25']
      },
      {
        q: 'אילו תרופות ניתנות כאפשרויות לאקו-סטרס תרופתי יחד עם דובוטמין?',
        options: ['Colchicine ו-NSAIDs', 'Nitroglycerin ו-IV Heparin', 'Alteplase ו-Tenecteplase', 'Dipyridamole, Adenosine או regadenoson'],
        answer: 3,
        explain: 'לאקו-סטרס תרופתי ניתן להשתמש ב-Dobutamine, וכן ב-Dipyridamole, Adenosine או regadenoson.',
        src: ['hemodynamics-tests:p25']
      },
      {
        q: 'מתי מסתיימת בדיקת מאמץ, פיזית או תרופתית?',
        options: ['כאשר יש סימני איסכמיה לבבית או כשהדופק הגיע למקסימום המתוכנן', 'כאשר המטופל מבקש מנוחה בלבד', 'לאחר 5 דקות בלבד, ללא קשר לסימנים', 'רק לאחר שהמטופל מאבד הכרה'],
        answer: 0,
        explain: 'בדיקת מאמץ מסתיימת כאשר יש סימני איסכמיה לבבית, או כאשר דופק המטופל הגיע למקסימום המתוכנן.',
        src: ['hemodynamics-tests:p25']
      }
    ]
  }
);
