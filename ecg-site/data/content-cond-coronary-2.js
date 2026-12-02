window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'mi',
    nameHe: 'אוטם שריר הלב (MI)',
    nameEn: 'Myocardial infarction (MI)',
    aka: ['MI', 'Myocardial Infarction', 'אוטם חד'],
    category: 'coronary',
    summary: 'אוטם שריר הלב (MI) הוא פגיעה בלתי הפיכה בתאי הרקמה עקב איסכמיה ממושכת. הסיבה לו היא חסימה כמעט מלאה או מלאה של עורק כלילי.',
    criteria: {
      st: 'עליית ST בשלב החריף (Zone of injury), ב-J point: 1 mm בחיבורי גפיים ו-2 mm בחיבורי חזה, נמשכת 0.06–0.08 שנייה, ב-2 חיבורים צמודים',
      qrs: 'גל Q פתולוגי (Abnormal Q) בשלב הנמק (Zone of necrosis)',
      other: 'שלבי השינוי לאורך זמן: ST מורם (דקות אחרי התקף) ← ST הפוך וגל T שלילי עמוק (שעות) ← ST חזר לקו הבסיס עם Q עמוק (שבועות)'
    },
    criteriaSrc: ['cad6-coronary:p25', 'cad6-coronary:p26'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'Infarction – פגיעה בלתי הפיכה בתאים של רקמות עקב איסכמיה ממושכת.', src: ['cad6-coronary:p5'] },
          { t: 'אוטם שריר הלב = MI. הסיבה לו היא חסימה כמעט מלאה או מלאה של עורק כלילי.', src: ['cad6-coronary:p21'] },
          { t: 'ACS (תסמונת כלילית חריפה) – התקף חד של כאבים חזקים או לחץ בחזה, שללא התערבות מידית מביא למוות של תאי שריר הלב (ראו acs).', src: ['cad6-coronary:p21'] }
        ]
      },
      {
        kind: 'mechanism', title: 'התפתחות השינויים בלב',
        items: [
          { t: 'השינויים הפיזיים בשריר מתחילים אחרי 6 שעות מתחילת האירוע. **חשוב להתערב ב-4–6 השעות הראשונות – זמן מוקדם = יותר טוב.**', src: ['cad6-coronary:p24'] },
          { t: 'אחרי 6 שעות – נמק: האזור כחול ובצקתי.', src: ['cad6-coronary:p24'] },
          { t: 'אחרי 48 שעות – האזור אפור, עם קווים צהובים (פעילות נויטרופילים).', src: ['cad6-coronary:p24'] },
          { t: '8–10 ימים – צלקת ראשונית.', src: ['cad6-coronary:p24'] },
          { t: '2–3 חודשים – צלקת נוקשה, שפוגעת בתפקוד שריר הלב, לא מתכווצת ולא מעבירה גירוי חשמלי.', src: ['cad6-coronary:p24'] }
        ]
      },
      {
        kind: 'types', title: 'סיווג',
        items: [
          { t: 'לפי ה-ECG: **STEMI** (עם עליית ST) ו-**NSTEMI** (ללא עליית ST).', src: ['cad6-coronary:p21', 'cad6-coronary:p24'] },
          { t: 'לפי מיקום בלב: inferior, posterior, lateral, anterior.', src: ['cad6-coronary:p24'] },
          { t: 'לפי זמן: acute (חריף), evolving (מתפתח) ו-old (ישן).', src: ['cad6-coronary:p24', 'cad6-coronary:p26'] },
          { t: 'מיקום האוטם נקבע לפי העורק החסום:', src: ['cad6-coronary:p27'] },
          { t: '**Left Anterior Descending Artery (LAD)** – MI קידמי או ספטלי. תמותה גבוהה מאוד. סיכון לאי ספיקת לב שמאלית והפרעות קצב מסכנות חיים: VT, VF, AV block III, BBB (ראו anterior-mi).', src: ['cad6-coronary:p27'] },
          { t: '**Circumflex Artery** – יכול להיות MI צדדי או אחורי, עם או בלי מעורבות של SAN ו-AVN. בדרך כלל הפרעות קצב עלייתיות (ראו lateral-mi, posterior-mi).', src: ['cad6-coronary:p27'] },
          { t: '**Rt. Posterior Descending Artery** – MI אחורי ותחתון, שיכול לפגוע ב-SAN ו-AVN. הפרעות קצב עלייתיות בעיקר; לחץ דם נמוך וברדיקרדיה (ראו posterior-mi).', src: ['cad6-coronary:p27'] },
          { t: '**Right Coronary Artery** – MI ימני ותחתון, שפוגע ב-SAN ו-AVN, בעיקר בחלק הימני של הלב. הפרעות קצב אופייניות: AV-block II ו-bradycardia (ראו inferior-mi).', src: ['cad6-coronary:p27'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימנים וסימפטומים',
        items: [
          { t: 'הכאב הוא כאב של לחיצה מקרינה, שמתחיל ללא סיבה ושכיח בשעות הבוקר.', src: ['cad6-coronary:p23'] },
          { t: 'הכאב נמשך 30 דקות או יותר, ומוקל רק בקבלת אופיאטים.', src: ['cad6-coronary:p23'] },
          { t: 'הכאב דוקר וחזק, כמו מהדק (Intense stabbing, viselike pain or pressure), וחמור מאוד.', src: ['cad6-coronary:p57'] },
          { t: 'הכאב רצוף בדרך כלל ואינו מוקל במנוחה או בשינוי תנוחה; הוא מוקל במורפין ובתרופות לב.', src: ['cad6-coronary:p57'] },
          { t: 'הכאב ממוקם Substernal (מתחת לעצם החזה), ויכול להתפשט לחזה הקדמי, לזרועות, ללסת, לגב או לצוואר.', src: ['cad6-coronary:p57'] },
          { t: 'לעיתים קרובות הכאב מלווה בבחילות והקאות, קושי בנשימה, זיעת יתר, חרדות, הפרעות קצב, חולשה, Palpitation, עייפות, אי נוחות באזור הבטן העליונה ובלבול.', src: ['cad6-coronary:p23'] },
          { t: 'לאחר האירוע עשויה להופיע עליית חום עד 39 במשך מספר ימים.', src: ['cad6-coronary:p23'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'אזורי השינוי: **Zone of ischemia** – היפוך T (T-wave inversion); **Zone of injury** – עליית ST (ST elevation); **Zone of necrosis** – Q פתולוגי (Abnormal Q).', src: ['cad6-coronary:p25'] },
          { t: 'הקריטריון לעליית ST ב-J point: 1 mm בחיבורי גפיים, 2 mm בחיבורי חזה, נמשכת 0.06–0.08 שנייה, ב-2 חיבורים צמודים.', src: ['cad6-coronary:p25'] },
          { t: '**J point** – נמצאת בסוף ה-QRS; עליית ST של 3 mm.', src: ['cad6-coronary:p25'] },
          { t: 'שלבי השינוי לאורך זמן: **a** – תקין. **b** – דקות אחרי התקף: ST מורם בצורת כיפה. **c** – שעות אחרי התקף: ST מורם שמתחבר לגל T. **d** – שעות אחרי התקף: ST הפוך (ST depression) וגל T שלילי עמוק. **e** – שבועות: ST חזר לקו הבסיס, Q עמוק.', src: ['cad6-coronary:p26'] },
          { t: 'בזוגות Before ו-After מופיע גל Q לאחר האירוע (After), בניגוד למצב לפני האירוע (Before).', src: ['cad6-coronary:p26'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים',
        items: [
          { t: 'הופעת קולות לב פתולוגיים (S3, S4).', src: ['cad6-coronary:p30'] },
          { t: 'אי ספיקה של מסתם המיטרלי (ראו valvular-disease).', src: ['cad6-coronary:p30'] },
          { t: 'MI חוזר (Dressler Syndrome).', src: ['cad6-coronary:p30'] },
          { t: 'Pericarditis; Pericardial effusion, Tamponada (ראו cardiac-tamponade).', src: ['cad6-coronary:p30'] },
          { t: 'חוסר איזון בלחץ הדם, עליית JVP – אי-ספיקת לב.', src: ['cad6-coronary:p30'] },
          { t: 'הפרעות קצב עלייתיות וחדריות (VT, AF), עליה או ירידה בקצב הלב, בלוקים.', src: ['cad6-coronary:p30'] },
          { t: 'קושי בנשימה עד בצקת ריאות.', src: ['cad6-coronary:p30'] },
          { t: 'בחילות, הקאות, קלקול קיבה.', src: ['cad6-coronary:p30'] },
          { t: 'ירידה בכמות שתן (Oliguria), עור קר ולח, אי שקט.', src: ['cad6-coronary:p30'] },
          { t: '**Cardiogenic Shock** – קורה בנמק של שריר החדר השמאלי.', src: ['cad6-coronary:p30'] },
          { t: 'סימנים נוספים ל-Cardiogenic Shock: לחץ דם 90 או פחות, או ירידה של 30 ממדידה קודמת; אי שקט; עור קר ולח; Oliguria; כאבים בחזה; טכיפנאה.', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'אבחון',
        items: [
          { t: '**אק"ג 12 חיבורים** – רישום ראשון תוך 10 דקות מהגעה, ואחריו רישומים חוזרים למעקב.', src: ['cad6-coronary:p22', 'cad6-coronary:p25'] },
          { t: 'בדיקות דם לביומרקרים: **Troponin**, Creatine Kinase (CK) MB ו-Myoglobin. ריכוזיהם לאורך הימים מתחילת AMI מושווים לטווח הייחוס.', src: ['cad6-coronary:p22'] },
          { t: 'סימנים וסימפטומים: AP + חרדה, עור חיוור, קר ולח, Tachypnea, Tachycardia.', src: ['cad6-coronary:p22'] },
          { t: 'אקו לב.', src: ['cad6-coronary:p22'] },
          { t: 'BNP (ראו bnp): יכול לעלות גם במצבים PE, MI ו-Hypertrophy of ventricles.', src: ['hemodynamics-tests:p68'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'מטרות הטיפול: למנוע פגיעה רחבה בשריר הלב; לשמור על תפקוד שריר הלב; למנוע סיבוכים.', src: ['cad6-coronary:p32'] },
          { t: 'טיפול מיידי: הערכה המודינמית של המטופל; אם יש צורך – דפיברילציה (ראו defibrillation).', src: ['cad6-coronary:p33'] },
          { t: 'חיבור למוניטור וביצוע אק"ג תוך 10 דקות מרגע דיווח על כאב; מעקב צמוד אחר סימנים חיוניים ומנוחה.', src: ['cad6-coronary:p33'] },
          { t: 'אומדן כאב וטיפול בו (נוגדי כאב ו-**aspirin**); שמירה על סטורציה מעל 90%.', src: ['cad6-coronary:p33'] },
          { t: 'הפרוטוקול (Joint Commission, AHA, ACC) כולל: **M** – מורפין; **O** – חמצן; **N** – Nitroglycerin; **A** – Aspirin (בלעיסה – 600 מ"ג, בקבלת לב"ח ובשחרור).', src: ['cad6-coronary:p34'] },
          { t: 'מורפין (ראו morphine): מטפל באי נוחות שאינה מגיבה ל-Nitro, ומוריד את צריכת החמצן של שריר הלב.', src: ['cad6-coronary:p36'] },
          { t: 'חוסמי בטא תוך 24 שעות וממשיכים לאחר השחרור.', src: ['cad6-coronary:p34'] },
          { t: 'ARBs / ACEI תוך 24 שעות (ולאחר השחרור אם קיים תפקוד לקוי של החדר השמאלי).', src: ['cad6-coronary:p34'] },
          { t: 'נוגדי קרישה; סטטינים (בשחרור); הפסקת עישון.', src: ['cad6-coronary:p34'] },
          { t: 'צנתור – עד 60 דקות מרגע הגעה. טיפול טרומבוליטי (לפי החלטה) – עד 30 דקות מרגע הגעה.', src: ['cad6-coronary:p34'] },
          { t: 'אשפוז בטיפול נמרץ לב. מנוחה במיטה 12–24 שעות.', src: ['cad6-coronary:p34'] },
          { t: 'חמצן: 2–4 ליטר לדקה. אם למטופל אין hypoxemia, רצוי לא לתת חמצן (מעלה afterload ומוריד הספקת דם ללב).', src: ['cad6-coronary:p35'] },
          { t: 'Nitroglycerin: אין לתת בלחץ דם נמוך.', src: ['cad6-coronary:p37'] },
          { t: 'אם מטופל קיבל תרופות לשיפור זקפה לפני האירוע – אין לתת nitrates במשך 24–48 שעות מהתרופה.', src: ['cad6-coronary:p33'] },
          { t: 'מכשיר ICD (ראו icd): למטופלים לאחר MI המלווה בירידה ב-EF ל-35% או פחות.', src: ['ecg4-pacemakers-blocks:p30'] }
        ]
      },
      {
        kind: 'nursing', title: 'טיפול סיעודי',
        items: [
          { t: 'להישאר עם המטופל, אם זה אפשרי.', src: ['cad6-coronary:p33'] },
          { t: 'מעקב סימנים חיוניים כל 5 דקות בזמן חזרה על טיפול תרופתי. לדווח לרופא על שינוי לרעה בסימנים החיוניים.', src: ['cad6-coronary:p33'] },
          { t: 'ישיבה גבוהה; הפסקת פעילות בזמן כאבים; ביצוע אק"ג; מתן Nitroglycerin; חמצן 2 l/min דרך משקפיים.', src: ['cad6-coronary:p47'] },
          { t: 'הערכת רמת חרדה והדרכת המטופל (ראו nursing-care-acs).', src: ['cad6-coronary:p47'] },
          { t: 'לאורך כל התקופה האחות מדריכה את המטופל על אורח חיים בריא.', src: ['cad6-coronary:p52'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות ושימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס Dressler Syndrome מופיע בסוגריים אחרי "MI חוזר", ובמקום אחר מוגדר כפריקרדיטיס 2–10 שבועות לאחר AMI. ההגדרות אינן זהות.', src: ['cad6-coronary:p30', 'cad6-coronary:p31'] },
          { t: 'שימי לב: בפרוטוקול מופיע O – חמצן כחלק מהטיפול, ואילו בהמשך מופיעה ההמלצה שאם אין hypoxemia רצוי לא לתת חמצן.', src: ['cad6-coronary:p34', 'cad6-coronary:p35'] },
          { t: 'שימי לב: בחומר הקורס מופיעים מינונים שונים ל-Aspirin: 600 מ"ג בלעיסה (בפרוטוקול), 300 מ"ג (בתיאור הטיפול המיידי), ו-75–100 מ"ג ליום לעיכוב טסיות. המוצג בפרוטוקול הוא 600 מ"ג.', src: ['cad6-coronary:p33', 'cad6-coronary:p34', 'cad6-coronary:p40'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: Troponin הוא הכי שכיח מבין הביומרקרים; טווח הזמן שלו: 6/8 שעות – שבועיים. טרופונין מאוד גבוהה = MI.', src: ['cad6-coronary:p22'] },
      { t: 'לזכור: אם אין הספקת דם לשריר – נשארת צלקת.', src: ['cad6-coronary:p24'] },
      { t: 'לזכור: חמצן רלוונטי כשהערך מתחת ל-90 (כמו בשמירה על סטורציה מעל 90%).', src: ['cad6-coronary:p34'] },
      { t: 'שאלת מבחן: באוטם חד השינוי באק"ג מתבטא בעליית ST.', src: ['cad6-coronary:p58'] }
    ],
    related: {
      conditions: ['ischemia', 'pathological-q', 'old-mi', 'anterior-mi', 'inferior-mi', 'lateral-mi', 'posterior-mi', 'anterolateral-mi', 'stemi', 'nstemi', 'acs', 'angina', 'cad', 'cardiogenic-shock', 'cardiac-tamponade', 'pericarditis', 'dressler-syndrome', 'vt', 'vf', 'afib', 'av-block', 'pulmonary-edema', 'heart-failure', 'valvular-disease', 'chest-pain', 'atherosclerosis', 'hypertensive-crisis', 'hypertension', 'hypotension', 'stroke', 'cardiomyopathy', 'pvc'],
      treatments: ['acs-immediate-care', 'thrombolysis', 'pci', 'cabg', 'oxygen-therapy', 'defibrillation', 'nursing-care-acs', 'cardiac-rehabilitation', 'lifestyle-education-acs', 'revascularization', 'lifestyle-modification', 'icd'],
      medications: ['morphine', 'nitroglycerin', 'aspirin', 'beta-blockers', 'ace-inhibitors', 'statins', 'anticoagulants', 'gp-iib-iiia-inhibitors', 'thienopyridines', 'thrombolytics', 'pde5-inhibitors', 'nitrates', 'nsaids', 'heparin', 'clopidogrel', 'colchicine', 'radioisotopes'],
      tests: ['ecg', 'troponin', 'ck-mb', 'myoglobin', 'tte', 'exercise-stress-test', 'mpi', 'cardiac-catheterization', 'bnp', 'radionuclide-imaging', 'pet', 'left-heart-catheterization', 'laboratory-tests', 'crp', 'chest-pain-assessment', 'sex-differences-cad', 'oxygen-supply-demand', 'ejection-fraction']
    },
    quiz: [      {
        q: 'באיזה שינוי באק"ג מתבטא אוטם חד של שריר הלב?',
        options: ['ST איזואלקטרי', 'ST צניחות', 'גלי Q עמוקים', 'ST עליות'],
        answer: 3,
        explain: 'באוטם חד מתבטא שינוי של עליית ST. גלי Q עמוקים מתארים אוטם ישן.',
        src: ['cad6-coronary:p58', 'cad6-coronary:p59']
      },
      {
        q: 'מתי יש להתערב באוטם חד כדי לשמור על שריר הלב?',
        options: ['רק אחרי 24 שעות', 'רק אחרי שבועיים', 'ב-4–6 השעות הראשונות', 'רק לאחר יצירת צלקת נוקשה'],
        answer: 2,
        explain: 'התערבות מוקדמת, בתוך 4–6 השעות הראשונות, חשובה לשמירה על שריר הלב. עם הזמן נוצרת צלקת שאינה מתכווצת.',
        src: ['cad6-coronary:p24']
      },
      {
        q: 'מתי נוצרת צלקת נוקשה שאינה מתכווצת ואינה מעבירה גירוי חשמלי לאחר אוטם?',
        options: ['48 שעות', '6 שעות', '8–10 ימים', '2–3 חודשים'],
        answer: 3,
        explain: 'אחרי 8–10 ימים נוצרת צלקת ראשונית. לאחר 2–3 חודשים הצלקת נוקשה, אינה מתכווצת ואינה מעבירה גירוי חשמלי.',
        src: ['cad6-coronary:p24']
      },
      {
        q: 'איזו תרופה מטפלת באי נוחות באוטם שאינה מגיבה ל-Nitroglycerin?',
        options: ['Digoxin', 'Morphine', 'Amiodarone', 'Heparin'],
        answer: 1,
        explain: 'Morphine מטפל באי נוחות שאינה מגיבה ל-Nitroglycerin, ומוריד את צריכת החמצן של שריר הלב.',
        src: ['cad6-coronary:p36']
      }
    ]
  },
  {
    id: 'old-mi',
    nameHe: 'אוטם ישן (צלקת MI)',
    nameEn: 'Old MI',
    aka: ['Old MI', 'אוטם ישן'],
    category: 'coronary',
    summary: 'אוטם ישן הוא אוטם שהתרחש בעבר. באק"ג הוא מתבטא בגלי Q עמוקים (Q פתולוגי), וה-ST חזר לקו הבסיס.',
    ecg: { gen: 'old-mi' },
    criteria: {
      st: 'בשלב השבועות ST חזר לקו הבסיס (איזואלקטרי)',
      qrs: 'גלי Q עמוקים (Q פתולוגי)'
    },
    criteriaSrc: ['cad6-coronary:p26', 'cad6-coronary:p59'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'אוטם ישן של שריר הלב מתבטא באק"ג בגלי Q עמוקים.', src: ['cad6-coronary:p59'] },
          { t: 'האוטם מתואר בשלבים: acute (חריף), evolving (מתפתח) ו-old (ישן).', src: ['cad6-coronary:p26', 'cad6-coronary:p24'] }
        ]
      },
      {
        kind: 'mechanism', title: 'מה קורה בשריר',
        items: [
          { t: 'צלקת ראשונית נוצרת 8–10 יום לאחר האירוע.', src: ['cad6-coronary:p24'] },
          { t: 'לאחר 2–3 חודשים נוצרת צלקת נוקשה, שפוגעת בתפקוד שריר הלב, לא מתכווצת ולא מעבירה גירוי חשמלי.', src: ['cad6-coronary:p24'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'גלי Q עמוקים הם הסימן לאוטם ישן.', src: ['cad6-coronary:p59'] },
          { t: 'Q פתולוגי מופיע לאחר האירוע (After בזוגות Before ו-After).', src: ['cad6-coronary:p26'] },
          { t: 'בשלב השבועות (e): ST חזר לקו הבסיס ו-Q עמוק.', src: ['cad6-coronary:p26'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'מיקום האוטם הישן (קדמי, תחתון או צדדי) לא נקבע בחומר הקורס.', src: ['cad6-coronary:p59', 'cad6-coronary:p26'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: באוטם ישן השינוי באק"ג הוא גלי Q עמוקים.', src: ['cad6-coronary:p59'] }
    ],
    related: {
      conditions: ['mi', 'pathological-q', 'ischemia', 'stemi'],
      treatments: [],
      medications: [],
      tests: ['ecg', 'mpi']
    },
    quiz: [      {
        q: 'מה מאפיין את האק"ג באוטם ישן?',
        options: ['ST עליות', 'גלי Q עמוקים', 'ST צניחות', 'PR ארוך'],
        answer: 1,
        explain: 'באוטם ישן מופיעים גלי Q עמוקים. עליית ST מאפיינת אוטם חד.',
        src: ['cad6-coronary:p59']
      },
      {
        q: 'איזה משפט מתאר נכון אוטם ישן?',
        options: ['אוטם שמתרחש כעת עם עליות ST', 'אוטם בלי שינוי באק"ג', 'אוטם שהתרחש בעבר, עם גלי Q עמוקים ו-ST שחזר לקו הבסיס', 'אוטם שמוקל ב-Nitroglycerin בלבד'],
        answer: 2,
        explain: 'באוטם ישן, לאחר שבועות, ה-ST חוזר לקו הבסיס ונשארים גלי Q עמוקים.',
        src: ['cad6-coronary:p26', 'cad6-coronary:p59']
      }
    ]
  },
  {
    id: 'pathological-q',
    nameHe: 'גל Q פתולוגי',
    nameEn: 'Pathological Q wave',
    aka: ['Abnormal Q', 'Q פתולוגי', 'Q wave'],
    category: 'coronary',
    summary: 'גל Q עמוק (פתולוגי) באק"ג מסמן נמק (Zone of necrosis) של שריר הלב לאחר אוטם. גל Q תקין הוא קטן – פחות מ-25% מגובה גל R.',
    criteria: {
      qrs: 'Q תקין: פחות מ-0.04 שניות (בחומר הקורס מצוין "מ"מ", ככל הנראה בטעות), ופחות מ-25% מהאמפליטודה של גל R. Q פתולוגי: גל Q עמוק',
      other: 'Q פתולוגי = Zone of necrosis; מופיע לאחר האירוע'
    },
    criteriaSrc: ['ecg1-basics:p14', 'cad6-coronary:p25', 'cad6-coronary:p26'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'Q – הגל השלילי הראשון באופן תקין (ב-QRS).', src: ['ecg1-basics:p14'] },
          { t: 'Q פתולוגי (Abnormal Q) מסמן את אזור הנמק (Zone of necrosis) לאחר אוטם שריר הלב.', src: ['cad6-coronary:p25'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'Q תקין: פחות מ-0.04 שניות (בחומר הקורס מצוין "מ"מ", ככל הנראה בטעות) ופחות מ-25% מהאמפליטודה (גובה) של גל R.', src: ['ecg1-basics:p14'] },
          { t: 'Q פתולוגי מופיע באזור הנמק (Zone of necrosis – Abnormal Q).', src: ['cad6-coronary:p25'] },
          { t: 'בזוגות Before / After מופיע Q לאחר האירוע (After), ובזוג התחתון ה-Q עמוק.', src: ['cad6-coronary:p26'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: Q פתולוגי הוא מה שלא רוצים; גל Q תקין הוא פחות מ-1/4 מגובה R.', src: ['ecg1-basics:p14'] }
    ],
    related: {
      conditions: ['mi', 'old-mi', 'ischemia', 'stemi'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [      {
        q: 'Q פתולוגי מתאים לאיזה אזור באוטם?',
        options: ['Zone of ischemia (איסכמיה)', 'Zone of injury (פגיעה – עליית ST)', 'Zone of necrosis (נמק)', 'אזור תקין'],
        answer: 2,
        explain: 'Q פתולוגי מסמן את אזור הנמק (Zone of necrosis). היפוך T מתאים לאזור האיסכמיה, ועליית ST לאזור הפגיעה.',
        src: ['cad6-coronary:p25']
      },
      {
        q: 'מהו גל Q תקין?',
        options: ['יותר מ-25% מהאמפליטודה של גל R', 'פחות מ-25% מהאמפליטודה של גל R', 'גל Q שלילי ועמוק', 'גל Q שאינו קיים בכלל'],
        answer: 1,
        explain: 'Q תקין קטן: פחות מ-25% מגובה גל R. Q עמוק מסמן נמק.',
        src: ['ecg1-basics:p14']
      }
    ]
  },
  {
    id: 'anterior-mi',
    nameHe: 'אוטם קדמי',
    nameEn: 'Anterior MI (anterior wall)',
    aka: ['Anterior Wall M.I.', 'MI קידמי'],
    category: 'coronary',
    summary: 'אוטם בדופן הקדמית של הלב (Anterior Wall M.I.), שנגרם מחסימה של העורק LAD. השינוי באק"ג מתבטא בחיבורים V1–V4.',
    ecg: { gen: 'stemi-anterior', real: ['STEMI-ANT'] },
    criteria: {
      st: 'שינוי באק"ג מתבטא בחיבורים V1 – V4'
    },
    criteriaSrc: ['cad6-coronary:p60'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'אוטם קדמי – Anterior Wall M.I.', src: ['cad6-coronary:p60'] }
        ]
      },
      {
        kind: 'types', title: 'כלי דם ומיקום',
        items: [
          { t: 'נגרם מחסימה של **Left Anterior Descending Artery (LAD)** – MI קידמי או ספטלי.', src: ['cad6-coronary:p27'] },
          { t: 'תמותה ממנו גבוהה מאוד, והסיכון הגבוה הוא להתפתחות אי ספיקת לב שמאלית והפרעות קצב מסכנות חיים: VT, VF, AV block III, BBB.', src: ['cad6-coronary:p27'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'השינוי באק"ג באוטם קדמי מתבטא בחיבורים V1 – V4.', src: ['cad6-coronary:p60'] },
          { t: 'באק"ג של אוטם קדמי-צדדי נראה ST מורם ב-V2–V4 (ראו anterolateral-mi).', src: ['cad6-coronary:p65'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: LAD הוא העורק הכי מסוכן.', src: ['cad6-coronary:p27'] },
      { t: 'שאלת מבחן: באוטם קדמי השינוי באק"ג מתבטא בחיבורים V1 – V4.', src: ['cad6-coronary:p60'] }
    ],
    related: {
      conditions: ['mi', 'anterolateral-mi', 'lateral-mi', 'inferior-mi', 'vt', 'vf', 'av-block', 'heart-failure', 'stemi'],
      treatments: ['pci', 'cabg'],
      medications: [],
      tests: ['ecg', 'cardiac-catheterization']
    },
    quiz: [      {
        q: 'איזה עורק חסום גורם לאוטם קדמי (או ספטלי) וסיכון גבוה מאוד לתמותה?',
        options: ['Circumflex Artery', 'Right Coronary Artery', 'Left Anterior Descending Artery (LAD)', 'Rt. Posterior Descending Artery'],
        answer: 2,
        explain: 'אוטם קדמי או ספטלי נגרם מחסימה של LAD, ותמותה ממנו גבוהה מאוד.',
        src: ['cad6-coronary:p27']
      },
      {
        q: 'מה הסיכון המרכזי של חסימת LAD?',
        options: ['אי ספיקת לב ימנית בלבד', 'אי ספיקת לב שמאלית והפרעות קצב מסכנות חיים', 'רק הפרעות קצב עלייתיות', 'אין סיכון משמעותי'],
        answer: 1,
        explain: 'חסימת LAD מסכנת באי ספיקת לב שמאלית ובהפרעות קצב מסכנות חיים כמו VT, VF, AV block III ו-BBB.',
        src: ['cad6-coronary:p27']
      },
      {
        q: 'באוטם קדמי (Anterior Wall MI), באילו חיבורים יתבטא השינוי?',
        options: ['II, III, AVF', 'V1 – V4 + I, AVL, V5, V6', 'V1 – V4', 'I, AVL, V5, V6'],
        answer: 2,
        explain: 'באוטם קדמי השינוי מתבטא ב-V1–V4.',
        src: ['cad6-coronary:p60']
      }
    ]
  },
  {
    id: 'inferior-mi',
    nameHe: 'אוטם תחתון',
    nameEn: 'Inferior MI (inferior wall)',
    aka: ['Inferior Wall MI', 'Inferior Wall M.I.', 'Inferior', 'אוטם תחתון'],
    category: 'coronary',
    summary: 'אוטם בדופן התחתונה של הלב (Inferior Wall M.I.), שנגרם מחסימה של ה-RCA או ה-RPDA. השינוי באק"ג מתבטא בחיבורים II, III, aVF.',
    ecg: { gen: 'stemi-inferior', real: ['STEMI-INF'] },
    criteria: {
      st: 'שינוי באק"ג מתבטא בחיבורים II, III, aVF'
    },
    criteriaSrc: ['cad6-coronary:p61', 'cad6-coronary:p64'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'אוטם תחתון – Inferior Wall M.I.; השינוי באק"ג מתבטא בחיבורים II, III, aVF.', src: ['cad6-coronary:p61'] }
        ]
      },
      {
        kind: 'types', title: 'כלי דם ומיקום',
        items: [
          { t: '**Right Coronary Artery (RCA)** – MI ימני ותחתון, שפוגע ב-SAN ו-AVN, בעיקר בחלק הימני של הלב. הפרעות קצב אופייניות: AV-block II ו-bradycardia.', src: ['cad6-coronary:p27'] },
          { t: '**Rt. Posterior Descending Artery (RPDA)** – MI אחורי ותחתון, שיכול לפגוע ב-SAN ו-AVN. הפרעות קצב עלייתיות בעיקר; לחץ דם נמוך וברדיקרדיה.', src: ['cad6-coronary:p27'] }
        ]
      },
      {
        kind: 'causes', title: 'הקשר לברדיקרדיה',
        items: [
          { t: 'בין הגורמים לברדיקרדיה: אוטם תחתון, לצד שינה, ספורטאים, היפוטירואידיזם, גרוי ואגאלי, תרופות שמדכאות קצב ולחץ תוך גולגולתי גבוה.', src: ['ecg2-atrial:p9', 'ecg2-atrial:p10'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול (ברדיקרדיה)',
        items: [
          { t: 'בטיפול בברדיקרדיה: Theophylline למטופלים אחרי השתלת לב, MI תחתון ופגיעה בחוט השדרה. (בחומר הקורס אין הסבר להקשר)', src: ['ecg2-atrial:p9', 'ecg2-atrial:p11'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: באוטם תחתון השינוי באק"ג מתבטא בחיבורים II, III, aVF.', src: ['cad6-coronary:p61'] }
    ],
    related: {
      conditions: ['mi', 'posterior-mi', 'av-block', 'bradycardia', 'sinus-brady', 'stemi', 'anterior-mi', 'lateral-mi'],
      treatments: [],
      medications: ['theophylline'],
      tests: ['ecg']
    },
    quiz: [      {
        q: 'לאיזו הפרעה בהולכה ובקצב נוטה אוטם ימני-תחתון (RCA)?',
        options: ['VT ו-VF בלבד', 'Atrial flutter בלבד', 'AV-block II ו-bradycardia', 'Pericardial effusion'],
        answer: 2,
        explain: 'לפי הקורס, RCA פוגעת ב-SAN וב-AVN בחלק הימני של הלב, והפרעות קצב אופייניות לה הן AV-block II ו-bradycardia.',
        src: ['cad6-coronary:p27']
      },
      {
        q: 'באוטם תחתון (Inferior Wall MI), באילו חיבורים יתבטא השינוי?',
        options: ['I, AVL, V5, V6', 'V1 – V4', 'V1 – V4 + I, AVL, V5, V6', 'II, III, AVF'],
        answer: 3,
        explain: 'באוטם תחתון השינוי מתבטא ב-II, III ו-aVF.',
        src: ['cad6-coronary:p61']
      }
    ]
  },
  {
    id: 'lateral-mi',
    nameHe: 'אוטם צדדי',
    nameEn: 'Lateral MI (lateral wall)',
    aka: ['Lateral Wall M.I.', 'Lateral'],
    category: 'coronary',
    summary: 'אוטם בדופן הצדדית של הלב (Lateral Wall M.I.), שעשוי להיגרם מחסימה של ה-Circumflex. השינוי באק"ג מתבטא בחיבורים I, aVL, V5, V6.',
    ecg: { gen: 'stemi-lateral' },
    criteria: {
      st: 'שינוי באק"ג מתבטא בחיבורים I, aVL, V5, V6'
    },
    criteriaSrc: ['cad6-coronary:p62', 'cad6-coronary:p66'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'אוטם צדדי – Lateral Wall M.I.; השינוי באק"ג מתבטא בחיבורים I, aVL, V5, V6.', src: ['cad6-coronary:p62'] }
        ]
      },
      {
        kind: 'types', title: 'כלי דם',
        items: [
          { t: '**Circumflex Artery** – יכול להיות MI צדדי או אחורי, עם או בלי מעורבות של SAN ו-AVN. בדרך כלל הפרעות קצב עלייתיות.', src: ['cad6-coronary:p27'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: באוטם צדדי השינוי באק"ג מתבטא בחיבורים I, aVL, V5, V6.', src: ['cad6-coronary:p62'] }
    ],
    related: {
      conditions: ['mi', 'anterolateral-mi', 'posterior-mi', 'anterior-mi', 'inferior-mi', 'stemi'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [      {
        q: 'באוטם צדדי (Lateral Wall MI), באילו חיבורים יתבטא השינוי?',
        options: ['V1 – V4', 'II, III, AVF', 'I, AVL, V5, V6', 'V1 – V4 + I, AVL, V5, V6'],
        answer: 2,
        explain: 'באוטם צדדי השינוי מתבטא ב-I, aVL, V5, V6.',
        src: ['cad6-coronary:p62']
      },
      {
        q: 'איזה עורק חסום קשור ל-MI צדדי?',
        options: ['Right Coronary Artery (RCA)', 'Rt. Posterior Descending Artery (RPDA)', 'Left Anterior Descending Artery (LAD)', 'Circumflex Artery'],
        answer: 3,
        explain: 'Circumflex יכול לגרום ל-MI צדדי (או אחורי). RPDA קשורה ל-MI אחורי ותחתון, ו-LAD ל-MI קידמי או ספטלי.',
        src: ['cad6-coronary:p27']
      }
    ]
  },
  {
    id: 'anterolateral-mi',
    nameHe: 'אוטם קדמי-צדדי נרחב',
    nameEn: 'Antero-lateral (extensive) MI',
    aka: ['Antero-Lateral Wall M.I.', 'Anterior-Lateral'],
    category: 'coronary',
    summary: 'אוטם נרחב שמשלב את הדופן הקדמית והצדדית של הלב (Antero-Lateral Wall M.I.). השינוי באק"ג מתבטא בחיבורים V1 – V4 וגם I, aVL, V5, V6.',
    ecg: { gen: 'stemi-anterolateral' },
    criteria: {
      st: 'שינוי באק"ג מתבטא בחיבורים V1 – V4 + I, aVL, V5, V6'
    },
    criteriaSrc: ['cad6-coronary:p63', 'cad6-coronary:p65'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'אוטם נרחב (קדמי + צדדי) – Antero-Lateral Wall M.I.; השינוי באק"ג מתבטא בחיבורים V1 – V4 + I, aVL, V5, V6.', src: ['cad6-coronary:p63'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'באק"ג של אוטם קדמי-צדדי נראה ST מורם ב-V2–V4, עם גלי T גבוהים.', src: ['cad6-coronary:p65'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: באוטם נרחב השינוי באק"ג מתבטא בחיבורים V1 – V4 + I, aVL, V5, V6.', src: ['cad6-coronary:p63'] }
    ],
    related: {
      conditions: ['mi', 'anterior-mi', 'lateral-mi', 'stemi'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [      {
        q: 'איזה שילוב חיבורים מתאים לאוטם נרחב (קדמי + צדדי)?',
        options: ['V1 – V4 + I, AVL, V5, V6', 'II, III, AVF', 'V1 – V4', 'I, AVL, V5, V6'],
        answer: 0,
        explain: 'האוטם הנרחב מתבטא גם ב-V1–V4 וגם ב-I, aVL, V5, V6.',
        src: ['cad6-coronary:p63']
      },
      {
        q: 'מה משמעות המונח Antero-Lateral Wall MI?',
        options: ['אוטם בדופן האחורית בלבד', 'אוטם שמשלב את הדופן הקדמית והצדדית של הלב', 'אוטם בדופן התחתונה בלבד', 'אוטם שאינו משנה את האק"ג'],
        answer: 1,
        explain: 'Antero-Lateral Wall MI הוא אוטם נרחב שמשלב את הדופן הקדמית והצדדית של הלב.',
        src: ['cad6-coronary:p63']
      }
    ]
  },
  {
    id: 'posterior-mi',
    nameHe: 'אוטם אחורי',
    nameEn: 'Posterior MI',
    aka: ['Posterior', 'אוטם אחורי'],
    category: 'coronary',
    summary: 'אוטם בדופן האחורית של הלב, שנגרם מחסימה של ה-Circumflex או של ה-RPDA. ב-V1 – V3 מופיע גל R גבוה וצניחת מקטע ST.',
    criteria: {
      qrs: 'גל R גבוה ב-V1 – V3',
      st: 'צניחת מקטע ST ב-V1 – V3'
    },
    criteriaSrc: ['cad6-coronary:p28'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'אוטם אחורי – Posterior.', src: ['cad6-coronary:p28'] }
        ]
      },
      {
        kind: 'types', title: 'כלי דם',
        items: [
          { t: '**Circumflex Artery** – יכול להיות MI צדדי או אחורי, עם או בלי מעורבות של SAN ו-AVN.', src: ['cad6-coronary:p27'] },
          { t: '**Rt. Posterior Descending Artery (RPDA)** – MI אחורי ותחתון, שיכול לפגוע ב-SAN ו-AVN. לחץ דם נמוך וברדיקרדיה.', src: ['cad6-coronary:p27'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'בחיבורים V1 – V3 מופיע גל R גבוה וצניחת מקטע ST.', src: ['cad6-coronary:p28'] }
        ]
      }
    ],
    related: {
      conditions: ['mi', 'ischemia', 'inferior-mi', 'lateral-mi', 'stemi'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [      {
        q: 'באוטם אחורי, באילו חיבורים מופיעים גל R גבוה וצניחת ST?',
        options: ['V1 – V4', 'V1 – V3', 'II, III, AVF', 'I, AVL, V5, V6'],
        answer: 1,
        explain: 'באוטם אחורי ב-V1 – V3 יש גל R גבוה וצניחת מקטע ST.',
        src: ['cad6-coronary:p28']
      },
      {
        q: 'מה מתאר את ה-RPDA (Rt. Posterior Descending Artery)?',
        options: ['MI קידמי או ספטלי; תמותה גבוהה מאוד', 'MI צדדי בלבד', 'MI ימני, תחתון; AV-block II', 'MI אחורי, תחתון; לחץ דם נמוך, ברדיקרדיה'],
        answer: 3,
        explain: 'RPDA גורמת ל-MI אחורי ותחתון, וקשורה ללחץ דם נמוך ולברדיקרדיה.',
        src: ['cad6-coronary:p27']
      }
    ]
  },
  {
    id: 'ischemia',
    nameHe: 'איסכמיה',
    nameEn: 'Myocardial ischemia',
    aka: ['Ischemia', 'איסכמיה לבבית'],
    category: 'coronary',
    summary: 'איסכמיה היא מצב שבו הספקת החמצן לרקמות נמוכה מדרישות הגוף. בשריר הלב, היצרות או חסימה של כלי הדם גורמת לאיסכמיה. באק"ג היא מתבטאת בהיפוך T באזור האיסכמי, ובעליה או ירידה של מקטע ST.',
    ecg: { gen: 'ischemia', variants: ['st-depression', 't-inversion'] },
    criteria: {
      st: 'במצבי איסכמיה או אוטם נצפית עליה או ירידה של מקטע ST. ST Depression – ST מתחת לקו הבסיס',
      other: 'היפוך T (T-wave inversion) באזור האיסכמי (Zone of ischemia)'
    },
    criteriaSrc: ['ecg1-basics:p19', 'cad6-coronary:p25', 'cad6-coronary:p29'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'איסכמיה – הספקת חמצן לרקמות נמוכה מדרישות הגוף.', src: ['cad6-coronary:p5'] },
          { t: 'כאב בחזה נגרם על ידי איסכמיה של שריר הלב.', src: ['cad6-coronary:p6'] },
          { t: 'היצרות כלי הדם עד חסימה מלאה גורמת לאיסכמיה ולתסמונת ACS.', src: ['cad6-coronary:p3'] }
        ]
      },
      {
        kind: 'mechanism', title: 'מה קורה בשריר',
        items: [
          { t: 'Plaque ו-Blood clot מובילים לזרימת דם לא מספקת (Inadequate blood flow) לשריר הלב (Heart muscle).', src: ['cad6-coronary:p44', 'cad6-coronary:p45', 'cad6-coronary:p46'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'במצבי איסכמיה או אוטם נצפית עליה או ירידה של מקטע ST.', src: ['ecg1-basics:p19'] },
          { t: '**ST Depression** – ST מתחת לקו הבסיס, ואחריו מופיע גל T חיובי.', src: ['cad6-coronary:p29'] },
          { t: 'לצד ST elevation ב-III מופיע **Reciprocal change in aVL** (ST הפוך ב-aVL).', src: ['cad6-coronary:p29'] },
          { t: 'Zone of ischemia – **היפוך T** (T-wave inversion).', src: ['cad6-coronary:p25'] },
          { t: 'סיבות לירידת ST (ST Depression): **איסכמיה**; Subendocardial infarction; Non Q-wave MI; Reciprocal changes; ת.ל. של Digoxin; Hypokalemia; Mitral Valve Prolapse; ventricular hypertrophy.', src: ['cad6-coronary:p29'] }
        ]
      },
      {
        kind: 'causes', title: 'איסכמיה כגורם להפרעות אחרות',
        items: [
          { t: 'בין גורמי PVC: איסכמיה או אוטם לבבי.', src: ['ecg3-ventricular:p4'] },
          { t: 'בין גורמי AV block (לדוגמה): איסכמיה או אוטם של שריר הלב.', src: ['ecg4-pacemakers-blocks:p3'] },
          { t: 'Loss of Capture (גירוי חלש) עלול להיגרם, בין היתר, מאיסכמיה, מעוצמה חלשה, מתזוזה של ליד ומסוללה לא תקינה.', src: ['ecg4-pacemakers-blocks:p33'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימנים וסימפטומים',
        items: [
          { t: 'ANGINA – אי נוחות או כאב מקרין בחזה, שנמשך פחות מ-15 דקות ובדרך כלל מוקל ב-Nitroglycerin או במנוחה. הוא מלווה במספר סימנים של איסכמיה.', src: ['cad6-coronary:p23'] },
          { t: 'כ-15% מהאנשים אסימפטומטיים – לא מפתחים את הכאב.', src: ['cad6-coronary:p6'] },
          { t: 'Silent ischemia: יש הוכחות אובייקטיביות לאיסכמיה (במבחן מאמץ, למשל), אך המטופל לא מדווח על כאבים.', src: ['cad6-coronary:p13'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'בדיקות לזיהוי איסכמיה',
        items: [
          { t: 'מבחן מאמץ – מטרות: אבחון CAD; לזהות סיבת כאבי בחזה; לבדוק פעילות לב לאחר MI או ניתוח לב; לראות יעילות תרופות קרדיאליות.', src: ['hemodynamics-tests:p24'] },
          { t: 'מבחן מאמץ מסתיים כאשר יש סימני איסכמיה לבבית או כשהדופק הגיע למקסימום המתוכנן.', src: ['hemodynamics-tests:p25'] },
          { t: 'למטופלים שאינם יכולים לבצע פעילות פיזית: אקו-סטרס תרופתי – Dobutamine, Dipyridamole, Adenosine או regadenoson.', src: ['hemodynamics-tests:p25'] },
          { t: 'Myocardial Perfusion Imaging: איסכמיה מתבטאת כ-reversible defect, ופגיעה לאחר MI כ-fixed defect.', src: ['hemodynamics-tests:p34'] },
          { t: 'Radionuclide Imaging – מטרות: זילוף דם בעורקים כליליים; זיהוי מקומות איסכמיה; הערכת פעילות חדר שמאלי.', src: ['hemodynamics-tests:p32'] },
          { t: 'PET – הערכת חומרת מחלה כלילית (CAD) על ידי הערכת זילוף דם לשריר הלב.', src: ['hemodynamics-tests:p38'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'חמצן: מטרה – להגדיל כמות החמצן שמגיע לשריר הלב. אם למטופל אין hypoxemia, רצוי לא לתת חמצן.', src: ['cad6-coronary:p35'] },
          { t: 'Nitrates: מורידים את preload ואת תצרוכת החמצן של שריר הלב (ראו nitroglycerin).', src: ['cad6-coronary:p37'] },
          { t: 'חוסמי בטא: איזון בין צריכת החמצן של שריר הלב לאספקתו; עיכוב תחילת כאבים בזמן פעילות פיזית (ראו beta-blockers).', src: ['cad6-coronary:p39'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: איסכמיה היא הסיבה הראשונה לירידת ST ברשימה, ו-Reciprocal changes הוא מושג מרכזי בה.', src: ['cad6-coronary:p29'] },
      { t: 'לזכור: חסימה מלאה וכמעט מלאה היא מה שמוביל לאיסכמיה.', src: ['cad6-coronary:p5'] }
    ],
    related: {
      conditions: ['mi', 'angina', 'silent-ischemia', 'cad', 'acs', 'pathological-q', 'digitalis-toxicity', 'hypok', 'av-block', 'pvc', 'loss-of-capture', 'svt', 'nstemi', 'old-mi', 'posterior-mi', 'atherosclerosis', 'cardiomyopathy', 'valvular-disease'],
      treatments: ['oxygen-therapy', 'pci', 'cabg', 'thrombolysis', 'revascularization', 'acs-immediate-care'],
      medications: ['nitroglycerin', 'nitrates', 'beta-blockers', 'dobutamine', 'dipyridamole', 'digoxin', 'isoproterenol'],
      tests: ['ecg', 'exercise-stress-test', 'mpi', 'pet', 'radionuclide-imaging', 'pharmacological-stress-test', 'cardiac-catheterization', 'cardiac-monitor', 'oxygen-supply-demand']
    },
    quiz: [      {
        q: 'איזה שינוי באק"ג עשוי להופיע באיסכמיה?',
        options: ['QRS רחב ועמוק', 'גלי F', 'ירידת מקטע ST מתחת לקו הבסיס', 'גל Q עמוק בלבד'],
        answer: 2,
        explain: 'באיסכמיה עשויה להופיע ירידה של מקטע ST (ST depression), כלומר ST מתחת לקו הבסיס. במצבי איסכמיה או אוטם נצפית גם עליה או ירידה של ST.',
        src: ['cad6-coronary:p29', 'ecg1-basics:p19']
      },
      {
        q: 'מה מאפיין את אזור האיסכמיה (Zone of ischemia) באק"ג?',
        options: ['עליית ST (ST elevation)', 'גל Q פתולוגי', 'היפוך גל T (T-wave inversion)', 'אובדן גל P'],
        answer: 2,
        explain: 'באזור האיסכמיה מופיע היפוך של גל T. עליית ST מאפיינת את אזור הפגיעה, וגל Q פתולוגי את אזור הנמק.',
        src: ['cad6-coronary:p25']
      },
      {
        q: 'מה מייצג פגם הפיך (reversible defect) בהדמיית זילוף שריר הלב (MPI)?',
        options: ['ירידת דופק במאמץ', 'הפרעת קצב חדרית', 'איסכמיה', 'פגיעה קבועה לאחר MI (fixed defect)'],
        answer: 2,
        explain: 'פגם הפיך מייצג איסכמיה. פגם קבוע (fixed defect) מייצג פגיעה לאחר אוטם.',
        src: ['hemodynamics-tests:p34']
      }
    ]
  },
  {
    id: 'cad',
    nameHe: 'מחלות עורקים כליליים (CAD)',
    nameEn: 'Coronary artery disease (CAD)',
    aka: ['CAD', 'Coronary Artery Disease', 'מחלת לב איסכמית', 'מחלות לב כליליות'],
    category: 'coronary',
    summary: 'מחלות עורקים כליליים (CAD) הן שם כללי למחלת לב איסכמית. התהליך מתחיל בטרשת העורקים הכלילית – הצטברות של רובד שומני בכלי הדם, שמביאה להיצרות או לחסימה ולאיסכמיה של שריר הלב.',
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'Coronary Artery Disease (CAD) – שם כללי למחלת לב איסכמית.', src: ['cad6-coronary:p5'] },
          { t: 'טרשת העורקים הכלילית מתפתחת במשך שנים רבות.', src: ['cad6-coronary:p3'] },
          { t: 'הפגיעה הראשונית באינטימה נגרמת על ידי עישון, יתר לחץ דם (HTN), Hyperlipidemia, תאי דלקת, סוכרת ועוד.', src: ['cad6-coronary:p3'] }
        ]
      },
      {
        kind: 'mechanism', title: 'מנגנון ההתפתחות',
        items: [
          { t: 'הצטברות של רובד שומני בכלי הדם; היווצרות plaques / atheromas, שפוגעת ביצירת חומרים חשובים באינטימה.', src: ['cad6-coronary:p3'] },
          { t: 'כניסה של טסיות והיווצרות קריש דם (Thrombus).', src: ['cad6-coronary:p3'] },
          { t: 'היצרות כלי הדם עד חסימה מלאה מביאה לאיסכמיה ולתסמונת ACS.', src: ['cad6-coronary:p3'] },
          { t: 'שלבי התהליך: A – Response to injury; B – Monocyte emigration; C – Smooth muscle proliferation; D – Fatty streak + Lymphocyte; E – Fibrofatty atheroma + Collagen + Lipid debris.', src: ['cad6-coronary:p3'] },
          { t: 'תפקוד האינטימה כולל: PGE (מונע הדבקות טסיות); NO (גורם להרפיה של שריר חלק ב-Media); Desmosomes (הדבקה של תאי אפיתל).', src: ['cad6-coronary:p2'] },
          { t: 'Atherothrombosis << Atherosclerosis (ראו atherosclerosis).', src: ['cad6-coronary:p4'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמי סיכון',
        items: [
          { t: '**גורמים שאינם ניתנים לתיקון:** גברים מעל גיל 45 (ממוצע MI ראשון בגיל 65); נשים מעל גיל 55 (ממוצע MI ראשון בגיל 72); היסטוריה משפחתית.', src: ['cad6-coronary:p14'] },
          { t: '**מין:** בגברים הלב גדול יותר, כלי הדם הכליליים רחבים יותר, ו-CAD מופיעה מוקדם בכ-10 שנים. אחרי גיל 65 הסיכויים ל-CAD שווים.', src: ['hemodynamics-tests:p18'] },
          { t: '**גורמי סיכון שניתן לתקן:** peripheral arterial disease; abdominal aortic aneurysm; carotid artery disease; Metabolic Syndrome.', src: ['cad6-coronary:p14'] },
          { t: '**עישון (Smoking):** חומצה ניקוטינית בסיגריות מעלה לחץ דם ודופק, מכווצת כלי דם, פוגעת באנדותל ומעלה סיכון להיווצרות קרישים. עשן הסיגריות מעלה רמות CO₂ ומוריד ריווי חמצן בדם.', src: ['cad6-coronary:p16'] },
          { t: '**יתר לחץ דם (Hypertension):** לחץ גבוה מתמיד על דפנות כלי הדם; דלקת ב-Intima. האבחנה נקבעת לפי לחץ דם גבוה בשלוש מדידות אקראיות בהפרש של שבוע (ראו hypertension).', src: ['cad6-coronary:p17'] },
          { t: '**Dyslipidemia:** Total Cholesterol עד 200 mg/dL; LDL מתחת ל-100 mg/dL – אופטימלי, 100–129 mg/dL – כמעט אופטימלי; HDL מעל 40 mg/dL בגברים ומעל 50 mg/dL בנשים; Triglycerides עד 150 mg/dL.', src: ['cad6-coronary:p19'] },
          { t: '**סוכרת (Diabetes Mellitus):** סוכר גבוה פוגע באינטימה, ומביא לצבירת טסיות, לשינוי בתפקוד תאי הדם האדומים ולדלקת; התוצאה היא התפתחות מהירה של טרשת עורקים.', src: ['cad6-coronary:p20'] },
          { t: '**השמנה (Obesity)**, **חוסר פעילות גופנית (Lack of exercise)** ו**מתח (Stress)** הם גורמי סיכון.', src: ['cad6-coronary:p14'] },
          { t: '**Metabolic Syndrome** – נדרשים 3 מתוך הבאים:', src: ['cad6-coronary:p15'] },
          { t: 'סוכר בדם בצום מעל 100 mg% (Insulin resistance).', src: ['cad6-coronary:p15'] },
          { t: 'השמנה מרכזית (מעל 102 ס"מ אצל גברים ומעל 88 ס"מ אצל נשים).', src: ['cad6-coronary:p15'] },
          { t: 'Dyslipidemia (HDL פחות מ-40, Triglycerides מעל 150 – או לוקח תרופות להורדה).', src: ['cad6-coronary:p15'] },
          { t: 'לחץ דם מעל 130/85 קבוע (או לוקח תרופות).', src: ['cad6-coronary:p15'] }
        ]
      },
      {
        kind: 'complications', title: 'תוצאות ומשמעויות',
        items: [
          { t: 'Atherosclerosis – כאב לסירוגין, במאמץ.', src: ['cad6-coronary:p4'] },
          { t: 'Atherothrombosis – התוצאות כוללות: כאב ללא מאמץ, MI, Ischemic TIA/stroke, Critical leg ischemia ו-Cardiovascular death.', src: ['cad6-coronary:p4'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימנים וסימפטומים',
        items: [
          { t: 'כאב בחזה הנגרם על ידי איסכמיה של שריר הלב (ראו angina).', src: ['cad6-coronary:p6'] },
          { t: 'בנשים מדווחים בדרך כלל על סימנים גסטרו-אינטסטינליים (נפיחות בבטן, קלקול קיבה), התנשמות (בעיקר בזמן פעילות) ועייפות כרונית.', src: ['hemodynamics-tests:p18'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'אבחון',
        items: [
          { t: 'אנמנזה מדויקת: היסטוריה של המחלה, כולל גורמי סיכון ומשפחה. אומדן כאב מפורט: מבקשים מהמטופל לתאר את הכאב ולדרג אותו בציון מ-0 עד 10.', src: ['cad6-coronary:p8'] },
          { t: 'אומדן סימנים חיוניים (דופק, לחץ דם, נשימה, ולפי הצורך חום), עור, הכרה, החזר קפילרי.', src: ['cad6-coronary:p8'] },
          { t: '**אק"ג 12 חיבורים**.', src: ['cad6-coronary:p8'] },
          { t: 'בדיקות נוספות: בדיקות דם ומבחן מאמץ (ראו exercise-stress-test). המטרה הראשונה של מבחן המאמץ היא אבחון CAD.', src: ['cad6-coronary:p8', 'hemodynamics-tests:p24'] },
          { t: 'PET – הערכת חומרת מחלה כלילית על ידי הערכת זילוף דם לשריר הלב, והערכת תפקוד החדר השמאלי והיקף הנזק מ-MI.', src: ['hemodynamics-tests:p38'] }
        ]
      },
      {
        kind: 'treatment', title: 'מניעה וטיפול בגורמי הסיכון',
        items: [
          { t: 'עישון: הפסקת עישון (Don\'t smoke – ראו smoking).', src: ['cad6-coronary:p14'] },
          { t: 'יתר לחץ דם: בדיקה סדירה ושליטה בלחץ הדם, בתרופות ובשינוי באורח החיים (ראו hypertension).', src: ['cad6-coronary:p14', 'cad6-coronary:p18'] },
          { t: 'כולסטרול גבוה: הימנעות ממזון שומני, יותר פעילות גופנית ותרופות להורדת כולסטרול (ראו statins).', src: ['cad6-coronary:p14'] },
          { t: 'Dyslipidemia – טיפול: תזונה עם כמות גדולה של סיבים נמסים וכמות קטנה של שומן רווי; הימנעות ממתקים ושתיית אלכוהול; הפנייה לדיאטנית; הגבלת כולסטרול באוכל ל-200 מ"ג ביום; פעילות גופנית; תרופות.', src: ['cad6-coronary:p19'] },
          { t: 'סוכרת: טיפול בסוכרת (Treatment of diabetes mellitus).', src: ['cad6-coronary:p14'] },
          { t: 'השמנה: הימנעות מאכילה מופרזת ושמירה על משקל בריא.', src: ['cad6-coronary:p14'] },
          { t: 'חוסר פעילות גופנית: יותר פעילות גופנית.', src: ['cad6-coronary:p14'] },
          { t: 'מתח: הרגעה (Relaxation).', src: ['cad6-coronary:p14'] },
          { t: 'מניעת מחלות לב – הדרכה לכל מטופל: פעילות גופנית מומלצת בשבוע – 150 דקות של תרגילים בעוצמה בינונית, 75 דקות של תרגילים מואצים ופעמיים בשבוע תרגילי חיזוק.', src: ['cad6-coronary:p55'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות ושימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני ערכים שונים לשומנים בדם. לפי הראשון: LDL מתחת ל-100 (אופטימלי) ו-100–129 (כמעט אופטימלי); HDL מעל 40 בגברים ומעל 50 בנשים; Triglycerides עד 150. לפי השני: LDL מתחת ל-130; HDL מעל 45 בגברים ומעל 55 בנשים; Triglycerides 40–160 בגברים ו-35–135 בנשים.', src: ['cad6-coronary:p19', 'hemodynamics-tests:p22'] },
          { t: 'שימי לב: טווחי לחץ הדם לשלבי יתר לחץ דם חופפים: "High BP stage 1 less 140-90" ו-"High BP stage 2 more 140-90" (שני הטווחים כוללים את הערך 140/90).', src: ['cad6-coronary:p17'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: עישון וסוכרת קשורים לפגיעה באינטימה (Intima).', src: ['cad6-coronary:p3'] },
      { t: 'לזכור: עישון, יתר לחץ דם, כולסטרול גבוה וסוכרת (Diabetes Mellitus) הם גורמי הסיכון החשובים במיוחד.', src: ['cad6-coronary:p16', 'cad6-coronary:p17', 'cad6-coronary:p19', 'cad6-coronary:p20'] }
    ],
    related: {
      conditions: ['atherosclerosis', 'angina', 'acs', 'mi', 'ischemia', 'hypertension', 'dyslipidemia', 'diabetes', 'smoking', 'metabolic-syndrome', 'stroke', 'silent-ischemia', 'chest-pain', 'vf'],
      treatments: ['lifestyle-modification', 'lifestyle-education-acs', 'cardiac-rehabilitation', 'pci', 'cabg', 'revascularization', 'oxygen-therapy'],
      medications: ['statins', 'aspirin', 'nitroglycerin', 'beta-blockers', 'ace-inhibitors', 'dipyridamole', 'radioisotopes', 'dobutamine'],
      tests: ['lipid-profile', 'fasting-glucose', 'blood-pressure-measurement', 'exercise-stress-test', 'cardiac-catheterization', 'ecg', 'crp', 'sex-differences-cad', 'pet', 'pharmacological-stress-test', 'radionuclide-imaging', 'mpi', 'left-heart-catheterization', 'homocysteine', 'oxygen-supply-demand']
    },
    quiz: [      {
        q: 'מה מוגדר כ-Coronary Artery Disease (CAD)?',
        options: ['מחלה של מסתם המיטרלי', 'הפרעה בהולכת החשמל בחדרים', 'דלקת בשק הפריקרדיום', 'שם כללי למחלת לב איסכמית'],
        answer: 3,
        explain: 'CAD הוא שם כללי למחלת לב איסכמית.',
        src: ['cad6-coronary:p5']
      },
      {
        q: 'איזה מהגורמים הבאים הוא גורם סיכון למחלת לב כלילית שאינו ניתן לתיקון?',
        options: ['סוכרת', 'השמנה', 'היסטוריה משפחתית', 'עישון'],
        answer: 2,
        explain: 'גורמי הסיכון שאינם ניתנים לתיקון לפי הקורס: גיל (גברים מעל 45, נשים מעל 55) והיסטוריה משפחתית. עישון, סוכרת והשמנה הם גורמים שניתנים לתיקון.',
        src: ['cad6-coronary:p14']
      }
    ]
  }
);
