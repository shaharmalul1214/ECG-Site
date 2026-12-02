window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'hyperk',
    nameHe: 'היפרקלמיה',
    nameEn: 'Hyperkalemia',
    category: 'electrolytes',
    summary: 'היפרקלמיה היא רמת אשלגן (K) גבוהה. ככל שרמת ה-K עולה, תמונת האק"ג משתנה: גל T מחודד וגבוה, QRS מתרחב ובסופו של דבר דפוס דמוי גל סינוס. ברמת K מעל 10 mEq/L אין כיווץ ואין הרפיה של הלב.',
    ecg: { gen: 'hyperk', variants: ['mild', 'moderate', 'severe'] },
    criteria: {
      p: 'קטן ב-6.5; קטן או כמעט שטוח ב-8.0; קטן ב-9.0',
      qrs: 'צר יחסית ב-6.5; מעט רחב יותר ב-7.0 (S עמוק); רחב, R נמוך ומחודד ב-8.0; רחב ב-9.0',
      st: 'T מחודד וגבוה ב-6.5; T מחודד וגבוה מאוד ב-7.0; T רחב וגבוה ב-8.0; ב-9.0 ה-QRS הרחב מתמזג עם גל T',
      other: 'ב-9.0 דפוס דמוי גל סינוס'
    },
    criteriaSrc: ['ecg5-electrolytes:p2'],
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'היפרקלמיה – רמת אשלגן (K) גבוהה בדם.', src: ['ecg5-electrolytes:p2'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'שינויים באק"ג לפי רמת K',
        items: [
          { t: '6.5: גל T מחודד וגבוה; P קטן; QRS צר יחסית.', src: ['ecg5-electrolytes:p2'] },
          { t: '7.0: גל T מחודד וגבוה מאוד; QRS מעט רחב יותר; S עמוק.', src: ['ecg5-electrolytes:p2'] },
          { t: '8.0: P קטן או כמעט שטוח; QRS רחב; R נמוך ומחודד; T רחב וגבוה.', src: ['ecg5-electrolytes:p2'] },
          { t: '9.0: דפוס דמוי גל סינוס; P קטן; QRS רחב המתמזג עם גל T.', src: ['ecg5-electrolytes:p2'] }
        ]
      },
      {
        kind: 'complications',
        title: 'רמות K גבוהות מאוד',
        items: [
          { t: 'ברמת K מעל 10 mEq/L (K>10 mEq/L) אין כיווץ ואין הרפיה של הלב.', src: ['ecg5-electrolytes:p2'] }
        ]
      },
      {
        kind: 'causes',
        title: 'גורמים',
        items: [
          { t: 'הפרעה באשלגן (Hypo- or Hyperkalemia) היא אחד הגורמים לאסיסטולה (Asystole).', src: ['ecg3-ventricular:p27'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני טווחים לרמת K תקינה: 3.5–5.3 (בהיפרקלמיה) ו-3.5–4.5 mEq (בהיפוקלמיה).', src: ['ecg5-electrolytes:p2', 'ecg5-electrolytes:p3'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: גבר בן 58 בהמודיאליזה – התשובה הנכונה היא היפרקלמיה.', src: ['ecg5-electrolytes:p6'] }
    ],
    related: {
      conditions: ['electrolyte-disturbances', 'asystole', 'renal-failure'],
      treatments: ['electrolyte-correction'],
      medications: [],
      tests: ['potassium-level', 'ecg']
    },
    quiz: [
      {
        q: 'מה משמעות רמת אשלגן (K) מעל 10 mEq/L?',
        options: ['QT מאורך בלבד', 'ברדיקרדיה קלה בלבד', 'גל U בולט', 'אין כיווץ ואין הרפיה של הלב'],
        answer: 3,
        explain: 'ברמת K מעל 10 mEq/L הלב אינו מתכווץ ואינו מתרפה, מצב חמור מאוד.',
        src: ['ecg5-electrolytes:p2']
      },
      {
        q: 'באיזו רמת K נראה באק"ג דפוס דמוי גל סינוס?',
        options: ['K = 6.5', 'K = 7.0', 'K = 8.0', 'K = 9.0'],
        answer: 3,
        explain: 'ב-K של 9.0 מופיע דפוס דמוי גל סינוס: P קטן ו-QRS רחב המתמזג עם גל T. ב-K של 6.5 נראה גל T מחודד וגבוה עם QRS צר יחסית.',
        src: ['ecg5-electrolytes:p2']
      },
      {
        q: 'איזו הפרעה אלקטרוליטרית עלולה לגרום לאסיסטולה?',
        options: ['Hypocalcemia', 'Hypo- or Hyperkalemia', 'Hypomagnesemia', 'Hypercalcemia'],
        answer: 1,
        explain: 'הפרעה באשלגן, Hypo- or Hyperkalemia, היא גורם לאסיסטולה. הפרעות בסידן ובמגנזיום אינן בין גורמי האסיסטולה.',
        src: ['ecg3-ventricular:p27']
      }
    ],
  },
  {
    id: 'hypok',
    nameHe: 'היפוקלמיה',
    nameEn: 'Hypokalemia',
    category: 'electrolytes',
    summary: 'היפוקלמיה היא רמת אשלגן (K) נמוכה. ככל שרמת ה-K יורדת מופיעים גל U בולט וגל T שטוח או נמוך, בלי השפעה על ה-QRS.',
    ecg: { gen: 'hypok' },
    criteria: {
      qrs: 'ללא השפעה על ה-QRS',
      st: 'גל T שטוח או נמוך',
      other: 'גל U בולט; ברמה של 1 mEq גל U גבוה מ-T'
    },
    criteriaSrc: ['ecg5-electrolytes:p3'],
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'היפוקלמיה – רמת K נמוכה בדם.', src: ['ecg5-electrolytes:p3'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'גל U',
        items: [
          { t: 'גל U הוא רה-פולריזציה מאוחרת של סיבי Purkinje של החדר; הוא בא אחרי גל T ובדרך כלל קטן יותר מ-P.', src: ['ecg1-basics:p17'] },
          { t: 'גל U מופיע בהיפוקלמיה, ב-HTN ובמחלות לב אחרות.', src: ['ecg1-basics:p17'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'שינויים באק"ג לפי רמת K',
        items: [
          { t: 'A – K תקין (3.5–4.5 mEq): גל T זקוף; גל U קטן.', src: ['ecg5-electrolytes:p3'] },
          { t: 'B – 3 mEq: גל T שטוח; גל U בולט.', src: ['ecg5-electrolytes:p3'] },
          { t: 'C – 2 mEq: גל T שטוח או נמוך; גל U בולט.', src: ['ecg5-electrolytes:p3'] },
          { t: 'D – 1 mEq: גל T נמוך; גל U גבוה מ-T.', src: ['ecg5-electrolytes:p3'] },
          { t: 'בערכים 2.8 ו-2.5: גל T נמוך או שטוח; גל U קטן.', src: ['ecg5-electrolytes:p3'] },
          { t: 'בערך 2.0: גל T שטוח; גל U בולט.', src: ['ecg5-electrolytes:p3'] },
          { t: 'בערך 1.7: גל רחב וגבוה מאוד אחרי ה-QRS (U בולט מאוד); גל T שטוח.', src: ['ecg5-electrolytes:p3'] }
        ]
      },
      {
        kind: 'causes',
        title: 'גורמים וקשר לקצב ולמקטע ST',
        items: [
          { t: 'הפרעה במאזן האלקטרוליטים, במיוחד היפוקלמיה, היא אחד הגורמים לפעימות PVC.', src: ['ecg3-ventricular:p4'] },
          { t: 'Hypokalemia היא גורם נרכש ל-QT מאורך (Torsade de Pointes).', src: ['ecg3-ventricular:p19'] },
          { t: 'Hypo- or Hyperkalemia הוא אחד הגורמים לאסיסטולה.', src: ['ecg3-ventricular:p27'] },
          { t: 'Hypokalemia הוא אחד הגורמים ל-AVNRT או SVT (Supra Ventricular Tachycardia).', src: ['ecg2-atrial:p20'] },
          { t: 'Hypokalemia הוא אחד הגורמים לירידת מקטע ST (ST Depression).', src: ['cad6-coronary:p29'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול',
        items: [
          { t: 'לא מבצעים היפוך חשמלי (Cardioversion) במצבים של הרעלת Digoxin או Hypokalemia.', src: ['ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני טווחים לרמת K תקינה: 3.5–4.5 mEq (בהיפוקלמיה) ו-3.5–5.3 (בהיפרקלמיה).', src: ['ecg5-electrolytes:p3', 'ecg5-electrolytes:p2'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: בהיפוקלמיה יש סיכוי להרעלה של דיגיטליס.', src: ['ecg5-electrolytes:p5'] }
    ],
    related: {
      conditions: ['electrolyte-disturbances', 'pvc', 'torsades', 'asystole', 'hypertension', 'digitalis-toxicity', 'digitalis-effect', 'afib', 'cardiomyopathy', 'ischemia', 'long-qt', 'svt'],
      treatments: ['electrolyte-correction'],
      medications: ['digoxin'],
      tests: ['potassium-level', 'ecg']
    },
    quiz: [
      {
        q: 'איזה שינוי באק"ג אופייני להיפוקלמיה ככל שרמת K יורדת?',
        options: ['גל P מתרחב', 'PR מתארך', 'גל U בולט', 'ST מוגבה'],
        answer: 2,
        explain: 'ככל שרמת K יורדת מופיעים גל U בולט וגל T שטוח או נמוך. התרחבות P, הארכת PR ו-ST מוגבה אינן מאפיינות את ההיפוקלמיה.',
        src: ['ecg5-electrolytes:p3']
      },
      {
        q: 'מה ההשפעה של היפוקלמיה על ה-QRS?',
        options: ['QRS מתרחב ומתמזג עם גל T', 'הופעת גל Q פתולוגי', 'מרווח PR מוארך', 'אין השפעה על ה-QRS'],
        answer: 3,
        explain: 'בהיפוקלמיה ה-QRS אינו מושפע. השינויים מתבטאים בגל T ובגל U.',
        src: ['ecg5-electrolytes:p3']
      },
      {
        q: 'איזה מהבאים הוא גורם נרכש ל-QT מאורך (Torsade de Pointes)?',
        options: ['קפאין', 'היפוקלמיה', 'Hyperglycemia', 'Hyperthermia'],
        answer: 1,
        explain: 'היפוקלמיה היא גורם נרכש ל-QT מאורך, לצד Hypomagnesemia ו-Hypocalcemia. קפאין הוא גורם לפעימות PVC, ו-Hyperglycemia וכן Hyperthermia הם גורמים לאסיסטולה.',
        src: ['ecg3-ventricular:p19', 'ecg3-ventricular:p4', 'ecg3-ventricular:p27']
      }
    ]
  },
  {
    id: 'hyperca',
    nameHe: 'היפרקלצמיה',
    nameEn: 'Hypercalcemia',
    category: 'electrolytes',
    summary: 'היפרקלצמיה היא רמת סידן (Ca++) גבוהה. באק"ג שלה ה-QT קצר.',
    ecg: { gen: 'hyperca' },
    criteria: {
      p: 'קטן',
      qrs: 'צר וגבוה',
      st: 'גל T קטן ועגול',
      qt: 'קצר'
    },
    criteriaSrc: ['ecg5-electrolytes:p4'],
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Ca++ היפר – רמת סידן (Ca++) גבוהה.', src: ['ecg5-electrolytes:p4'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'שינויים באק"ג',
        items: [
          { t: 'ה-QT קצר.', src: ['ecg5-electrolytes:p4'] },
          { t: 'P קטן; QRS צר וגבוה; גל T קטן ועגול.', src: ['ecg5-electrolytes:p4'] }
        ]
      }
    ],
    related: {
      conditions: ['electrolyte-disturbances', 'hypoca', 'long-qt'],
      treatments: ['electrolyte-correction'],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'איזה שינוי ב-QT מאפיין היפרקלצמיה (Ca++ גבוה)?',
        options: ['QT מאורך', 'QT תקין', 'QT קצר', 'QT מאורך עם Torsade de Pointes'],
        answer: 2,
        explain: 'בהיפרקלצמיה ה-QT קצר. בהיפוקלצמיה, לעומת זאת, ה-QT מאורך.',
        src: ['ecg5-electrolytes:p4']
      },
      {
        q: 'איזה שינוי אופייני לגל T בהיפרקלצמיה?',
        options: ['גל T מחודד וגבוה', 'גל T קטן ומעוגל', 'גל U גבוה מ-T', 'ST ארוך ושטוח'],
        answer: 1,
        explain: 'בהיפרקלצמיה גל T קטן ומעוגל. גל T מחודד וגבוה מאפיין היפרקלמיה, ו-ST ארוך ושטוח מאפיין היפוקלצמיה.',
        src: ['ecg5-electrolytes:p4', 'ecg5-electrolytes:p2', 'ecg5-electrolytes:p4']
      }
    ],
  },
  {
    id: 'hypoca',
    nameHe: 'היפוקלצמיה',
    nameEn: 'Hypocalcemia',
    category: 'electrolytes',
    summary: 'היפוקלצמיה היא רמת סידן (Ca++) נמוכה. באק"ג שלה ה-QT מאורך, והיא אחד הגורמים הנרכשים ל-QT מאורך שמוביל ל-Torsade de Pointes.',
    ecg: { gen: 'hypoca' },
    criteria: {
      p: 'קטן',
      qrs: 'צר וגבוה',
      st: 'ST ארוך ושטוח; גל T רחב ועגול',
      qt: 'מאורך'
    },
    criteriaSrc: ['ecg5-electrolytes:p4'],
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Ca++ היפו – רמת סידן (Ca++) נמוכה.', src: ['ecg5-electrolytes:p4'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'שינויים באק"ג',
        items: [
          { t: 'ה-QT מאורך.', src: ['ecg5-electrolytes:p4'] },
          { t: 'P קטן; QRS צר וגבוה; ST ארוך ושטוח; גל T רחב ועגול.', src: ['ecg5-electrolytes:p4'] }
        ]
      },
      {
        kind: 'causes',
        title: 'גורמים וקשר ל-Torsade de Pointes',
        items: [
          { t: 'Torsade de Pointes (Polymorphic VT) מתחיל מ-QT מאורך.', src: ['ecg3-ventricular:p19'] },
          { t: 'Hypocalcemia הוא גורם נרכש ל-QT מאורך, לצד Hypokalemia ו-Hypomagnesemia.', src: ['ecg3-ventricular:p19'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: לצד היפוקלצמיה מופיע הכיתוב "התארכות QRS ו-T", בעוד שבדוגמה ה-QRS צר. התווית שליד הדוגמה מציינת QT מאורך בלבד.', src: ['ecg5-electrolytes:p4'] }
        ]
      }
    ],
    related: {
      conditions: ['electrolyte-disturbances', 'torsades', 'long-qt', 'hyperca'],
      treatments: ['electrolyte-correction'],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'איזה שינוי ב-QT מאפיין היפוקלצמיה (Ca++ נמוך)?',
        options: ['QT קצר', 'QT תקין', 'QT נעלם', 'QT מאורך'],
        answer: 3,
        explain: 'בהיפוקלצמיה ה-QT מאורך. בהיפרקלצמיה, לעומת זאת, ה-QT קצר.',
        src: ['ecg5-electrolytes:p4']
      },
      {
        q: 'מה הקשר של היפוקלצמיה ל-Torsade de Pointes?',
        options: ['גורם מולד בלבד', 'סימן ל-AV block', 'גורם נרכש ל-QT מאורך', 'טיפול ב-Torsade de Pointes'],
        answer: 2,
        explain: 'היפוקלצמיה היא גורם נרכש ל-QT מאורך, לצד היפוקלמיה והיפומגנזמיה. QT מאורך הוא מקור ל-Torsade de Pointes.',
        src: ['ecg3-ventricular:p19']
      }
    ],
  },
  {
    id: 'hypomg',
    nameHe: 'היפומגנזמיה',
    nameEn: 'Hypomagnesemia',
    category: 'electrolytes',
    summary: 'היפומגנזמיה היא מצב של רמת מגנזיום נמוכה. בחומר היא מופיעה כגורם לפעימות PVC וכגורם נרכש ל-QT מאורך, ואין לה דפוס אק"ג ייחודי.',
    sections: [
      {
        kind: 'causes',
        title: 'גורמים והקשר לקצב',
        items: [
          { t: 'היפומגנזמיה היא אחד הגורמים לפעימות PVC, לצד הפרעה במאזן אלקטרוליטים (במיוחד היפוקלמיה).', src: ['ecg3-ventricular:p4'] },
          { t: 'Hypomagnesemia הוא גורם נרכש ל-QT מאורך (Torsade de Pointes).', src: ['ecg3-ventricular:p19'] }
        ]
      },
      {
        kind: 'notes',
        title: 'קשר לטיפול',
        items: [
          { t: 'ב-Torsade de Pointes מופיע IV Magnesium ברשימת הטיפול.', src: ['ecg3-ventricular:p20'] }
        ]
      }
    ],
    related: {
      conditions: ['pvc', 'torsades', 'long-qt', 'electrolyte-disturbances'],
      treatments: ['electrolyte-correction'],
      medications: ['magnesium'],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'איזה מהבאים הוא גורם נרכש ל-QT מאורך (Torsade de Pointes)?',
        options: ['Hyperkalemia', 'Hypercalcemia', 'Hypomagnesemia', 'Hyperglycemia'],
        answer: 2,
        explain: 'היפומגנזמיה היא גורם נרכש ל-QT מאורך, לצד היפוקלמיה והיפוקלצמיה. היפרקלצמיה מקצרת את ה-QT.',
        src: ['ecg3-ventricular:p19', 'ecg5-electrolytes:p4']
      },
      {
        q: 'איזה מהבאים הוא גורם לפעימות PVC?',
        options: ['Bradycardia', 'Hypomagnesemia', 'Hypercalcemia', 'Hypocalcemia'],
        answer: 1,
        explain: 'היפומגנזמיה היא גורם לפעימות PVC, לצד היפוקלמיה. PVC אינם נגרמים מברדיקרדיה או מהפרעות בסידן.',
        src: ['ecg3-ventricular:p4']
      },
      {
        q: 'איזו תרופה ניתנת תוך ורידי בטיפול ב-Torsade de Pointes?',
        options: ['Digoxin', 'IV Magnesium', 'Atropine', 'Furosemide'],
        answer: 1,
        explain: 'הטיפול ב-Torsade de Pointes כולל IV Magnesium, IV Isoproterenol, IV Beta blockers וקוצב. Atropine הוא טיפול באסיסטולה, ו-Digoxin עשוי לגרום לפעימות PVC.',
        src: ['ecg3-ventricular:p20', 'ecg3-ventricular:p26', 'ecg3-ventricular:p4']
      }
    ],
  },
  {
    id: 'electrolyte-disturbances',
    nameHe: 'שיבוש ברמת המלחים בגוף (הפרעות אלקטרוליטריות)',
    nameEn: 'Electrolyte disturbances (ECG changes)',
    category: 'electrolytes',
    summary: 'שיבושים ברמות המלחים (אלקטרוליטים) בגוף גורמים לשינויים באק"ג. בחומר מוצגים שינויים עבור K+ ו-Ca++, וכן גורמים אלקטרוליטריים לפעימות חדריות, ל-QT מאורך ולאסיסטולה.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'שיעור אק"ג 5 עוסק בשינויים באק"ג עקב הפרעות ברמות אלקטרוליטים.', src: ['ecg5-electrolytes:p1'] },
          { t: 'מטרת הלימוד כוללת זיהוי הפרעות הנובעות משיבוש ברמת המלחים בגוף או מהרעלת תרופות, וכן הפרעות בקצב פעולת הלב.', src: ['ecg1-basics:p4'] }
        ]
      },
      {
        kind: 'types',
        title: 'הפרעות שנלמדות',
        items: [
          { t: 'היפרקלמיה – K גבוה (שינויים לפי רמת K).', src: ['ecg5-electrolytes:p2'] },
          { t: 'היפוקלמיה – K נמוך (גל U בולט, גל T שטוח).', src: ['ecg5-electrolytes:p3'] },
          { t: 'היפרקלצמיה – Ca++ גבוה (QT קצר).', src: ['ecg5-electrolytes:p4'] },
          { t: 'היפוקלצמיה – Ca++ נמוך (QT מאורך).', src: ['ecg5-electrolytes:p4'] },
          { t: 'היפומגנזמיה – מופיעה כגורם לפעימות PVC ול-QT מאורך.', src: ['ecg3-ventricular:p4', 'ecg3-ventricular:p19'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'גל U בולט',
        items: [
          { t: 'גל U בולט מופיע ב-Hypokalemia, ב-HTN ובמחלות לב אחרות.', src: ['ecg1-basics:p17'] }
        ]
      },
      {
        kind: 'causes',
        title: 'הפרעות אלקטרוליטריות כגורם לקצב',
        items: [
          { t: 'הפרעה במאזן האלקטרוליטים, במיוחד היפוקלמיה, היא גורם לפעימות PVC.', src: ['ecg3-ventricular:p4'] },
          { t: 'הפרעות באלקטרוליטים הן גורם לפעימות VT.', src: ['ecg3-ventricular:p14'] },
          { t: 'אלקטרוליטים נרכשים (Hypokalemia, Hypomagnesemia, Hypocalcemia) גורמים ל-QT מאורך.', src: ['ecg3-ventricular:p19'] },
          { t: 'Hypo- or Hyperkalemia הוא גורם לאסיסטולה.', src: ['ecg3-ventricular:p27'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: אלקטרוליטים = אק"ג 12 לידים.', src: ['ecg5-electrolytes:p1'] }
    ],
    related: {
      conditions: ['hyperk', 'hypok', 'hyperca', 'hypoca', 'hypomg', 'digitalis-toxicity', 'digitalis-effect', 'pvc', 'torsades', 'vt', 'asystole', 'long-qt', 'vf'],
      treatments: ['electrolyte-correction'],
      medications: ['digoxin', 'magnesium'],
      tests: ['ecg', 'potassium-level']
    },
    quiz: [
      {
        q: 'אילו הפרעות עלולות לשנות את תמונת האק"ג?',
        options: ['מחלות זיהומיות בלבד', 'שברים בעצמות', 'הפרעות בלחץ הדם בלבד', 'הפרעות הנובעות משיבוש ברמת המלחים בגוף או מהרעלת תרופות'],
        answer: 3,
        explain: 'שיבוש ברמות המלחים בגוף והרעלת תרופות, כמו דיגוקסין, משפיעים על פעולת הלב ומתבטאים באק"ג. שאר האפשרויות אינן קשורות לשינויי אק"ג מאלקטרוליטים.',
        src: ['ecg1-basics:p4']
      },
      {
        q: 'איזו הפרעה אלקטרוליטרית גורמת לגל U בולט ולגל T שטוח?',
        options: ['היפרקלמיה', 'היפרקלצמיה', 'היפוקלמיה', 'היפומגנזמיה'],
        answer: 2,
        explain: 'בהיפוקלמיה, ככל שרמת K יורדת, מופיעים גל U בולט וגל T שטוח או נמוך. היפרקלמיה מאופיינת בגל T מחודד וגבוה, והיפרקלצמיה ב-QT קצר.',
        src: ['ecg5-electrolytes:p3']
      },
      {
        q: 'איזה גל באק"ג נראה בהיפוקלמיה, בלחץ דם גבוה (HTN) ובמחלות לב אחרות?',
        options: ['גל Q פתולוגי', 'מרווח PR מוארך', 'גל P דו-פאזי', 'גל U'],
        answer: 3,
        explain: 'גל U הוא רה-פולריזציה מאוחרת של סיבי Purkinje של החדר, ונראה בהיפוקלמיה, בלחץ דם גבוה ובמחלות לב אחרות.',
        src: ['ecg1-basics:p17']
      }
    ]
  },
  {
    id: 'digitalis-effect',
    nameHe: 'אפקט הדיגיטליס',
    nameEn: 'Digitalis effect',
    category: 'other',
    summary: 'אפקט הדיגיטליס הוא ממצא באק"ג של חולה המקבל תרופה מסוג דיגיטליס (Digitalis): קטע ST שקוע מתחת לקו הבסיס, ואחריו גל T מתעלה.',
    criteria: {
      st: 'ST שקוע מתחת לקו הבסיס; גל T מתעלה אחרי ה-ST'
    },
    criteriaSrc: ['ecg5-electrolytes:p5'],
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'אפקט הדיגיטליס – ממצא באק"ג של חולה המקבל תרופה מסוג דיגיטליס (Digitalis).', src: ['ecg5-electrolytes:p5'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'מנגנון',
        items: [
          { t: 'הדיגוקסין נכנס לתאים יחד עם אשלגן, ולכן בחוסר אשלגן הוא זמין בדם.', src: ['ecg5-electrolytes:p5'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'השינוי באק"ג',
        items: [
          { t: 'קטע ST שקוע מתחת לקו הבסיס, ואחריו גל T מתעלה.', src: ['ecg5-electrolytes:p5'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: בחולה עם שינוי זה יש לבדוק אם הוא מקבל דיגוקסין.', src: ['ecg5-electrolytes:p5'] }
    ],
    related: {
      conditions: ['digitalis-toxicity', 'hypok', 'electrolyte-disturbances'],
      treatments: [],
      medications: ['digoxin'],
      tests: ['ecg', 'potassium-level']
    },
    quiz: [
      {
        q: 'איזה שינוי באק"ג מאפיין את אפקט הדיגיטליס?',
        options: ['ST מוגבה בכל הלידים', 'QT מאורך', 'קטע ST שקוע מתחת לקו הבסיס', 'PR קצר'],
        answer: 2,
        explain: 'באפקט הדיגיטליס קטע ST שקוע מתחת לקו הבסיס, ואחריו גל T מתעלה.',
        src: ['ecg5-electrolytes:p5']
      },
      {
        q: 'מה קורה לדיגוקסין בחוסר אשלגן?',
        options: ['הוא נעלם מהדם', 'אין לו השפעה על ה-ST', 'הוא זמין בדם', 'הוא מתבטל במערכת העצבים'],
        answer: 2,
        explain: 'הדיגוקסין נכנס לתאים יחד עם אשלגן. לכן בחוסר אשלגן הוא נשאר זמין בדם.',
        src: ['ecg5-electrolytes:p5']
      }
    ],
  },
  {
    id: 'digitalis-toxicity',
    nameHe: 'הרעלת דיגוקסין / דיגיטליס',
    nameEn: 'Digitalis (digoxin) toxicity',
    category: 'other',
    summary: 'הרעלה מדיגוקסין (Digoxin) או מדיגיטליס. הרעלת דיגוקסין היא גורם לפעימות PVC, ובהיפוקלמיה קיים סיכוי מוגבר להרעלה.',
    sections: [
      {
        kind: 'causes',
        title: 'גורמים וסיכונים',
        items: [
          { t: 'הרעלת דיגוקסין היא אחד הגורמים לפעימות PVC.', src: ['ecg3-ventricular:p4'] },
          { t: 'בהיפוקלמיה קיים סיכוי להרעלה של דיגיטליס.', src: ['ecg5-electrolytes:p5'] },
          { t: 'הרעלת Digitalis היא אחד הגורמים ל-AVNRT או SVT (Supra Ventricular Tachycardia).', src: ['ecg2-atrial:p20'] },
          { t: 'ברשימת הגורמים לירידת מקטע ST (ST Depression) מופיע "ת.ל. של Digoxin".', src: ['cad6-coronary:p29'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול',
        items: [
          { t: 'לא מבצעים היפוך חשמלי (Cardioversion) במצבי הרעלת Digoxin או Hypokalemia.', src: ['ecg2-atrial:p37'] },
          { t: 'ב-Cardioversion אלקטיבית מפסיקים את מתן Digoxin 48 שעות לפני ההליך.', src: ['ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'הפרעות הנובעות מהרעלת תרופות הן חלק ממטרות הלימוד.', src: ['ecg1-basics:p4'] }
        ]
      }
    ],
    related: {
      conditions: ['digitalis-effect', 'hypok', 'pvc', 'electrolyte-disturbances', 'afib', 'cardiomyopathy', 'ischemia', 'svt'],
      treatments: [],
      medications: ['digoxin'],
      tests: ['potassium-level', 'ecg']
    },
    quiz: [
      {
        q: 'באיזה מצב קיים סיכון מוגבר להרעלת דיגיטליס?',
        options: ['בהיפרקלמיה', 'בהיפוקלמיה', 'בהיפרקלצמיה', 'בהיפומגנזמיה'],
        answer: 1,
        explain: 'בהיפוקלמיה קיים סיכוי להרעלה של דיגיטליס, ולכן חשוב לבדוק את רמת האשלגן במטופל המקבל דיגיטליס.',
        src: ['ecg5-electrolytes:p5']
      },
      {
        q: 'איזה מהבאים הוא גורם לפעימות PVC?',
        options: ['ברדיקרדיה', 'היפרקלצמיה', 'הרעלת דיגוקסין', 'היפוקלצמיה'],
        answer: 2,
        explain: 'הרעלת דיגוקסין היא גורם לפעימות PVC. היפרקלצמיה והיפוקלצמיה אינן בין גורמי PVC, וברדיקרדיה אינה גורם ל-PVC.',
        src: ['ecg3-ventricular:p4']
      }
    ],
  }
);
