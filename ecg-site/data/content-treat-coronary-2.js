window.CONTENT = window.CONTENT || {};
(CONTENT.treatments = CONTENT.treatments || []).push(
  {
    id: 'thrombolysis',
    nameHe: 'טיפול טרומבוליטי (המסת קריש)',
    nameEn: 'Thrombolysis (thrombolytic therapy)',
    aka: ['TPA', 'טיפול טרומבוליטי', 'המסת קריש'],
    category: 'reperfusion',
    summary: 'טיפול תרופתי שמטרתו להמיס (לפרק) את הקריש החוסם את זרימת הדם לשריר הלב. התרופות הטרומבוליטיות בקורס: alteplase (Activase), reteplase (r-PA) ו-tenecteplase (TNKase).',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'טיפול תרופתי שמפרק את קריש הדם (Blood clot) החוסם את זרימת הדם לשריר הלב (Inadequate blood flow).', src: ['cad6-coronary:p44'] },
          { t: 'התרופה הטרומבוליטית מכונה גם TPA.', src: ['cad6-coronary:p44'] }
        ]
      },
      {
        kind: 'types',
        title: 'תרופות טרומבוליטיות',
        items: [
          { t: 'alteplase (Activase), reteplase (r-PA) ו-tenecteplase (TNKase).', src: ['cad6-coronary:p44'] }
        ]
      },
      {
        kind: 'indications',
        title: 'התוויות – מתחילים כאשר:',
        items: [
          { t: 'כאב בבית החזה מעל 20 דק׳ שאינו מגיב ל-Nitroglycerin.', src: ['cad6-coronary:p45'] },
          { t: 'עליות ST.', src: ['cad6-coronary:p45'] },
          { t: 'פחות מ-6 שעות מתחילת הכאב.', src: ['cad6-coronary:p45'] },
          { t: 'החלטה על טיפול טרומבוליטי – **עד 30 דק׳ מרגע הגעה**.', src: ['cad6-coronary:p34'] }
        ]
      },
      {
        kind: 'contraindications',
        title: 'התוויות נגד',
        items: [
          { t: 'דימום פעיל או ידוע על נטייה לדימום.', src: ['cad6-coronary:p45'] },
          { t: 'בעבר: hemorrhagic stroke או intracranial vessel malformation.', src: ['cad6-coronary:p45'] },
          { t: 'ניתוח גדול או טראומה שהמטופל עבר לא מזמן.', src: ['cad6-coronary:p45'] },
          { t: 'HTN לא מאוזן.', src: ['cad6-coronary:p45'] },
          { t: 'הריון.', src: ['cad6-coronary:p45'] }
        ]
      },
      {
        kind: 'nursing-during',
        title: 'טיפול סיעודי',
        items: [
          { t: 'הכנסת VL 2 ולקיחת דם לבדיקות.', src: ['cad6-coronary:p46'] },
          { t: 'חיבור למוניטור.', src: ['cad6-coronary:p46'] },
          { t: 'למנוע אומדן רציף של ל.ד. (הניסוח כפי שבחומר הקורס, ללא הסבר נוסף).', src: ['cad6-coronary:p46'] },
          { t: 'מעקב ספירת דם: **HCT, HB**.', src: ['cad6-coronary:p46'] },
          { t: 'סימני דימום: דימומים תת-עוריים, כאבי גב או ראש, חולשת שרירים, מצב הכרה.', src: ['cad6-coronary:p46'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני ניסוחים לגבי HTN לא מאוזן: ההתוויות נגד מסומנות כמוחלטות, ולצד HTN לא מאוזן מופיע "אחרי איזון ניתן".', src: ['cad6-coronary:p45'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: vessel malformation הוא חיבור לא תקין בין עורקים לוורידים.', src: ['cad6-coronary:p45'] },
      { t: 'לזכור: TPA ניתן בורידי.', src: ['cad6-coronary:p34'] },
      { t: 'לזכור: בטיפול הטרומבוליטי הסכנה היא דימום.', src: ['cad6-coronary:p44'] }
    ],
    related: {
      conditions: ['acs', 'mi', 'stemi', 'stroke', 'bleeding-hematoma', 'hypertension', 'ischemia', 'atherosclerosis'],
      treatments: ['revascularization', 'pci', 'cabg', 'acs-immediate-care', 'nursing-care-acs'],
      medications: ['thrombolytics', 'heparin', 'aspirin', 'nitroglycerin', 'morphine'],
      tests: ['cardiac-catheterization', 'laboratory-tests', 'cardiac-monitor']
    },
    quiz: [
      {
        q: 'כאב בבית החזה שאינו מגיב ל-Nitroglycerin, מעל כמה דקות נחשב לאינדיקציה לטיפול טרומבוליטי?',
        options: [
          'מעל 5 דקות',
          'מעל 15 דקות',
          'מעל 20 דקות',
          'מעל שעה'
        ],
        answer: 2,
        explain: 'אינדיקציה לטרומבוליזה היא כאב בבית החזה מעל 20 דקות שאינו מגיב ל-Nitroglycerin, עם עליות ST, ופחות מ-6 שעות מתחילת הכאב.',
        src: ['cad6-coronary:p45']
      },
      {
        q: 'איזה מצב הוא התווית נגד לטיפול טרומבוליטי?',
        options: [
          'עליות ST',
          'דימום פעיל או נטייה ידועה לדימום',
          'כאב בבית החזה מעל 20 דקות',
          'פחות מ-6 שעות מתחילת הכאב'
        ],
        answer: 1,
        explain: 'דימום פעיל או נטייה ידועה לדימום הם התוויות נגד לטרומבוליזה. עליות ST, כאב מעל 20 דקות והתחלת הטיפול עד 6 שעות מתחילת הכאב הם תנאים לטיפול.',
        src: ['cad6-coronary:p45']
      },
      {
        q: 'עד כמה דקות מרגע הגעה למיון יש להחליט על טיפול טרומבוליטי?',
        options: [
          'עד 60 דקות',
          'עד 2 שעות',
          'עד 30 דקות',
          'עד 6 שעות'
        ],
        answer: 2,
        explain: 'החלטה על טיפול טרומבוליטי עד 30 דקות מרגע הגעה. צנתור עד 60 דקות מרגע הגעה.',
        src: ['cad6-coronary:p34']
      },
      {
        q: 'במעקב אחרי טיפול טרומבוליטי, אילו ערכי ספירת דם נבדקים?',
        options: [
          'TSH, T4',
          'HCT, HB',
          'Troponin I',
          'Creatinine'
        ],
        answer: 1,
        explain: 'במעקב אחרי טרומבוליזה בודקים את HCT ו-HB, וכן עוקבים אחר סימני דימום.',
        src: ['cad6-coronary:p46']
      }
    ]
  },
  {
    id: 'cabg',
    nameHe: 'ניתוח עוקף עורקים כליליים (CABG)',
    nameEn: 'Coronary artery bypass graft surgery (CABG)',
    aka: ['CABG', 'ניתוח עוקף'],
    category: 'reperfusion',
    summary: 'ניתוח שבו נתפר שתל ורידי (Vein graft) שעוקף את החסימה בעורק הכלילי. הניתוח מופיע בין שיטות ה-reperfusion הכירורגיות, לצד PTCA / PCI.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'שיטה כירורגית מתוך שיטות ה-reperfusion, לצד PTCA / PCI.', src: ['cad6-coronary:p48'] },
          { t: 'בעורק כלילי חסום נתפר שתל ורידי (Vein graft sewn in) כדי לעקוף את החסימה (bypass blockage).', src: ['cad6-coronary:p48'] }
        ]
      },
      {
        kind: 'types',
        title: 'שיטות נוספות ל-reperfusion (ללא פירוט)',
        items: [
          { t: 'Off-pump coronary artery bypass (OPCAB).', src: ['cad6-coronary:p48'] },
          { t: 'Minimally invasive surgical techniques.', src: ['cad6-coronary:p48'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: CABG הוא ניתוח עוקף.', src: ['cad6-coronary:p48'] }
    ],
    related: {
      conditions: ['cad', 'mi', 'acs', 'stemi', 'nstemi', 'anterior-mi', 'ischemia', 'atherosclerosis'],
      treatments: ['revascularization', 'pci', 'acs-immediate-care', 'thrombolysis'],
      medications: ['thienopyridines', 'thrombolytics'],
      tests: ['cardiac-catheterization', 'left-heart-catheterization']
    },
    quiz: [
      {
        q: 'מה נתפר בניתוח CABG כדי לעקוף את החסימה בעורק הכלילי?',
        options: [
          'בלון מתנפח',
          'סטנט מתכתי',
          'שתל ורידי (Vein graft)',
          'קטטר דרך המפשעה'
        ],
        answer: 2,
        explain: 'בניתוח CABG נתפר שתל ורידי לעקיפת העורק הכלילי החסום.',
        src: ['cad6-coronary:p48']
      },
      {
        q: 'איזה מהבאים הוא ניתוח שמטרתו לעקוף חסימה בעורק כלילי?',
        options: [
          'PTCA / PCI',
          'טיפול טרומבוליטי',
          'Heparin',
          'CABG'
        ],
        answer: 3,
        explain: 'CABG הוא ניתוח עוקף עורקים כליליים. PTCA / PCI הוא צנתור עם בלון וסטנט, וטרומבוליזה היא טיפול תרופתי המסיר קריש.',
        src: ['cad6-coronary:p48', 'cad6-coronary:p49']
      }
    ]
  },
  {
    id: 'revascularization',
    nameHe: 'פתיחת הסתימות (Revascularization / PCI)',
    nameEn: 'Revascularization (opening blockages, incl. PCI)',
    aka: ['Revascularization', 'PCI', 'פתיחת הסתימות'],
    category: 'reperfusion',
    summary: 'פתיחת סתימות בעורקים הכליליים (revascularization). צנתור האבחון עוזר להחליט אם אפשר לפתוח את הסתימות. השיטות לפתיחה הן PTCA / PCI ו-CABG, ובנוסף OPCAB ו-Minimally invasive surgical techniques. פירוט כל שיטה מופיע בערכים PCI ו-CABG.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'אחת ממטרות צנתור הלב: להחליט על אפשרות **פתיחת** הסתימות (revascularization).', src: ['hemodynamics-tests:p43'] },
          { t: 'בשיטות ה-reperfusion מופיעות PTCA / PCI ו-CABG, ובנוסף OPCAB ו-Minimally invasive surgical techniques.', src: ['cad6-coronary:p48'] }
        ]
      },
      {
        kind: 'types',
        title: 'שיטות לפתיחת סתימות',
        items: [
          { t: 'PTCA / PCI – צנתור עם בלון, והשתלת סטנט תוך כדי הצנתור.', src: ['cad6-coronary:p48', 'cad6-coronary:p49'] },
          { t: 'CABG – ניתוח שבו נתפר שתל ורידי לעקיפת החסימה.', src: ['cad6-coronary:p48'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'ברשומות האק"ג מופיעה רשומה בשם "VF During PCI" (VF במהלך PCI), ללא הסבר נוסף על הרשומה.', src: ['ecg3-ventricular:p36'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: PTCA / PCI רלוונטי אחרי MI.', src: ['cad6-coronary:p48'] },
      { t: 'לזכור: צנתור עד 60 דק׳ מרגע הגעה, לעומת טיפול טרומבוליטי – עד 30 דק׳ מרגע הגעה.', src: ['cad6-coronary:p34'] },
      { t: 'לזכור: חשוב להתערב ב-4-6 השעות הראשונות.', src: ['cad6-coronary:p24'] }
    ],
    related: {
      conditions: ['cad', 'mi', 'acs', 'vf', 'vt', 'bleeding-hematoma', 'stemi', 'nstemi', 'ischemia', 'atherosclerosis'],
      treatments: ['cabg', 'pci', 'thrombolysis', 'acs-immediate-care', 'nursing-before-catheterization', 'nursing-after-catheterization'],
      medications: ['heparin', 'gp-iib-iiia-inhibitors'],
      tests: ['cardiac-catheterization', 'left-heart-catheterization']
    },
    quiz: [
      {
        q: 'אחת ממטרות צנתור הלב האבחוני היא להחליט על...',
        options: [
          'רמת הסוכר בדם',
          'גודל הכבד',
          'דלקת בכליות',
          'אפשרות פתיחת הסתימות'
        ],
        answer: 3,
        explain: 'צנתור הלב מאפשר להחליט על אפשרות פתיחת הסתימות (revascularization).',
        src: ['hemodynamics-tests:p43']
      },
      {
        q: 'אילו שתי שיטות לפתיחת סתימות בעורקים הכליליים נלמדות בקורס?',
        options: [
          'Heparin ו-Aspirin',
          'Oxygen ו-Nitroglycerin',
          'PTCA / PCI ו-CABG',
          'Morphine ו-Nitroglycerin'
        ],
        answer: 2,
        explain: 'PTCA / PCI (צנתור עם בלון וסטנט) ו-CABG (ניתוח עוקף) הן שיטות לפתיחת סתימות בעורקים הכליליים. שאר התרופות אינן שיטות של פתיחת סתימות.',
        src: ['cad6-coronary:p48']
      },
      {
        q: 'מהו ההבדל העיקרי בין PCI ל-CABG?',
        options: [
          'PCI בניתוח פתוח, CABG בצנתור',
          'PCI בצנתור עם בלון וסטנט, CABG בניתוח עם שתל ורידי',
          'שניהם כוללים הרדמה כללית בלבד',
          'שניהם כוללים טיפול תרופתי בלבד'
        ],
        answer: 1,
        explain: 'PCI הוא צנתור עם בלון והשתלת סטנט, ו-CABG הוא ניתוח שבו נתפר שתל ורידי לעקיפת החסימה.',
        src: ['cad6-coronary:p48', 'cad6-coronary:p49']
      }
    ]
  },
  {
    id: 'lifestyle-modification',
    nameHe: 'שינוי אורח חיים (גורמי סיכון)',
    nameEn: 'Lifestyle modification (risk factors: HTN, dyslipidemia, diabetes)',
    aka: ['גורמי סיכון', 'אורח חיים', 'Risk factors'],
    category: 'supportive',
    summary: 'שינוי אורח חיים הוא חלק מהמניעה והטיפול בגורמי הסיכון למחלת הלב הכלילית (CAD): יתר לחץ דם, שומנים בדם (Dyslipidemia), סוכרת ועישון. לכל גורם סיכון מופיעה דרך מניעה מתאימה.',
    sections: [
      {
        kind: 'definition',
        title: 'גורמי סיכון למחלת לב כלילית',
        items: [
          { t: 'גורמי סיכון שאינם ניתנים לתיקון: גברים מעל גיל 45 (ממוצע MI ראשון בגיל 65) ונשים מעל גיל 55 (ממוצע MI ראשון בגיל 72).', src: ['cad6-coronary:p14'] },
          { t: 'היסטוריה משפחתית – גם היא גורם סיכון שאינו ניתן לתיקון.', src: ['cad6-coronary:p14'] },
          { t: 'גורמי סיכון שניתן לתקן: peripheral arterial disease, abdominal aortic aneurysm, carotid artery disease ו-Metabolic Syndrome.', src: ['cad6-coronary:p14'] }
        ]
      },
      {
        kind: 'definition',
        title: 'Metabolic Syndrome – 3 מתוך הבאים',
        items: [
          { t: 'סוכר בדם בצום מעל 100 mg% (Insulin resistance).', src: ['cad6-coronary:p15'] },
          { t: 'השמנה מרכזית: מעל 102 ס"מ אצל גברים ומעל 88 ס"מ אצל נשים.', src: ['cad6-coronary:p15'] },
          { t: 'Dyslipidemia: HDL פחות מ-40, Triglycerides מעל 150, או לקיחת תרופות להורדה.', src: ['cad6-coronary:p15'] },
          { t: 'לחץ דם מעל 130/85 קבוע, או לקיחת תרופות.', src: ['cad6-coronary:p15'] }
        ]
      },
      {
        kind: 'types',
        title: 'מניעה לפי גורם סיכון',
        items: [
          { t: '**Smoking** – הפסקת עישון (Don’t smoke).', src: ['cad6-coronary:p14'] },
          { t: '**Hypertension** – בדיקות תקופתיות ושליטה בלחץ הדם (Regular check-up and control of blood pressure).', src: ['cad6-coronary:p14'] },
          { t: '**High Cholesterol** – הימנעות ממאכלים שומניים, פעילות גופנית מוגברת ותרופות להורדת כולסטרול (Avoid fatty food, more exercise and cholesterol lowering drugs).', src: ['cad6-coronary:p14'] },
          { t: '**Diabetes Mellitus** – טיפול בסוכרת (Treatment of diabetes mellitus).', src: ['cad6-coronary:p14'] },
          { t: '**Obesity** – הימנעות מאכילת יתר ושמירה על משקל תקין (Avoid overeating, keep healthy weight).', src: ['cad6-coronary:p14'] },
          { t: '**Lack of exercise** – יותר פעילות גופנית (More exercise).', src: ['cad6-coronary:p14'] },
          { t: '**Stress** – הרפיה (Relaxation).', src: ['cad6-coronary:p14'] }
        ]
      },
      {
        kind: 'definition',
        title: 'עישון – השפעה על כלי הדם',
        items: [
          { t: 'חומצה ניקוטינית בסיגריות מעלה לחץ דם ודופק, מכווצת כלי דם, פוגעת באנדותל ומעלה את הסיכון להיווצרות קרישים.', src: ['cad6-coronary:p16'] },
          { t: 'עשן מסיגריות מעלה רמות CO₂ ומוריד ריווי חמצן בדם.', src: ['cad6-coronary:p16'] }
        ]
      },
      {
        kind: 'definition',
        title: 'יתר לחץ דם (Hypertension) – אבחון וערכים',
        items: [
          { t: 'לחץ גבוה מתמיד על דפנות כלי הדם גורם לדלקת ב-Intima, שהיא פגיעה מכאנית.', src: ['cad6-coronary:p17'] },
          { t: 'האבחנה נקבעת לפי לחץ דם גבוה בשלוש מדידות אקראיות בהפרש של שבוע.', src: ['cad6-coronary:p17'] },
          { t: 'סוגים של יתר לחץ דם: ראשוני, משני, White coat Hypertension (פחד מרופאים) ו-Malignant.', src: ['cad6-coronary:p17'] },
          { t: 'לחץ דם תקין עד 120/80.', src: ['cad6-coronary:p17'] },
          { t: 'High Normal less 130-80.', src: ['cad6-coronary:p17'] },
          { t: 'High BP stage 1 less 140-90.', src: ['cad6-coronary:p17'] },
          { t: 'High BP stage 2 more 140-90.', src: ['cad6-coronary:p17'] },
          { t: 'Hypertensive crisis higher than 180/120.', src: ['cad6-coronary:p17'] },
          { t: 'כדי להעריך יעילות הטיפול, יש למדוד באותה שעה, באותה תנוחה ובאותו מצב גופני.', src: ['cad6-coronary:p17'] }
        ]
      },
      {
        kind: 'complications',
        title: 'יתר לחץ דם – סיבוכים',
        items: [
          { t: 'אוטם שריר הלב, אי ספיקת לב.', src: ['cad6-coronary:p18'] },
          { t: 'שבץ מוחי.', src: ['cad6-coronary:p18'] },
          { t: 'אי ספיקת כליות כרונית.', src: ['cad6-coronary:p18'] },
          { t: 'פגיעה בראייה – כלי דם (Retinopathy).', src: ['cad6-coronary:p18'] },
          { t: 'פגיעה בכלי הדם הפריפריים.', src: ['cad6-coronary:p18'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'יתר לחץ דם – טיפול',
        items: [
          { t: 'תרופות: חוסמי ACE, חוסמי אנגיוטנסין II, חוסמי קולטנים מסוג ביתא ומסוג אלפא, תעלות סידן, Diuretics ותרופות הרגעה.', src: ['cad6-coronary:p18'] },
          { t: 'שינוי באורח החיים: הפסקת עישון, משקל תקין, פחות נתרן ויותר סיבים בתזונה.', src: ['cad6-coronary:p18'] },
          { t: 'שינוי באורח החיים: הימנעות מאלכוהול, הגברת פעילות גופנית והימנעות ממתח וסטרס.', src: ['cad6-coronary:p18'] }
        ]
      },
      {
        kind: 'definition',
        title: 'שומנים בדם (Dyslipidemia) – ערכים',
        items: [
          { t: 'Total Cholesterol – עד 200 mg/dL.', src: ['cad6-coronary:p19'] },
          { t: 'LDL Cholesterol – מתחת ל-100 mg/dL: אופטימלי; 100–129 mg/dL: כמעט אופטימלי.', src: ['cad6-coronary:p19'] },
          { t: 'HDL Cholesterol – מעל 40 mg/dL בגברים; מעל 50 mg/dL בנשים.', src: ['cad6-coronary:p19'] },
          { t: 'Triglycerides – עד 150 mg/dL.', src: ['cad6-coronary:p19'] },
          { t: 'ב-Hypercholesterolemia משפחתית יש עלייה ב-LDL.', src: ['cad6-coronary:p19'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'שומנים בדם – טיפול',
        items: [
          { t: 'תזונה עם כמות גדולה של סיבים נמסים וכמות קטנה של שומן רווי.', src: ['cad6-coronary:p19'] },
          { t: 'למנוע ממתקים ושתיית אלכוהול.', src: ['cad6-coronary:p19'] },
          { t: 'הפנייה לדיאטנית.', src: ['cad6-coronary:p19'] },
          { t: 'הגבלת כמות הכולסטרול באוכל ל-200 מ"ג ביום.', src: ['cad6-coronary:p19'] },
          { t: 'פעילות גופנית ותרופות.', src: ['cad6-coronary:p19'] }
        ]
      },
      {
        kind: 'definition',
        title: 'סוכרת (Diabetes) – השפעה על כלי הדם',
        items: [
          { t: 'סוכר גבוה גורם לפגיעה באינטימה, ומכאן לצבירת טסיות, לשינוי בתפקוד תאי הדם האדומים ולדלקת, ולהתפתחות מהירה של טרשת עורקים.', src: ['cad6-coronary:p20'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'המלצות למטופל עם סוכרת',
        items: [
          { t: 'המלצות: Aspirin, ויטמינים נוגדי חמצון, דיאטה מתאימה ופעילות גופנית.', src: ['cad6-coronary:p20'] },
          { t: 'נטילת קפאין מעלה ב-30% את תפקוד האנדותל ומפחיתה ב-40% את מדד הדלקת (CRP).', src: ['cad6-coronary:p20'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: טווחי ערכי השומנים מופיעים בשני פרקי הקורס בערכים שונים. ערך הכולסטרול הכללי (עד 200) זהה בשניהם.', src: ['cad6-coronary:p19', 'hemodynamics-tests:p22'] },
          { t: 'לפי מחלות לב כליליות: LDL מתחת ל-100 (אופטימלי) ו-100–129 (כמעט אופטימלי), HDL מעל 40 (גברים) ומעל 50 (נשים), Triglycerides עד 150.', src: ['cad6-coronary:p19'] },
          { t: 'לפי המודינמיקה ובדיקות האבחון: LDL מתחת ל-130, HDL מעל 45 (גברים) ומעל 55 (נשים), Triglycerides 40–160 (גברים) ו-35–135 (נשים).', src: ['hemodynamics-tests:p22'] },
          { t: 'שימי לב: טווחי לחץ הדם חופפים – הערך 140-90 מופיע גם בשלב 1 וגם בשלב 2 של High BP.', src: ['cad6-coronary:p17'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: עישון, יתר לחץ דם, כולסטרול גבוה וסוכרת הם גורמי סיכון מרכזיים בחומר.', src: ['cad6-coronary:p16', 'cad6-coronary:p17', 'cad6-coronary:p19', 'cad6-coronary:p20'] }
    ],
    related: {
      conditions: ['hypertension', 'dyslipidemia', 'diabetes', 'smoking', 'metabolic-syndrome', 'cad', 'atherosclerosis', 'mi', 'stroke', 'renal-failure', 'heart-failure', 'hypertensive-crisis'],
      treatments: ['cardiac-rehabilitation', 'lifestyle-education-acs', 'nursing-care-acs', 'nursing-problems-teaching'],
      medications: ['aspirin', 'nsaids', 'statins', 'ace-inhibitors', 'beta-blockers', 'calcium-channel-blockers', 'diuretics'],
      tests: ['lipid-profile', 'blood-pressure-measurement', 'fasting-glucose']
    },
    quiz: [
      {
        q: 'מה ההמלצה הבסיסית לגבי עישון כגורם סיכון למחלת לב כלילית?',
        options: [
          'עישון רק בשעות הערב',
          'הפחתה ל-5 סיגריות ביום',
          'הפסקת עישון',
          'החלפה לעישון נרגילה'
        ],
        answer: 2,
        explain: 'ההמלצה היא הפסקת עישון. עשן סיגריות מעלה רמות CO₂ ומוריד את ריווי החמצן בדם.',
        src: ['cad6-coronary:p14', 'cad6-coronary:p16']
      },
      {
        q: 'מהו ערך הכולסטרול הכללי (Total Cholesterol) הרצוי לפי הקורס?',
        options: [
          'מתחת ל-100 mg/dL',
          'מעל 40 mg/dL',
          'עד 200 mg/dL',
          'עד 150 mg/dL'
        ],
        answer: 2,
        explain: 'Total Cholesterol רצוי עד 200 mg/dL. הערכים האחרים שנלמדו מתייחסים ל-LDL, ל-HDL ולטריגליצרידים.',
        src: ['cad6-coronary:p19']
      },
      {
        q: 'מהי ההגבלה המומלצת על כמות הכולסטרול באוכל ביום?',
        options: [
          '100 מ"ג ביום',
          '500 מ"ג ביום',
          '50 מ"ג ביום',
          '200 מ"ג ביום'
        ],
        answer: 3,
        explain: 'מומלץ להגביל את כמות הכולסטרול באוכל ל-200 מ"ג ביום.',
        src: ['cad6-coronary:p19']
      },
      {
        q: 'איזה שינוי מומלץ לגבי גורם הסיכון של חוסר פעילות גופנית?',
        options: [
          'הימנעות מפעילות לחלוטין',
          'יותר פעילות גופנית',
          'פעילות רק בחופשות',
          'הפסקת כל תנועה למשך שבוע'
        ],
        answer: 1,
        explain: 'לגורם הסיכון Lack of exercise ממליצים על יותר פעילות גופנית.',
        src: ['cad6-coronary:p14']
      },
      {
        q: 'לאבחנת Metabolic Syndrome, כמה מתוך ארבעת הקריטריונים צריכים להתקיים?',
        options: [
          '1 מתוך הארבעה',
          '2 מתוך הארבעה',
          '3 מתוך הארבעה',
          'כל ארבעת הקריטריונים'
        ],
        answer: 2,
        explain: 'לאבחנת Metabolic Syndrome נדרשים 3 מתוך ארבעת הקריטריונים: סוכר בדם בצום, השמנה מרכזית, Dyslipidemia ולחץ דם.',
        src: ['cad6-coronary:p15']
      }
    ]
  },
  {
    id: 'oxygen-therapy',
    nameHe: 'טיפול בחמצן',
    nameEn: 'Oxygen therapy',
    aka: ['O2', 'חמצן', 'hypoxemia'],
    category: 'supportive',
    summary: 'מתן חמצן נעשה בטיפול בתסמונת כלילית חריפה (ACS) ובכאב אנגינה. מטרתו להגדיל את כמות החמצן שמגיעה לשריר הלב. נותנים חמצן כאשר יש hypoxemia.',
    sections: [
      {
        kind: 'definition',
        title: 'מטרה',
        items: [
          { t: 'להגדיל את כמות החמצן שמגיעה לשריר הלב.', src: ['cad6-coronary:p35'] },
          { t: 'יעד הסטורציה: שמירה על סטורציה מעל 90%.', src: ['cad6-coronary:p33'] }
        ]
      },
      {
        kind: 'indications',
        title: 'מתי נותנים חמצן',
        items: [
          { t: 'כאשר יש hypoxemia.', src: ['cad6-coronary:p35'] },
          { t: 'אנגינה: הכאב מוקל במנוחה, במתן nitrate או בטיפול בחמצן.', src: ['cad6-coronary:p57'] }
        ]
      },
      {
        kind: 'contraindications',
        title: 'מתי לא נותנים',
        items: [
          { t: 'אם אין hypoxemia – רצוי לא לתת חמצן.', src: ['cad6-coronary:p35'] },
          { t: 'הסיבה: חמצן מעלה את ה-afterload ומוריד את הספקת הדם ללב.', src: ['cad6-coronary:p35'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'מתן החמצן',
        items: [
          { t: 'קצב זרימה: 2-4 ליטר לדקה.', src: ['cad6-coronary:p35'] },
          { t: 'בטיפול הסיעודי במטופל עם ACS ניתן חמצן בקצב של 2 l/min דרך משקפיים.', src: ['cad6-coronary:p47'] }
        ]
      },
      {
        kind: 'nursing-during',
        title: 'מעקב יעילות',
        items: [
          { t: 'מעקב אחר יעילות החמצן: קצב נשימות, צבע עור וריריות ו-SPO2.', src: ['cad6-coronary:p35'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: חמצן ניתן רק אם יש צורך, כאשר הסטורציה מתחת ל-90.', src: ['cad6-coronary:p33', 'cad6-coronary:p34', 'cad6-coronary:p47'] }
    ],
    related: {
      conditions: ['acs', 'mi', 'angina', 'cad', 'stemi', 'ischemia'],
      treatments: ['acs-immediate-care', 'nursing-care-acs', 'cardioversion'],
      medications: ['nitroglycerin', 'nitrates', 'morphine'],
      tests: ['vital-signs', 'oxygen-supply-demand', 'afterload']
    },
    quiz: [
      {
        q: 'מתי נותנים חמצן למטופל עם ACS?',
        options: [
          'לכל מטופל באופן שגרתי',
          'רק כאשר יש hypoxemia',
          'רק לאחר 6 שעות מתחילת הכאב',
          'רק כאשר לחץ הדם גבוה'
        ],
        answer: 1,
        explain: 'אם אין hypoxemia, רצוי לא לתת חמצן, כי חמצן שאינו נחוץ מעלה את ה-afterload ומוריד את הספקת הדם ללב.',
        src: ['cad6-coronary:p35']
      },
      {
        q: 'מה טווח קצב הזרימה של החמצן המקובל בטיפול?',
        options: [
          '10-15 ליטר לדקה',
          '0.5-1 ליטר לדקה',
          '8-10 ליטר לדקה',
          '2-4 ליטר לדקה'
        ],
        answer: 3,
        explain: 'קצב הזרימה המקובל הוא 2-4 ליטר לדקה.',
        src: ['cad6-coronary:p35']
      },
      {
        q: 'מה הסיבה לכך שאין לתת חמצן למטופל ללא hypoxemia?',
        options: [
          'מעלה את קצב הלב ומאיץ את הטרשת',
          'מדלל את הדם',
          'מעלה afterload ומוריד הספקת דם ללב',
          'מפחית את ריווי החמצן בדם'
        ],
        answer: 2,
        explain: 'חמצן שאינו נחוץ מעלה את ה-afterload ומוריד את הספקת הדם ללב.',
        src: ['cad6-coronary:p35']
      },
      {
        q: 'אילו סימנים משמשים למעקב אחרי יעילות טיפול בחמצן?',
        options: [
          'משקל, גובה ומדידת היקף בטן',
          'רמת סוכר ולחץ דם',
          'קצב נשימות, צבע עור וריריות ו-SPO2',
          'גודל הלב בצילום'
        ],
        answer: 2,
        explain: 'למעקב אחרי יעילות החמצן בודקים קצב נשימות, צבע עור וריריות ו-SPO2.',
        src: ['cad6-coronary:p35']
      }
    ]
  },
  {
    id: 'cardiac-rehabilitation',
    nameHe: 'שיקום לב',
    nameEn: 'Cardiac rehabilitation',
    aka: ['שיקום'],
    category: 'supportive',
    summary: 'שיקום לאחר אירוע כלילי חריף (MI / ACS). השיקום מתחיל בבית החולים, נמשך בפגישות עם צוות רב-מקצועי ועובר לשלב תחזוקה. בכל התקופות האחות מדריכה את המטופל על אורח חיים בריא.',
    sections: [
      {
        kind: 'types',
        title: 'שלושה שלבים',
        items: [
          { t: 'שלב 1 – בבית החולים, מיד בסיום השלב החריף: הדרכות על טיפול עצמי, מניעת סיבוכים וזיהוי סימנים.', src: ['cad6-coronary:p51'] },
          { t: 'שלב 2 – 4-6 שבועות עד 6 חודשים: השתתפות בפגישות עם רופאים, דיאטניות, פיזיותרפיסטים ואחיות, ושיפור הדרגתי של היכולות הפיזיות.', src: ['cad6-coronary:p51'] },
          { t: 'שלב 3 – מעבר מתקדם ל"תחזוקה" של מערכת הלב וכלי הדם, ושמירה על ההישגים משלב 2.', src: ['cad6-coronary:p52'] }
        ]
      },
      {
        kind: 'definition',
        title: 'חשוב בשלב 2',
        items: [
          { t: 'בשלב 2 חשוב מעקב קפדני ויכולת התמודדות עם המחלה.', src: ['cad6-coronary:p51'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'הדרכה במהלך השיקום',
        items: [
          { t: 'במשך כל התקופות האחות מדריכה את המטופל על אורח חיים בריא.', src: ['cad6-coronary:p52'] },
          { t: 'נושאי ההדרכה על אורח חיים: הפסקת עישון, תזונה, טיפול תרופתי, פעילות גופנית מדורגת, מעקב לחץ דם וסוכר.', src: ['cad6-coronary:p53', 'cad6-coronary:p54'] }
        ]
      },
      {
        kind: 'notes',
        title: 'קשר לבדיקת מאמץ',
        items: [
          { t: 'מטרות בדיקת מאמץ כוללות: קביעת מטרות ותכנון שיקום לבבי או פעילות פיזית אחרת.', src: ['hemodynamics-tests:p24'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: שלב 2 של השיקום נקרא גם "שיקום לב".', src: ['cad6-coronary:p51'] }
    ],
    related: {
      conditions: ['mi', 'acs', 'stemi', 'nstemi', 'cad', 'heart-failure'],
      treatments: ['lifestyle-modification', 'lifestyle-education-acs', 'nursing-care-acs', 'acs-immediate-care', 'nursing-problems-teaching'],
      medications: ['nsaids'],
      tests: ['exercise-stress-test']
    },
    quiz: [
      {
        q: 'באיזה שלב של השיקום ניתנות ההדרכות הראשונות על טיפול עצמי ומניעת סיבוכים?',
        options: [
          'שנה לאחר האירוע',
          'רק בשלב התחזוקה',
          'בבית החולים, מיד בסיום השלב החריף',
          'רק לאחר 6 חודשים'
        ],
        answer: 2,
        explain: 'בשלב הראשון, בבית החולים מיד בסיום השלב החריף, ניתנות הדרכות על טיפול עצמי, מניעת סיבוכים וזיהוי סימנים.',
        src: ['cad6-coronary:p51']
      },
      {
        q: 'כמה זמן נמשך השלב השני של השיקום, שבו מתקיימות פגישות עם צוות מקצועי?',
        options: [
          '1-2 ימים',
          '4-6 שבועות עד 6 חודשים',
          'שנה בלבד',
          '6 חודשים עד 2 שנים'
        ],
        answer: 1,
        explain: 'השלב השני נמשך 4-6 שבועות עד 6 חודשים, ובו משתתפים בפגישות.',
        src: ['cad6-coronary:p51']
      },
      {
        q: 'מי משתתף בפגישות השיקום לאחר אירוע לבבי?',
        options: [
          'רק מורה לפעילות גופנית',
          'רק רופא משפחה',
          'רופאים, דיאטניות, פיזיותרפיסטים, אחיות',
          'רק מטפל נפשי'
        ],
        answer: 2,
        explain: 'בפגישות השיקום משתתפים רופאים, דיאטניות, פיזיותרפיסטים ואחיות.',
        src: ['cad6-coronary:p51']
      }
    ]
  }
);
