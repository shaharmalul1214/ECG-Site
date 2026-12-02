window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'angina',
    nameHe: 'תעוקת חזה (Angina pectoris)',
    nameEn: 'Angina pectoris',
    aka: ['Angina Pectoris', 'AP'],
    category: 'coronary',
    summary: 'תעוקת חזה (Angina pectoris) היא כאב בחזה שנגרם מאיסכמיה של שריר הלב. כ-15% מהאנשים הם אסימפטומטיים ואינם מפתחים כאב. תעוקת חזה מופיעה בכמה סוגים: יציבה, לא יציבה, עקשנית, וריאנטית, איסכמיה שקטה ותעוקה חדשה.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Coronary Artery Disease (CAD) – שם כללי למחלת לב איסכמית', src: ['cad6-coronary:p5'] },
          { t: 'איסכמיה – חוסר הספקת חמצן לרקמות, פחות מהדרישות של הגוף', src: ['cad6-coronary:p5'] },
          { t: 'Angina pectoris – כאב בחזה הנגרם על ידי איסכמיה של שריר הלב', src: ['cad6-coronary:p6'] },
          { t: 'כ-15% מהאנשים הם אסימפטומטיים ואינם מפתחים את הכאב', src: ['cad6-coronary:p6'] },
          { t: 'תיאור הכאב ותלונותיו שונים בין בני אדם', src: ['cad6-coronary:p6'] }
        ]
      },
      {
        kind: 'symptoms',
        title: 'תלונות וסימנים',
        items: [
          { t: 'התלונות כוללות כאב בחזה, לסת, קוצר נשימה, בחילות, נימול, דפיקות לב ושלשול', src: ['cad6-coronary:p6'] },
          { t: 'מיקומי הכאב וההקרנה: חזה; זרוע או גב; צוואר או לסת', src: ['cad6-coronary:p6'] },
          { t: 'סימנים נלווים: קוצר נשימה עם או בלי כאב בחזה; סחרחורת או הזעה קרה; אי נוחות בחלק העליון של הבטן', src: ['cad6-coronary:p6'] },
          { t: 'אזורי הכאב וההקרנה: חזה מרכזי, צוואר ולסת, זרועות, בטן עליונה ואזור בין השכמות', src: ['cad6-coronary:p7'] },
          { t: 'הכאב מתחיל בפתאומיות, בדרך כלל בתגובה למאמץ, לרגש או לקיצוניות בטמפרטורה', src: ['cad6-coronary:p57'] },
          { t: 'הכאב הוא לחיצה או כאב כמו מלחץ (viselike), בדרך כלל בצד השמאלי של החזה (substernal), ויכול להתפשט לחזה, לגב ו/או לזרועות', src: ['cad6-coronary:p57'] },
          { t: 'הכאב נמשך בדרך כלל פחות מ-15 דקות, ומוקל במנוחה, במתן ניטרט או בחמצן', src: ['cad6-coronary:p57'] },
          { t: 'בהשוואה לאוטם (MI): ב-Angina הכאב מלווה במספר סימנים של איסכמיה', src: ['cad6-coronary:p23'] }
        ]
      },
      {
        kind: 'types',
        title: 'סוגי תעוקת חזה',
        items: [
          { t: 'New-onset angina – כאב חדש, בדרך כלל עם עליית דופק (ראו: תעוקת חזה חדשה)', src: ['cad6-coronary:p9'] },
          { t: 'Stable angina ו-Chronic stable angina – ראו: תעוקת חזה יציבה', src: ['cad6-coronary:p9'] },
          { t: 'Unstable angina – ראו: תעוקת חזה לא יציבה', src: ['cad6-coronary:p9', 'cad6-coronary:p10'] },
          { t: 'Intractable or refractory angina – ראו: תעוקת חזה עקשנית', src: ['cad6-coronary:p9', 'cad6-coronary:p11'] },
          { t: 'Variant angina – ראו: תעוקת חזה וריאנטית', src: ['cad6-coronary:p9', 'cad6-coronary:p12'] },
          { t: 'Silent ischemia – ראו: איסכמיה שקטה', src: ['cad6-coronary:p9', 'cad6-coronary:p13'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'אבחון',
        items: [
          { t: 'אנמנזה מדויקת: היסטוריה של המחלה, כולל גורמי סיכון ומשפחה', src: ['cad6-coronary:p8'] },
          { t: 'אומדן כאב מפורט: לבקש לתאר את הכאב (כגון לחץ, פועם, שורף...), את מיקומו, האם הוא מקרין, האם הוא מוכר כבר, וציון מ-0 עד 10', src: ['cad6-coronary:p8'] },
          { t: 'אומדן הכאב כולל גם: מה מחמיר ומה גורם לו, מה משפר אותו, כמה זמן הוא נמשך, האם יש הפסקות, ותוך כמה זמן אחרי התרופה הכאב עובר', src: ['cad6-coronary:p8'] },
          { t: 'אומדנים נוספים: סימנים חיוניים (דופק, לחץ דם, נשימה, ולפי הצורך חום), עור, הכרה והחזר קפילרי', src: ['cad6-coronary:p8'] },
          { t: 'אק"ג 12 חיבורים', src: ['cad6-coronary:p8', 'cad6-coronary:p22'] },
          { t: 'בדיקות נוספות: בדיקות דם ומבחן מאמץ', src: ['cad6-coronary:p8'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול והקלה',
        items: [
          { t: 'הכאב בדרך כלל מוקל במנוחה, במתן Nitroglycerin או בחמצן', src: ['cad6-coronary:p23', 'cad6-coronary:p57'] },
          { t: 'Nitrates הם הסטנדרט בטיפול בתעוקת חזה; הם מורידים את ה-preload ואת צריכת החמצן של הלב. אין לתת Nitrates בלחץ דם נמוך', src: ['cad6-coronary:p37'] },
          { t: 'Morphine מטפל באי נוחות שאינה מגיבה ל-Nitro, ומוריד את צריכת החמצן של הלב', src: ['cad6-coronary:p36'] },
          { t: 'תופעות אפשריות של Morphine: הקאה, דיכוי נשימתי, ירידה בלחץ הדם ובדופק', src: ['cad6-coronary:p36'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: הכאב אף פעם לא נקודתי.', src: ['cad6-coronary:p6'] }
    ],
    related: {
      conditions: ['angina-stable', 'angina-unstable', 'angina-refractory', 'angina-variant', 'silent-ischemia', 'angina-new-onset', 'acs', 'ischemia', 'mi', 'cad', 'chest-pain', 'atherosclerosis'],
      treatments: ['oxygen-therapy', 'nursing-care-acs'],
      medications: ['nitroglycerin', 'nitrates', 'morphine', 'beta-blockers', 'aspirin', 'pde5-inhibitors'],
      tests: ['ecg', 'exercise-stress-test', 'chest-pain-assessment', 'sex-differences-cad', 'oxygen-supply-demand']
    },
    quiz: [      {
        q: 'מה גורם לכאב בחזה בתעוקת חזה (Angina pectoris)?',
        options: ['איסכמיה של שריר הלב', 'נמק (אוטם) של שריר הלב', 'דלקת של קרום הלב (פריקרדיטיס)', 'כאב מהוושט והקיבה (Esophageal-Gastric)'],
        answer: 0,
        explain: 'Angina pectoris – כאב בחזה הנגרם מאיסכמיה של שריר הלב. נמק של שריר הלב הוא MI.',
        src: ['cad6-coronary:p5', 'cad6-coronary:p6']
      },
      {
        q: 'איזה משפט מתאר נכון את ההבדל בין איסכמיה לאוטם (Infarction)?',
        options: ['איסכמיה – פגיעה בלתי הפיכה בתאים; Infarction – חוסר הספקת חמצן לרקמות', 'איסכמיה – עודף הספקת חמצן לרקמות; Infarction – הרפיה זמנית של שריר הלב', 'איסכמיה – חוסר הספקת חמצן לרקמות, פחות מדרישות הגוף; Infarction – פגיעה בלתי הפיכה בתאים עקב איסכמיה ממושכת', 'איסכמיה ו-Infarction הם שמות לאותו תהליך'],
        answer: 2,
        explain: 'איסכמיה היא חוסר הספקת חמצן לרקמות ביחס לדרישות הגוף. Infarction היא פגיעה בלתי הפיכה בתאים שנוצרת מאיסכמיה ממושכת.',
        src: ['cad6-coronary:p5']
      },
      {
        q: 'מהו משך הכאב האופייני לתעוקת חזה (Angina)?',
        options: ['30 דקות או יותר', 'כמה ימים', 'עד שבועות', 'פחות מ-15 דקות'],
        answer: 3,
        explain: 'Angina נמשכת בדרך כלל פחות מ-15 דקות. הכאב באוטם (MI) נמשך 30 דקות או יותר.',
        src: ['cad6-coronary:p23', 'cad6-coronary:p57']
      },
      {
        q: 'איזה טיפול מקל בדרך כלל על כאב של תעוקת חזה?',
        options: ['מתן אופיאטים בלבד (כמו ב-MI)', 'Nitroglycerin או מנוחה', 'דפיברילציה', 'ניתוח עוקף'],
        answer: 1,
        explain: 'בתעוקת חזה הכאב בדרך כלל מוקל במנוחה או ב-Nitroglycerin. באוטם ההקלה מגיעה בעיקר באופיאטים.',
        src: ['cad6-coronary:p23']
      }
    ]
  },
  {
    id: 'angina-stable',
    nameHe: 'תעוקת חזה יציבה',
    nameEn: 'Stable angina',
    aka: ['Stable angina', 'Chronic stable angina'],
    category: 'coronary',
    summary: 'כאב בחזה שמתחיל במאמץ ועובר במנוחה או לאחר נטילת Nitroglycerin. Chronic stable angina מתוארת באותו אופן.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Stable angina – כאב שמתחיל במאמץ ועובר בזמן מנוחה או לאחר קבלת Nitroglycerin', src: ['cad6-coronary:p9'] },
          { t: 'Chronic stable angina – מתוארת באותו אופן כמו Stable angina', src: ['cad6-coronary:p9'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'הקלה ומניעה',
        items: [
          { t: 'הכאב מוקל במנוחה או לאחר קבלת Nitroglycerin', src: ['cad6-coronary:p9'] },
          { t: 'Nitrates – סטנדרט בטיפול בתעוקת חזה', src: ['cad6-coronary:p37'] },
          { t: 'ניטרוגליצרין ניתן גם כמניעה לפני מאמץ ידוע או מכוון', src: ['cad6-coronary:p38'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['angina', 'angina-unstable', 'angina-new-onset', 'angina-refractory', 'angina-variant'],
      treatments: [],
      medications: ['nitroglycerin', 'nitrates'],
      tests: ['exercise-stress-test']
    },
    quiz: [      {
        q: 'מה מאפיין תעוקת חזה יציבה (Stable angina)?',
        options: ['כאב שקיים גם במנוחה ואינו מוקל ב-Nitroglycerin', 'כאב שמוקל רק בקבלת אופיאטים', 'כאב בחזה ללא כל סימן של איסכמיה', 'כאב שמתחיל במאמץ ועובר במנוחה או לאחר Nitroglycerin'],
        answer: 3,
        explain: 'תעוקת חזה יציבה: כאב שמתחיל במאמץ ועובר בזמן מנוחה או לאחר Nitroglycerin.',
        src: ['cad6-coronary:p9']
      },
      {
        q: 'מה ההבדל הבסיסי בין תעוקת חזה יציבה ללא יציבה?',
        options: ['ביציבה הכאב נמשך 30 דקות ומעלה; בלא יציבה הוא נמשך פחות מ-15 דקות', 'ביציבה הכאב קשור למאמץ ונעלם במנוחה; בלא יציבה יש כאב גם במנוחה', 'ביציבה הכאב מוקל רק באופיאטים; בלא יציבה הוא מוקל במנוחה', 'אין הבדל בין השניים'],
        answer: 1,
        explain: 'תעוקת חזה יציבה מתחילה במאמץ ונעלמת במנוחה או ב-Nitroglycerin. בתעוקת חזה לא יציבה יש כאב גם במנוחה וגם במאמץ.',
        src: ['cad6-coronary:p9', 'cad6-coronary:p10']
      }
    ]
  },
  {
    id: 'angina-unstable',
    nameHe: 'תעוקת חזה לא יציבה',
    nameEn: 'Unstable angina (incl. preinfarction / crescendo)',
    aka: ['Unstable angina', 'Preinfarction angina', 'Crescendo angina'],
    category: 'coronary',
    summary: 'כאב בחזה גם במנוחה וגם במאמץ. ב-Preinfarction (Crescendo) angina הסימפטומים מחמירים עם הזמן בשכיחות ובעוצמה, אינם מגיבים למנוחה ורק חלקית ל-Nitroglycerin, וקודמים ל-MI בימים עד שבועות.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Unstable angina – כאב גם במנוחה וגם במאמץ', src: ['cad6-coronary:p9'] },
          { t: 'Preinfarction angina או Crescendo angina – קשורה ל-Unstable angina', src: ['cad6-coronary:p10'] }
        ]
      },
      {
        kind: 'symptoms',
        title: 'מאפיינים',
        items: [
          { t: 'הסימפטומים מחמירים עם הזמן, הן בשכיחות והן בעוצמה', src: ['cad6-coronary:p10'] },
          { t: 'הכאב אינו מגיב למנוחה, ורק חלקית ל-Nitroglycerin', src: ['cad6-coronary:p10'] },
          { t: 'הסימפטומים מקדימים MI בימים עד שבועות', src: ['cad6-coronary:p10'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול',
        items: [
          { t: 'מעכבי GP IIb/IIIa משמשים ב-NSTEMI וב-Unstable angina, לפני ביצוע PCI (צנתור)', src: ['cad6-coronary:p42'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: לפעמים התרופה לא עוזרת.', src: ['cad6-coronary:p9'] }
    ],
    related: {
      conditions: ['angina', 'angina-stable', 'angina-refractory', 'acs', 'nstemi', 'angina-variant', 'angina-new-onset'],
      treatments: ['pci', 'acs-immediate-care', 'nursing-care-acs'],
      medications: ['gp-iib-iiia-inhibitors', 'nitroglycerin'],
      tests: []
    },
    quiz: [      {
        q: 'מה מאפיין תעוקת חזה לא יציבה (Unstable angina)?',
        options: ['כאב רק במאמץ שנעלם במנוחה', 'כאב שנמשך פחות מ-15 דקות תמיד', 'כאב שמוקל רק בקבלת אופיאטים', 'כאב גם במנוחה וגם במאמץ'],
        answer: 3,
        explain: 'תעוקת חזה לא יציבה: כאב גם במנוחה וגם במאמץ. הקלה רק באופיאטים מאפיינת MI.',
        src: ['cad6-coronary:p9', 'cad6-coronary:p23']
      },
      {
        q: 'איזה מונח מתאר תעוקה לא יציבה שמחמירה עם הזמן וקודמת ל-MI בימים עד שבועות?',
        options: ['Variant angina', 'Silent ischemia', 'Preinfarction angina או Crescendo angina', 'Intractable angina'],
        answer: 2,
        explain: 'Preinfarction (Crescendo) angina: הסימפטומים מחמירים בשכיחות ובעוצמה, אינם מגיבים למנוחה ורק חלקית ל-Nitroglycerin, וקודמים ל-MI בימים עד שבועות.',
        src: ['cad6-coronary:p10']
      },
      {
        q: 'באיזה טיפול משתמשים בתעוקת חזה לא יציבה לפני PCI?',
        options: ['טיפול טרומבוליטי (Alteplase)', 'NOAC / DOAC', 'Thienopyridines לבד', 'מעכבי GP IIb/IIIa'],
        answer: 3,
        explain: 'מעכבי GP IIb/IIIa משמשים ב-NSTEMI וב-Unstable angina לפני ביצוע PCI.',
        src: ['cad6-coronary:p42']
      }
    ]
  },
  {
    id: 'angina-refractory',
    nameHe: 'תעוקת חזה עקשנית (Refractory)',
    nameEn: 'Intractable / refractory angina',
    aka: ['Intractable angina', 'Refractory angina'],
    category: 'coronary',
    summary: 'תעוקת חזה חמורה, כרונית ובלתי נסבלת, שנקראת גם Intractable או refractory angina.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Intractable or refractory angina – כאב חמור מאוד ובלתי נסבל, כרוני', src: ['cad6-coronary:p11'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['angina', 'angina-stable', 'angina-unstable', 'silent-ischemia'],
      treatments: [],
      medications: [],
      tests: []
    },
    quiz: [      {
        q: 'איזה תיאור מתאים לתעוקת חזה עקשנית (Intractable or refractory angina)?',
        options: ['כאב קצר של פחות מ-15 דקות שמוקל במנוחה', 'כאב חדש שמופיע לראשונה, בד"כ עם עליית דופק', 'כאב חמור מאוד ובלתי נסבל, כרוני', 'ללא כאב, עם הוכחה אובייקטיבית לאיסכמיה'],
        answer: 2,
        explain: 'Intractable or refractory angina: כאב חמור מאוד ובלתי נסבל, כרוני.',
        src: ['cad6-coronary:p11']
      },
      {
        q: 'מה ההבדל המרכזי בין Intractable angina ל-Stable angina?',
        options: ['Intractable – כאב שעובר במנוחה; Stable – כאב חמור וכרוני', 'Intractable – כאב חדש עם עליית דופק; Stable – כאב ללא מאמץ', 'Intractable – כאב חמור, בלתי נסבל וכרוני; Stable – כאב שמתחיל במאמץ ועובר במנוחה', 'אין הבדל בין השניים'],
        answer: 2,
        explain: 'Intractable (refractory) angina הוא כאב חמור ובלתי נסבל וכרוני. Stable angina מתחילה במאמץ ועוברת במנוחה או ב-Nitroglycerin.',
        src: ['cad6-coronary:p9', 'cad6-coronary:p11']
      }
    ]
  },
  {
    id: 'angina-variant',
    nameHe: 'תעוקת חזה וריאנטית (פרינצמטל)',
    nameEn: "Variant angina (Prinzmetal's / vasospastic)",
    aka: ["Prinzmetal's", 'Vasospastic angina', 'Variant angina'],
    category: 'coronary',
    ecg: { gen: 'st-elevation' },
    criteria: {
      st: 'עליות חולפות של מקטע ST, הקשורות לכיווץ (Spasm) של עורק כלילי'
    },
    criteriaSrc: ['cad6-coronary:p12'],
    summary: 'תעוקת חזה שנגרמת מכיווץ (Spasm) של עורק כלילי. מתבטאת בכאב במנוחה ובעליות חולפות של מקטע ST. נקראת גם Prinzmetal\'s או angina vasospastic.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Variant angina – Prinzmetal\'s או angina vasospastic', src: ['cad6-coronary:p12'] },
          { t: 'הכאב מופיע במנוחה', src: ['cad6-coronary:p12'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'שינוי באק"ג',
        items: [
          { t: 'עליות חולפות של מקטע ST (ST elevation), הקשורות לכיווץ (Spasm) של עורק כלילי', src: ['cad6-coronary:p12'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול',
        items: [
          { t: 'Nitroglycerin מונעת את התכווצות העורקים (Spasm)', src: ['cad6-coronary:p37'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['angina', 'angina-stable', 'angina-unstable', 'silent-ischemia'],
      treatments: [],
      medications: ['nitroglycerin', 'nitrates'],
      tests: ['ecg']
    },
    quiz: [      {
        q: "מה הסיבה לתעוקת חזה וריאנטית (Variant / Prinzmetal's)?",
        options: ['חסימה כמעט מלאה של עורק כלילי בלבד', 'הרפיית שריר חלק בוורידים', 'כיווץ (Spasm) של עורק כלילי', 'הפרשת טסיות בלבד'],
        answer: 2,
        explain: 'תעוקת חזה וריאנטית נגרמת מכיווץ (Spasm) של עורק כלילי, ומתבטאת בכאב במנוחה ובעליות חולפות של מקטע ST.',
        src: ['cad6-coronary:p12']
      },
      {
        q: 'איזה שינוי באק"ג מתאים לתעוקת חזה וריאנטית?',
        options: ['גלי Q עמוקים קבועים', 'עליות חולפות של מקטע ST', 'PR ארוך', 'QRS רחב ללא שינוי ב-ST'],
        answer: 1,
        explain: 'בתעוקת חזה וריאנטית מתרחשות עליות חולפות של מקטע ST. גלי Q עמוקים מתארים נמק ישן.',
        src: ['cad6-coronary:p12', 'cad6-coronary:p59']
      }
    ]
  },
  {
    id: 'silent-ischemia',
    nameHe: 'איסכמיה שקטה',
    nameEn: 'Silent ischemia',
    aka: ['Silent ischemia'],
    category: 'coronary',
    summary: 'יש הוכחות אובייקטיביות לאיסכמיה של שריר הלב, למשל במבחן מאמץ, אך המטופל אינו מדווח על כאבים.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'יש הוכחות אובייקטיביות לאיסכמיה (למשל במבחן מאמץ), אך המטופל לא מדווח על כאבים', src: ['cad6-coronary:p13'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'אבחון',
        items: [
          { t: 'האבחון מתבסס על הוכחה אובייקטיבית לאיסכמיה, למשל במבחן מאמץ', src: ['cad6-coronary:p13'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['angina', 'angina-refractory', 'angina-variant', 'ischemia', 'cad'],
      treatments: [],
      medications: [],
      tests: ['exercise-stress-test']
    },
    quiz: [      {
        q: 'מה מאפיין איסכמיה שקטה (Silent ischemia)?',
        options: ['כאב חזק הנמשך מעל 30 דקות', 'כאב שמוקל במנוחה בלבד', 'יש הוכחות אובייקטיביות לאיסכמיה, והמטופל אינו מדווח על כאבים', 'כאב במנוחה עם עליות חולפות של ST'],
        answer: 2,
        explain: 'באיסכמיה שקטה יש הוכחות אובייקטיביות לאיסכמיה, אך אין דיווח על כאב.',
        src: ['cad6-coronary:p13']
      },
      {
        q: 'איזו בדיקה מתאימה כדוגמה להוכחה אובייקטיבית לאיסכמיה?',
        options: ['בדיקת סוכר בצום', 'צילום חזה', 'בדיקת שתן', 'מבחן מאמץ'],
        answer: 3,
        explain: 'הוכחה אובייקטיבית לאיסכמיה נמצאת למשל במבחן מאמץ.',
        src: ['cad6-coronary:p13']
      }
    ]
  },
  {
    id: 'angina-new-onset',
    nameHe: 'תעוקת חזה חדשה',
    nameEn: 'New-onset angina',
    aka: ['New-onset angina'],
    category: 'coronary',
    summary: 'כאב חדש שמופיע לראשונה, בדרך כלל עם עליית דופק.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'New-onset angina – כאב חדש, בדרך כלל עם עליית דופק', src: ['cad6-coronary:p9'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['angina', 'angina-stable', 'angina-unstable'],
      treatments: [],
      medications: [],
      tests: []
    },
    quiz: [      {
        q: 'איזה כאב מתואר כ-New-onset angina?',
        options: ['כאב ישן שמוקל ב-Nitroglycerin', 'כאב חדש, בד"כ עם עליית דופק', 'כאב שמוקל רק בקבלת אופיאטים', 'כאב ללא הוכחה לאיסכמיה'],
        answer: 1,
        explain: 'New-onset angina הוא כאב חדש שמופיע לראשונה, בדרך כלל עם עליית דופק.',
        src: ['cad6-coronary:p9']
      },
      {
        q: 'מה משמעות המונח New-onset angina?',
        options: ['תעוקת חזה שמוקלת במנוחה בלבד', 'תעוקת חזה שמופיעה לראשונה', 'תעוקת חזה שאינה מגיבה לטיפול', 'תעוקת חזה שמתבטאת ללא כאב'],
        answer: 1,
        explain: 'New-onset angina היא תעוקת חזה חדשה, כלומר כאב שמופיע לראשונה.',
        src: ['cad6-coronary:p9']
      }
    ]
  },
  {
    id: 'acs',
    nameHe: 'תסמונת כלילית חריפה (ACS)',
    nameEn: 'Acute coronary syndrome (ACS)',
    aka: ['ACS', 'Acute Coronary Syndrome'],
    category: 'coronary',
    summary: 'תסמונת כלילית חריפה (ACS) היא התקף חד של כאב או לחץ בחזה, שללא התערבות מידית מביא למוות של תאי שריר הלב (אוטם שריר הלב = MI). הסיבה: חסימה כמעט מלאה או מלאה של עורק כלילי. התסמונת כוללת STEMI, NSTEMI, Unstable angina ו-Chronic stable angina.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'ACS – תסמונת המאופיינת בהתקף חד של כאבים חזקים או לחץ בחזה', src: ['cad6-coronary:p21'] },
          { t: 'ללא התערבות מידית, ההתקף מביא למוות של תאי שריר הלב (אוטם שריר הלב = MI)', src: ['cad6-coronary:p21'] },
          { t: 'הסיבה: חסימה כמעט מלאה או מלאה של עורק כלילי', src: ['cad6-coronary:p21'] },
          { t: 'איסכמיה – חוסר הספקת חמצן לרקמות, פחות מדרישות הגוף', src: ['cad6-coronary:p5'] },
          { t: 'Infarction – פגיעה בלתי הפיכה בתאים של רקמות עקב איסכמיה ממושכת', src: ['cad6-coronary:p5'] }
        ]
      },
      {
        kind: 'types',
        title: 'סיווג',
        items: [
          { t: 'התסמונת כוללת STEMI, NSTEMI, Unstable angina ו-Chronic Stable Angina', src: ['cad6-coronary:p21'] },
          { t: 'STEMI – עם עליות ST (ראו: STEMI)', src: ['cad6-coronary:p21'] },
          { t: 'NSTEMI – ללא עליות ST (ראו: NSTEMI)', src: ['cad6-coronary:p21'] },
          { t: 'סיווג האוטם: STEMI / NSTEMI; לפי מיקום בלב: inferior, posterior, lateral, anterior; ולפי זמן: old, acute, evolving', src: ['cad6-coronary:p24'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'התפתחות שינויים בלב',
        items: [
          { t: 'השינויים הפיזיים מתחילים אחרי 6 שעות מתחילת האירוע', src: ['cad6-coronary:p24'] },
          { t: 'חשוב להתערב ב-4–6 השעות הראשונות', src: ['cad6-coronary:p24'] },
          { t: 'אחרי 6 שעות – נמק (אזור בצקתי)', src: ['cad6-coronary:p24'] },
          { t: 'אחרי 48 שעות – פעילות נויטרופילים באזור', src: ['cad6-coronary:p24'] },
          { t: '8–10 ימים – צלקת ראשונית', src: ['cad6-coronary:p24'] },
          { t: '2–3 חודשים – צלקת נוקשה, שפוגעת בתפקוד שריר הלב; הצלקת אינה מתכווצת ואינה מעבירה גירוי חשמלי', src: ['cad6-coronary:p24'] }
        ]
      },
      {
        kind: 'symptoms',
        title: 'תלונות וסימנים',
        items: [
          { t: 'באוטם (MI) הכאב מסוג לחץ ומקרין, מתחיל ללא סיבה, שכיח בשעות הבוקר, נמשך 30 דקות או יותר, ומוקל רק בקבלת אופיאטים', src: ['cad6-coronary:p23'] },
          { t: 'לעיתים קרובות מלווים את הכאב: בחילות והקאות, קושי בנשימה, זיעת יתר, חרדות, הפרעות קצב, חולשה, Palpitation, עייפות, אי נוחות באזור הבטן העליונה ובלבול', src: ['cad6-coronary:p23'] },
          { t: 'הקושי בנשימה הוא תחושה של חוסר יכולת לקחת נשימה עמוקה', src: ['cad6-coronary:p23'] },
          { t: 'ייתכנה עליית חום עד 39 במשך מספר ימים', src: ['cad6-coronary:p23'] },
          { t: 'סימנים וסימפטומים של AP (אנגינה), וכן חרדה, עור חיוור קר ולח, Tachypnea ו-Tachycardia', src: ['cad6-coronary:p22'] },
          { t: 'הכאב חד, דוקר או מסוג לחץ, וחמור; הוא ממוקם substernal ויכול להתפשט לחזה הקדמי, לזרועות, ללסת, לגב או לצוואר', src: ['cad6-coronary:p57'] },
          { t: 'לעיתים קרובות הכאב מתמשך ואינו מוקל במנוחה או בשינוי תנוחה; הוא מוקל במורפין ובתרופות לב', src: ['cad6-coronary:p57'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'אק"ג',
        items: [
          { t: 'עליות ST – STEMI; ללא עליות ST – NSTEMI', src: ['cad6-coronary:p21'] },
          { t: 'אק"ג ראשון נרשם תוך 10 דקות מהגעת המטופל, ואחריו רישומים חוזרים למעקב', src: ['cad6-coronary:p25'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'אבחון',
        items: [
          { t: 'בדיקות דם לביומרקרים: Troponin, Creatine Kinase (CK) MB ו-Myoglobin', src: ['cad6-coronary:p22'] },
          { t: 'לאורך 10 ימים מתחילת AMI נמדדים cTnI, CK-MB ו-Myoglobin, כמכפלות של הגבול העליון של הטווח (Multiples of the Upper Reference Limit)', src: ['cad6-coronary:p22'] },
          { t: 'אק"ג 12 חיבורים', src: ['cad6-coronary:p22'] },
          { t: 'אקו לב', src: ['cad6-coronary:p22'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוכים',
        items: [
          { t: 'הופעת קולות לב פתולוגיים (S3, S4) ואי ספיקה של מסתם מיטרלי', src: ['cad6-coronary:p30'] },
          { t: 'MI חוזר; Dressler Syndrome; Pericarditis', src: ['cad6-coronary:p30'] },
          { t: 'Pericardial effusion ו-Tamponada', src: ['cad6-coronary:p30'] },
          { t: 'חוסר איזון בלחץ הדם, עליית JVP ואי-ספיקת לב', src: ['cad6-coronary:p30'] },
          { t: 'הפרעות קצב עלייתיות וחדריות (VT, AF), עליה או ירידה בקצב הלב, ובלוקים', src: ['cad6-coronary:p30'] },
          { t: 'קושי בנשימה, עד בצקת ריאות; בחילות, הקאות וקלקול קיבה', src: ['cad6-coronary:p30'] },
          { t: 'Cardiogenic Shock – ירידה בלחץ הדם', src: ['cad6-coronary:p30'] },
          { t: 'סימנים נוספים של Cardiogenic Shock: ירידה בכמות השתן (Oliguria), עור קר ולח, אי שקט, כאבים בחזה וטכיפנאה', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול מיידי',
        items: [
          { t: 'מטרות הטיפול: למנוע פגיעה רחבה בשריר הלב, לשמור על תפקוד שריר הלב ולמנוע סיבוכים', src: ['cad6-coronary:p32'] },
          { t: 'הערכה המודינמית של המטופל; במידת הצורך – דפיברילציה', src: ['cad6-coronary:p33'] },
          { t: 'חיבור למוניטור וביצוע אק"ג תוך 10 דקות מרגע דיווח על כאב', src: ['cad6-coronary:p33'] },
          { t: 'מעקב צמוד אחר סימנים חיוניים, ומנוחה', src: ['cad6-coronary:p33'] },
          { t: 'אומדן הכאב וטיפול בו, כולל נוגדי כאב ו-Aspirin', src: ['cad6-coronary:p33'] },
          { t: 'שמירה על סטורציה מעל 90%', src: ['cad6-coronary:p33'] },
          { t: 'להישאר עם המטופל, אם זה אפשרי', src: ['cad6-coronary:p33'] },
          { t: 'חזרה על הטיפול התרופתי המיועד לכך, ומעקב אחר סימנים חיוניים כל 5 דקות', src: ['cad6-coronary:p33'] },
          { t: 'לדווח לרופא על שינוי לרעה בסימנים החיוניים של המטופל', src: ['cad6-coronary:p33'] },
          { t: 'אם המטופל קיבל תרופות לשיפור זקפה לפני האירוע – אין לתת Nitrates במשך 24–48 שעות מאז נטילת התרופה', src: ['cad6-coronary:p33'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'פרוטוקול (Joint Commission, AHA, ACC)',
        items: [
          { t: 'M – מורפין (Morphine)', src: ['cad6-coronary:p34', 'cad6-coronary:p36'] },
          { t: 'O – חמצן: 2–4 ליטר לדקה', src: ['cad6-coronary:p34', 'cad6-coronary:p35'] },
          { t: 'מטרת החמצן: להגדיל את כמות החמצן שמגיעה לשריר הלב', src: ['cad6-coronary:p35'] },
          { t: 'חמצן ניתן רק אם יש צורך: אם אין למטופל hypoxemia, רצוי לא לתת חמצן, כי הוא מעלה את ה-afterload ומוריד את הספקת הדם ללב', src: ['cad6-coronary:p35'] },
          { t: 'N – Nitroglycerin', src: ['cad6-coronary:p34', 'cad6-coronary:p37'] },
          { t: 'A – Aspirin, בלעיסה: 600 מ"ג בקבלה לבית החולים ובשחרור', src: ['cad6-coronary:p34'] },
          { t: 'חוסמי בטא – תוך 24 שעות, וממשיכים לאחר השחרור', src: ['cad6-coronary:p34'] },
          { t: 'ARBs / ACEI – תוך 24 שעות, וממשיכים לאחר השחרור אם יש תפקוד לקוי של החדר השמאלי', src: ['cad6-coronary:p34'] },
          { t: 'נוגדי קרישה', src: ['cad6-coronary:p34'] },
          { t: 'התוויות לצנתור או לטיפול טרומבוליטי: צנתור עד 60 דקות מרגע ההגעה; טיפול טרומבוליטי (החלטה) עד 30 דקות מרגע ההגעה', src: ['cad6-coronary:p34'] },
          { t: 'אשפוז בטיפול נמרץ לב; מנוחה במיטה 12–24 שעות', src: ['cad6-coronary:p34'] },
          { t: 'סטטינים (בשחרור); הפסקת עישון', src: ['cad6-coronary:p34'] },
          { t: 'שיטות לשחזור זרימת הדם (reperfusion): PTCA / PCI ו-CABG', src: ['cad6-coronary:p48'] },
          { t: 'מעכבי GP IIb/IIIa משמשים ב-NSTEMI וב-Unstable angina לפני ביצוע PCI', src: ['cad6-coronary:p42'] },
          { t: 'טיפול טרומבוליטי – ראו גם: Thrombolysis', src: ['cad6-coronary:p44'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'טיפול סיעודי',
        items: [
          { t: 'ישיבה גבוהה, והפסקת הפעילות בזמן כאב', src: ['cad6-coronary:p47'] },
          { t: 'בדיקה האם קיימים סימנים חדשים; אומדן סימנים חיוניים, כולל אומדן נשימה מלא', src: ['cad6-coronary:p47'] },
          { t: 'ביצוע אק"ג, מתן Nitroglycerin וחמצן 2 l/min דרך מכשיר לאף', src: ['cad6-coronary:p47'] },
          { t: 'הערכת רמת חרדה', src: ['cad6-coronary:p47'] },
          { t: 'הדרכת המטופל: מניעת חרדות, הבנת הטיפול ודיווח מיידי על כאב או נוחות אחרים', src: ['cad6-coronary:p47'] },
          { t: 'הדרכה על סיבוכים וטיפול עצמי, איזון גורמי סיכון ושינויים באורח החיים, חשיבות המעקב ופעילות גופנית מבוקרת', src: ['cad6-coronary:p47'] },
          { t: 'המלצה על מאמץ פיזי עם הפסקות למנוחה; טיפול במוזיקה ודימוי מודרך לשחרור מחרדות ולחצים', src: ['cad6-coronary:p47'] },
          { t: 'כל כאב שאינו מגיב לטיפול המאושר בבית במשך 15 דקות דורש פנייה למיון או לרופא', src: ['cad6-coronary:p47'] },
          { t: 'מטרת הטיפול הסיעודי: זיהוי ומתן טיפול מיידי ומדויק, ומניעת הופעת תסמונת Angina Pectoris', src: ['cad6-coronary:p47'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'שיקום והדרכה לאחר האירוע',
        items: [
          { t: 'שלב 1 – בבית החולים, מיד בסיום השלב החריף: הדרכות על טיפול עצמי, מניעת סיבוכים וזיהוי סימנים', src: ['cad6-coronary:p51'] },
          { t: 'שלב 2 – בין 4–6 שבועות ל-6 חודשים: השתתפות בפגישות (רופאים, דיאטניות, פיזיותרפיסטים ואחיות) ושיפור הדרגתי ביכולות הפיזיות. חשוב מעקב קפדני', src: ['cad6-coronary:p51'] },
          { t: 'שלב 3 – מעבר ל"תחזוקה" של מערכת הלב וכלי הדם, ושמירה על ההישגים משלב 2', src: ['cad6-coronary:p52'] },
          { t: 'בכל השלבים האחות מדריכה את המטופל על אורח חיים בריא', src: ['cad6-coronary:p52'] },
          { t: 'יש למנוע מאמץ פיזי שגורם לכאבים בחזה, עייפות יתר או קוצר נשימה, ולמנוע הליכה בסביבה חמה או קרה מדי ורוח בפנים', src: ['cad6-coronary:p53'] },
          { t: 'במקרה של עודף משקל – לרדת במשקל; להפסיק לעשן; לאכול אוכל בריא, במנות קטנות ולאט', src: ['cad6-coronary:p53'] },
          { t: 'להתמיד בטיפול התרופתי; לעקוב אחר לחץ הדם ורמת הסוכר בדם; ללמוד טכניקות שמקלות על סטרס', src: ['cad6-coronary:p53'] },
          { t: 'פעילות פיזית והליכה יומית: עלייה הדרגתית במשך הזמן ואחר כך באינטנסיביות', src: ['cad6-coronary:p54'] },
          { t: 'בזמן הפעילות יש לאמוד את קצב הלב, לשלב פעילות עם מנוחה, ולא לבצע פעילות מיד אחרי אוכל', src: ['cad6-coronary:p54'] },
          { t: 'יש לפנות לרופא בקוצר נשימה, איבוד הכרה, בצקות, או הפרעות קצב מהירות או איטיות', src: ['cad6-coronary:p54'] },
          { t: 'הדרכה על פעילות מינית: אפשר לחדש אם אפשר ללכת קילומטר לפחות או לעלות 2 קומות ללא מנוחה', src: ['cad6-coronary:p54'] },
          { t: 'הדרכה על טיפול תרופתי: רצוי להימנע מנטילת NSAIDs, שמעלים את הסיכון ל-MI, stroke ואי ספיקת לב', src: ['cad6-coronary:p54'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שלושה ערכים שונים למינון Aspirin: 300 מ"ג (בלעיסה), 600 מ"ג (בלעיסה, בקבלה ובשחרור) ו-75–100 מ"ג ליום לעיכוב טסיות', src: ['cad6-coronary:p33', 'cad6-coronary:p34', 'cad6-coronary:p40'] },
          { t: 'שימי לב: Chronic stable angina מופיעה בחומר הקורס גם כחלק מתסמונת ACS וגם כסוג של Angina Pectoris', src: ['cad6-coronary:p21', 'cad6-coronary:p9'] },
          { t: 'שימי לב: בהדרכה על פעילות מינית מופיעים שני ערכים למספר הקומות שניתן לעלות ללא מנוחה: 2 ו-3', src: ['cad6-coronary:p54'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: Troponin – 6/8 שעות – שבועיים.', src: ['cad6-coronary:p22'] },
      { t: 'לזכור: Troponin הוא הכי שכיח; טרופונין מאוד גבוהה = MI.', src: ['cad6-coronary:p22'] },
      { t: 'לזכור: זמן מוקדם = יותר טוב; אין הספקת דם לאזור – נשארת צלקת.', src: ['cad6-coronary:p24'] },
      { t: 'לזכור: אם Nitroglycerin לא עוזר – ניתנים מורפין.', src: ['cad6-coronary:p34'] },
      { t: 'לזכור: TPA ניתנים בורידי.', src: ['cad6-coronary:p34'] }
    ],
    related: {
      conditions: ['angina', 'angina-unstable', 'stemi', 'nstemi', 'mi', 'ischemia', 'cad', 'cardiogenic-shock', 'pericarditis', 'dressler-syndrome', 'heart-failure', 'pulmonary-edema', 'vt', 'vf', 'afib', 'chest-pain', 'atherosclerosis'],
      treatments: ['acs-immediate-care', 'nursing-care-acs', 'oxygen-therapy', 'defibrillation', 'thrombolysis', 'pci', 'cabg', 'revascularization', 'cardiac-rehabilitation', 'lifestyle-education-acs'],
      medications: ['morphine', 'nitroglycerin', 'nitrates', 'aspirin', 'beta-blockers', 'ace-inhibitors', 'anticoagulants', 'doac', 'thienopyridines', 'clopidogrel', 'gp-iib-iiia-inhibitors', 'thrombolytics', 'statins', 'nsaids', 'pde5-inhibitors', 'analgesics', 'heparin'],
      tests: ['ecg', 'troponin', 'ck-mb', 'myoglobin', 'tte', 'chest-pain-assessment', 'vital-signs', 'cardiac-monitor', 'laboratory-tests', 'oxygen-supply-demand']
    },
    quiz: [      {
        q: 'מהי הסיבה ל-ACS?',
        options: ['הרפיית שריר חלק בעורק כלילי', 'כיווץ של עורק כלילי בלבד', 'חסימה כמעט מלאה או מלאה של עורק כלילי', 'הפרשה של טסיות בלבד'],
        answer: 2,
        explain: 'ACS נגרמת מחסימה כמעט מלאה או מלאה של עורק כלילי.',
        src: ['cad6-coronary:p21']
      },
      {
        q: 'באילו בדיקות דם מאבחנים ביומרקרים של אוטם שריר הלב בתסמונת כלילית חריפה?',
        options: ['Digoxin, Potassium, Magnesium', 'Hemoglobin, Platelets, Ferritin', 'Troponin, CK-MB, Myoglobin', 'Glucose, Sodium, Calcium'],
        answer: 2,
        explain: 'ביומרקרים לאוטם שריר הלב: Troponin, Creatine Kinase (CK) MB ו-Myoglobin.',
        src: ['cad6-coronary:p22']
      },
      {
        q: 'בתוך אילו שעות חשוב להתערב באירוע כלילי חריף כדי למנוע פגיעה רחבה בשריר הלב?',
        options: ['עד 3 חודשים מההתקף', '8–10 ימים מההתקף', '4–6 השעות הראשונות', 'רק לאחר 48 שעות'],
        answer: 2,
        explain: 'חשוב להתערב בתוך 4–6 השעות הראשונות. מטרת הטיפול היא למנוע פגיעה רחבה בשריר הלב.',
        src: ['cad6-coronary:p24', 'cad6-coronary:p32']
      },
      {
        q: 'תוך כמה דקות מדיווח המטופל על כאב בחזה יש לחבר למוניטור ולבצע אק"ג?',
        options: ['תוך 30 דקות', 'תוך 10 דקות', 'תוך 60 דקות', 'תוך שעה'],
        answer: 1,
        explain: 'יש לחבר למוניטור ולבצע אק"ג תוך 10 דקות מרגע דיווח על כאב. הרישום הראשון מתבצע תוך 10 דקות מהגעת המטופל.',
        src: ['cad6-coronary:p25', 'cad6-coronary:p33']
      },
      {
        q: 'לפי הפרוטוקול M-O-N-A לטיפול באירוע כלילי חריף, מה משמעות O?',
        options: ['מורפין', 'Nitroglycerin', 'חמצן', 'Aspirin'],
        answer: 2,
        explain: 'M-O-N-A: M – מורפין, O – חמצן, N – Nitroglycerin, A – Aspirin.',
        src: ['cad6-coronary:p34']
      }
    ]
  },
  {
    id: 'stemi',
    nameHe: 'STEMI – אוטם עם עליית ST',
    nameEn: 'ST-elevation MI (STEMI)',
    aka: ['STEMI', 'ST elevation MI'],
    category: 'coronary',
    ecg: { gen: 'st-elevation' },
    criteria: {
      st: 'עליית ST (לדוגמה 3 mm), עם נקודת J point בסוף ה-QRS',
      other: 'J point: בחיבורי גפיים 1 mm ובחיבורי חזה 2 mm; נמשך 0.06–0.08 שנייה; ב-2 חיבורים צמודים'
    },
    criteriaSrc: ['cad6-coronary:p25'],
    summary: 'STEMI הוא אוטם שריר הלב עם עליית ST באק"ג, וזהו ענף של ACS. אוטם חד של שריר הלב מתבטא ב-"ST עליות".',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'STEMI – ענף של ACS עם עליית ST (ST elevations)', src: ['cad6-coronary:p21'] },
          { t: 'אוטם חד של שריר הלב מתבטא ב-"ST עליות"', src: ['cad6-coronary:p58'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'שינויים באק"ג',
        items: [
          { t: 'ST elevation של 3 mm; נקודת ה-J point נמצאת בסוף ה-QRS', src: ['cad6-coronary:p25'] },
          { t: 'באזורי האוטם: Zone of ischemia – T-wave inversion; Zone of injury – ST elevation; Zone of necrosis – Abnormal Q', src: ['cad6-coronary:p25'] },
          { t: 'לפני ההתקף: R גבוה, ST בקו הבסיס ו-T חיובי', src: ['cad6-coronary:p26'] },
          { t: 'אחרי ההתקף: מופיע גל Q ושינוי בגובה ST', src: ['cad6-coronary:p26'] },
          { t: 'דקות אחרי ההתקף: ST מורם בצורת כיפה, עם נקודה על ה-J point', src: ['cad6-coronary:p26'] },
          { t: 'שעות אחרי ההתקף: ST מורם, שמתחבר בחלקו ל-T; בהמשך ST יורד (ST depression) ואחריו T שלילי עמוק', src: ['cad6-coronary:p26'] },
          { t: 'שבועות אחרי ההתקף: ST חזר לקו הבסיס, ו-Q עמוק', src: ['cad6-coronary:p26'] },
          { t: 'באוטם תחתון (Inferior): ב-12 לידים ה-ST מורם בלידים II, III ו-aVF', src: ['cad6-coronary:p64'] },
          { t: 'באוטם Anterior-Lateral: ב-12 לידים ה-ST מורם בלידים V2–V4', src: ['cad6-coronary:p65'] }
        ]
      },
      {
        kind: 'types',
        title: 'מיקום האוטם',
        items: [
          { t: 'מיקום האוטם: inferior, posterior, lateral או anterior', src: ['cad6-coronary:p24'] },
          { t: 'אוטם קדמי (Anterior Wall MI): שינוי בחיבורים V1–V4', src: ['cad6-coronary:p60'] },
          { t: 'אוטם תחתון (Inferior Wall MI): שינוי בחיבורים II, III, AVF', src: ['cad6-coronary:p61'] },
          { t: 'אוטם צדדי (Lateral Wall MI): שינוי בחיבורים I, AVL, V5, V6', src: ['cad6-coronary:p62'] },
          { t: 'אוטם נרחב קדמי-צדדי (Antero-Lateral Wall MI): שינוי בחיבורים V1–V4 וגם I, AVL, V5, V6', src: ['cad6-coronary:p63'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול ופתיחת כלי הדם',
        items: [
          { t: 'התוויות לצנתור או לטיפול טרומבוליטי: צנתור עד 60 דקות מרגע ההגעה; טיפול טרומבוליטי (החלטה) עד 30 דקות מרגע ההגעה', src: ['cad6-coronary:p34'] },
          { t: 'טיפול טרומבוליטי מתחיל כאשר: כאב בחזה מעל 20 דקות שאינו מגיב ל-Nitroglycerin; יש עליות ST; ופחות מ-6 שעות חלפו מתחילת הכאב', src: ['cad6-coronary:p45'] },
          { t: 'התוויות נגד לטיפול טרומבוליטי: דימום פעיל או נטייה ידועה לדימום; hemorrhagic stroke או intracranial vessel malformation בעבר; ניתוח גדול או טראומה שטופלו לאחרונה; HTN לא מאוזן; הריון', src: ['cad6-coronary:p45'] },
          { t: 'תרופות טרומבוליטיות: alteplase (Activase), reteplase (r-PA), tenecteplase (TNKase)', src: ['cad6-coronary:p44'] },
          { t: 'שיטות לשחזור זרימת הדם: PTCA / PCI ו-CABG', src: ['cad6-coronary:p48'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: ההתוויות נגד לטיפול טרומבוליטי הן מוחלטות, למעט HTN לא מאוזן – אחרי איזון ניתן לתת את הטיפול.', src: ['cad6-coronary:p45'] },
      { t: 'לזכור: vessel malformation הוא חיבור לא תקין בין עורקים לוורידים.', src: ['cad6-coronary:p45'] }
    ],
    related: {
      conditions: ['acs', 'nstemi', 'mi', 'old-mi', 'anterior-mi', 'inferior-mi', 'lateral-mi', 'anterolateral-mi', 'posterior-mi', 'pathological-q', 'cardiogenic-shock', 'pericarditis', 'dressler-syndrome'],
      treatments: ['thrombolysis', 'pci', 'cabg', 'revascularization', 'acs-immediate-care', 'oxygen-therapy', 'cardiac-rehabilitation'],
      medications: ['thrombolytics', 'aspirin', 'morphine', 'nitroglycerin', 'gp-iib-iiia-inhibitors', 'clopidogrel', 'thienopyridines', 'beta-blockers', 'statins'],
      tests: ['ecg', 'troponin', 'ck-mb', 'myoglobin', 'tte']
    },
    quiz: [      {
        q: 'מה מאפיין STEMI בהשוואה ל-NSTEMI באק"ג?',
        options: ['אין שינוי באק"ג כלל', 'כאב שמוקל במנוחה בלבד', 'עליית ST באק"ג', 'גלי Q בלבד'],
        answer: 2,
        explain: 'STEMI הוא אוטם עם עליית ST באק"ג; NSTEMI הוא אוטם ללא עליית ST.',
        src: ['cad6-coronary:p21']
      },
      {
        q: 'באוטם קדמי (Anterior Wall MI), באילו חיבורים יתבטא השינוי?',
        options: ['I, AVL, V5, V6', 'II, III, AVF', 'V1 – V4 + I, AVL, V5, V6', 'V1 – V4'],
        answer: 3,
        explain: 'באוטם קדמי השינוי מתבטא ב-V1–V4.',
        src: ['cad6-coronary:p60']
      },
      {
        q: 'תוך כמה זמן מרגע הגעה מחליטים לתת טיפול טרומבוליטי באוטם חד, לפי הפרוטוקול?',
        options: ['10 דקות', '60 דקות', '30 דקות', '24 שעות'],
        answer: 2,
        explain: 'החלטה על טיפול טרומבוליטי עד 30 דקות מרגע ההגעה. צנתור – עד 60 דקות מרגע ההגעה.',
        src: ['cad6-coronary:p34']
      },
      {
        q: 'מתי מתחילים טיפול טרומבוליטי באוטם עם עליות ST?',
        options: ['רק לאחר 24 שעות מתחילת הכאב', 'כאשר הכאב מוקל במנוחה', 'כאשר הכאב נמשך מעל 20 דקות ואינו מגיב ל-Nitroglycerin, יש עליות ST, ומדובר בפחות מ-6 שעות מתחילת הכאב', 'בכל מטופל עם כאב בחזה ללא שינוי באק"ג'],
        answer: 2,
        explain: 'מתחילים טיפול טרומבוליטי כשיש כאב מעל 20 דקות שאינו מגיב ל-Nitroglycerin, עליות ST, ופחות מ-6 שעות מתחילת הכאב.',
        src: ['cad6-coronary:p45']
      },
      {
        q: 'איזה מצב הוא התווית נגד לטיפול טרומבוליטי?',
        options: ['עליות ST', 'כאב מעל 20 דקות', 'דימום פעיל או נטייה ידועה לדימום', 'פחות מ-6 שעות מתחילת הכאב'],
        answer: 2,
        explain: 'דימום פעיל או נטייה ידועה לדימום הם התווית נגד לטיפול טרומבוליטי. עליות ST ופחות מ-6 שעות מתחילת הכאב הם תנאים שבהם הטיפול מתחיל.',
        src: ['cad6-coronary:p45']
      }
    ]
  },
  {
    id: 'nstemi',
    nameHe: 'NSTEMI – אוטם ללא עליית ST',
    nameEn: 'Non-ST-elevation MI (NSTEMI)',
    aka: ['NSTEMI', 'Subendocardial infarction', 'Non Q-wave MI'],
    category: 'coronary',
    ecg: { gen: 'ischemia', variants: ['st-depression'] },
    criteria: {
      st: 'אין עליות ST; ST depression – בין הסיבות לכך: Subendocardial infarction ו-Non Q-wave MI'
    },
    criteriaSrc: ['cad6-coronary:p21', 'cad6-coronary:p29'],
    summary: 'NSTEMI הוא ענף של ACS ללא עליית ST באק"ג. Subendocardial infarction ו-Non Q-wave MI מופיעים כגורמים ל-ST depression.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'NSTEMI – ענף של ACS ללא עליית ST', src: ['cad6-coronary:p21'] },
          { t: 'Subendocardial infarction – אחת הסיבות ל-ST depression', src: ['cad6-coronary:p29'] },
          { t: 'Non Q-wave MI – אחת הסיבות ל-ST depression', src: ['cad6-coronary:p29'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'שינויים באק"ג',
        items: [
          { t: 'ST depression (תיאור כללי, לא ספציפי ל-NSTEMI): ST מתחת לקו הבסיס; T חיובי מופיע אחרי ה-ST המדוכא', src: ['cad6-coronary:p29'] },
          { t: 'הסיבות ל-ST depression: איסכמיה; Subendocardial infarction; Non Q-wave MI; Reciprocal changes; ת.ל. של Digoxin; Hypokalemia; Mitral Valve Prolapse; ventricular hypertrophy', src: ['cad6-coronary:p29'] },
          { t: 'Reciprocal changes – שינוי הפוך; לדוגמה ST elevation ב-III לעומת Reciprocal change ב-aVL', src: ['cad6-coronary:p29'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול',
        items: [
          { t: 'מעכבי GP IIb/IIIa משמשים ב-NSTEMI וב-Unstable angina לפני ביצוע PCI (צנתור)', src: ['cad6-coronary:p42'] },
          { t: 'שיטות לשחזור זרימת הדם: PTCA / PCI ו-CABG', src: ['cad6-coronary:p48'] },
          { t: 'הפרוטוקול הכללי ל-ACS כולל M-O-N-A, חוסמי בטא, ARBs / ACEI, נוגדי קרישה וסטטינים (ראו: ACS)', src: ['cad6-coronary:p34'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['acs', 'stemi', 'angina-unstable', 'mi', 'ischemia'],
      treatments: ['pci', 'cabg', 'revascularization', 'acs-immediate-care', 'cardiac-rehabilitation'],
      medications: ['gp-iib-iiia-inhibitors', 'aspirin', 'beta-blockers'],
      tests: ['ecg', 'troponin', 'ck-mb', 'myoglobin']
    },
    quiz: [      {
        q: 'מה ההבדל המרכזי בין STEMI ל-NSTEMI?',
        options: ['STEMI – גלי Q בלבד; NSTEMI – ST עליות', 'STEMI – כאב במנוחה; NSTEMI – כאב במאמץ בלבד', 'אין הבדל באק"ג בין השניים', 'STEMI – עליית ST; NSTEMI – אין עליות ST'],
        answer: 3,
        explain: 'STEMI מתאפיין בעליית ST, ו-NSTEMI – באוטם ללא עליות ST.',
        src: ['cad6-coronary:p21']
      },
      {
        q: 'איזו מהסיבות הבאות גורמת ל-ST depression?',
        options: ['Pericardial effusion', 'Cardiac tamponade', 'Non Q-wave MI', 'Dressler syndrome'],
        answer: 2,
        explain: 'ST depression יכול לנבוע, בין היתר, מאיסכמיה, מ-Subendocardial infarction ומ-Non Q-wave MI.',
        src: ['cad6-coronary:p29']
      },
      {
        q: 'באיזה טיפול משתמשים ב-NSTEMI לפני ביצוע PCI?',
        options: ['טיפול טרומבוליטי (Alteplase)', 'NOAC / DOAC', 'Thienopyridines בלבד', 'מעכבי GP IIb/IIIa'],
        answer: 3,
        explain: 'מעכבי GP IIb/IIIa משמשים ב-NSTEMI וב-Unstable angina לפני ביצוע PCI.',
        src: ['cad6-coronary:p42']
      }
    ]
  }
);
