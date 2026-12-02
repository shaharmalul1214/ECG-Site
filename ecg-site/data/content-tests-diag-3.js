window.CONTENT = window.CONTENT || {};
(CONTENT.tests = CONTENT.tests || []).push(
  {
    id: 'laboratory-tests',
    nameHe: 'בדיקות מעבדה – מטרות',
    nameEn: 'Laboratory tests (goals and general panel)',
    aka: ['בדיקות דם', 'Blood tests', 'Lab tests', 'Biomarkers', 'אנזימי הלב'],
    category: 'lab',
    summary: 'בדיקות מעבדה (בדיקות דם) משמשות לאבחון, לזיהוי גורמי סיכון, כבסיס לפני מתן תרופות ובדיקות אחרות, ולבדיקת רמות תרופות בדם או תגובת הגוף לטיפול.',
    sections: [
      {
        kind: 'purpose',
        title: 'מטרות',
        items: [
          { t: 'עזרה באבחון', src: ['hemodynamics-tests:p21'] },
          { t: 'זיהוי גורמי סיכון', src: ['hemodynamics-tests:p21'] },
          { t: 'Base Line לפני מתן תרופות ובדיקות אחרות', src: ['hemodynamics-tests:p21'] },
          { t: 'בדיקת רמות תרופות בדם או תגובת הגוף לטיפול', src: ['hemodynamics-tests:p21'] }
        ]
      },
      {
        kind: 'findings',
        title: 'בדיקות דם לאבחון ACS (אנזימי הלב / ביומרקרים)',
        items: [
          { t: 'לאבחון ACS נבדקים ביומרקרים (אנזימי לב): Troponin, Creatine Kinase (CK-MB) ו-Myoglobin.', src: ['cad6-coronary:p22'] },
          { t: 'לגבי Troponin מצוין הפרק הזמן 6/8 שעות – שבועיים.', src: ['cad6-coronary:p22'] },
          { t: 'אבחון ACS כולל: סימני AP וחרדה, עור חיוור קר ולח, Tachypnea ו-Tachycardia, אק"ג 12 חיבורים, בדיקות דם לביומרקרים ואקו לב.', src: ['cad6-coronary:p22'] }
        ]
      },
      {
        kind: 'findings',
        title: 'כימיה, המטולוגיה ותפקודי קרישה',
        items: [
          { t: 'Cholesterol, triglycerides ו-lipoproteins', src: ['hemodynamics-tests:p22'] },
          { t: 'Brain (B-Type) Natriuretic Peptide (BNP)', src: ['hemodynamics-tests:p22'] },
          { t: 'C-Reactive Protein (CRP)', src: ['hemodynamics-tests:p22'] },
          { t: 'Homocysteine', src: ['hemodynamics-tests:p22'] }
        ]
      },
      {
        kind: 'preparation',
        title: 'בדיקות דם לפני צנתור לב',
        items: [
          { t: 'תפקודי כליות (BUN + Creatinine)', src: ['hemodynamics-tests:p45'] },
          { t: 'תפקודי קרישה (PTT, PT, INR)', src: ['hemodynamics-tests:p45'] },
          { t: 'מספר טסיות, HB, HCT', src: ['hemodynamics-tests:p45'] },
          { t: 'רמות אלקטרוליטים', src: ['hemodynamics-tests:p45'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'מעקב סיעודי אחר בדיקות דם ותרופות',
        items: [
          { t: 'התערבות סיעודית: בדיקה כל 4 שעות, כולל מעקב לאחר בדיקות דם (אנזימים ואלקטרוליטים).', src: ['ecg2-atrial:p4'] },
          { t: 'אחרי VF: מעקב אחר חום הגוף, אומדן מערכת העצבים, ס.ח., סוכר, תפקודי קרישה, אלקטרוליטים וחיבור למוניטור.', src: ['ecg3-ventricular:p24'] },
          { t: 'מעקב אחר תרופות, כולל תוספי מזון ורמות בדם.', src: ['ecg3-ventricular:p29'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'מעקב במהלך טיפול טרומבוליטי',
        items: [
          { t: 'להכניס VL 2 ולקחת דם לבדיקות.', src: ['cad6-coronary:p46'] },
          { t: 'מעקב אחר ספירת דם: HCT ו-HB.', src: ['cad6-coronary:p46'] },
          { t: 'מעקב אחר סימני דימום: דימומים תת-עוריים, כאבי גב או ראש, חולשת שרירים ומצב הכרה.', src: ['cad6-coronary:p46'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיע המשפט "מיוגלובין ו-CK לא היום כבר לא מומלצים לבדיקה", וגם רשימה שבה Myoglobin ו-Creatine Kinase (CK-MB) הם ביומרקרים לאבחון ACS. ההבדל אינו מוסבר בחומר.', src: ['hemodynamics-tests:p22', 'cad6-coronary:p22'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: Troponin הוא הביומרקר השכיח ביותר.', src: ['cad6-coronary:p22'] },
      { t: 'לזכור: טרופונין מאוד גבוה מעיד על MI.', src: ['cad6-coronary:p22'] }
    ],
    related: {
      conditions: ['acs', 'mi', 'heart-failure', 'metabolic-syndrome', 'pulmonary-embolism'],
      treatments: ['nursing-before-catheterization', 'nursing-after-catheterization', 'thrombolysis', 'electrolyte-correction', 'nursing-care-arrhythmia', 'icu-care-after-vf'],
      medications: ['heparin', 'anticoagulants', 'thrombolytics'],
      tests: ['ck-mb', 'troponin', 'myoglobin', 'bnp', 'crp', 'inr', 'potassium-level', 'fasting-glucose', 'lipid-profile', 'homocysteine', 'right-heart-catheterization', 'cardiac-catheterization', 'renal-function', 'chest-pain-assessment']
    },
    quiz: [
      {
        q: 'מהי אחת המטרות של בדיקות מעבדה (בדיקות דם)?',
        options: ['החלפת הבדיקה הקלינית', 'ביטול הצורך בבדיקות אחרות', 'זיהוי גורמי סיכון', 'הורדת הדופק'],
        answer: 2,
        explain: 'בדיקות מעבדה משמשות לעזרה באבחון, לזיהוי גורמי סיכון, כבסיס לפני מתן תרופות ובדיקות אחרות, ולבדיקת רמות תרופות בדם או תגובת הגוף לטיפול.',
        src: ['hemodynamics-tests:p21']
      },
      {
        q: 'אילו בדיקות נדרשות לפני צנתור לב?',
        options: ['בדיקת שמיעה וראייה', 'תפקודי כליות (BUN + Creatinine) ותפקודי קרישה', 'רק בדיקת סוכר בצום', 'רק בדיקת שומנים'],
        answer: 1,
        explain: 'לפני צנתור לב בודקים תפקודי כליות (BUN + Creatinine), תפקודי קרישה (PTT, PT, INR), מספר טסיות, HB, HCT ורמות אלקטרוליטים.',
        src: ['hemodynamics-tests:p45']
      },
      {
        q: 'מה נבדק בדם במעקב לאחר טיפול טרומבוליטי?',
        options: ['רמת TSH', 'ספירת דם: HCT ו-HB', 'בדיקת ראייה', 'בדיקת שמיעה'],
        answer: 1,
        explain: 'במעקב אחרי טיפול טרומבוליטי בודקים ספירת דם (HCT ו-HB) ומשגיחים על סימני דימום.',
        src: ['cad6-coronary:p46']
      }
    ]
  },
  {
    id: 'potassium-level',
    nameHe: 'רמת אשלגן (K) בדם',
    nameEn: 'Potassium (K+) level',
    aka: ['K', 'K+', 'אשלגן', 'Hyperkalemia', 'Hypokalemia', 'היפרקלמיה', 'היפוקלמיה'],
    category: 'lab',
    summary: 'רמת האשלגן (K) בדם משפיעה על האק"ג: עלייה ברמה (Hyperkalemia) וירידה ברמה (Hypokalemia) מלוות בשינויים באק"ג.',
    sections: [
      {
        kind: 'normal-values',
        title: 'טווח תקין',
        items: [
          { t: 'רמת K תקינה: 3.5 – 4.5 mEq.', src: ['ecg5-electrolytes:p3'] },
          { t: 'הטווח 3.5 – 5.3 מופיע בחומר גם בהקשר של Hyperkalemia.', src: ['ecg5-electrolytes:p2'] }
        ]
      },
      {
        kind: 'findings',
        title: 'היפרקלמיה (Hyperkalemia) – שינויים באק"ג',
        items: [
          { t: 'שינויי האק"ג לפי רמות K: 6.5, 7.0, 8.0 ו-9.0.', src: ['ecg5-electrolytes:p2'] },
          { t: 'ברמה 6.5: גל T מחודד וגבוה.', src: ['ecg5-electrolytes:p2'] },
          { t: 'ברמה 7.0: גל T גבוה מאוד ומחודד, QRS מעט רחב יותר ו-S עמוק.', src: ['ecg5-electrolytes:p2'] },
          { t: 'ברמה 8.0: P קטן או כמעט שטוח, QRS רחב וגל T רחב וגבוה.', src: ['ecg5-electrolytes:p2'] },
          { t: 'ברמה 9.0: דפוס דמוי גל סינוס, עם QRS רחב המתמזג עם גל T.', src: ['ecg5-electrolytes:p2'] },
          { t: 'ברמת K מעל 10 mEq/L מופיעים צלב ו-"R.I.P." – מצב קטלני.', src: ['ecg5-electrolytes:p2'] }
        ]
      },
      {
        kind: 'findings',
        title: 'היפוקלמיה (Hypokalemia) – שינויים באק"ג',
        items: [
          { t: 'ברמות K מהטווח התקין (3.5 – 4.5 mEq) ועד 1 mEq מסומנים גל T וגל U.', src: ['ecg5-electrolytes:p3'] },
          { t: 'ברמת K של 1 mEq, גל U גבוה מגל T.', src: ['ecg5-electrolytes:p3'] },
          { t: 'ארבע רמות נוספות: 2.8, 2.5, 2.0 ו-1.7; ברמה 1.7 מופיע גל רחב וגבוה אחרי ה-QRS.', src: ['ecg5-electrolytes:p3'] }
        ]
      },
      {
        kind: 'notes',
        title: 'השפעה על טיפול בהפרעות קצב',
        items: [
          { t: 'אין לבצע היפוך חשמלי (Cardioversion) במצבי הרעלת Digoxin ו-Hypokalemia.', src: ['ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: טווח K התקין מופיע בחומר הקורס בשני ערכים – 3.5 – 5.3 ו-3.5 – 4.5 mEq; הערכים אינם זהים.', src: ['ecg5-electrolytes:p2', 'ecg5-electrolytes:p3'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: בהיפוקלמיה מופיעים גל U ו-T, ואין השפעה על QRS.', src: ['ecg5-electrolytes:p3'] }
    ],
    related: {
      conditions: ['hyperk', 'hypok', 'electrolyte-disturbances', 'digitalis-effect', 'digitalis-toxicity'],
      treatments: ['electrolyte-correction'],
      medications: ['diuretics', 'digoxin'],
      tests: ['laboratory-tests', 'ecg']
    },
    quiz: [
      {
        q: 'איזה שינוי באק"ג מאפיין היפרקלמיה ברמה מוקדמת (K של כ-6.5)?',
        options: ['גל T מחודד וגבוה', 'גל U גבוה מגל T', 'QRS צר ו-P גבוה', 'PR קצר מאוד'],
        answer: 0,
        explain: 'בהיפרקלמיה ברמה של 6.5 מופיע גל T מחודד וגבוה. ככל שרמת K עולה, מתרחבים ה-QRS ומופיעים שינויים נוספים.',
        src: ['ecg5-electrolytes:p2']
      },
      {
        q: 'איזה שינוי באק"ג מאפיין היפוקלמיה?',
        options: ['נעלם גל U והגל P מתארך', 'QRS מתרחב ללא שינוי בגל T', 'הופעת גל U ו-T, אין השפעה על QRS', 'גל U נעלם בלבד'],
        answer: 2,
        explain: 'בהיפוקלמיה מופיעים גלי U ו-T, ואין השפעה על QRS. ברמות נמוכות מאוד גל U גבוה מגל T.',
        src: ['ecg5-electrolytes:p3']
      },
      {
        q: 'מה המשמעות הקלינית של רמת K מעל 10 mEq/L?',
        options: ['מצב קטלני (היפרקלמיה קיצונית)', 'גל U בולט', 'גל P בולט', 'T שטוח ונמוך'],
        answer: 0,
        explain: 'רמת K מעל 10 mEq/L מסמנת מצב קטלני של היפרקלמיה.',
        src: ['ecg5-electrolytes:p2']
      }
    ]
  },
  {
    id: 'ck-mb',
    nameHe: 'CK-MB (קריאטין קינאז)',
    nameEn: 'Creatine kinase (CK-MB)',
    aka: ['CK-MB', 'CK MB', 'Creatine Kinase', 'קריאטין קינאז', 'MB'],
    category: 'lab',
    summary: 'CK-MB הוא אחד מאנזימי הלב (Biomarkers) הנבדקים באבחון ACS. רמתו עולה ויורדת לאחר תחילת AMI.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Creatine kinase (CK-MB) הוא אחד מאנזימי הלב (Biomarkers).', src: ['hemodynamics-tests:p22'] },
          { t: 'צורות ה-CK: MM (שריר), BB ו-MB.', src: ['hemodynamics-tests:p22'] }
        ]
      },
      {
        kind: 'findings',
        title: 'אבחון',
        items: [
          { t: 'CK-MB נמנה עם הביומרקרים לאבחון ACS, לצד Troponin ו-Myoglobin.', src: ['cad6-coronary:p22'] }
        ]
      },
      {
        kind: 'findings',
        title: 'רמת CK-MB לאחר AMI',
        items: [
          { t: 'רמת CK-MB נמדדת ביחס ל-Multiples of the Upper Reference Limit לאורך Days after onset of AMI.', src: ['cad6-coronary:p22'] },
          { t: 'CK-MB מגיע לשיא בסביבות יום 1 לאחר תחילת AMI.', src: ['cad6-coronary:p22'] },
          { t: 'CK-MB חוזר לטווח הייחוס (Reference interval) בקירוב בסביבות יום 4 עד 6.', src: ['cad6-coronary:p22'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיע המשפט "מיוגלובין ו-CK לא היום כבר לא מומלצים לבדיקה", וגם רשימה שבה Myoglobin ו-CK-MB הם ביומרקרים לאבחון ACS. ההבדל אינו מוסבר בחומר.', src: ['hemodynamics-tests:p22', 'cad6-coronary:p22'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['acs', 'mi', 'stemi', 'nstemi'],
      treatments: [],
      medications: [],
      tests: ['laboratory-tests', 'troponin', 'myoglobin', 'bnp', 'crp', 'ecg', 'homocysteine', 'lipid-profile']
    },
    quiz: [
      {
        q: 'באיזה הקשר משתמשים ב-CK-MB כסמן אבחוני?',
        options: ['מדידת לחץ דם', 'מעקב אחר רמת האשלגן', 'אבחון ACS לצד Troponin ו-Myoglobin', 'אבחון אי ספיקת לב בלבד'],
        answer: 2,
        explain: 'CK-MB הוא אחד מסמני הלב (ביומרקרים) לאבחון ACS, לצד Troponin ו-Myoglobin.',
        src: ['cad6-coronary:p22']
      },
      {
        q: 'לאחר תחילת אוטם שריר הלב (AMI), כמה זמן בערך לוקח ל-CK-MB לחזור לטווח הייחוס?',
        options: ['כ-1 עד 2 שעות', 'כ-10 עד 14 ימים', 'מיד ביום הראשון', 'כ-4 עד 6 ימים'],
        answer: 3,
        explain: 'CK-MB מגיע לשיא בסביבות יום 1 וחוזר בדרך כלל לטווח הייחוס בסביבות יום 4 עד 6.',
        src: ['cad6-coronary:p22']
      }
    ]
  },
  {
    id: 'bnp',
    nameHe: 'BNP – נאטריורטי מוח (B-type)',
    nameEn: 'BNP – B-type natriuretic peptide',
    aka: ['BNP', 'Brain Natriuretic Peptide', 'B-Type Natriuretic Peptide', 'נאטריורטי מוח'],
    category: 'lab',
    summary: 'BNP הוא נוירוהורמון המשתתף באיזון לחץ הדם ונוזלים בגוף. רמתו עולה כאשר שריר הלב מתרחב, ולכן משמש לאבחון אי ספיקת לב (HF).',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'BNP הוא נוירוהורמון המשתתף באיזון לחץ דם ונוזלים בגוף.', src: ['hemodynamics-tests:p68'] },
          { t: 'BNP מופרש מחדרי הלב בתגובה לעליית Preload, וכתוצאה מכך עליית לחץ על דפנות הלב.', src: ['hemodynamics-tests:p68'] },
          { t: 'BNP (Brain (B-Type) Natriuretic Peptide) נכלל ברשימת הבדיקות הכימיות וההמטולוגיות.', src: ['hemodynamics-tests:p22'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'מנגנון ואבחון',
        items: [
          { t: 'הרחבת שריר הלב גורמת לעליית רמות BNP, ועליית הרמות משמשת לאבחון של HF (אי ספיקת לב).', src: ['hemodynamics-tests:p68'] }
        ]
      },
      {
        kind: 'findings',
        title: 'ערכים ומשמעות',
        items: [
          { t: 'BNP מעל 100 pg/mL מצביע על אי ספיקת לב.', src: ['hemodynamics-tests:p68'] },
          { t: 'BNP יכול לעלות גם במצבים: PE, MI ו-Hypertrophy of ventricles.', src: ['hemodynamics-tests:p68'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['heart-failure', 'pulmonary-embolism', 'mi'],
      treatments: [],
      medications: [],
      tests: ['laboratory-tests', 'cvp', 'preload', 'ck-mb', 'crp', 'homocysteine', 'lipid-profile', 'troponin']
    },
    quiz: [
      {
        q: 'מעל איזה ערך של BNP מצביעים על אי ספיקת לב?',
        options: ['3 mg/L', '12 mcmol/L', '100 pg/mL', '2–6 ס"מ מים'],
        answer: 2,
        explain: 'BNP מעל 100 pg/mL מצביע על אי ספיקת לב. שאר הערכים שייכים לבדיקות אחרות: hs-CRP (3 mg/L), הומוציסטאין (12 mcmol/L) ו-CVP (2–6 ס"מ מים).',
        src: ['hemodynamics-tests:p68', 'hemodynamics-tests:p69', 'hemodynamics-tests:p70', 'hemodynamics-tests:p58']
      },
      {
        q: 'BNP מופרש מחדרי הלב בתגובה למה?',
        options: ['ירידה בחמצן בדם בלבד', 'עליית Preload ולחץ על דפנות הלב', 'עלייה ברמת CRP', 'ירידה ב-Preload'],
        answer: 1,
        explain: 'BNP מופרש מחדרי הלב בתגובה לעליית Preload וכתוצאה מעליית לחץ על דפנות הלב.',
        src: ['hemodynamics-tests:p68']
      },
      {
        q: 'מלבד אי ספיקת לב, באילו מצבים יכול BNP לעלות?',
        options: ['Hypokalemia ו-Hyperkalemia', 'Pneumothorax בלבד', 'דלקת קרום המוח', 'PE, MI, Hypertrophy of ventricles'],
        answer: 3,
        explain: 'BNP יכול לעלות גם ב-PE, ב-MI וב-Hypertrophy of ventricles (היפרטרופיה של החדרים).',
        src: ['hemodynamics-tests:p68']
      }
    ]
  },
  {
    id: 'crp',
    nameHe: 'CRP (חלבון C ריאקטיבי)',
    nameEn: 'C-reactive protein (CRP / hs-CRP)',
    aka: ['CRP', 'hs-CRP', 'C-Reactive Protein', 'חלבון C ריאקטיבי'],
    category: 'lab',
    summary: 'CRP הוא חלבון שמיוצר בכבד בתגובה לתהליך דלקתי סיסטמי. חושבים שדלקת מאיצה את התפתחות טרשת העורקים, ולכן CRP גבוה מעיד על סיכוי מוגבר למחלות לב וכלי הדם.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'CRP מיוצר על ידי הכבד בתגובה לתהליך דלקתי סיסטמי בגוף.', src: ['hemodynamics-tests:p69'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'משמעות',
        items: [
          { t: 'חושבים שדלקת מאיצה את התפתחות טרשת העורקים בגוף.', src: ['hemodynamics-tests:p69', 'hemodynamics-tests:p22'] },
          { t: 'לכן CRP גבוה מעיד על סיכוי מוגבר למחלות לב וכלי הדם.', src: ['hemodynamics-tests:p69'] }
        ]
      },
      {
        kind: 'normal-values',
        title: 'ערכים',
        items: [
          { t: 'hs-CRP – עד 3 mg/L.', src: ['hemodynamics-tests:p69'] },
          { t: 'CRP (< 1 mg/dl).', src: ['hemodynamics-tests:p22'] }
        ]
      },
      {
        kind: 'findings',
        title: 'קשר לפרפור עליות (AF)',
        items: [
          { t: 'המרקרים הקשורים לפרפור עליות כוללים: Endothelin 1, CRP (C Reactive protein) ו-Interleukin 6.', src: ['ecg2-atrial:p35'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: טווח הערך התקין של CRP מופיע בחומר בשני ניסוחים – CRP (< 1 mg/dl) לעומת hs-CRP עד 3 mg/L; היחידות והסוג (CRP או hs-CRP) אינם זהים.', src: ['hemodynamics-tests:p22', 'hemodynamics-tests:p69'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['afib', 'atherosclerosis', 'cad', 'mi'],
      treatments: [],
      medications: [],
      tests: ['laboratory-tests', 'homocysteine', 'lipid-profile', 'bnp', 'ck-mb']
    },
    quiz: [
      {
        q: 'היכן מיוצר CRP בגוף?',
        options: ['בלב', 'בכליות', 'בכבד', 'בריאות'],
        answer: 2,
        explain: 'CRP מיוצר בכבד בתגובה לתהליך דלקתי סיסטמי.',
        src: ['hemodynamics-tests:p69']
      },
      {
        q: 'מהו הערך התקין של hs-CRP?',
        options: ['עד 100 pg/mL', 'עד 12 mcmol/L', 'עד 3 mg/L', '2–6 ס"מ מים'],
        answer: 2,
        explain: 'hs-CRP תקין עד 3 mg/L. שאר הערכים שייכים לבדיקות אחרות: BNP (100 pg/mL), הומוציסטאין (12 mcmol/L) ו-CVP (2–6 ס"מ מים).',
        src: ['hemodynamics-tests:p69', 'hemodynamics-tests:p68', 'hemodynamics-tests:p70', 'hemodynamics-tests:p58']
      },
      {
        q: 'מה המשמעות של CRP גבוה?',
        options: ['סימן לחוסר נוזלים בלבד', 'סימן בלעדי לאי ספיקת לב', 'אין לו משמעות קלינית', 'סיכוי מוגבר למחלות לב וכלי דם'],
        answer: 3,
        explain: 'CRP גבוה מעיד על סיכוי מוגבר למחלות לב וכלי הדם.',
        src: ['hemodynamics-tests:p69']
      }
    ]
  },
  {
    id: 'inr',
    nameHe: 'INR',
    nameEn: 'INR',
    aka: ['INR', 'בדיקת קרישה', 'תפקודי קרישה', 'Coumadin'],
    category: 'lab',
    summary: 'INR הוא אחד מתפקודי הקרישה הנבדקים. בטיפול ב-Coumadin (Warfarin) שואפים ל-INR בין 2 ל-3, ולפני פרוצדורות (Cardioversion / Ablation) מופיע יעד של INR ~3.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'INR הוא אחד מתפקודי הקרישה (PTT, PT, INR).', src: ['hemodynamics-tests:p45'] }
        ]
      },
      {
        kind: 'normal-values',
        title: 'יעד ערכים בטיפול נוגדי קרישה',
        items: [
          { t: 'Coumadin (Warfarin) – INR בין 2 ל-3.', src: ['ecg2-atrial:p39'] },
          { t: 'לפני פרוצדורות: INR ~3 (בחומר מופיע גם הטווח 2-3).', src: ['ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'preparation',
        title: 'לפני פרוצדורות (Cardioversion / Ablation)',
        items: [
          { t: '**חשוב:** אם עברו יותר מ-48 שעות, חייבים לעשות אקו לב (TEE) כדי לוודא חוסר קרישי דם בעלייה השמאלית של הלב.', src: ['ecg2-atrial:p37'] },
          { t: 'ניתן לבצע את הפרוצדורות אחרי מתן אנטיקואגולציה (Warfarin) במשך 3 שבועות, עם INR ~3.', src: ['ecg2-atrial:p37'] },
          { t: '48 שעות לפני Cardioversion אלקטיבית יש להפסיק מתן Digoxin.', src: ['ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'notes',
        title: 'טיפול בנוגדי קרישה',
        items: [
          { t: 'מתחילים מ-Clexane ו-Heparin; היעד בטיפול ב-Coumadin הוא INR בין 2 ל-3.', src: ['ecg2-atrial:p39'] },
          { t: 'ניתן להחליף Coumadin ל-Aspirin אצל חולים עם נטיה רבה לדימום.', src: ['ecg2-atrial:p39'] },
          { t: 'ללמד מטופלים שמקבלים נוגדי קרישה לדווח על דימומים, אפילו בזמן צחצוח שיניים.', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'nursing-before',
        title: 'לפני צנתור לב',
        items: [
          { t: 'בדיקות דם לפני צנתור: תפקודי קרישה (PTT, PT, INR).', src: ['hemodynamics-tests:p45'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיע יעד INR של כ-3 לפני פרוצדורות, ובטיפול ב-Coumadin טווח של INR בין 2 ל-3; שני היעדים אינם זהים.', src: ['ecg2-atrial:p37', 'ecg2-atrial:p39'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['afib', 'aflutter'],
      treatments: ['cardioversion', 'ablation', 'nursing-before-catheterization'],
      medications: ['warfarin', 'anticoagulants', 'heparin', 'doac', 'aspirin'],
      tests: ['laboratory-tests', 'tee', 'cardiac-catheterization', 'renal-function']
    },
    quiz: [
      {
        q: 'מהו טווח ה-INR המטרה בטיפול ב-Coumadin?',
        options: ['INR בין 5 ל-6', 'INR בין 0.5 ל-1', 'INR מעל 10', 'INR בין 2 ל-3'],
        answer: 3,
        explain: 'בטיפול ב-Coumadin (Warfarin) שואפים ל-INR בין 2 ל-3.',
        src: ['ecg2-atrial:p39']
      },
      {
        q: 'כמה שבועות של מתן Warfarin (עם INR של כ-3) מאפשרים לבצע Cardioversion או Ablation?',
        options: ['48 שעות', '24 שעות', '3 שבועות', '6 שבועות'],
        answer: 2,
        explain: 'לאחר מתן Warfarin במשך 3 שבועות, עם INR של כ-3, ניתן לבצע את הפרוצדורות. ה-48 שעות נוגעות להפסקת Digoxin לפני Cardioversion אלקטיבית.',
        src: ['ecg2-atrial:p37']
      },
      {
        q: 'מה ניתן להחליף ל-Coumadin אצל חולה עם נטיה רבה לדימום?',
        options: ['להגדיל את מינון ה-Coumadin', 'לתת Digoxin', 'Aspirin', 'להפסיק כל טיפול'],
        answer: 2,
        explain: 'אצל חולים עם נטיה רבה לדימום ניתן להחליף את Coumadin ל-Aspirin.',
        src: ['ecg2-atrial:p39']
      }
    ]
  },
  {
    id: 'fasting-glucose',
    nameHe: 'סוכר בדם בצום',
    nameEn: 'Fasting blood glucose',
    aka: ['סוכר בצום', 'Fasting glucose', 'Insulin resistance', 'Metabolic Syndrome'],
    category: 'lab',
    summary: 'מטבולי סינדרום (Metabolic Syndrome) מאובחן כשמתקיימים 3 מתוך ארבעה קריטריונים, ואחד מהם הוא סוכר בדם בצום מעל 100 mg% (Insulin resistance).',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'מטבולי סינדרום (Metabolic Syndrome) מאובחן כשמתקיימים 3 מתוך ארבעה קריטריונים.', src: ['cad6-coronary:p15'] }
        ]
      },
      {
        kind: 'findings',
        title: 'הקריטריון של סוכר בצום',
        items: [
          { t: 'סוכר בדם בצום מעל 100 mg% (Insulin resistance).', src: ['cad6-coronary:p15'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שאר הקריטריונים של מטבולי סינדרום',
        items: [
          { t: 'השמנה מרכזית: מעל 102 ס"מ אצל גברים ומעל 88 ס"מ אצל נשים.', src: ['cad6-coronary:p15'] },
          { t: 'Dyslipidemia: HDL פחות מ-40, Triglycerides מעל 150 – או נטילת תרופות להורדה.', src: ['cad6-coronary:p15'] },
          { t: 'לחץ דם מעל 130/85 קבוע (או נטילת תרופות).', src: ['cad6-coronary:p15'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['metabolic-syndrome', 'diabetes', 'cad'],
      treatments: ['lifestyle-modification'],
      medications: ['beta-blockers'],
      tests: ['laboratory-tests', 'lipid-profile', 'blood-pressure-measurement']
    },
    quiz: [
      {
        q: 'מעל איזה ערך של סוכר בצום מוגדר קריטריון למטבולי סינדרום?',
        options: ['130 mg%', '85 mg%', '100 mg%', '150 mg%'],
        answer: 2,
        explain: 'סוכר בדם בצום מעל 100 mg% הוא אחד מהקריטריונים למטבולי סינדרום (Insulin resistance).',
        src: ['cad6-coronary:p15']
      },
      {
        q: 'כמה מתוך ארבעת הקריטריונים של מטבולי סינדרום צריכים להתקיים?',
        options: ['2 מתוך 4', '1 מתוך 4', 'כל ארבעת הקריטריונים', '3 מתוך 4'],
        answer: 3,
        explain: 'לאבחון מטבולי סינדרום צריכים להתקיים 3 מתוך ארבעת הקריטריונים.',
        src: ['cad6-coronary:p15']
      },
      {
        q: 'מעל איזה ערך (בס"מ) מוגדרת השמנה מרכזית אצל גברים?',
        options: ['מעל 102 ס"מ', 'מעל 100 ס"מ', 'מעל 88 ס"מ', 'מעל 130 ס"מ'],
        answer: 0,
        explain: 'השמנה מרכזית אצל גברים מוגדרת מעל 102 ס"מ, ואצל נשים מעל 88 ס"מ.',
        src: ['cad6-coronary:p15']
      }
    ]
  },
  {
    id: 'right-heart-catheterization',
    nameHe: 'צנתור ימני',
    nameEn: 'Right heart catheterization',
    aka: ['Rt. Cardiac Catheterization', 'צנתור ימני', 'Pulmonary catheter'],
    category: 'invasive',
    summary: 'בצנתור ימני מכניסים צנתר ריאתי (Pulmonary catheter) דרך העלייה הימנית והחדר הימני ועד לעורק הריאתי. סיבוכיו כוללים הפרעות קצב, כיווץ ורידים, זיהום במקום הכנסת הקטטר והתנקבות שריר הלב.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'צנתור ימני (Rt. Cardiac Catheterization): הצנתר נכנס לעלייה ימנית, עובר לחדר ימני ומגיע לעורק הריאתי.', src: ['hemodynamics-tests:p48'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'הפעולה',
        items: [
          { t: 'פעולה פולשנית: תחת פלואורוסקופיה מכניסים צנתר ומתקדמים לאורך כלי הדם תוך הזרקת חומרי ניגוד.', src: ['hemodynamics-tests:p42'] },
          { t: 'בודקים לחצים ורמות חמצון בעליות ובחדרי הלב.', src: ['hemodynamics-tests:p42'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוכים',
        items: [
          { t: 'סיבוכי צנתור ימני: הפרעות קצב, כיווץ ורידים, זיהום במקום הכנסת הקטטר והתנקבות שריר הלב.', src: ['hemodynamics-tests:p48'] },
          { t: 'דום לב הוא סיבוך נדיר של צנתור ימני.', src: ['hemodynamics-tests:p48'] },
          { t: 'PE נמנה בין הסיבוכים של צנתור ימני.', src: ['hemodynamics-tests:p47'] },
          { t: 'סיבוכים כמו Stroke ו-MI מיוחסים לצנתור שמאלי.', src: ['hemodynamics-tests:p47'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['pulmonary-embolism', 'cardiac-arrest'],
      treatments: ['nursing-before-catheterization', 'nursing-after-catheterization'],
      medications: ['iodinated-contrast'],
      tests: ['cardiac-catheterization', 'left-heart-catheterization', 'cvp', 'hemodynamic-monitoring', 'fluoroscopy', 'laboratory-tests', 'eps', 'normal-chamber-pressures']
    },
    quiz: [
      {
        q: 'מה הנתיב שעובר הצנתר בצנתור ימני?',
        options: ['עלייה ימנית → חדר ימני → עורק ריאתי', 'עלייה שמאלית → חדר שמאלי → אאורטה', 'חדר ימני → אאורטה', 'עורק רדיאלי → אאורטה → חדר שמאלי'],
        answer: 0,
        explain: 'בצנתור ימני הצנתר נכנס לעלייה ימנית, עובר לחדר ימני ומגיע לעורק הריאתי.',
        src: ['hemodynamics-tests:p48']
      },
      {
        q: 'איזה סיבוך של צנתור ימני נחשב נדיר?',
        options: ['הפרעות קצב', 'זיהום במקום הכנסת הקטטר', 'דום לב', 'כיווץ ורידים'],
        answer: 2,
        explain: 'סיבוכי הצנתור הימני כוללים הפרעות קצב, כיווץ ורידים, זיהום והתנקבות שריר הלב; דום לב הוא סיבוך נדיר.',
        src: ['hemodynamics-tests:p48']
      },
      {
        q: 'סיבוכים כמו Stroke ו-MI נקשרים לאיזה סוג צנתור?',
        options: ['צנתור ימני', 'EPS', 'צנתור שמאלי', 'בדיקת מאמץ'],
        answer: 2,
        explain: 'Stroke ו-MI מופיעים כסיבוכים של הצנתור השמאלי, ואילו בצנתור הימני הסיבוכים הם הפרעות קצב, כיווץ ורידים, זיהום והתנקבות שריר הלב.',
        src: ['hemodynamics-tests:p48', 'hemodynamics-tests:p47']
      }
    ]
  },
  {
    id: 'eps',
    nameHe: 'בדיקה אלקטרופיזיולוגית (EPS)',
    nameEn: 'Electrophysiological study (EPS)',
    aka: ['EPS', 'Electrophysiological Study', 'Electrophysiological'],
    category: 'invasive',
    summary: 'EPS היא בדיקה פולשנית שבה נותנים גירוי חשמלי ללב כדי לזהות את מקור הפרעת הקצב. הבדיקה נותנת מידע על AVN ועל יעילות תרופות אנטיאריתמיות, ועוזרת לבחור או לבצע טיפול בצריבה (Ablation).',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'EPS היא בדיקה פולשנית שבמהלכה נותנים גירוי חשמלי ללב, כדי לראות היכן נמצא מקור הפרעת הקצב ממנה סובל המטופל.', src: ['hemodynamics-tests:p56'] }
        ]
      },
      {
        kind: 'indications',
        title: 'למי עושים',
        items: [
          { t: 'מטופלים עם Syncope, Palpitation, מי שעברו דום לב או הפרעות קצב מהירות.', src: ['hemodynamics-tests:p56'] },
          { t: 'ב-SVT, כאשר אין אפשרות לזהות גלי P, עושים EPS כדי לזהות את המקור, שיכול להיות בכל מקום בעליות.', src: ['ecg2-atrial:p25'] }
        ]
      },
      {
        kind: 'purpose',
        title: 'מידע וטיפול',
        items: [
          { t: 'הבדיקה נותנת מידע על AVN ועל יעילות תרופות אנטיאריתמיות, ועוזרת לבחור ולבצע טיפולים (Ablation).', src: ['hemodynamics-tests:p56'] },
          { t: 'בטיפול בפרפור עליות, צריבה (Ablation) מופיעה אחרי EPS.', src: ['ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'ביצוע',
        items: [
          { t: 'הבדיקה נעשית רק בחדר צנתורים.', src: ['hemodynamics-tests:p56'] },
          { t: 'רכיבים שמופיעים בתהליך הבדיקה: Pulmonary vein, Left atrium, Superior/Inferior vena cava, Right atrium, Treated areas, Mapping catheter ו-Ablation catheter.', src: ['hemodynamics-tests:p56'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוכים',
        items: [
          { t: 'הסיבוכים דומים לאלה של צנתור.', src: ['hemodynamics-tests:p56'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['svt', 'palpitations', 'tachyarrhythmia', 'cardiac-arrest', 'afib', 'accessory-pathways', 'vt'],
      treatments: ['ablation'],
      medications: ['antiarrhythmic-classes', 'class-iii-antiarrhythmics'],
      tests: ['cardiac-catheterization', 'right-heart-catheterization', 'tee']
    },
    quiz: [
      {
        q: 'מה נעשה במהלך בדיקת EPS?',
        options: ['נותנים גירוי חשמלי ללב לאיתור מקור הפרעת הקצב', 'מודדים לחץ בוורידי המרכזי (CVP) בלבד', 'מבצעים הדמיית הד דרך הוושט', 'מזריקים חומר ניגוד לוורידי הריאה בלבד'],
        answer: 0,
        explain: 'בזמן בדיקת EPS נותנים גירוי חשמלי ללב כדי לזהות את מקור הפרעת הקצב.',
        src: ['hemodynamics-tests:p56']
      },
      {
        q: 'מתי נדרשת בדיקת EPS לזיהוי מקור SVT?',
        options: ['כאשר הקצב סדיר ואיטי', 'כאשר לחץ הדם תקין', 'לפני מתן Warfarin', 'כאשר אין אפשרות לזהות גלי P'],
        answer: 3,
        explain: 'כאשר אין אפשרות לזהות גלי P, עורכים EPS לזיהוי מקור ה-SVT.',
        src: ['ecg2-atrial:p25']
      },
      {
        q: 'בדיקת EPS נותנת מידע על מה?',
        options: ['רמות אשלגן בדם', 'AVN ויעילות תרופות אנטיאריתמיות', 'נפח שתן', 'ערך ה-INR בלבד'],
        answer: 1,
        explain: 'בדיקת EPS נותנת מידע על ה-AVN ועל יעילות התרופות האנטיאריתמיות.',
        src: ['hemodynamics-tests:p56']
      }
    ]
  }
);
