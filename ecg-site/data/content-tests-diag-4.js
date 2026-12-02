window.CONTENT = window.CONTENT || {};
(CONTENT.tests = CONTENT.tests || []).push(
  {
    id: 'homocysteine',
    nameHe: 'הומוציסטאין',
    nameEn: 'Homocysteine',
    aka: ['Homocysteine', 'הומוציסטאין'],
    category: 'lab',
    summary: 'Homocysteine הוא חומצת אמינו שיכולה לפגוע ב-Endotel של עורקים ולסייע בהיווצרות קרישי דם. רמתו עולה בגיל, בגנטיקה ובתזונה דלת ויטמינים B, וערך התקין שלה הוא עד 12 mcmol/L.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Homocysteine היא חומצת אמינו שיכולה לפגוע ב-Endotel של עורקים ולסייע בהיווצרות קרישי דם.', src: ['hemodynamics-tests:p70'] },
        { t: 'Homocysteine נכללת ברשימת בדיקות הכימיה, ההמטולוגיה ותפקודי הקרישה בשיטות האבחון (מעבדה).', src: ['hemodynamics-tests:p22'] }
      ] },
      { kind: 'normal-values', title: 'ערך תקין', items: [
        { t: 'תקין עד **12 mcmol/L**.', src: ['hemodynamics-tests:p70'] }
      ] },
      { kind: 'findings', title: 'גורמים לעלייה ברמתו', items: [
        { t: 'גיל, גנטיקה ותזונה דלת ויטמינים B (B12, B9, B6).', src: ['hemodynamics-tests:p70', 'hemodynamics-tests:p23'] }
      ] }
    ],
    teacherNotes: [],
    related: { conditions: ['atherosclerosis', 'cad'], treatments: [], medications: [], tests: ['lipid-profile', 'crp', 'bnp', 'ck-mb', 'laboratory-tests'] },
    quiz: [
      {
        q: 'מה עשוי הומוציסטאין (Homocysteine) לעשות בכלי הדם?',
        options: ['מוריד את רמת ה-HDL בדם', 'מדד לתפקוד הכליות', 'סמן לנזק לשריר הלב', 'פוגע ב-Endotel של עורקים ומסייע בהיווצרות קרישי דם'],
        answer: 3,
        explain: 'הומוציסטאין, חומצת אמינו, יכול לפגוע ב-Endotel של עורקים ולסייע בהיווצרות קרישי דם.',
        src: ['hemodynamics-tests:p70']
      },
      {
        q: 'מהו הערך התקין של הומוציסטאין?',
        options: ['עד 200 mg/dL', 'עד 12 mcmol/L', 'מעל 45 mg/dL', 'עד 0.03 ng/ml'],
        answer: 1,
        explain: 'הערך התקין של הומוציסטאין הוא עד 12 mcmol/L.',
        src: ['hemodynamics-tests:p70']
      },
      {
        q: 'אילו ויטמינים קשורים להומוציסטאין?',
        options: ['A, D, E, K', 'C ו-D', 'B1 ו-B2', 'B12, B9, B6'],
        answer: 3,
        explain: 'הוויטמינים B12, B9 ו-B6 קשורים להומוציסטאין. תזונה דלת ויטמינים B היא אחד הגורמים לעלייה ברמתו.',
        src: ['hemodynamics-tests:p23', 'hemodynamics-tests:p70']
      }
    ]
  },
  {
    id: 'lipid-profile',
    nameHe: 'שומנים בדם (כולסטרול, LDL, HDL, טריגליצרידים)',
    nameEn: 'Lipid profile',
    aka: ['כולסטרול', 'LDL', 'HDL', 'טריגליצרידים', 'Cholesterol', 'Triglycerides', 'lipoproteins'],
    category: 'lab',
    summary: 'בדיקת שומנים בדם כוללת Cholesterol, LDL, HDL ו-Triglycerides. בחומר מופיעים שני סטים של ערכי ייחוס שאינם זהים (ראו הערה).',
    sections: [
      { kind: 'definition', title: 'מהי?', items: [
        { t: 'בדיקת Cholesterol, triglycerides ו-lipoproteins נכללת בשיטות האבחון (מעבדה), בקבוצת הכימיה, ההמטולוגיה ותפקודי הקרישה.', src: ['hemodynamics-tests:p22'] }
      ] },
      { kind: 'normal-values', title: 'ערכי ייחוס', items: [
        { t: '**Cholesterol:** פחות מ-200 mg/dL.', src: ['hemodynamics-tests:p22'] },
        { t: '**LDL:** פחות מ-130 mg/dL.', src: ['hemodynamics-tests:p22'] },
        { t: '**HDL:** גברים – מעל 45 mg/dL; נשים – מעל 55 mg/dL.', src: ['hemodynamics-tests:p22'] },
        { t: '**Triglycerides:** גברים 40–160 mg/dL; נשים 35–135 mg/dL.', src: ['hemodynamics-tests:p22'] }
      ] },
      { kind: 'normal-values', title: 'ערכי ייחוס נוספים (גורמי סיכון)', items: [
        { t: '**Total Cholesterol:** עד 200 mg/dL.', src: ['cad6-coronary:p19'] },
        { t: '**LDL Cholesterol:** מתחת ל-100 mg/dL – אופטימלי; 100–129 mg/dL – כמעט אופטימלי.', src: ['cad6-coronary:p19'] },
        { t: '**HDL Cholesterol:** מעל 40 mg/dL בגברים; מעל 50 mg/dL בנשים.', src: ['cad6-coronary:p19'] },
        { t: '**Triglycerides:** עד 150 mg/dL.', src: ['cad6-coronary:p19'] }
      ] },
      { kind: 'findings', title: 'Metabolic Syndrome – קריטריונים', items: [
        { t: 'לאבחון Metabolic Syndrome נדרשים **3** מתוך ארבעת הקריטריונים הבאים:', src: ['cad6-coronary:p15'] },
        { t: 'סוכר בדם בצום מעל 100 mg% (Insulin resistance).', src: ['cad6-coronary:p15'] },
        { t: 'השמנה מרכזית: מעל 102 ס"מ בגברים ומעל 88 ס"מ בנשים.', src: ['cad6-coronary:p15'] },
        { t: 'Dyslipidemia: HDL פחות מ-40, Triglycerides מעל 150, או נטילת תרופות להורדה.', src: ['cad6-coronary:p15'] },
        { t: 'ל.ד. מעל 130/85 קבוע, או נטילת תרופות.', src: ['cad6-coronary:p15'] }
      ] },
      { kind: 'notes', title: 'טיפול (Dyslipidemia)', items: [
        { t: 'תזונה עם כמות גדולה של סיבים נמסים וכמות קטנה של שומן רווי.', src: ['cad6-coronary:p19'] },
        { t: 'מניעת ממתקים ושתיית אלכוהול, והפנייה לדיאטנית.', src: ['cad6-coronary:p19'] },
        { t: 'הגבלת כמות הכולסטרול באוכל ל-200 מ"ג ביום.', src: ['cad6-coronary:p19'] },
        { t: 'הטיפול כולל גם פעילות גופנית ותרופות.', src: ['cad6-coronary:p19'] },
        { t: 'ב-Hypercholesterolemia משפחתית יש עלייה ב-LDL.', src: ['cad6-coronary:p19'] },
        { t: 'שימי לב: ערכי הייחוס בחומר שונים זה מזה. LDL מתחת ל-130 ו-HDL מעל 45/55 לעומת LDL מתחת ל-100 (אופטימלי) ו-HDL מעל 40/50; ובטריגליצרידים 40–160 / 35–135 לעומת עד 150.', src: ['hemodynamics-tests:p22', 'cad6-coronary:p19'] }
      ] }
    ],
    teacherNotes: [
      { t: 'LDL נחשב "רע", ואילו HDL נחשב "טוב".', src: ['hemodynamics-tests:p22'] }
    ],
    related: { conditions: ['dyslipidemia', 'metabolic-syndrome', 'cad'], treatments: ['lifestyle-modification'], medications: ['statins'], tests: ['homocysteine', 'crp', 'bnp', 'ck-mb', 'laboratory-tests', 'fasting-glucose'] },
    quiz: [
      {
        q: 'איזה סוג כולסטרול נחשב ל"רע"?',
        options: ['HDL', 'Triglycerides', 'LDL', 'Homocysteine'],
        answer: 2,
        explain: 'LDL נחשב לכולסטרול "רע", ואילו HDL נחשב ל"טוב".',
        src: ['hemodynamics-tests:p22']
      },
      {
        q: 'מהו ערך ה-HDL הרצוי בנשים?',
        options: ['מעל 45 mg/dL', 'מעל 55 mg/dL', 'מתחת ל-130 mg/dL', 'מעל 40 mg/dL'],
        answer: 1,
        explain: 'HDL רצוי בנשים הוא מעל 55 mg/dL, ובגברים מעל 45 mg/dL.',
        src: ['hemodynamics-tests:p22']
      },
      {
        q: 'מהו טווח ה-LDL האופטימלי?',
        options: ['מתחת ל-130 mg/dL', 'מתחת ל-200 mg/dL', 'מתחת ל-100 mg/dL', 'מעל 40 mg/dL'],
        answer: 2,
        explain: 'LDL מתחת ל-100 mg/dL נחשב אופטימלי, ו-100–129 mg/dL נחשב כמעט אופטימלי.',
        src: ['cad6-coronary:p19']
      },
      {
        q: 'מהו הערך התקין של Cholesterol הכללי?',
        options: ['מעל 200 mg/dL', 'מתחת ל-130 mg/dL', 'מתחת ל-200 mg/dL', 'מתחת ל-100 mg/dL'],
        answer: 2,
        explain: 'ערך Cholesterol הכללי התקין הוא מתחת ל-200 mg/dL.',
        src: ['hemodynamics-tests:p22', 'cad6-coronary:p19']
      },
      {
        q: 'מהי ההגבלה היומית על כמות הכולסטרול באוכל?',
        options: ['100 מ"ג ביום', '130 מ"ג ביום', '500 מ"ג ביום', '200 מ"ג ביום'],
        answer: 3,
        explain: 'מגבילים את כמות הכולסטרול באוכל ל-200 מ"ג ביום.',
        src: ['cad6-coronary:p19']
      }
    ]
  },
  {
    id: 'myoglobin',
    nameHe: 'מיוגלובין',
    nameEn: 'Myoglobin',
    aka: ['Myoglobin', 'מיוגלובין'],
    category: 'lab',
    summary: 'Myoglobin הוא חלבון שמופיע ברשימת סמני הלב (Biomarkers) לאבחון ACS, והוא עולה מהר לאחר תחילת AMI.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Myoglobin הוא אחד מסמני הלב (Biomarkers) לאבחון ACS, לצד Troponin ו-Creatine Kinase (CK) MB.', src: ['cad6-coronary:p22'] },
        { t: 'Myoglobin מופיע בקבוצת החלבונים של אנזימי הלב, לצד Troponin T.', src: ['hemodynamics-tests:p22'] }
      ] },
      { kind: 'findings', title: 'שינויים לאחר תחילת AMI', items: [
        { t: 'Myoglobin ו-MB isoforms עולים מהר מאוד לאחר תחילת ה-AMI; השיא מוקדם מאוד, בתוך היום הראשון, והירידה מהירה.', src: ['cad6-coronary:p22'] },
        { t: 'בסביבות היום השני הערך מתקרב לטווח הייחוס (Reference interval).', src: ['cad6-coronary:p22'] }
      ] },
      { kind: 'notes', title: 'מעמד הבדיקה', items: [
        { t: 'מיוגלובין ו-CK כבר לא מומלצים לבדיקה היום.', src: ['hemodynamics-tests:p22'] }
      ] }
    ],
    teacherNotes: [],
    related: { conditions: ['mi', 'acs', 'stemi', 'nstemi'], treatments: [], medications: [], tests: ['troponin', 'ck-mb', 'ecg', 'laboratory-tests'] },
    quiz: [
      {
        q: 'איזה מהבאים הוא סמן לב (Biomarker) הנמדד לאבחון ACS?',
        options: ['LDL', 'Myoglobin', 'Homocysteine', 'Cholesterol'],
        answer: 1,
        explain: 'Myoglobin הוא סמן לב הנמדד לאבחון ACS, לצד Troponin ו-CK-MB.',
        src: ['cad6-coronary:p22']
      },
      {
        q: 'לאחר תחילת אוטם שריר הלב (AMI), מתי בערך מגיע Myoglobin לשיא?',
        options: ['כשבועיים לאחר האירוע', 'בתוך היום הראשון', 'כ-10 ימים לאחר האירוע', 'בחודש הראשון לאחר האירוע'],
        answer: 1,
        explain: 'Myoglobin עולה מהר מאוד לאחר תחילת AMI, מגיע לשיא בתוך היום הראשון וחוזר במהירות לטווח הייחוס.',
        src: ['cad6-coronary:p22']
      }
    ]
  },
  {
    id: 'troponin',
    nameHe: 'טרופונין T ו-I',
    nameEn: 'Troponin T and Troponin I',
    aka: ['Troponin', 'טרופונין', 'cTnT', 'cTnI'],
    category: 'lab',
    summary: 'Troponin T ו-I הם סמני לב (Biomarkers) לאבחון ACS. רמה מאוד גבוהה של טרופונין מעידה על MI.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Troponin הוא חלבון – סמן לב (Biomarker) בשיטות האבחון ל-ACS, לצד Creatine Kinase (CK) MB ו-Myoglobin.', src: ['cad6-coronary:p22'] },
        { t: 'Troponin T מופיע בקבוצת החלבונים של אנזימי הלב, לצד Myoglobin.', src: ['hemodynamics-tests:p22'] }
      ] },
      { kind: 'purpose', title: 'שימוש באבחון', items: [
        { t: 'אבחון ACS כולל סימנים וסימפטומים של AP, חרדה, עור חיוור קר ולח, Tachypnea ו-Tachycardia.', src: ['cad6-coronary:p22'] },
        { t: 'האבחון כולל גם אק"ג 12 חיבורים, בדיקות דם לביומרקרים ואקו לב.', src: ['cad6-coronary:p22'] }
      ] },
      { kind: 'normal-values', title: 'ערכי ייחוס', items: [
        { t: '**Troponin T:** פחות מ-0.1.', src: ['hemodynamics-tests:p22'] },
        { t: '**Troponin I:** פחות מ-0.03 ng/ml.', src: ['hemodynamics-tests:p22'] }
      ] },
      { kind: 'findings', title: 'שינויים לאחר תחילת AMI', items: [
        { t: 'cTnI עולה לשיא בסביבות יום 1–2 לאחר תחילת ה-AMI, ונשאר מעל טווח הייחוס גם בסביבות יום 7.', src: ['cad6-coronary:p22'] },
        { t: 'לגבי Troponin מופיע טווח זמנים: "6/8 שעות – שבועיים".', src: ['cad6-coronary:p22'] }
      ] },
      { kind: 'notes', title: 'יחידות מדידה', items: [
        { t: 'שימי לב: לערך Troponin I מופיעות בחומר שתי יחידות מידה – ng/ml ו-ng/dl – ללא ציון ברור לאיזו מהן הוא מתייחס. כאן מוצג הערך 0.03 ng/ml.', src: ['hemodynamics-tests:p22'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: Troponin הוא הסמן הנפוץ ביותר.', src: ['cad6-coronary:p22'] },
      { t: 'לזכור: רמת טרופונין מאוד גבוהה מעידה על MI.', src: ['cad6-coronary:p22'] }
    ],
    related: { conditions: ['mi', 'acs', 'stemi', 'nstemi'], treatments: [], medications: [], tests: ['myoglobin', 'ck-mb', 'ecg', 'bnp', 'laboratory-tests'] },
    quiz: [
      {
        q: 'טרופונין מאוד גבוה מעיד בעיקר על איזה מצב?',
        options: ['יתר לחץ דם', 'אנמיה', 'דלקת קרום הלב', 'MI'],
        answer: 3,
        explain: 'רמת טרופונין מאוד גבוהה מעידה על MI (אוטם שריר הלב).',
        src: ['cad6-coronary:p22']
      },
      {
        q: 'מהו הערך התקין של Troponin T?',
        options: ['פחות מ-0.03', 'פחות מ-1', 'פחות מ-0.1', 'מעל 0.1'],
        answer: 2,
        explain: 'Troponin T תקין כאשר הערך פחות מ-0.1.',
        src: ['hemodynamics-tests:p22']
      },
      {
        q: 'מהו הערך התקין של Troponin I?',
        options: ['פחות מ-0.1 ng/ml', 'פחות מ-0.03 ng/ml', 'פחות מ-130 mg/dL', 'מעל 0.1 ng/ml'],
        answer: 1,
        explain: 'Troponin I תקין כאשר הערך פחות מ-0.03 ng/ml.',
        src: ['hemodynamics-tests:p22']
      }
    ]
  },
  {
    id: 'renal-function',
    nameHe: 'תפקודי כליות (BUN, קריאטינין)',
    nameEn: 'Renal function tests (BUN, creatinine)',
    aka: ['BUN', 'Creatinine', 'קריאטינין', 'תפקודי כליות'],
    category: 'lab',
    summary: 'בדיקות דם לתפקודי כליות (BUN + Creatinine) מתבצעות לפני צנתור, ומתבצע מעקב אחריהן לאחר הפעולה.',
    sections: [
      { kind: 'preparation', title: 'לפני צנתור', items: [
        { t: 'לפני צנתור נבדקים **תפקודי כליות (BUN + Creatinine)**.', src: ['hemodynamics-tests:p45'] },
        { t: 'לפני צנתור נבדקים גם תפקודי קרישה (PTT, PT, INR), מספר טסיות, HB, HCT ורמות אלקטרוליטים.', src: ['hemodynamics-tests:p45'] }
      ] },
      { kind: 'nursing-after', title: 'טיפול סיעודי אחרי צנתור', items: [
        { t: 'אחרי צנתור מבוצע מעקב אחר בדיקות דם של תפקודי כליות.', src: ['hemodynamics-tests:p54'] },
        { t: 'מתן נוזלים ומעקב מדויק אחר מאזן נוזלים.', src: ['hemodynamics-tests:p54'] }
      ] },
      { kind: 'notes', title: 'הערה', items: [
        { t: 'לא מופיעים בחומר ערכי ייחוס ל-BUN או לקריאטינין.', src: ['hemodynamics-tests:p45', 'hemodynamics-tests:p54'] }
      ] }
    ],
    teacherNotes: [],
    related: { conditions: ['renal-failure'], treatments: ['nursing-before-catheterization', 'nursing-after-catheterization'], medications: ['iodinated-contrast'], tests: ['cardiac-catheterization', 'laboratory-tests', 'inr'] },
    quiz: [
      {
        q: 'אילו בדיקות דם מייצגות תפקודי כליות לפני צנתור לב?',
        options: ['Troponin T ו-I', 'LDL ו-HDL', 'BUN + Creatinine', 'BNP ו-CRP'],
        answer: 2,
        explain: 'לפני צנתור בודקים תפקודי כליות באמצעות BUN ו-Creatinine.',
        src: ['hemodynamics-tests:p45']
      },
      {
        q: 'מה נכלל במעקב הסיעודי אחרי צנתור לב?',
        options: ['בדיקת תפקודי קרישה בלבד ללא מעקב נוסף', 'הגבלה מוחלטת של נוזלים', 'מעקב רק אחרי רמת סוכר', 'מעקב בדיקות דם – תפקודי כליות, מתן נוזלים ומאזן נוזלים מדויק'],
        answer: 3,
        explain: 'אחרי צנתור לב כולל המעקב בדיקות דם לתפקודי כליות, מתן נוזלים ומאזן נוזלים מדויק.',
        src: ['hemodynamics-tests:p54']
      },
      {
        q: 'אילו בדיקות מייצגות תפקודי קרישה שנבדקים לפני צנתור לב?',
        options: ['Troponin T ו-I', 'LDL ו-HDL', 'BNP ו-CRP', 'PTT, PT, INR'],
        answer: 3,
        explain: 'לפני צנתור בודקים גם תפקודי קרישה: PTT, PT ו-INR.',
        src: ['hemodynamics-tests:p45']
      }
    ]
  },
  {
    id: 'chest-pain-assessment',
    nameHe: 'אומדן כאב בחזה (אנמנזה)',
    nameEn: 'Chest pain assessment (history and differential)',
    aka: ['כאב בחזה', 'אנמנזה', 'chest pain', 'Chest discomfort'],
    category: 'other',
    summary: 'אנמנזה מדויקת ואומדן כאב מפורט בחזה כוללים תיאור הכאב, מיקומו, הקרנתו, ציון, גורמים מחמירים ומקלים ומשכו. בהבחנה בין סוגי כאב בחזה מושווים Angina, Myocardial Infarction, Pericarditis ועוד.',
    sections: [
      { kind: 'definition', title: 'אנמנזה מדויקת', items: [
        { t: 'אנמנזה מדויקת כוללת את היסטוריית המחלה, כולל גורמי סיכון ומשפחה.', src: ['cad6-coronary:p8'] }
      ] },
      { kind: 'procedure', title: 'אומדן כאב מפורט', items: [
        { t: 'מבקשים מהמטופל לתאר את הכאב: סוחט, פועם, שורף וכדומה.', src: ['cad6-coronary:p8'] },
        { t: 'שואלים האם המטופל יכול להצביע על נקודה מסוימת בכאב, והאם הכאב מקרין.', src: ['cad6-coronary:p8'] },
        { t: 'שואלים האם הכאב מוכר כבר למטופל.', src: ['cad6-coronary:p8'] },
        { t: 'מבקשים ציון לכאב מ-0 עד 10.', src: ['cad6-coronary:p8'] },
        { t: 'שואלים מה מחמיר את הכאב, מה גורם לו ומה משפר אותו.', src: ['cad6-coronary:p8'] },
        { t: 'שואלים כמה זמן הכאב נמשך והאם יש הפסקות, ותוך כמה זמן אחרי לקיחת תרופה הכאב עובר.', src: ['cad6-coronary:p8'] }
      ] },
      { kind: 'findings', title: 'אומדנים נוספים', items: [
        { t: 'סימנים חיוניים נוספים: דופק, לחץ דם, נשימה ולפי הצורך מדידת חום, וכן עור, הכרה והחזר קפילרי.', src: ['cad6-coronary:p8'] },
        { t: 'בדיקות נוספות: אק"ג 12 חיבורים, בדיקות דם ומבחן מאמץ.', src: ['cad6-coronary:p8'] }
      ] },
      { kind: 'findings', title: 'הבחנה בין סוגי כאב בחזה', items: [
        { t: '**Angina** – התחלה פתאומית, בדרך כלל בתגובה למאמץ, לרגש או לקיצוניות בטמפרטורה.\nאיכות וחומרה: כאב סוחט (Squeezing, viselike pain).\nמיקום והקרנה: בדרך כלל בצד שמאל של החזה ללא הקרנה, או מתחת לעצם החזה (Substernal) עם התפשטות לחזה, לגב ו/או לזרועות.\nמשך והקלה: בדרך כלל פחות מ-15 דקות; מוקל במנוחה, בניטראט או בחמצן.', src: ['cad6-coronary:p57'] },
        { t: '**Myocardial Infarction** – התחלה פתאומית, ללא גורם מעורר, לעיתים בשעות הבוקר המוקדמות.\nאיכות וחומרה: כאב דוקר וסוחט (viselike), חזק מאוד.\nמיקום והקרנה: מתחת לעצם החזה (Substernal), מתפשט לחזה הקדמי, לזרועות, ללסת, לגב או לצוואר.\nמשך והקלה: לעיתים רציף; לא מוקל במנוחה או בשינוי תנוחה; מוקל במורפין ובתרופות לב.', src: ['cad6-coronary:p57'] },
        { t: '**Pericarditis** – התחלה פתאומית.\nאיכות וחומרה: כאב חד, דוקר, בעוצמה בינונית עד חמורה.\nמיקום והקרנה: מתחת לעצם החזה; בדרך כלל מתפשט לצד שמאל או לגב.\nמשך והקלה: לסירוגין; מוקל בישיבה זקופה, במשככי כאבים או במתן תרופות נגד דלקת.', src: ['cad6-coronary:p57'] },
        { t: '**Pleuropulmonary** – הכאב משתנה.\nאיכות וחומרה: כאב קהה בעוצמה בינונית, מחמיר בשאיפה.\nמיקום והקרנה: מוקד הכאב באזור השדות הריאתיים (Lung fields).\nמשך והקלה: נמשך עד שהמצב הבסיסי מטופל או שהחולה נח.', src: ['cad6-coronary:p57'] },
        { t: '**Esophageal-Gastric** – הכאב משתנה.\nאיכות וחומרה: לחיצה, צרבת; עוצמה משתנה.\nמיקום והקרנה: מתחת לעצם החזה; לעיתים מתפשט לכתפיים או לבטן.\nמשך והקלה: משתנה; עשוי להקל במתן אנטיאציד (antacid), באכילה או בישיבה.', src: ['cad6-coronary:p57'] },
        { t: '**Anxiety** – הכאב משתנה; עשוי להיות תגובה ללחץ או לעייפות.\nאיכות וחומרה: כאב קהה עד דוקר; לעיתים עם חוסר תחושה באצבעות.\nמיקום והקרנה: מיקום לא מוגדר; בדרך כלל לא מקרין לחלקי גוף אחרים.\nמשך: בדרך כלל כמה דקות.', src: ['cad6-coronary:p57'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: אק"ג 12 חיבורים הוא חלק מהבדיקות הנוספות באומדן הכאב.', src: ['cad6-coronary:p8'] }
    ],
    related: { conditions: ['chest-pain', 'angina', 'mi', 'pericarditis', 'acs'], treatments: [], medications: ['nitrates', 'morphine'], tests: ['ecg', 'laboratory-tests', 'exercise-stress-test', 'sex-differences-cad'] },
    quiz: [
      {
        q: 'באיזה סולם מבקשים מהמטופל לדרג את עוצמת הכאב?',
        options: ['ציון מ-1 עד 3', 'ציון מ-1 עד 5', 'ציון מ-0 עד 10', 'ציון מ-0 עד 100'],
        answer: 2,
        explain: 'מבקשים מהמטופל לתת ציון לכאב מ-0 עד 10.',
        src: ['cad6-coronary:p8']
      },
      {
        q: 'איזה סוג כאב נמשך בדרך כלל פחות מ-15 דקות ומוקל במנוחה, בניטראט או בחמצן?',
        options: ['Pericarditis', 'Angina', 'Myocardial Infarction', 'Pleuropulmonary'],
        answer: 1,
        explain: 'Angina נמשך בדרך כלל פחות מ-15 דקות ומוקל במנוחה, בניטראט או בחמצן.',
        src: ['cad6-coronary:p57']
      },
      {
        q: 'איזה סוג כאב חזה מוקל בישיבה זקופה ובמשככי כאבים או בתרופות נגד דלקת?',
        options: ['Angina', 'Myocardial Infarction', 'Pleuropulmonary', 'Pericarditis'],
        answer: 3,
        explain: 'Pericarditis מוקל בישיבה זקופה, במשככי כאבים או במתן תרופות נגד דלקת.',
        src: ['cad6-coronary:p57']
      },
      {
        q: 'איזו בדיקה נכללת באבחון ACS לצד בדיקות דם לביומרקרים ואקו לב?',
        options: ['Fluoroscopy', 'הומוציסטאין', 'צילום חזה בלבד', 'אק"ג 12 חיבורים'],
        answer: 3,
        explain: 'אבחון ACS כולל אק"ג 12 חיבורים, בדיקות דם לביומרקרים ואקו לב.',
        src: ['cad6-coronary:p22']
      }
    ]
  },
  {
    id: 'age-related-cv-changes',
    nameHe: 'שינויים לבביים-כלי דם הקשורים לגיל',
    nameEn: 'Age-related cardiovascular changes',
    aka: ['גיל', 'זקנה', 'age-related changes'],
    category: 'other',
    summary: 'עם התקדמות הגיל יורדים הדופק וכוח ההתכווצות, קיר הלב מתעבה וגדל, תפוקת הלב (CO) יורדת, סגירת המסתמים נפגעת, רגישות ה-Baroreceptors יורדת ויעילות מנגנוני הפיצוי נפגעת.',
    sections: [
      { kind: 'findings', title: 'שינויים עם התקדמות הגיל', items: [
        { t: 'עם התקדמות הגיל יורדים הדופק וכוח ההתכווצות.', src: ['hemodynamics-tests:p17'] },
        { t: 'קיר הלב מתעבה ומתגדל.', src: ['hemodynamics-tests:p17'] },
        { t: 'תפוקת הלב (CO) יורדת.', src: ['hemodynamics-tests:p17'] },
        { t: 'סגירת המסתמים נפגעת.', src: ['hemodynamics-tests:p17'] },
        { t: 'רגישות Baroreceptors יורדת, ויעילות מנגנוני הפיצוי נפגעת.', src: ['hemodynamics-tests:p17'] },
        { t: 'עם הגיל יורד גם תפקוד ההיפותלמוס.', src: ['hemodynamics-tests:p17'] }
      ] },
      { kind: 'findings', title: 'לחץ דם ומנגנוני פיצוי', items: [
        { t: '**Pulse Pressure** – הפרש בין לחץ דם סיסטולי לדיאסטולי.', src: ['hemodynamics-tests:p16'] },
        { t: 'Pulse Pressure עולה בזקנה, ב-HTN, ב-aortic regurgitation וב-bradycardia.', src: ['hemodynamics-tests:p16'] },
        { t: 'Pulse Pressure יורד ב-hypovolemia, ב-shock ובבעיות המסתם המיטרלי.', src: ['hemodynamics-tests:p16'] },
        { t: 'Baroreceptors + ירידת לחץ דם: ירידה בהפרשת חומרים, העברת מסר ל-CNS והפעלה סימפתטית.', src: ['hemodynamics-tests:p16'] },
        { t: 'Baroreceptors + עליית לחץ דם: עלייה בהפרשת חומרים (NP), העברת מסר ל-CNS והפעלה פאראסימפתטית.', src: ['hemodynamics-tests:p16'] }
      ] }
    ],
    teacherNotes: [],
    related: { conditions: ['hypertension', 'orthostatic-hypotension', 'valvular-disease'], treatments: [], medications: [], tests: ['baroreceptor-reflex', 'cardiac-output', 'pulse-pressure', 'sex-differences-cad'] },
    quiz: [
      {
        q: 'איך משתנה רגישות ה-Baroreceptors עם הגיל?',
        options: ['עולה', 'לא משתנה', 'יורדת', 'עולה רק בנשים'],
        answer: 2,
        explain: 'עם הגיל רגישות ה-Baroreceptors יורדת.',
        src: ['hemodynamics-tests:p17']
      },
      {
        q: 'איזה שינוי חל בקיר הלב עם הגיל?',
        options: ['דילול קיר הלב והקטנתו', 'אין שינוי בקיר הלב', 'הפחתה בדופק בלבד', 'התעבות קיר הלב ועלייה בגודלו'],
        answer: 3,
        explain: 'עם הגיל קיר הלב מתעבה והלב גדל.',
        src: ['hemodynamics-tests:p17']
      },
      {
        q: 'איזה מצב מגביר את ה-Pulse Pressure?',
        options: ['Hypovolemia', 'זקנה', 'Shock', 'בעיות המסתם המיטרלי'],
        answer: 1,
        explain: 'Pulse Pressure עולה בזקנה, וכן ב-HTN, ב-aortic regurgitation וב-bradycardia.',
        src: ['hemodynamics-tests:p16']
      }
    ]
  },
  {
    id: 'sex-differences-cad',
    nameHe: 'הבדלי מין במחלת לב',
    nameEn: 'Sex differences in heart disease (CAD)',
    aka: ['מין', 'נשים', 'גברים', 'sex differences', 'CAD'],
    category: 'other',
    summary: 'בגברים מחלת לב כלילית (CAD) מופיעה בכ-10 שנים מוקדם יותר, ואחרי גיל 65 הסיכון שווה. נשים מדווחות בדרך כלל על סימנים גסטרו-אינטסטינליים, התנשמות ועייפות כרונית.',
    sections: [
      { kind: 'findings', title: 'גברים', items: [
        { t: 'בגברים הלב גדול יותר וכלי הדם הכליליים רחבים יותר.', src: ['hemodynamics-tests:p18'] },
        { t: 'אצל גברים CAD מופיעה מוקדם בכ-10 שנים.', src: ['hemodynamics-tests:p18'] },
        { t: 'אחרי גיל 65 הסיכון ל-CAD שווה.', src: ['hemodynamics-tests:p18'] }
      ] },
      { kind: 'findings', title: 'נשים', items: [
        { t: 'נשים מדווחות בדרך כלל על סימנים גסטרו-אינטסטינליים (נפיחות בבטן, קלקול קיבה).', src: ['hemodynamics-tests:p18'] },
        { t: 'בנוסף נשים מדווחות על התנשמות, בעיקר בזמן פעילות, ועל עייפות כרונית.', src: ['hemodynamics-tests:p18'] }
      ] }
    ],
    teacherNotes: [],
    related: { conditions: ['cad', 'angina', 'mi'], treatments: [], medications: [], tests: ['chest-pain-assessment', 'age-related-cv-changes'] },
    quiz: [
      {
        q: 'בכמה שנים בערך מחלת לב כלילית (CAD) מופיעה אצל גברים מוקדם יותר מאשר אצל נשים?',
        options: ['5 שנים', '2 שנים', '10 שנים', '20 שנים'],
        answer: 2,
        explain: 'אצל גברים CAD מתפתחת בערך כ-10 שנים מוקדם יותר.',
        src: ['hemodynamics-tests:p18']
      },
      {
        q: 'מה קורה לסיכון ל-CAD בין המינים אחרי גיל 65?',
        options: ['גבוה רק בנשים', 'שווה בגברים ובנשים', 'גבוה רק בגברים', 'אפס בשני המינים'],
        answer: 1,
        explain: 'אחרי גיל 65 הסיכון ל-CAD שווה בגברים ובנשים.',
        src: ['hemodynamics-tests:p18']
      },
      {
        q: 'אילו תסמינים גסטרו-אינטסטינליים מדווחות נשים לעיתים עם CAD?',
        options: ['ירידה במשקל מהירה', 'צניחת עפעף', 'שיעול עם דם', 'נפיחות בבטן'],
        answer: 3,
        explain: 'נשים עם CAD מדווחות לעיתים על נפיחות בבטן וקלקול קיבה.',
        src: ['hemodynamics-tests:p18']
      }
    ]
  }
);
