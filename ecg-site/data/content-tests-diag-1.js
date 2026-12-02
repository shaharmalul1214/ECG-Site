window.CONTENT = window.CONTENT || {};
(CONTENT.tests = CONTENT.tests || []).push(
  {
    id: 'ecg',
    nameHe: 'אלקטרוקרדיוגרם (אק״ג) 12 לידים',
    nameEn: 'Electrocardiogram (ECG) / 12-lead ECG',
    aka: ['אק"ג', 'EKG', 'ECG', '12 לידים', 'אלקטרוקרדיוגרם'],
    category: 'ecg-monitoring',
    summary: 'רישום הפעילות החשמלית של הלב באמצעות מכשיר קרדיוגרף. אק"ג שלם מחובר ל-12 לידים, ומשמש לאבחון הפרעות קצב, הפרעות אלקטרוליטריות, הרעלות תרופתיות ותסמונות לבביות חריפות.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'אק"ג (ELECTRO-CARDIOGRAM) הוא רישום הפעילות החשמלית של הלב ע"י מכשיר קרדיוגרף.', src: ['ecg1-basics:p3'] },
        { t: 'באמצעותו ניתן ללמוד על אופן התקדמות הגל החשמלי המפעיל את שריר הלב וגורם להתכווצותו.', src: ['ecg1-basics:p3'] }
      ] },
      { kind: 'purpose', title: 'מטרות', items: [
        { t: 'האק"ג משמש לזיהוי בעיות בלב, כרוניות וחריפות.', src: ['ecg1-basics:p4'] },
        { t: 'הוא משמש לגילוי הפרעות בקצב פעולת הלב.', src: ['ecg1-basics:p4'] },
        { t: 'הוא מסייע לגלות הפרעות הנובעות משיבוש ברמת המלחים בגוף או מהרעלת תרופות.', src: ['ecg1-basics:p4'] },
        { t: 'באבחון תסמונת כלילית חריפה (ACS) נכללים סימנים וסימפטומים, אק"ג 12 חיבורים, בדיקות דם לביומרקרים ואקו לב.', src: ['cad6-coronary:p22'] },
        { t: 'ב-NSTEMI ו-STEMI נרשם אק"ג ראשון תוך 10 דקות מהגעת המטופל, ואחריו רישומים חוזרים למעקב.', src: ['cad6-coronary:p25'] },
        { t: 'בטיפול הסיעודי במטופל עם ACS כלול ביצוע אק"ג.', src: ['cad6-coronary:p47'] }
      ] },
      { kind: 'procedure', title: 'לידים ורישום', items: [
        { t: 'לאק"ג שלם מחברים 12 לידים, והמכשיר "מצלם" את הלב מ-12 זוויות שונות.', src: ['ecg1-basics:p7'] },
        { t: 'מחברים 4 אלקטרודות. הלידים הגפיים הם 6 (3 × 2 זוויות): I, II, III, aVR, aVL, aVF.', src: ['ecg1-basics:p7'] },
        { t: 'בנוסף מחברים 6 לידי חזה (לידים צפיים): V1, V2, V3, V4, V5, V6.', src: ['ecg1-basics:p7'] },
        { t: 'בפריסה הסטנדרטית של הרצועה: בשורה הראשונה I, aVR, V1, V4; בשנייה II, aVL, V2, V5; בשלישית III, aVF, V3, V6.', src: ['ecg2-atrial:p24', 'ecg1-basics:p24'] },
        { t: 'הרישום כולל רצועת קצב (rhythm strip), שהיא ליד II.', src: ['ecg2-atrial:p24', 'ecg5-electrolytes:p6'] },
        { t: 'נתוני הרישום: מהירות 25 mm/s ורגישות 10 mm/mV.', src: ['ecg2-atrial:p24', 'ecg1-basics:p31'] }
      ] },
      { kind: 'findings', title: 'שלבי הקריאה ומדידות', items: [
        { t: 'שלבי הקריאה: קיצוב, קצב, גלי P, מרווח PR, אורך QRS ו-T, ואורך QT.', src: ['ecg1-basics:p41'] },
        { t: 'בקריאת רצועה סינוסית (NSR) נבדקים: קיצוב; קצב עליות וחדרים; משך ומבנה של QRS; גל P; מרווח PR; ויחס P:QRS.', src: ['ecg2-atrial:p2'] },
        { t: 'בקצב סדיר: דוגמה לחישוב – 300 ÷ 4 = 75.', src: ['ecg1-basics:p31'] },
        { t: 'בקצב לא סדיר בוחנים קטע של 3 שניות (15 משבצות גדולות) או של 6 שניות (30 משבצות גדולות), וסופרים בו את קומפלקסי QRS.', src: ['ecg1-basics:p30'] },
        { t: 'דוגמה: 5 קומפלקסים ב-6 שניות → 5 × 10 = 50 לדקה (בערך 50 דופק).', src: ['ecg1-basics:p30'] },
        { t: 'דוגמה למדידת מרווחים: PR = 160 ms; QT = 360 ms; HR = 75/min; QRS = 100 ms.', src: ['ecg1-basics:p38'] },
        { t: 'את מרווח ה-QT מציינים כ-"QT INTERVAL".', src: ['ecg1-basics:p38'] },
        { t: 'J Point הוא הנקודה שבה מסתיים ה-QRS.', src: ['cad6-coronary:p25'] },
        { t: 'תיבת J Point: בחיבורי גפיים – 1 mm, ובחיבורי חזה – 2 mm; נמשכת 0.06–0.08 שנייה; 2 חיבורים צמודים.', src: ['cad6-coronary:p25'] }
      ] },
      { kind: 'notes', title: 'דוגמאות בתסמונת כלילית חריפה (ACS)', items: [
        { t: 'בדוגמאות ל-ACS מוצג אק"ג 12 לידים בפריסה הסטנדרטית, עם הכותרות Inferior, Anterior-Lateral ו-Lateral.', src: ['cad6-coronary:p64', 'cad6-coronary:p65', 'cad6-coronary:p66'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: אלקטרוליטים = א.ק.ג. | 12 לידים.', src: ['ecg5-electrolytes:p1'] }
    ],
    related: { conditions: ['acs', 'stemi', 'nstemi', 'ischemia', 'chest-pain', 'pac', 'svt', 'aflutter', 'paf', 'caf', 'raf', 'afib', 'nsr', 'sinus-tachy', 'sinus-brady', 'bradycardia', 'tachyarrhythmia', 'dysrhythmia', 'sinus-arrhythmia', 'av-block', 'avb1', 'avb2-mobitz1', 'avb2-mobitz2', 'avb3', 'rbbb', 'lbbb', 'loss-of-capture', 'undersensing', 'oversensing', 'loss-of-pacing', 'pacemaker-complications', 'lead-displacement', 'angina', 'angina-variant', 'mi', 'old-mi', 'pathological-q', 'anterior-mi', 'inferior-mi', 'lateral-mi', 'anterolateral-mi', 'posterior-mi', 'cad', 'cardiogenic-shock', 'hyperk', 'hypok', 'hyperca', 'hypoca', 'hypomg', 'electrolyte-disturbances', 'digitalis-effect', 'digitalis-toxicity', 'hypertension', 'stroke', 'valvular-disease', 'pvc', 'bigeminy', 'trigeminy', 'quadrigeminy', 'pvc-couplets', 'pvc-multifocal', 'r-on-t', 'vt', 'vf', 'torsades', 'long-qt', 'asystole', 'pea', 'idioventricular'], treatments: ['acs-immediate-care', 'nursing-care-acs', 'pci', 'nursing-before-catheterization', 'vagal-maneuvers', 'defibrillation', 'precordial-thump', 'nursing-care-arrhythmia', 'pacemaker-assessment', 'pacemaker-patient-teaching', 'transcutaneous-pacing', 'pacing-sensing', 'temporary-pacemaker', 'av-sequential-pacing', 'ventricular-pacing', 'atrial-pacing'], medications: ['thrombolytics', 'digoxin', 'calcium-channel-blockers', 'isoproterenol'], tests: ['cardiac-monitor', 'telemetry', 'holter-monitor', 'exercise-stress-test', 'tte', 'troponin', 'cardiac-catheterization', 'left-heart-catheterization', 'potassium-level', 'ck-mb', 'myoglobin', 'chest-pain-assessment', 'vital-signs'] },
    quiz: [
      { q: 'מה רושם האק"ג?', options: ['הפעילות החשמלית של הלב', 'רמת הסוכר בדם', 'זרימת הדם בכלילים', 'רמת החמצן בדם'], answer: 0, explain: 'אק"ג הוא רישום הפעילות החשמלית של הלב ע"י מכשיר קרדיוגרף.', src: ['ecg1-basics:p3'] },
      { q: 'כמה לידים כוללת רישום אק"ג שלם?', options: ['3', '4', '6', '12'], answer: 3, explain: 'לאק"ג שלם מחברים 12 לידים: 6 לידים גפיים ו-6 לידי חזה. המכשיר "מצלם" את הלב מ-12 זוויות שונות.', src: ['ecg1-basics:p7'] },
      { q: 'כיצד מחשבים דופק בקצב לא סדיר?', options: ['מחלקים 300 במספר המשבצות הקטנות', 'סופרים גלי P בקטע של 3 שניות ומכפילים ב-20', 'סופרים את הקומפלקסים בקטע של 6 שניות (30 משבצות גדולות) ומכפילים ב-10', 'מודדים רק את מרווח PR'], answer: 2, explain: 'בקצב לא סדיר בוחנים קטע של 3 או 6 שניות וסופרים בו את קומפלקסי QRS. דוגמה: 5 קומפלקסים ב-6 שניות = 5 × 10 = 50 לדקה.', src: ['ecg1-basics:p30'] },
      { q: 'אילו לידים שייכים לקבוצת הלידים הגפיים?', options: ['V1, V2, V3, V4, V5, V6', 'I, II, III, V1, V2, V3', 'I, II, III, aVR, aVL, aVF', 'aVR, aVL, aVF, V6'], answer: 2, explain: 'שישה לידים גפיים: I, II, III, aVR, aVL, aVF. שישה לידי החזה: V1–V6.', src: ['ecg1-basics:p7'] }
    ]
  },
  {
    id: 'telemetry',
    nameHe: 'טלמטריה',
    nameEn: 'Telemetry',
    aka: ['Telemetry'],
    category: 'ecg-monitoring',
    summary: 'מערכת אלחוטית: משדר הפועל על סוללה שולח גלי רדיו למסך בתחנת האחיות, ומאפשר ניידות למטופל.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'טלמטריה היא מערכת אלחוטית: המשדר שולח גלי רדיו למסך בתחנת אחות.', src: ['ecg2-atrial:p43'] },
        { t: 'המשדר עובד על סוללה.', src: ['ecg2-atrial:p43'] }
      ] },
      { kind: 'purpose', title: 'יתרון', items: [
        { t: 'המערכת מאפשרת ניידות למטופל.', src: ['ecg2-atrial:p43'] }
      ] }
    ],
    related: { conditions: [], treatments: [], medications: [], tests: ['ecg', 'cardiac-monitor', 'holter-monitor'] },
    quiz: [
      { q: 'מה היתרון העיקרי של מערכת טלמטריה?', options: ['מאפשרת ניידות למטופל', 'עובדת רק בחיבור לחשמל הרשת', 'משדרת בכבל למסך בחדר המטופל', 'אינה דורשת מסך בתחנת האחיות'], answer: 0, explain: 'הטלמטריה היא מערכת אלחוטית שמאפשרת ניידות למטופל. המשדר עובד על סוללה.', src: ['ecg2-atrial:p43'] },
      { q: 'כיצד מועבר המידע מהמשדר של הטלמטריה למסך?', options: ['בשיחת טלפון לרופא', 'בכבל למכשיר הרשמה על החגורה', 'בגלי רדיו למסך בתחנת אחות', 'בדואר אלקטרוני לאחות'], answer: 2, explain: 'המשדר של הטלמטריה שולח גלי רדיו למסך בתחנת אחות.', src: ['ecg2-atrial:p43'] }
    ]
  },
  {
    id: 'holter-monitor',
    nameHe: 'הולטר (Holter)',
    nameEn: 'Holter monitor',
    aka: ['Holter', 'הולטר'],
    category: 'ecg-monitoring',
    summary: 'שיטת רישום אק"ג שבה מכשיר הרשמה קטן מחובר לחגורה של המטופל. הבדיקה כוללת 4 אלקטרודות דביקות על החזה ו-5 כבלים.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Holter הוא שיטת רישום אק"ג.', src: ['ecg2-atrial:p44'] },
        { t: 'מכשיר ההרשמה הקטן מחובר לחגורה של המטופל.', src: ['ecg2-atrial:p44'] }
      ] },
      { kind: 'procedure', title: 'ציוד', items: [
        { t: '4 אלקטרודות דביקות על החזה, המחוברות לחוטים.', src: ['ecg2-atrial:p44'] },
        { t: '5 כבלים עם מחברי לחץ.', src: ['ecg2-atrial:p44'] }
      ] }
    ],
    related: { conditions: ['afib'], treatments: [], medications: [], tests: ['ecg', 'telemetry', 'cardiac-monitor'] },
    quiz: [
      { q: 'כמה אלקטרודות דביקות מודבקות על החזה בבדיקת הולטר?', options: ['2', '3', '4', '6'], answer: 2, explain: 'בהולטר מודבקות 4 אלקטרודות דביקות על החזה, המחוברות לחוטים.', src: ['ecg2-atrial:p44'] },
      { q: 'היכן מחובר מכשיר ההרשמה הקטן בבדיקת הולטר?', options: ['לזרוע המטופל', 'לחגורה של המטופל', 'למסך בתחנת האחיות', 'לצווארון החולה'], answer: 1, explain: 'מכשיר ההרשמה הקטן של ההולטר מחובר לחגורה של המטופל.', src: ['ecg2-atrial:p44'] },
      { q: 'בדיקת הולטר היא שיטה ל:', options: ['רישום אק"ג', 'בדיקת דם לביומרקרים', 'הדמיית הלב באולטרסאונד', 'צנתור לבבי'], answer: 0, explain: 'הולטר היא שיטת רישום אק"ג, שבה המכשיר הקטן מחובר לחגורה של המטופל.', src: ['ecg2-atrial:p44'] }
    ]
  },
  {
    id: 'cardiac-monitor',
    nameHe: 'מוניטור לבבי',
    nameEn: 'Cardiac monitor (Bed Side Monitor)',
    aka: ['Bed Side Monitor', 'מוניטור', 'מוניטור אק"ג'],
    category: 'ecg-monitoring',
    summary: 'מוניטור ליד המיטה (Bed Side Monitor) לניטור קצב, שמסכו מוצב על זרוע מעל המיטה. הוא מיועד לחולים בסכנה לפתח הפרעות קצב והולכה, וביחידות טיפול נמרץ – לשינויים איסכמיים. המטופל מחובר אליו בעת טיפולים ובדיקות שונות.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Bed Side Monitor הוא מוניטור ליד המיטה, שהמסך שלו מוצב על זרוע מעל המיטה.', src: ['ecg2-atrial:p42'] }
      ] },
      { kind: 'purpose', title: 'מטרות', items: [
        { t: 'המוניטור מיועד לחולים הנמצאים בסכנה לפתח הפרעות קצב והולכה.', src: ['ecg2-atrial:p42'] },
        { t: 'ביחידות טיפול נמרץ הוא משמש לזיהוי שינויים איסכמיים.', src: ['ecg2-atrial:p42'] }
      ] },
      { kind: 'procedure', title: 'מתי מחברים למוניטור', items: [
        { t: 'אחרי VF (CPR, דפיברילציה, ICU) מחברים את המטופל למוניטור, ועוקבים אחר חום הגוף, אומדן מערכת העצבים, סימנים חיוניים, סוכר, תפקודי קרישה ואלקטרוליטים.', src: ['ecg3-ventricular:p24'] },
        { t: 'ב-Cardioversion מחברים למוניטור, וסימנים חיוניים נבדקים גם אחרי הפעולה.', src: ['ecg3-ventricular:p33'] },
        { t: 'בטיפול מיידי ב-ACS מחברים למוניטור ומבצעים אק"ג תוך 10 דקות מרגע דיווח על כאב.', src: ['cad6-coronary:p32', 'cad6-coronary:p33'] },
        { t: 'בטיפול תרומבוליטי (טיפול סיעודי): חיבור למוניטור, וכן "למנוע אומדן רציף של ל.ד." (הניסוח כפי שבחומר הקורס, ללא הסבר נוסף).', src: ['cad6-coronary:p46'] },
        { t: 'במבחן מאמץ: מעקב אק"ג, לחץ דם, חום העור ומראה המטופל.', src: ['hemodynamics-tests:p25'] },
        { t: 'ב-TEE: מעקב הכרה, לחץ דם, אק"ג וסטורציה.', src: ['hemodynamics-tests:p31'] },
        { t: 'ב-PET מחברים למוניטור לפני הבדיקה.', src: ['hemodynamics-tests:p40'] },
        { t: 'אחרי צנתור (טיפול סיעודי אחרי) מחברים למוניטור למשך 24–48 שעות.', src: ['hemodynamics-tests:p53'] }
      ] },
      { kind: 'nursing-after', title: 'מעקב לאחר פעולה', items: [
        { t: 'לאחר השתלת קוצב קבוע נדרש אשפוז של 24 שעות לפחות.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'מעקב במוניטור ובאק"ג נועד לזיהוי תפקוד הקוצב והפרעות הקצב: non sensing ו-non pacing.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'בהתערבות סיעודית בהפרעות קצב מחברים את המטופל למוניטור, ובודקים כל 4 שעות: אומדן בצקות, החזר קפילרי, סימנים חיוניים ועור.', src: ['ecg2-atrial:p4'] },
        { t: 'לאחר בדיקות דם (אנזימים ואלקטרוליטים) נדרש מעקב.', src: ['ecg2-atrial:p4'] }
      ] }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: VT על המוניטור – הטיפולים הרלוונטיים הם Amiodarone, Cardioversion ו-Defibrillator.', src: ['ecg3-ventricular:p17'] }
    ],
    related: { conditions: ['vt', 'vf', 'av-block', 'pacemaker-complications', 'ischemia', 'acs', 'pac', 'dysrhythmia', 'undersensing', 'oversensing', 'cardiogenic-shock', 'pvc', 'pvc-couplets'], treatments: ['cardioversion', 'defibrillation', 'thrombolysis', 'pacemaker-assessment', 'permanent-pacemaker', 'nursing-after-catheterization', 'nursing-before-catheterization', 'nursing-care-arrhythmia', 'pacemaker-patient-teaching', 'icu-care-after-vf'], medications: ['amiodarone', 'isoproterenol', 'epinephrine', 'vasopressin'], tests: ['ecg', 'telemetry', 'holter-monitor', 'exercise-stress-test', 'tee', 'pet', 'cardiac-catheterization', 'vital-signs'] },
    quiz: [
      { q: 'למי מיועד מוניטור לבבי (Bed Side Monitor)?', options: ['לבדיקת מבחן מאמץ בלבד', 'לחולים שאינם זקוקים לניטור', 'לחולים עם מחלת כליות בלבד', 'לחולים הנמצאים בסכנה לפתח הפרעות קצב והולכה'], answer: 3, explain: 'המוניטור מיועד לחולים בסכנה לפתח הפרעות קצב והולכה, וביחידות טיפול נמרץ – לשינויים איסכמיים.', src: ['ecg2-atrial:p42'] },
      { q: 'לאחר צנתור לב, כמה זמן נדרש להיות מחובר למוניטור?', options: ['שעה אחת', '24–48 שעות', 'שבוע', 'אינו נדרש'], answer: 1, explain: 'לאחר צנתור המטופל מחובר למוניטור 24–48 שעות.', src: ['hemodynamics-tests:p53'] },
      { q: 'במטופל עם תסמונת כלילית חריפה (ACS) המדווח על כאב, תוך כמה זמן מחברים למוניטור ומבצעים אק"ג?', options: ['רק לאחר 24 שעות', 'רק לאחר בדיקת דם', 'תוך 10 דקות מרגע דיווח על הכאב', 'רק לאחר צנתור'], answer: 2, explain: 'בטיפול מיידי בתסמונת כלילית חריפה מחברים למוניטור ומבצעים אק"ג תוך 10 דקות מרגע דיווח על כאב.', src: ['cad6-coronary:p33'] }
    ]
  },
  {
    id: 'exercise-stress-test',
    nameHe: 'מבחן מאמץ',
    nameEn: 'Exercise stress test',
    aka: ['Stress test', 'מבחן מאמץ', 'מבחן מאמץ לבבי'],
    category: 'ecg-monitoring',
    summary: 'בדיקה שבה המטופל מבצע פעילות גופנית (למשל הליכה על הליכון) תוך מעקב אק"ג, לחץ דם, חום העור ומראה המטופל. משמשת לאבחון CAD, לזיהוי סיבת כאבי חזה ולהערכת הלב לאחר MI או ניתוח לב. הבדיקה יכולה להיות פיזית או תרופתית.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'מבחן מאמץ יכול להיות פיזי או תרופתי.', src: ['hemodynamics-tests:p25'] },
        { t: 'במהלך הבדיקה המטופל הולך על הליכון, אלקטרודות מחוברות לחזה ומכשיר אק"ג, והאחות בודקת לחץ דם.', src: ['hemodynamics-tests:p24'] }
      ] },
      { kind: 'purpose', title: 'מטרות', items: [
        { t: 'המבחן משמש לאבחון CAD ולזיהוי סיבת כאבי בחזה.', src: ['hemodynamics-tests:p24'] },
        { t: 'הוא בודק את פעילות הלב לאחר MI או ניתוח לב.', src: ['hemodynamics-tests:p24'] },
        { t: 'הוא מאפשר לראות את יעילות התרופות הקרדיאליות ואת שלבי הופעת הפרעות הקצב.', src: ['hemodynamics-tests:p24'] },
        { t: 'הוא משמש לקביעת מטרות ולתכנון שיקום לבבי או פעילות פיזית אחרת.', src: ['hemodynamics-tests:p24'] },
        { t: 'בהקשר של ACS, בדיקות נוספות כוללות בדיקות דם ומבחן מאמץ.', src: ['cad6-coronary:p8'] }
      ] },
      { kind: 'procedure', title: 'ביצוע', items: [
        { t: 'במהלך הבדיקה עוקבים אחר אק"ג, לחץ דם, חום העור ומראה המטופל.', src: ['hemodynamics-tests:p25'] },
        { t: 'הבדיקה נמשכת 1–3 שעות בסך הכול, מתוכן 20 דקות על הליכון.', src: ['hemodynamics-tests:p25'] },
        { t: 'הבדיקה מסתיימת כאשר מופיעים סימני איסכמיה לבבית, או כאשר דופק המטופל מגיע למקסימום המתוכנן.', src: ['hemodynamics-tests:p25'] },
        { t: 'למטופלים שלא יכולים לבצע פעילות פיזית ניתן לבצע אקו-סטרס תרופתי (Dobutamine, Dipyridamole, Adenosine או regadenoson).', src: ['hemodynamics-tests:p25'] },
        { t: 'הדמיית Myocardial Perfusion Imaging מבוצעת בדרך כלל בשילוב עם מבחן מאמץ.', src: ['hemodynamics-tests:p34'] }
      ] },
      { kind: 'preparation', title: 'הכנה', items: [
        { t: 'לפני הבדיקה: צום של 4 שעות.', src: ['hemodynamics-tests:p26'] },
        { t: 'אין לשתות קפה (או משקה עם קפאין) ואלכוהול, ואין לעשן.', src: ['hemodynamics-tests:p26'] },
        { t: 'באותו יום אין לקחת חוסמי בטא.', src: ['hemodynamics-tests:p26'] },
        { t: 'להפסיק את Aminophylline, Theophylline ו-Dipyridamole 24–48 שעות לפני הבדיקה.', src: ['hemodynamics-tests:p26'] },
        { t: 'יש להביא בגדים ונעליים המתאימים לפעילות פיזית.', src: ['hemodynamics-tests:p26'] }
      ] },
      { kind: 'nursing-after', title: 'אחרי הבדיקה', items: [
        { t: 'יש לעקוב אחר לחץ הדם והדופק עד לחזרתם ל-base line של המטופל.', src: ['hemodynamics-tests:p27'] },
        { t: 'אין לעשות דוש חם במשך שעתיים.', src: ['hemodynamics-tests:p27'] }
      ] },
      { kind: 'findings', title: 'ממצאים', items: [
        { t: 'איסכמיה שקטה (silent ischemia): קיימות הוכחות אובייקטיביות לאיסכמיה, למשל במבחן מאמץ, אך המטופל אינו מדווח על כאבים ("אין כאב").', src: ['cad6-coronary:p13'] }
      ] }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: להפסיק תרופות שיכולות להשפיע על תוצאות מבחן המאמץ.', src: ['hemodynamics-tests:p24'] }
    ],
    related: { conditions: ['cad', 'chest-pain', 'silent-ischemia', 'angina-stable', 'mi', 'angina', 'ischemia', 'smoking'], treatments: ['cardiac-rehabilitation'], medications: ['theophylline', 'dipyridamole', 'adenosine', 'dobutamine', 'beta-blockers', 'radioisotopes'], tests: ['ecg', 'cardiac-monitor', 'pharmacological-stress-test', 'tte', 'cardiac-catheterization', 'mpi', 'chest-pain-assessment'] },
    quiz: [
      { q: 'כמה שעות צום נדרשות לפני מבחן מאמץ?', options: ['2', '8', '4', '12'], answer: 2, explain: 'לפני מבחן מאמץ נדרש צום של 4 שעות.', src: ['hemodynamics-tests:p26'] },
      { q: 'מתי מסתיים מבחן מאמץ?', options: ['לאחר שעה בדיוק', 'לאחר שנמדד חום העור בלבד', 'כשיש סימני איסכמיה לבבית או כשהדופק הגיע למקסימום המתוכנן', 'כשהמטופל מבקש לדבר עם הרופא בלבד'], answer: 2, explain: 'מבחן המאמץ מסתיים כשיש סימני איסכמיה לבבית או כשדופק המטופל מגיע למקסימום המתוכנן.', src: ['hemodynamics-tests:p25'] },
      { q: 'איזו תרופה יש להפסיק 24–48 שעות לפני מבחן מאמץ?', options: ['Dobutamine', 'Aminophylline', 'Adenosine', 'Regadenoson'], answer: 1, explain: 'יש להפסיק Aminophylline, Theophylline ו-Dipyridamole 24–48 שעות לפני הבדיקה. Dobutamine, Adenosine ו-regadenoson הן תרופות של אקו-סטרס תרופתי, לא תרופות שמפסיקים לפני מבחן מאמץ.', src: ['hemodynamics-tests:p26'] }
    ]
  },
  {
    id: 'chest-xray',
    nameHe: 'צילום חזה',
    nameEn: 'Chest X-ray',
    aka: ['צילום רנטגן חזה', 'Thorax PA', 'רנטגן חזה'],
    category: 'imaging',
    summary: 'צילום רנטגן של החזה (THORAX PA). מטרותיו: קביעת גודל ומיקום הלב, אספקת דם לריאות, ומיקום קוצבים או צנתרים.',
    sections: [
      { kind: 'purpose', title: 'מטרות', items: [
        { t: 'הצילום מאפשר לקבוע את גודל ומיקום הלב.', src: ['hemodynamics-tests:p23'] },
        { t: 'הוא מאפשר לבחון את אספקת הדם לריאות.', src: ['hemodynamics-tests:p23'] },
        { t: 'הוא מאפשר לקבוע את מיקום הקוצבים או הצנתרים.', src: ['hemodynamics-tests:p23'] }
      ] },
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'צילום חזה (THORAX PA) הוא צילום רנטגן של החזה.', src: ['hemodynamics-tests:p23', 'ecg4-pacemakers-blocks:p24'] },
        { t: 'צילום החזה מציג תמונה סטטית.', src: ['hemodynamics-tests:p23'] }
      ] },
      { kind: 'findings', title: 'דוגמה לקוצב בצילום חזה', items: [
        { t: 'בצילום חזה PA ניתן לראות גנרטור קוצב מושתל באזור החזה העליון, עם חוט/חוטים היורדים אל הלב.', src: ['ecg4-pacemakers-blocks:p24'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור למבחן: הנושא של צילום חזה ו-Fluoroscopy מיועד ללמידה עצמית, ויהיו עליו שאלות במבחן.', src: ['hemodynamics-tests:p23'] }
    ],
    related: { conditions: [], treatments: ['permanent-pacemaker', 'temporary-pacemaker'], medications: [], tests: ['fluoroscopy', 'tte', 'cardiac-catheterization'] },
    quiz: [
      { q: 'מהן מטרות צילום חזה?', options: ['מדידת רמת הסוכר בדם', 'קביעת גודל ומיקום הלב, אספקת דם לריאות ומיקום קוצבים או צנתרים', 'בדיקת תפקוד הכליות', 'ניטור קצב רציף בבית'], answer: 1, explain: 'מטרות צילום חזה: קביעת גודל ומיקום הלב, אספקת דם לריאות, ומיקום קוצבים או צנתרים.', src: ['hemodynamics-tests:p23'] },
      { q: 'איזו בדיקת הדמיה משמשת לבדיקת מיקומם של קוצב או צנתר בחזה?', options: ['בדיקת הולטר', 'צילום חזה', 'מבחן מאמץ', 'טלמטריה'], answer: 1, explain: 'צילום חזה משמש, בין היתר, לקביעת מיקום קוצבים או צנתרים.', src: ['hemodynamics-tests:p23'] },
      { q: 'מהו צילום חזה (THORAX PA)?', options: ['רישום חשמלי של פעילות הלב', 'בדיקת מאמץ על הליכון', 'הדמיה בצילום רנטגן של החזה', 'בדיקת דם לביומרקרים'], answer: 2, explain: 'צילום חזה (THORAX PA) הוא צילום רנטגן של החזה.', src: ['hemodynamics-tests:p23'] }
    ]
  },
  {
    id: 'fluoroscopy',
    nameHe: 'צילום סרטון (פלואורוסקופיה)',
    nameEn: 'Fluoroscopy',
    aka: ['Fluoroscopy', 'פלואורוסקופיה', 'צילום סרטון'],
    category: 'imaging',
    summary: 'Fluoroscopy – צילום סרטון. צנתור לב מבוצע תחת פלואורוסקופיה: מכניסים צנתר ומתקדמים איתו לאורך כלי הדם.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Fluoroscopy הוא צילום סרטון.', src: ['hemodynamics-tests:p23'] },
        { t: 'דוגמה לתמונת פלואורוסקופיה: צנתר בתוך כלי דם.', src: ['hemodynamics-tests:p23'] }
      ] },
      { kind: 'procedure', title: 'שימוש – צנתור לב', items: [
        { t: 'צנתור לב (Cardiac Catheterization) הוא פעולה פולשנית, המבוצעת תחת פלואורוסקופיה.', src: ['hemodynamics-tests:p42'] },
        { t: 'מכניסים צנתר ומתקדמים איתו לאורך כלי הדם, תוך הזרקת חומרי ניגוד.', src: ['hemodynamics-tests:p42'] },
        { t: 'בצנתור בודקים לחצים ורמות חמצון בעליות ובחדרי הלב.', src: ['hemodynamics-tests:p42'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור למבחן: הנושא של צילום חזה ו-Fluoroscopy מיועד ללמידה עצמית, ויהיו עליו שאלות במבחן.', src: ['hemodynamics-tests:p23'] }
    ],
    related: { conditions: [], treatments: ['pci'], medications: [], tests: ['chest-xray', 'cardiac-catheterization', 'left-heart-catheterization', 'right-heart-catheterization'] },
    quiz: [
      { q: 'איזו הדמיה נקראת בעברית "צילום סרטון"?', options: ['Chest X-ray', 'TTE', 'Fluoroscopy', 'Holter'], answer: 2, explain: 'Fluoroscopy הוא צילום סרטון.', src: ['hemodynamics-tests:p23'] },
      { q: 'תחת איזו הדמיה מבוצע צנתור לב?', options: ['אקו לב דרך הוושט', 'פלואורוסקופיה', 'בדיקת הולטר', 'מבחן מאמץ'], answer: 1, explain: 'צנתור לב מבוצע תחת פלואורוסקופיה: מכניסים צנתר ומתקדמים איתו לאורך כלי הדם תוך הזרקת חומרי ניגוד.', src: ['hemodynamics-tests:p42'] }
    ]
  },
  {
    id: 'pharmacological-stress-test',
    nameHe: 'אקו-סטרס תרופתי',
    nameEn: 'Pharmacological stress test (stress echo)',
    aka: ['stress echo', 'אקו סטרס', 'אקו-סטרס'],
    category: 'imaging',
    summary: 'אקו-סטרס תרופתי הוא בדיקת מאמץ תרופתית, המיועדת למטופלים שלא יכולים לבצע פעילות פיזית. תרופות הבדיקה הן Dobutamine, Dipyridamole, Adenosine ו-regadenoson.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'אקו-סטרס תרופתי מיועד למטופלים שלא יכולים לבצע פעילות פיזית.', src: ['hemodynamics-tests:p25'] }
      ] },
      { kind: 'procedure', title: 'תרופות הבדיקה', items: [
        { t: 'תרופות הבדיקה: מזריקים (Dobutamine), Dipyridamole, Adenosine או regadenoson.', src: ['hemodynamics-tests:p25'] }
      ] },
      { kind: 'notes', title: 'הערות', items: [
        { t: 'בהכנה למבחן מאמץ: להפסיק Aminophylline, Theophylline ו-Dipyridamole 24–48 שעות לפני הבדיקה.', src: ['hemodynamics-tests:p26'] }
      ] }
    ],
    related: { conditions: ['cad', 'ischemia'], treatments: [], medications: ['dobutamine', 'dipyridamole', 'adenosine', 'theophylline', 'radioisotopes'], tests: ['exercise-stress-test', 'tte', 'mpi'] },
    quiz: [
      { q: 'למי מיועד אקו-סטרס תרופתי?', options: ['למטופלים עם צום מוקדם בלבד', 'לכל מטופל לפני ניתוח', 'למטופלים שלא יכולים לבצע פעילות פיזית', 'לילדים בלבד'], answer: 2, explain: 'אקו-סטרס תרופתי מיועד למטופלים שלא יכולים לבצע פעילות פיזית.', src: ['hemodynamics-tests:p25'] },
      { q: 'איזה סוג בדיקה הוא אקו-סטרס תרופתי?', options: ['צנתור לב', 'בדיקת מאמץ תרופתית עם הדמיית אקו', 'בדיקת דם לביומרקרים', 'בדיקת הולטר'], answer: 1, explain: 'אקו-סטרס תרופתי היא בדיקת מאמץ תרופתית, מיועדת למטופלים שלא יכולים לבצע פעילות פיזית.', src: ['hemodynamics-tests:p25'] }
    ]
  },
  {
    id: 'tte',
    nameHe: 'אקו לב דרך החזה (TTE)',
    nameEn: 'Transthoracic echocardiography (TTE)',
    aka: ['TTE', 'אקו לב', 'ECO לב', 'Echo', 'Transthoracic Echocardiography'],
    category: 'imaging',
    summary: 'אולטרסאונד של הלב דרך דופן החזה. נותן מידע על EF, גודל, צורה ותנועה של מרכיבי הלב, pericardial effusion, סיבות לאוושות וכיוון ומהירות זרימת הדם. נמשך 30–45 דקות.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Transthoracic Echocardiography (TTE), או אקו לב, הוא אולטרסאונד (US) שנותן מידע על הלב.', src: ['hemodynamics-tests:p28'] }
      ] },
      { kind: 'purpose', title: 'מידע שנותן', items: [
        { t: 'ה-TTE מאפשר למדוד EF, ומציג את הגודל, הצורה והתנועה של כל מרכיבי הלב.', src: ['hemodynamics-tests:p28'] },
        { t: 'בנוסף הוא מאפשר לאבחן pericardial effusion, לזהות סיבות לאוושות ולראות את כיוון ומהירות זרימת הדם.', src: ['hemodynamics-tests:p28'] },
        { t: 'באבחון ACS נכללת אקו לב, לצד סימנים וסימפטומים, אק"ג 12 חיבורים ובדיקות דם לביומרקרים.', src: ['cad6-coronary:p22'] }
      ] },
      { kind: 'procedure', title: 'משך', items: [
        { t: 'הבדיקה נמשכת 30–45 דקות.', src: ['hemodynamics-tests:p28'] }
      ] },
      { kind: 'notes', title: 'חיסרון', items: [
        { t: 'איכות התמונה ירודה כשהקול עובר דרך עצם, שריר ורקמת ריאה.', src: ['hemodynamics-tests:p28'] }
      ] }
    ],
    related: { conditions: ['acs', 'stemi', 'mi', 'pericarditis', 'heart-failure', 'cardiac-tamponade', 'valvular-disease'], treatments: [], medications: [], tests: ['tee', 'ejection-fraction', 'cardiac-catheterization', 'exercise-stress-test', 'ecg', 'chest-xray', 'pharmacological-stress-test', 'muga', 'cardiac-ct', 'mra'] },
    quiz: [
      { q: 'כמה זמן נמשכת בדיקת TTE?', options: ['5–10 דקות', '2–3 שעות', '30–45 דקות', '24 שעות'], answer: 2, explain: 'בדיקת TTE נמשכת 30–45 דקות.', src: ['hemodynamics-tests:p28'] },
      { q: 'מהו החיסרון העיקרי של TTE?', options: ['איכות תמונה משופרת כשהקול עובר דרך עצם ושריר', 'אינה מאפשרת מדידת EF', 'אינה מאפשרת לראות גודל וצורה של מרכיבי הלב', 'איכות תמונה ירודה כשהקול עובר דרך עצם, שריר ורקמת ריאה'], answer: 3, explain: 'החיסרון של TTE הוא איכות תמונה ירודה כשהקול עובר דרך עצם, שריר ורקמת ריאה. ב-TTE ניתן למדוד EF ולראות גודל וצורה של מרכיבי הלב.', src: ['hemodynamics-tests:p28'] },
      { q: 'איזה מדד תפקודי של הלב ניתן למדוד ב-TTE?', options: ['רמת הסוכר', 'EF', 'ספירת טסיות', 'רמת הברזל'], answer: 1, explain: 'ב-TTE ניתן למדוד EF.', src: ['hemodynamics-tests:p28'] }
    ]
  }
);
