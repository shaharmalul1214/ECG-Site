window.CONTENT = window.CONTENT || {};
(CONTENT.medications = CONTENT.medications || []).push(
  {
    id: 'ace-inhibitors',
    nameHe: 'מעכבי ACE / חוסמי קולטני אנגיוטנסין II (ARB)',
    nameEn: 'ACE inhibitors / ARBs',
    aka: ['ACE inhibitors', 'ACEI', 'ARB', 'חוסמי ACE', 'חוסמי אנגיוטנסין II'],
    category: 'heart-failure',
    drugClass: 'חוסמי ACE / חוסמי אנגיוטנסין II (ARB)',
    summary: 'חוסמי ACE וחוסמי אנגיוטנסין II (ARB) הם קבוצת תרופות לטיפול ביתר לחץ דם ובטיפול ב-ACS.',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתנות',
        items: [
          { t: 'ביתר לחץ דם חוסמי ACE וחוסמי אנגיוטנסין II הם אחת מקבוצות התרופות לטיפול, לצד חוסמי בטא וחוסמי אלפא, תעלות סידן, משתנים ותרופות הרגעה.', src: ['cad6-coronary:p18'] },
          { t: 'ב-ACS ניתנות תוך 24 שעות.', src: ['cad6-coronary:p34'] },
          { t: 'ב-ACS ניתנות גם לאחר השחרור, אם קיים תפקוד לקוי של החדר השמאלי.', src: ['cad6-coronary:p34'] }
        ]
      }
    ],
    related: {
      conditions: ['hypertension', 'acs', 'mi', 'cad', 'hypertensive-crisis', 'heart-failure'],
      treatments: ['acs-immediate-care', 'lifestyle-modification'],
      medications: ['diuretics', 'beta-blockers', 'calcium-channel-blockers'],
      tests: []
    },
    quiz: [
      {
        q: 'מתי ניתנים מעכבי ACE / ARB בטיפול ב-ACS?',
        options: ['תוך 24 שעות (וגם לאחר השחרור, אם קיים תפקוד לקוי של החדר השמאלי)', 'רק לאחר השחרור מהאשפוז, בכל מקרה', 'אסור לתת בכל מקרה של ACS', 'רק לאחר צנתור בלבד'],
        answer: 0,
        explain: 'במסגרת ACS מעכבי ACE ו-ARB ניתנים תוך 24 שעות. הם ניתנים גם לאחר השחרור, אם יש תפקוד לקוי של החדר השמאלי.',
        src: ['cad6-coronary:p34']
      },
      {
        q: 'לטיפול במה ניתנים מעכבי ACE וחוסמי קולטני אנגיוטנסין II?',
        options: ['המסת קריש בזמן STEMI', 'טיפול בהיפרטנסיה (HTN)', 'טיפול בהרעלת דיגוקסין', 'נוגדי דלקת לאחר אוטם (Dressler)'],
        answer: 1,
        explain: 'מעכבי ACE וחוסמי קולטני אנגיוטנסין II הם חלק מקבוצות התרופות לטיפול בהיפרטנסיה (HTN).',
        src: ['cad6-coronary:p18']
      }
    ]
  },
  {
    id: 'diuretics',
    nameHe: 'משתנים (דיאורטיקה)',
    nameEn: 'Diuretics',
    aka: ['Diuretics', 'דיאורטיקה', 'משתנים'],
    category: 'heart-failure',
    drugClass: 'משתן (Diuretic)',
    summary: 'משתנים (Diuretics) הם אחת מקבוצות התרופות לטיפול ביתר לחץ דם.',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתנים',
        items: [
          { t: 'ביתר לחץ דם משתנים (Diuretics) הם אחת מקבוצות התרופות לטיפול, לצד חוסמי ACE, חוסמי אנגיוטנסין II, חוסמי בטא וחוסמי אלפא, תעלות סידן ותרופות הרגעה.', src: ['cad6-coronary:p18'] }
        ]
      }
    ],
    related: {
      conditions: ['hypertension', 'hypertensive-crisis', 'heart-failure'],
      treatments: ['lifestyle-modification'],
      medications: ['ace-inhibitors', 'beta-blockers', 'calcium-channel-blockers', 'sedatives'],
      tests: ['potassium-level']
    },
    quiz: [
      {
        q: 'משתנים (Diuretics) נכללים באחת מקבוצות התרופות לטיפול במה?',
        options: ['כתרופת בחירה להמסת קריש ב-STEMI', 'היפרטנסיה (HTN)', 'כנוגד דלקת לאחר אוטם (Dressler)', 'להורדת כולסטרול'],
        answer: 1,
        explain: 'משתנים הם אחת מקבוצות התרופות לטיפול בהיפרטנסיה (HTN), לצד חוסמי ACE, חוסמי אנגיוטנסין II, חוסמי בטא וחוסמי אלפא, תעלות סידן ותרופות הרגעה.',
        src: ['cad6-coronary:p18']
      },
      {
        q: 'איזה מהבאים שייך לקבוצת תרופות ההיפרטנסיה יחד עם משתנים?',
        options: ['מורפין', 'Heparin', 'תעלות סידן', 'Clopidogrel'],
        answer: 2,
        explain: 'תעלות סידן נמצאות באותה קבוצת תרופות לטיפול בהיפרטנסיה כמו משתנים ומעכבי ACE.',
        src: ['cad6-coronary:p18']
      }
    ]
  },
  {
    id: 'statins',
    nameHe: 'סטטינים',
    nameEn: 'Statins',
    aka: ['Statins', 'cholesterol lowering drugs', 'תרופות להורדת כולסטרול'],
    category: 'lipid',
    summary: 'סטטינים (Statins) ניתנים ב-ACS בשחרור מהאשפוז, לצד הפסקת עישון. בגורמי הסיכון ובטיפול בדיסליפידמיה מופיעות תרופות להורדת כולסטרול (Cholesterol lowering drugs), ללא שם תרופה ספציפי.',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתנים',
        items: [
          { t: 'High Cholesterol – במניעה: הימנעות ממזון שומני, פעילות גופנית ותרופות להורדת כולסטרול (Cholesterol lowering drugs).', src: ['cad6-coronary:p14'] },
          { t: 'Dyslipidemia – בטיפול: תרופות (ללא שם תרופה), לצד תזונה, פעילות גופנית והגבלת כולסטרול באוכל ל-200 מ"ג ביום.', src: ['cad6-coronary:p19'] },
          { t: 'ב-ACS סטטינים ניתנים בשחרור, לצד הפסקת עישון.', src: ['cad6-coronary:p34'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני סטים של ערכי שומנים שאינם זהים. LDL: מתחת ל-100 mg/dL אופטימלי ו-100–129 כמעט אופטימלי, לעומת LDLs < 130 mg/dL. HDL: מעל 40 בגברים ומעל 50 בנשים, לעומת מעל 45 בגברים ומעל 55 בנשים. טריגליצרידים: עד 150 mg/dL, לעומת 40–160 בגברים ו-35–135 בנשים.', src: ['cad6-coronary:p19', 'hemodynamics-tests:p22'] }
        ]
      }
    ],
    related: {
      conditions: ['dyslipidemia', 'acs', 'cad', 'stemi', 'mi', 'atherosclerosis'],
      treatments: ['lifestyle-modification', 'lifestyle-education-acs', 'acs-immediate-care'],
      medications: [],
      tests: ['lipid-profile']
    },
    quiz: [
      {
        q: 'מתי ניתנים סטטינים בטיפול ב-ACS?',
        options: ['לפני מתן מורפין', 'במקום אספירין', 'בשחרור מהאשפוז', 'רק לפני צנתור'],
        answer: 2,
        explain: 'בטיפול ב-ACS סטטינים ניתנים בשחרור מהאשפוז, לצד הפסקת עישון.',
        src: ['cad6-coronary:p34']
      },
      {
        q: 'מה כולל הטיפול במניעה של High Cholesterol?',
        options: ['הגבלת שתייה בלבד', 'צריכת שומן רווי מוגברת', 'הימנעות מכל פעילות גופנית', 'הימנעות ממזון שומני, פעילות גופנית ותרופות להורדת כולסטרול'],
        answer: 3,
        explain: 'במניעה של High Cholesterol נמנעים ממזון שומני, מגבירים פעילות גופנית ומשתמשים בתרופות להורדת כולסטרול.',
        src: ['cad6-coronary:p14']
      }
    ]
  },
  {
    id: 'nitroglycerin',
    nameHe: 'ניטרוגליצרין',
    nameEn: 'Nitroglycerin (NTG)',
    aka: ['Nitroglycerin', 'Nitro', 'NTG'],
    category: 'nitrate',
    drugClass: 'ניטרט (Nitrates)',
    summary: 'ניטרוגליצרין (Nitroglycerin) הוא ניטרט, והסטנדרט בטיפול בתעוקת חזה (Angina). הוא ניתן כספריי תת-לשוני (Lingual Spray 400 mcg), ככדורים, כמדבקה (Transdermal System 0.6 mg/hr), וגם כמניעה לפני מאמץ ידוע.',
    sections: [
      {
        kind: 'mechanism', title: 'פעולה',
        items: [
          { t: 'מורידה את preload, ובכך את תצרוכת החמצן של הלב.', src: ['cad6-coronary:p37'] },
          { t: 'מרחיבה את הורידים; במינון גבוה גם את העורקים, וכך מורידה את ה-Afterload ואת תצרוכת החמצן.', src: ['cad6-coronary:p37'] },
          { t: 'מונעת התכווצות של העורקים (Spasm).', src: ['cad6-coronary:p37'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי ניתנת',
        items: [
          { t: 'בתעוקת חזה (Angina) – סטנדרט בטיפול. בד"כ ניטרוגליצרין או מנוחה מקלים על הכאב.', src: ['cad6-coronary:p37', 'cad6-coronary:p23'] },
          { t: 'ניתן לקחת כמניעה לפני מאמץ ידוע או מכוון.', src: ['cad6-coronary:p38'] },
          { t: 'ב-ACS ניטרוגליצרין היא האות N בפרוטוקול M-O-N-A (מורפין, חמצן, Nitroglycerin, אספירין).', src: ['cad6-coronary:p34'] },
          { t: 'כאב בחזה מעל 20 דק\' שאינו מגיב ל-Nitroglycerin הוא אחד מתנאי ההתחלה של טיפול טרומבוליטי.', src: ['cad6-coronary:p45'] }
        ]
      },
      {
        kind: 'dosage', title: 'צורות מתן ומינון',
        items: [
          { t: 'ספריי תת-לשוני (SL): Nitroglycerin Lingual Spray, 400 mcg per spray, 200 metered sprays.', src: ['cad6-coronary:p37'] },
          { t: 'כדורים (SL): עד 3 כדורים בהפרש של 5 דקות בלבד, לא יותר.', src: ['cad6-coronary:p38'] },
          { t: 'מדבקה (Transdermal System 0.6 mg/hr): להוריד כל 12-14 שעות; להימנע מהתרגלות (Tolerance).', src: ['cad6-coronary:p37'] },
          { t: 'דרכי מתן: SL – ספריי או כדור; מדבקה; כדורים PO; או IV.', src: ['cad6-coronary:p38'] }
        ]
      },
      {
        kind: 'side-effects', title: 'תופעות לוואי',
        items: [
          { t: 'אודם בפנים, כאב ראש פועם, ירידת לחץ דם ועליית דופק.', src: ['cad6-coronary:p37'] }
        ]
      },
      {
        kind: 'contraindications', title: 'התוויות נגד ואינטראקציות',
        items: [
          { t: '**אין לתת ב-ל.ד. נמוך** (לחץ דם נמוך).', src: ['cad6-coronary:p37'] },
          { t: 'אין לשלב עם Viagra (או מעכבי PDE5 אחרים).', src: ['cad6-coronary:p38'] },
          { t: 'מטופל שקיבל תרופות לשיפור זקפה לפני אירוע – אין לתת nitrates במשך 24-48 שעות מהתרופה.', src: ['cad6-coronary:p33'] }
        ]
      },
      {
        kind: 'nursing', title: 'טיפול סיעודי והדרכה',
        items: [
          { t: 'במטופל עם ACS: ישיבה גבוהה, הפסקת פעילות בזמן כאבים, אומדן ס.ח., ביצוע אק"ג ומתן Nitroglycerin.', src: ['cad6-coronary:p47'] },
          { t: 'כאב שלא מגיב לטיפול המאושר בבית במשך 15 דקות דורש הפנייה למיון או לרופא.', src: ['cad6-coronary:p47'] },
          { t: 'חשוב שהתרופה תישמר בתיק במיכל המקורי.', src: ['cad6-coronary:p38'] },
          { t: 'אור, חום, זמן, אוויר ולחות פוגעים ביעילות התרופה, ולכן יש לחדש את התרופה השמורה בתיק כל 6 חודשים.', src: ['cad6-coronary:p38'] },
          { t: 'לשים לב: פה לח; רוק לא נבלע עד העמסת הכדור.', src: ['cad6-coronary:p38'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'כאב שמתחיל במאמץ ועובר במנוחה או לאחר קבלת Nitroglycerin מופיע בהגדרת סוגי Angina.', src: ['cad6-coronary:p9'] },
          { t: 'Unstable angina (preinfarction / crescendo angina): הסימפטומים מחמירים עם הזמן, אינם מגיבים למנוחה ורק חלקית ל-Nitroglycerin, ומופיעים ימים עד שבועות לפני MI.', src: ['cad6-coronary:p10'] },
          { t: 'אי נוחות שאינה מגיבה ל-Nitro מטופלת במורפין (Morphine), שמוריד את צריכת החמצן של הלב.', src: ['cad6-coronary:p36'] }
        ]
      }
    ],
    related: {
      conditions: ['angina', 'acs', 'chest-pain', 'hypotension', 'angina-stable', 'angina-unstable', 'angina-variant', 'stemi', 'mi', 'ischemia', 'cad'],
      treatments: ['thrombolysis', 'acs-immediate-care', 'nursing-care-acs', 'lifestyle-education-acs', 'oxygen-therapy'],
      medications: ['nitrates', 'morphine', 'aspirin', 'pde5-inhibitors', 'thrombolytics', 'analgesics'],
      tests: ['oxygen-supply-demand', 'preload', 'afterload']
    },
    quiz: [
      {
        q: 'כמה כדורי ניטרוגליצרין (SL) ניתן לקחת לכל היותר בהפרש של 5 דקות?',
        options: ['כדור אחד בלבד', 'עד 5 כדורים', 'עד 10 כדורים', 'עד 3 כדורים'],
        answer: 3,
        explain: 'בנטילת כדורי ניטרוגליצרין SL לוקחים עד 3 כדורים בהפרש של 5 דקות, ולא יותר.',
        src: ['cad6-coronary:p38']
      },
      {
        q: 'מה ההשפעה של ניטרוגליצרין על ה-preload?',
        options: ['מורידה את ה-preload, ולכן מורידה את תצרוכת החמצן של הלב', 'מעלה את ה-preload', 'אינה משפיעה על ה-preload', 'מעלה את תצרוכת החמצן של הלב'],
        answer: 0,
        explain: 'ניטרוגליצרין מורידה את ה-preload, וכתוצאה מכך מורידה את תצרוכת החמצן של הלב.',
        src: ['cad6-coronary:p37']
      },
      {
        q: 'איזו תרופה אסור לשלב עם ניטרוגליצרין?',
        options: ['אספירין בלעיסה', 'Viagra (או מעכבי PDE5 אחרים)', 'חמצן', 'מורפין'],
        answer: 1,
        explain: 'לא משלבים ניטרוגליצרין עם Viagra או עם מעכבי PDE5 אחרים.',
        src: ['cad6-coronary:p38']
      },
      {
        q: 'באיזה מצב אין לתת ניטרוגליצרין?',
        options: ['היפרטנסיה (ל.ד. גבוה)', 'ערכי דם תקינים', 'היפוטנסיה (ל.ד. נמוך)', 'אין מגבלה בערכי הדם'],
        answer: 2,
        explain: 'אין לתת ניטרוגליצרין במטופל עם היפוטנסיה, כלומר היפוטנסיה.',
        src: ['cad6-coronary:p37']
      }
    ]
  },
  {
    id: 'nitrates',
    nameHe: 'ניטרטים',
    nameEn: 'Nitrates',
    aka: ['Nitrates', 'Nitro'],
    category: 'nitrate',
    drugClass: 'ניטרטים (Nitrates)',
    summary: 'ניטרטים הם קבוצת תרופות שהסטנדרט בטיפול בתעוקת חזה (Angina). בחומר מופיעה ניטרוגליצרין כשם התרופה היחיד מהקבוצה.',
    sections: [
      {
        kind: 'mechanism', title: 'פעולה',
        items: [
          { t: 'מורידים את preload ואת תצרוכת החמצן.', src: ['cad6-coronary:p37'] },
          { t: 'מרחיבים את הורידים, ובמינון גבוה גם את העורקים (ירידה ב-Afterload).', src: ['cad6-coronary:p37'] },
          { t: 'מונעים התכווצות של העורקים (Spasm).', src: ['cad6-coronary:p37'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי ניתנים',
        items: [
          { t: 'בתעוקת חזה (Angina) – סטנדרט בטיפול.', src: ['cad6-coronary:p37'] },
          { t: 'Angina – בד"כ ניטרוגליצרין או מנוחה מקלים על הכאב.', src: ['cad6-coronary:p23'] },
          { t: 'Angina נמשך בד"כ פחות מ-15 דקות, ומוקל במנוחה, במתן ניטרטים או בחמצן.', src: ['cad6-coronary:p57'] },
          { t: 'ב-ACS – N בפרוטוקול M-O-N-A (Nitroglycerin).', src: ['cad6-coronary:p34'] }
        ]
      },
      {
        kind: 'contraindications', title: 'התוויות נגד ואינטראקציות',
        items: [
          { t: 'אין לתת בלחץ דם נמוך.', src: ['cad6-coronary:p37'] },
          { t: 'מטופל שקיבל תרופות לשיפור זקפה לפני אירוע – אין לתת nitrates במשך 24-48 שעות מהתרופה.', src: ['cad6-coronary:p33'] },
          { t: 'אין לשלב עם Viagra (או מעכבי PDE5 אחרים).', src: ['cad6-coronary:p38'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'פרטים על צורות המתן, תופעות הלוואי והדרכת המטופל מופיעים בערך ניטרוגליצרין.', src: ['cad6-coronary:p37', 'cad6-coronary:p38'] }
        ]
      }
    ],
    related: {
      conditions: ['angina', 'acs', 'angina-stable', 'angina-variant', 'mi', 'ischemia', 'hypotension'],
      treatments: ['nursing-care-acs', 'acs-immediate-care', 'oxygen-therapy'],
      medications: ['nitroglycerin', 'pde5-inhibitors', 'morphine'],
      tests: ['chest-pain-assessment', 'oxygen-supply-demand', 'preload', 'afterload']
    },
    quiz: [
      {
        q: 'מה מעמדם של ניטרטים בטיפול בתעוקת חזה?',
        options: ['סטנדרט בטיפול בתעוקת חזה', 'טיפול בחירה בהפרעות קצב חדריות', 'נוגדי קרישה', 'משתנים'],
        answer: 0,
        explain: 'ניטרטים הם הסטנדרט בטיפול בתעוקת חזה (Angina).',
        src: ['cad6-coronary:p37']
      },
      {
        q: 'איזה מהבאים הוא אחד ממנגנוני הפעולה של ניטרטים?',
        options: ['מגבירים את ה-preload', 'מונעים התכווצות של העורקים (Spasm)', 'מעלים את תצרוכת החמצן של הלב', 'מעלים את ה-afterload'],
        answer: 1,
        explain: 'ניטרטים מונעים התכווצות של העורקים (Spasm), מורידים את ה-preload ומורידים את תצרוכת החמצן.',
        src: ['cad6-coronary:p37']
      }
    ]
  },
  {
    id: 'colchicine',
    nameHe: 'קולכיצין',
    nameEn: 'Colchicine',
    aka: ['Colchicine'],
    category: 'other',
    summary: 'קולכיצין (Colchicine) הוא אחת מהאפשרויות לטיפול תרופתי ב-Dressler syndrome, אם הסינדרום דורש התערבות (לצד Steroids ו-NSAIDs).',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתנת',
        items: [
          { t: 'Dressler syndrome – אם דורש התערבות תרופתית: Colchicine, Steroids, NSAIDs.', src: ['cad6-coronary:p31'] },
          { t: 'Dressler syndrome מופיע 2-10 שבועות לאחר AMI, ומאופיין בחום Sub fibril 37.5-38 ובכאב פלאורלי בחזה; בהקשר שלו מופיעה גם Pericarditis.', src: ['cad6-coronary:p31'] },
          { t: 'Dressler syndrome בד"כ עובר ללא התערבות.', src: ['cad6-coronary:p31'] }
        ]
      }
    ],
    related: {
      conditions: ['dressler-syndrome', 'pericarditis', 'mi'],
      treatments: [],
      medications: ['nsaids', 'corticosteroids'],
      tests: []
    },
    quiz: [
      {
        q: 'אם Dressler syndrome דורש התערבות תרופתית, אילו תרופות ניתנות?',
        options: ['Nitroglycerin, Morphine', 'Colchicine, Steroids, NSAIDs', 'Heparin, Aspirin', 'Dipyridamole, Adenosine'],
        answer: 1,
        explain: 'כאשר Dressler syndrome דורש התערבות תרופתית, ניתנים Colchicine, Steroids או NSAIDs.',
        src: ['cad6-coronary:p31']
      },
      {
        q: 'איך Dressler syndrome מתנהל לרוב?',
        options: ['מחייב ניתוח מיד', 'מחייב החייאה', 'לרוב עובר ללא התערבות', 'מתחיל בדקות הראשונות לאחר כאב בחזה'],
        answer: 2,
        explain: 'Dressler syndrome בדרך כלל עובר ללא התערבות.',
        src: ['cad6-coronary:p31']
      }
    ]
  },
  {
    id: 'pde5-inhibitors',
    nameHe: 'מעכבי PDE5 (לדוגמה ויאגרה)',
    nameEn: 'PDE5 inhibitors (e.g. Viagra)',
    aka: ['PDE5', 'PDE5 inhibitor', 'Viagra', 'ויאגרה', 'תרופות לשיפור זקפה'],
    category: 'other',
    drugClass: 'Phosphodiesterase-5 inhibitor (PDE5)',
    summary: 'תרופות לשיפור זקפה (לדוגמה Viagra). אין לשלב אותן עם ניטרטים, ויש להמתין 24-48 שעות מהנטילה לפני מתן ניטרטים.',
    sections: [
      {
        kind: 'contraindications', title: 'אינטראקציה עם ניטרטים',
        items: [
          { t: 'אין לשלב עם Viagra (או מעכבי PDE5 אחרים) – נושא זה מופיע בהדרכת המטופל על ניטרוגליצרין.', src: ['cad6-coronary:p38'] },
          { t: 'מטופל שקיבל תרופות לשיפור זקפה לפני אירוע – אין לתת nitrates במשך 24-48 שעות מהתרופה (טיפול מיידי).', src: ['cad6-coronary:p33'] }
        ]
      }
    ],
    related: {
      conditions: ['angina', 'acs', 'mi'],
      treatments: ['acs-immediate-care'],
      medications: ['nitrates', 'nitroglycerin'],
      tests: []
    },
    quiz: [
      {
        q: 'לאיזו קבוצת תרופות שייכת Viagra?',
        options: ['מעכבי GP IIb/IIIa', 'חוסמי ACE', 'מעכבי PDE5', 'תעלות סידן'],
        answer: 2,
        explain: 'Viagra שייכת לקבוצת מעכבי PDE5 (phosphodiesterase-5).',
        src: ['cad6-coronary:p38']
      },
      {
        q: 'מטופל נטל תרופה לשיפור זקפה לפני אירוע. כמה זמן אין לתת לו ניטרטים?',
        options: ['6 חודשים', '5 דקות', '12-14 שעות', '24-48 שעות מהתרופה'],
        answer: 3,
        explain: 'אחרי נטילת תרופה לשיפור זקפה אין לתת ניטרטים במשך 24-48 שעות מהתרופה.',
        src: ['cad6-coronary:p33']
      }
    ]
  },
  {
    id: 'dipyridamole',
    nameHe: 'דיפירידמול',
    nameEn: 'Dipyridamole',
    aka: ['Dipyridamole'],
    category: 'other',
    drugClass: 'אקו-סטרס תרופתי',
    summary: 'דיפירידמול (Dipyridamole) היא אחת התרופות לאקו-סטרס תרופתי, למטופלים שאינם יכולים לבצע פעילות פיזית. לפני מבחן מאמץ מפסיקים אותה 24-48 שעות לפני הבדיקה.',
    sections: [
      {
        kind: 'indications', title: 'מתי משתמשים בה',
        items: [
          { t: 'אקו-סטרס תרופתי למטופלים שאינם יכולים לבצע פעילות פיזית: Dobutamine (בהזרקה), Dipyridamole, Adenosine או regadenoson.', src: ['hemodynamics-tests:p25'] },
          { t: 'מבחן מאמץ יכול להיות פיזי או תרופתי.', src: ['hemodynamics-tests:p25'] }
        ]
      },
      {
        kind: 'nursing', title: 'הכנה לפני הבדיקה',
        items: [
          { t: 'להפסיק את Aminophylline, Theophylline ו-Dipyridamole 24–48 שעות לפני מבחן המאמץ.', src: ['hemodynamics-tests:p26'] }
        ]
      }
    ],
    related: {
      conditions: ['cad', 'ischemia'],
      treatments: [],
      medications: ['dobutamine', 'adenosine', 'theophylline', 'radioisotopes'],
      tests: ['pharmacological-stress-test', 'exercise-stress-test']
    },
    quiz: [
      {
        q: 'כמה שעות לפני מבחן מאמץ יש להפסיק דיפירידמול?',
        options: ['4 שעות', '5 דקות', '6 חודשים', '24-48 שעות'],
        answer: 3,
        explain: 'לפני מבחן המאמץ מפסיקים Aminophylline, Theophylline ו-Dipyridamole 24-48 שעות לפני הבדיקה.',
        src: ['hemodynamics-tests:p26']
      },
      {
        q: 'מתי משתמשים בדיפירידמול?',
        options: ['באקו-סטרס תרופתי למטופלים שלא יכולים לבצע פעילות פיזית', 'להמסת קריש בזמן STEMI', 'כתרופה להורדת כולסטרול', 'להפסקת הפרעות קצב'],
        answer: 0,
        explain: 'דיפירידמול משמש באקו-סטרס תרופתי, למטופלים שאינם יכולים לבצע פעילות פיזית.',
        src: ['hemodynamics-tests:p25']
      }
    ]
  }
);
