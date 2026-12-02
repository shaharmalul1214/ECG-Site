window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'chest-pain',
    nameHe: 'כאב / אי נוחות בבית החזה',
    nameEn: 'Chest pain / discomfort',
    aka: ['Chest pain', 'Chest discomfort', 'כאב בחזה'],
    category: 'coronary',
    summary: 'כאב או אי נוחות בבית החזה הוא תלונה מרכזית. כאב בחזה נגרם מאיסכמיה של שריר הלב, אך יש גם סיבות אחרות לכאב בחזה, וההבחנה ביניהן נעשית לפי מאפייני הכאב.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'כאב בחזה הנגרם על ידי איסכמיה של שריר הלב.', src: ['cad6-coronary:p6'] },
          { t: 'Angina Pectoris – כאב שמתחיל במאמץ ועובר במנוחה או לאחר קבלת Nitroglycerin.', src: ['cad6-coronary:p9'] },
          { t: 'Silent ischemia – איסכמיה שיש לה הוכחות אובייקטיביות (במבחן מאמץ, למשל), אך המטופל אינו מדווח על כאבים.', src: ['cad6-coronary:p13'] },
          { t: '15% מהאנשים הם אסימפטומטיים ואינם מפתחים את הכאב.', src: ['cad6-coronary:p6'] },
          { t: 'תלונות נוספות: כאב בחזה, לסת, קוצר נשימה, בחילות, נימול, דפיקות לב ושלשול.', src: ['cad6-coronary:p6'] },
          { t: 'בהערכה הכללית, בין התלונות העיקריות: כאבים או אי נוחות בבית החזה, קושי בנשימה, Paroxysmal Nocturnal Dyspnea, בצקות, דפיקות לב, עייפות, עצבנות, חרדות, סחרחורות, שינויים בלחץ דם, Palpitation ועלייה במשקל.', src: ['hemodynamics-tests:p19'] }
        ]
      },
      {
        kind: 'types',
        title: 'סוגי כאב בחזה',
        items: [
          { t: '**Angina** – כאב שמתחיל בפתאומיות, בדרך כלל בתגובה למאמץ, לרגש או לקיצוניות בטמפרטורה. הכאב הוא של לחץ, כמו מלקחיים (squeezing, viselike), ומרוכז בעיקר בצד שמאל של החזה, ללא הקרנה (substernal); הוא עשוי להתפשט לחזה, לגב ו/או לזרועות. נמשך בדרך כלל פחות מ-15 דקות ומוקל במנוחה, בניטראט או בחמצן.', src: ['cad6-coronary:p57'] },
          { t: '**Myocardial Infarction** – כאב שמתחיל בפתאומיות, ללא גורם מעורר, לעיתים קרובות בשעות הבוקר. הכאב חד ודוקר (stabbing), כמו מלקחיים או לחץ, וחמור; מיקומו substernal, והוא עשוי להתפשט לחזה הקדמי, לזרועות, ללסת, לגב או לצוואר. הוא לרוב רציף ואינו מוקל במנוחה או בשינוי תנוחה, אלא במורפין ובתרופות לב.', src: ['cad6-coronary:p57'] },
          { t: '**Pericarditis** – כאב שמתחיל בפתאומיות, חד ודוקר (sharp, stabbing), בינוני עד חמור. מיקומו substernal, ובדרך כלל הוא מתפשט לצד השמאלי או לגב. הוא לסירוגין ומוקל בישיבה זקופה, במשככי כאבים או בתרופות נגד דלקת.', src: ['cad6-coronary:p57'] },
          { t: '**Pleuropulmonary** – התחלה משתנה. הכאב קהה ובינוני, מחמיר בשאיפה, ומרוכז בשדות הריאה. הוא רציף עד טיפול במחלה הבסיסית או עד מנוחה.', src: ['cad6-coronary:p57'] },
          { t: '**Esophageal-Gastric** – התחלה משתנה. הכאב הוא לחץ או צריבה (heartburn) בחומרה משתנה, מיקומו substernal, והוא עשוי להתפשט לכתפיים או לבטן. משכו משתנה, והוא עשוי להתמתן באנטי-אציד, באכילה או בישיבה.', src: ['cad6-coronary:p57'] },
          { t: '**Anxiety** – התחלה משתנה, והכאב עשוי להיות תגובה ללחץ או לעייפות. הכאב קהה עד דוקר, ועשוי להיות נימול באצבעות; מיקומו לא מוגדר היטב ובדרך כלל אינו מקרין. משכו בדרך כלל כמה דקות.', src: ['cad6-coronary:p57'] }
        ]
      },
      {
        kind: 'symptoms',
        title: 'הבחנה בין Angina ל-MI (סימנים ותסמינים)',
        items: [
          { t: 'ב-ANGINA: אי נוחות או כאב מקרין בחזה, שנמשך פחות מ-15 דקות ובדרך כלל מוקל ב-Nitroglycerin או במנוחה; הוא מלווה במספר סימנים של איסכמיה.', src: ['cad6-coronary:p23'] },
          { t: 'ב-MI: כאב מקרין, בתחושת לחץ, שמתחיל ללא סיבה, שכיח בשעות הבוקר, נמשך 30 דקות או יותר ומוקל רק בקבלת אופיאטים.', src: ['cad6-coronary:p23'] },
          { t: 'ב-MI לעיתים קרובות מופיעים: בחילות והקאות; קושי בנשימה (תחושה של חוסר יכולת לקחת נשימה עמוקה); זיעת יתר; חרדות; הפרעות קצב; חולשה; Palpitation; עייפות; אי נוחות באזור הבטן העליונה; בלבול.', src: ['cad6-coronary:p23'] },
          { t: 'ייתכנה עליית חום עד 39 במשך מספר ימים לאחר האירוע.', src: ['cad6-coronary:p23'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'אומדן וחקירה',
        items: [
          { t: 'אנמנזה מדויקת: היסטוריה של המחלה, כולל גורמי סיכון ומשפחה.', src: ['cad6-coronary:p8'] },
          { t: 'אומדן כאב מפורט: מבקשים לתאר את הכאב (של לחץ, פועם, שורף...), לבדוק אם המטופל יכול להצביע על נקודה מסוימת, האם הכאב מקרין, האם הוא מוכר כבר, ולדרג אותו בציון מ-0 עד 10.', src: ['cad6-coronary:p8'] },
          { t: 'בהמשך האומדן שואלים: מה מחמיר, מה גורם לכאב, מה משפר אותו, כמה זמן הוא נמשך, האם יש הפסקות, ותוך כמה זמן אחרי לקיחת התרופה הכאב עובר.', src: ['cad6-coronary:p8'] },
          { t: 'נבדקים גם: סימנים חיוניים (דופק, לחץ דם, נשימה, ולפי הצורך חום), עור, הכרה והחזר קפילרי.', src: ['cad6-coronary:p8'] },
          { t: 'בדיקות נוספות: אק"ג 12 חיבורים, בדיקות דם ומבחן מאמץ.', src: ['cad6-coronary:p8'] },
          { t: 'מטרות מבחן המאמץ כוללות זיהוי סיבת כאבי בחזה.', src: ['hemodynamics-tests:p24'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'טיפול סיעודי',
        items: [
          { t: 'חיבור למוניטור וביצוע אק"ג תוך 10 דקות מרגע דיווח על כאב.', src: ['cad6-coronary:p33'] },
          { t: 'אומדן כאב וטיפול בו, כולל נוגדי כאב ו-aspirin.', src: ['cad6-coronary:p33'] },
          { t: 'בכאב: ישיבה גבוהה, הפסקת פעילות, אומדן סימנים חיוניים, ביצוע אק"ג, מתן Nitroglycerin וחמצן 2 l/min דרך משקפיים.', src: ['cad6-coronary:p47'] },
          { t: 'כל כאב שלא מגיב לטיפול המאושר בבית במשך 15 דקות דורש הפנייה למיון או לרופא.', src: ['cad6-coronary:p47'] },
          { t: 'לאחר צנתור מבקשים מהמטופל להודיע מיד על כאב או אי נוחות בחזה.', src: ['hemodynamics-tests:p54'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: הכאב אף פעם לא נקודתי.', src: ['cad6-coronary:p6'] }
    ],
    related: {
      conditions: ['angina', 'mi', 'acs', 'pericarditis', 'cad'],
      treatments: ['acs-immediate-care', 'nursing-care-acs'],
      medications: ['nitroglycerin', 'morphine', 'analgesics', 'aspirin'],
      tests: ['ecg', 'exercise-stress-test', 'chest-pain-assessment', 'cardiac-catheterization']
    },
    quiz: [      {
        q: 'לפי הקורס, כמה אחוזים מהאנשים הם אסימפטומטיים ואינם מפתחים כאב בחזה?',
        options: ['5%', '30%', '15%', '50%'],
        answer: 2,
        explain: 'כ-15% מהאנשים הם אסימפטומטיים ואינם מפתחים את הכאב.',
        src: ['cad6-coronary:p6']
      },
      {
        q: 'איזה סוג כאב בחזה מתואר כלחץ כמו מלקחיים, שמוקל במנוחה, בניטרט או בחמצן, ונמשך בדרך כלל פחות מ-15 דקות?',
        options: ['Pericarditis', 'Angina', 'Anxiety', 'Myocardial Infarction'],
        answer: 1,
        explain: 'Angina: כאב של לחץ, בדרך כלל נמשך פחות מ-15 דקות ומוקל במנוחה, בניטרט או בחמצן.',
        src: ['cad6-coronary:p57']
      },
      {
        q: 'במה מוקל כאב של אוטם שריר הלב (MI)?',
        options: ['מנוחה או Nitroglycerin בלבד', 'שינוי תנוחה בלבד', 'נוגדי חומצה בלבד', 'מתן אופיאטים (כמו מורפין)'],
        answer: 3,
        explain: 'כאב של MI מוקל רק בקבלת אופיאטים, ולא במנוחה או בשינוי תנוחה.',
        src: ['cad6-coronary:p23', 'cad6-coronary:p57']
      },
      {
        q: 'כאב בחזה שאינו מגיב לטיפול המאושר בבית במשך כמה דקות דורש הפנייה למיון או לרופא?',
        options: ['5 דקות', '15 דקות', '30 דקות', '60 דקות'],
        answer: 1,
        explain: 'כל כאב שלא מגיב לטיפול המאושר בבית במשך 15 דקות דורש הפנייה למיון או לרופא.',
        src: ['cad6-coronary:p47']
      }
    ]
  },
  {
    id: 'atherosclerosis',
    nameHe: 'טרשת עורקים',
    nameEn: 'Atherosclerosis',
    aka: ['Coronary Atherosclerosis', 'Atherothrombosis', 'טרשת העורקים הכלילית'],
    category: 'coronary',
    summary: 'הצטברות של רובד שומני (plaque / atheroma) בדופן כלי הדם, שפוגעת באינטימה ומובילה להיצרות של העורק ולהיווצרות קריש דם. התהליך מתפתח לאורך שנים ויכול להביא להיצרות עד חסימה מלאה, לאיסכמיה ולתסמונת כלילית חריפה (ACS).',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Coronary Atherosclerosis Pathophysiology – התפתחות של שנים רבות.', src: ['cad6-coronary:p3'] },
          { t: 'הצטברות של רובד שומני בכלי הדם, והיווצרות plaques / atheromas שגורמת לפגיעה בתפקוד האינטימה.', src: ['cad6-coronary:p3'] },
          { t: 'כניסה של טסיות והיווצרות קריש דם (Thrombus).', src: ['cad6-coronary:p3'] },
          { t: 'היצרות כלי הדם עד חסימה מלאה מובילה לאיסכמיה ול-ACS.', src: ['cad6-coronary:p3'] },
          { t: 'Coronary Artery Disease (CAD) – שם כללי למחלת לב איסכמית.', src: ['cad6-coronary:p5'] },
          { t: 'איסכמיה – חוסר הספקת חמצן לרקמות, פחות מדרישות הגוף.', src: ['cad6-coronary:p5'] },
          { t: 'Infarction – פגיעה בלתי הפיכה בתאים של רקמות עקב איסכמיה ממושכת.', src: ['cad6-coronary:p5'] },
          { t: 'המונחים Atherothrombosis ו-Atherosclerosis מופיעים יחד (Atherothrombosis << Atherosclerosis).', src: ['cad6-coronary:p4'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'שלבי התהליך (A–E) ותפקוד האינטימה',
        items: [
          { t: 'שלבי התהליך: A – תגובה לפגיעה (Response to injury); B – יציאת מונוציטים (Monocyte emigration); C – התרבות של שריר חלק (Smooth muscle proliferation).', src: ['cad6-coronary:p3'] },
          { t: 'המשך השלבים: D – פס שומני (Fatty streak), עם Lymphocyte; E – אתרומה שומנית-סיבית (Fibrofatty atheroma), עם Collagen ו-Lipid debris.', src: ['cad6-coronary:p3'] },
          { t: 'תפקוד האינטימה כולל הפרשה של PGE – פרוסטגלנדינים שמונעים הדבקות טסיות, ושל NO (Nitric Oxide) שגורם להרפיה של שריר חלק ב-Media.', src: ['cad6-coronary:p2'] },
          { t: 'Desmosomes – חלבונים האחראים על הדבקה של תאי אפיתל זה לזה.', src: ['cad6-coronary:p2'] }
        ]
      },
      {
        kind: 'causes',
        title: 'גורמים',
        items: [
          { t: 'פגיעה ראשונית באינטימה נגרמת על ידי: עישון, HTN, Hyperlipidemia, תאי דלקת וסוכרת.', src: ['cad6-coronary:p3'] },
          { t: 'גורמי סיכון שניתנים לתיקון: peripheral arterial disease, abdominal aortic aneurysm, carotid artery disease ו-Metabolic Syndrome.', src: ['cad6-coronary:p14'] },
          { t: 'פגיעה בכלי הדם הפריפריים נמנית בין הסיבוכים של יתר לחץ דם.', src: ['cad6-coronary:p18'] }
        ]
      },
      {
        kind: 'complications',
        title: 'תוצאות התהליך (Atherothrombosis)',
        items: [
          { t: 'Atherosclerosis גורמת לכאב לסירוגין, במאמץ.', src: ['cad6-coronary:p4'] },
          { t: 'Atherothrombosis גורמת לכאב ללא מאמץ ול-MI.', src: ['cad6-coronary:p4'] },
          { t: 'Atherothrombosis עלולה לגרום גם ל-Ischemic TIA/stroke, ל-Critical leg ischemia ול-Cardiovascular death.', src: ['cad6-coronary:p4'] },
          { t: 'ב-ACS הסיבה היא חסימה כמעט מלאה / מלאה של עורק כלילי.', src: ['cad6-coronary:p21'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'בדיקות והערכה',
        items: [
          { t: 'צנתור לב (הזרקת חומר ניגוד לעורקים) מאפשר לראות את חומרת טרשת העורקים ואת מבנה ותפקוד הלב.', src: ['hemodynamics-tests:p50'] },
          { t: 'מטרות הצנתור כוללות: הערכת קוטר העורקים הכליליים, הערכת מידת טרשת העורקים, והחלטה על פתיחת הסתימות (revascularization).', src: ['hemodynamics-tests:p43'] },
          { t: 'CRP מיוצר בכבד בתגובה לתהליך דלקתי סיסטמי. חושבים שדלקת מאיצה את התפתחות טרשת העורקים, ולכן CRP גבוה משמעו סיכוי מוגבר למחלות לב וכלי דם.', src: ['hemodynamics-tests:p69'] },
          { t: 'hs-CRP – עד 3 mg/L.', src: ['hemodynamics-tests:p69'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול ומניעה',
        items: [
          { t: 'טיפול טרומבוליטי (alteplase, reteplase, tenecteplase) מתואר במצב של Plaque וקריש דם (Blood clot), כאשר זרימת הדם לשריר הלב אינה מספקת (Inadequate blood flow).', src: ['cad6-coronary:p44'] },
          { t: 'שיטות כירורגיות ל-reperfusion: PTCA / PCI ו-CABG.', src: ['cad6-coronary:p48'] },
          { t: 'מניעה לפי גורמי הסיכון: עישון – לא לעשן; לחץ דם – בדיקות תקופתיות ושליטה בלחץ הדם; כולסטרול גבוה – הימנעות משומן, פעילות גופנית ותרופות להורדת כולסטרול.', src: ['cad6-coronary:p14'] },
          { t: 'מניעה (המשך): סוכרת – טיפול בסוכרת; השמנה – הימנעות מאכילת יתר ושמירה על משקל תקין; חוסר פעילות – פעילות גופנית מוגברת; לחץ נפשי – הרפיה.', src: ['cad6-coronary:p14'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני ערכים ל-CRP: "CRP (< 1 mg/dl)" ו-"hs-CRP – עד 3 mg/L".', src: ['hemodynamics-tests:p22', 'hemodynamics-tests:p69'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: בחומר מופיעים "50% חסימה" ו"חסימה מלאה וכמעט מלאה".', src: ['cad6-coronary:p5'] }
    ],
    related: {
      conditions: ['cad', 'ischemia', 'mi', 'acs', 'angina', 'hypertension', 'diabetes', 'dyslipidemia', 'metabolic-syndrome', 'smoking', 'stroke'],
      treatments: ['thrombolysis', 'pci', 'cabg', 'revascularization', 'lifestyle-modification'],
      medications: ['thrombolytics', 'statins', 'aspirin'],
      tests: ['cardiac-catheterization', 'crp', 'homocysteine']
    },
    quiz: [      {
        q: 'מה הגורם לפגיעה הראשונית באינטימה שמתחילה את טרשת העורקים הכלילית?',
        options: ['Digoxin ו-Hypokalemia', 'עישון, יתר לחץ דם, Hyperlipidemia, תאי דלקת וסוכרת', 'Desmosomes מוגברים בלבד', 'מחסור בטסיות בלבד'],
        answer: 1,
        explain: 'פגיעה ראשונית באינטימה נגרמת על ידי עישון, יתר לחץ דם, Hyperlipidemia, תאי דלקת וסוכרת.',
        src: ['cad6-coronary:p3']
      },
      {
        q: 'מה עלול לקרות כאשר טרשת העורקים מתקדמת להיצרות עד חסימה מלאה?',
        options: ['ירידה בלחץ הדם בלבד', 'שיפור בזרימת הדם', 'איסכמיה ו-ACS', 'מניעת היווצרות קריש'],
        answer: 2,
        explain: 'היצרות של כלי הדם עד חסימה מלאה גורמת לאיסכמיה ולתסמונת כלילית חריפה (ACS).',
        src: ['cad6-coronary:p3']
      },
      {
        q: 'איזו תוצאה מתוארת כתוצאה מ-Atherothrombosis?',
        options: ['Pneumothorax', 'Pulmonary embolism', 'Hypoglycemia', 'Critical leg ischemia'],
        answer: 3,
        explain: 'Atherothrombosis עלולה לגרום, בין היתר, ל-MI, ל-Ischemic TIA/stroke, ל-Critical leg ischemia ול-Cardiovascular death.',
        src: ['cad6-coronary:p4']
      },
      {
        q: 'איזו בדיקה מאפשרת לראות את חומרת טרשת העורקים ואת מבנה ותפקוד הלב?',
        options: ['אק"ג מנוחה', 'צנתור לב', 'Myoglobin', 'Homocysteine'],
        answer: 1,
        explain: 'צנתור לב (הזרקת חומר ניגוד לעורקים) מאפשר לראות את חומרת טרשת העורקים ואת מבנה ותפקוד הלב.',
        src: ['hemodynamics-tests:p50']
      }
    ]
  },
  {
    id: 'diabetes',
    nameHe: 'סוכרת',
    nameEn: 'Diabetes mellitus',
    aka: ['Diabetes Mellitus', 'סוכר גבוה'],
    category: 'other',
    summary: 'סוכרת היא גורם סיכון למחלת לב כלילית (CAD) הניתן לתיקון: סוכר גבוה פוגע באינטימה ומאיץ את התפתחות טרשת העורקים. המניעה כוללת טיפול בסוכרת, ולמטופלים עם סוכרת מומלצים Aspirin, ויטמינים נוגדי חמצון, דיאטה מתאימה ופעילות גופנית.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Diabetes Mellitus – גורם סיכון למחלת לב כלילית (CAD) הניתן לתיקון.', src: ['cad6-coronary:p14'] },
          { t: 'סוכר גבוה פוגע באינטימה, ומכאן נגרמים צבירת טסיות, שינוי בתפקוד תאי הדם האדומים ודלקת, והתפתחות מהירה של טרשת עורקים.', src: ['cad6-coronary:p20'] }
        ]
      },
      {
        kind: 'causes',
        title: 'קשר לגורמי סיכון אחרים',
        items: [
          { t: 'סוכרת מופיעה ברשימת גורמי הסיכון לפרפור עליות (AF), לצד HTN ו-CVA.', src: ['ecg2-atrial:p34'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול והמלצות',
        items: [
          { t: 'טיפול בסוכרת (Treatment of diabetes mellitus) הוא הטיפול למניעת גורם הסיכון.', src: ['cad6-coronary:p14'] },
          { t: 'המלצות למטופלים עם סוכרת: Aspirin, ויטמינים נוגדי חמצון, דיאטה מתאימה ופעילות גופנית.', src: ['cad6-coronary:p20'] },
          { t: 'הטיפול כולל תרופות ואורח חיים.', src: ['cad6-coronary:p20'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'מעקב והדרכה',
        items: [
          { t: 'בעיה סיעודית ותחום הדרכה: מעקב לחץ דם וסוכר.', src: ['hemodynamics-tests:p20'] },
          { t: 'בהדרכה על חוסמי בטא: סוכרתיים צריכים לבדוק רמות סוכר.', src: ['cad6-coronary:p39'] },
          { t: 'הדרכה לאחר אירוע לב: מעקב אחר לחץ דם וסוכר בדם.', src: ['cad6-coronary:p53'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעות שתי קביעות על קפאין. לפי הסוכרת, נטילת קפאין מעלה ב-30% את תפקוד האנדותל ומפחיתה ב-40% את מדד הדלקת (CRP); לפי POTS יש למנוע קפאין.', src: ['cad6-coronary:p20', 'ecg2-atrial:p8'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['cad', 'atherosclerosis', 'metabolic-syndrome', 'dyslipidemia', 'afib', 'hypertension'],
      treatments: ['nursing-problems-teaching', 'lifestyle-education-acs', 'lifestyle-modification'],
      medications: ['aspirin', 'beta-blockers'],
      tests: ['fasting-glucose']
    },
    quiz: [      {
        q: 'איזה נזק נגרם ראשון מסוכר גבוה ומוביל להתפתחות מהירה של טרשת עורקים?',
        options: ['ירידה בלחץ הדם', 'הפחתת צבירת טסיות', 'העלאת ה-CRP בלבד', 'פגיעה באינטימה'],
        answer: 3,
        explain: 'סוכר גבוה פוגע באינטימה, ומכאן נגרמים צבירת טסיות, שינוי בתפקוד תאי הדם האדומים ודלקת, והתפתחות מהירה של טרשת עורקים.',
        src: ['cad6-coronary:p20']
      },
      {
        q: 'איזה מהבאים הוא חלק מההמלצות למטופלים עם סוכרת לצמצום הסיכון לטרשת עורקים?',
        options: ['Digoxin', 'Amiodarone', 'Aspirin', 'Heparin'],
        answer: 2,
        explain: 'ההמלצות לסוכרתיים כוללות Aspirin, ויטמינים נוגדי חמצון, דיאטה מתאימה ופעילות גופנית.',
        src: ['cad6-coronary:p20']
      },
      {
        q: 'מה נדרש לבדוק אצל סוכרתיים הנוטלים חוסמי בטא?',
        options: ['רמות חמצן בלבד', 'רמות סוכר', 'רמת הכולסטרול בלבד', 'משקל הגוף'],
        answer: 1,
        explain: 'סוכרתיים הנוטלים חוסמי בטא צריכים לבדוק את רמות הסוכר שלהם.',
        src: ['cad6-coronary:p39']
      }
    ]
  },
  {
    id: 'dyslipidemia',
    nameHe: 'דיסליפידמיה / כולסטרול גבוה',
    nameEn: 'Dyslipidemia / hypercholesterolemia',
    aka: ['High Cholesterol', 'Dyslipidemia', 'Hypercholesterolemia', 'כולסטרול גבוה'],
    category: 'other',
    summary: 'דיסליפידמיה (High Cholesterol) היא רמות שומנים בדם (כולסטרול ו/או טריגליצרידים) שאינן בטווח היעד. היא גורם סיכון למחלת לב כלילית הניתן לתיקון וחלק מהקריטריונים לתסמונת מטבולית, והטיפול בה כולל תזונה, פעילות גופנית ותרופות להורדת כולסטרול.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'High Cholesterol – גורם סיכון למחלת לב כלילית הניתן לתיקון.', src: ['cad6-coronary:p14'] },
          { t: 'Dyslipidemia – אחד מהקריטריונים לתסמונת מטבולית: HDL פחות מ-40, Triglycerides מעל 150 – או לוקח תרופות להורדה.', src: ['cad6-coronary:p15'] },
          { t: 'ב-Hypercholesterolemia משפחתית יש עלייה ב-LDL.', src: ['cad6-coronary:p19'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'ערכי יעד לשומנים',
        items: [
          { t: 'Total Cholesterol: עד 200 mg/dL.', src: ['cad6-coronary:p19'] },
          { t: 'LDL Cholesterol: מתחת ל-100 mg/dL – אופטימלי; 100–129 mg/dL – כמעט אופטימלי.', src: ['cad6-coronary:p19'] },
          { t: 'HDL Cholesterol: מעל 40 mg/dL בגברים; מעל 50 mg/dL בנשים.', src: ['cad6-coronary:p19'] },
          { t: 'Triglycerides: עד 150 mg/dL.', src: ['cad6-coronary:p19'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'בדיקות מעבדה לשומנים',
        items: [
          { t: 'Cholesterol < 200 mg/dL.', src: ['hemodynamics-tests:p22'] },
          { t: 'LDLs < 130 mg/dL.', src: ['hemodynamics-tests:p22'] },
          { t: 'HDLs: גברים >45 mg/dL; נשים >55 mg/dL.', src: ['hemodynamics-tests:p22'] },
          { t: 'Triglycerides: גברים 40-160 mg/dl; נשים 35-135 mg/dL.', src: ['hemodynamics-tests:p22'] },
          { t: 'בבדיקת השומנים מופיעים גם: Cholesterol, triglycerides, and lipoproteins.', src: ['hemodynamics-tests:p22'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול',
        items: [
          { t: 'תזונה עם כמות גדולה של סיבים נמסים וכמות קטנה של שומן רווי.', src: ['cad6-coronary:p19'] },
          { t: 'הימנעות ממתקים ושתיית אלכוהול; הפנייה לדיאטנית.', src: ['cad6-coronary:p19'] },
          { t: 'הגבלת כמות הכולסטרול באוכל ל-200 מ"ג ביום.', src: ['cad6-coronary:p19'] },
          { t: 'פעילות גופנית.', src: ['cad6-coronary:p19'] },
          { t: 'תרופות להורדת כולסטרול (cholesterol lowering drugs).', src: ['cad6-coronary:p19', 'cad6-coronary:p14'] },
          { t: 'כחלק מהמניעה: הימנעות משומן (Avoid fatty food), פעילות גופנית מוגברת (more exercise) ותרופות להורדת כולסטרול.', src: ['cad6-coronary:p14'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: ערכי השומנים בחומר הקורס מופיעים בשני נוסחים. לפי ערכי היעד: LDL מתחת ל-100 (אופטימלי), HDL מעל 40 (גברים) / מעל 50 (נשים) וטריגליצרידים עד 150. לפי ערכי המעבדה: LDL מתחת ל-130, HDL מעל 45 (גברים) / מעל 55 (נשים) וטריגליצרידים 40-160 (גברים) / 35-135 (נשים).', src: ['cad6-coronary:p19', 'hemodynamics-tests:p22'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: Cholesterol הוא הערך הכללי, ו-LDLs הוא ה"רע".', src: ['hemodynamics-tests:p22'] }
    ],
    related: {
      conditions: ['atherosclerosis', 'cad', 'metabolic-syndrome', 'diabetes'],
      treatments: ['lifestyle-modification', 'lifestyle-education-acs'],
      medications: ['statins'],
      tests: ['lipid-profile']
    },
    quiz: [      {
        q: 'כמה מ"ג כולסטרול מומלץ להגביל באוכל ביום במסגרת הטיפול בדיסליפידמיה?',
        options: ['100', '300', '200', '500'],
        answer: 2,
        explain: 'מגבילים את כמות הכולסטרול באוכל ל-200 מ"ג ביום.',
        src: ['cad6-coronary:p19']
      },
      {
        q: 'איזה טיפול תזונתי מומלץ בדיסליפידמיה?',
        options: ['כמות גדולה של שומן רווי וכמות קטנה של סיבים', 'כמות גדולה של סיבים נמסים וכמות קטנה של שומן רווי', 'ביטול הדיאטה וצריכת סוכר', 'שתיית אלכוהול מתונה בלבד'],
        answer: 1,
        explain: 'מומלצת תזונה עם כמות גדולה של סיבים נמסים וכמות קטנה של שומן רווי, והימנעות ממתקים ואלכוהול.',
        src: ['cad6-coronary:p19']
      },
      {
        q: 'מה מאפיין Hypercholesterolemia משפחתית?',
        options: ['ירידה ב-LDL', 'עלייה ב-HDL בלבד', 'ללא שינוי בשומנים', 'עלייה ב-LDL'],
        answer: 3,
        explain: 'ב-Hypercholesterolemia משפחתית יש עלייה ב-LDL.',
        src: ['cad6-coronary:p19']
      }
    ]
  },
  {
    id: 'metabolic-syndrome',
    nameHe: 'תסמונת מטבולית',
    nameEn: 'Metabolic syndrome',
    aka: ['Metabolic Syndrome', 'Insulin resistance'],
    category: 'other',
    summary: 'תסמונת מטבולית מאובחנת לפי נוכחות של 3 מתוך 4 הקריטריונים: סוכר בדם בצום, השמנה מרכזית, שומנים בדם (Dyslipidemia) ולחץ דם. היא גורם סיכון למחלת לב כלילית שניתן לתיקון.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Metabolic Syndrome הוא אחד מגורמי הסיכון הניתנים לתיקון למחלת לב כלילית (CAD).', src: ['cad6-coronary:p14'] },
          { t: 'המונח Insulin resistance מופיע לצד קריטריון סוכר הצום.', src: ['cad6-coronary:p15'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'קריטריונים לאבחון',
        items: [
          { t: 'לאבחון נדרשים 3 מתוך 4 הקריטריונים הבאים:', src: ['cad6-coronary:p15'] },
          { t: 'סוכר בדם בצום מעל 100 mg% (Insulin resistance).', src: ['cad6-coronary:p15'] },
          { t: 'השמנה מרכזית: מעל 102 ס"מ אצל גברים ומעל 88 ס"מ אצל נשים.', src: ['cad6-coronary:p15'] },
          { t: 'Dyslipidemia: HDL פחות מ-40, Triglycerides מעל 150 – או לוקח תרופות להורדה.', src: ['cad6-coronary:p15'] },
          { t: 'לחץ דם מעל 130/85 קבוע – או לוקח תרופות.', src: ['cad6-coronary:p15'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['cad', 'atherosclerosis', 'diabetes', 'dyslipidemia', 'hypertension'],
      treatments: ['lifestyle-modification'],
      medications: [],
      tests: ['fasting-glucose', 'lipid-profile', 'blood-pressure-measurement', 'laboratory-tests']
    },
    quiz: [      {
        q: 'כמה קריטריונים נדרשים לאבחון תסמונת מטבולית מתוך הארבעה?',
        options: ['1', '2', '4', '3'],
        answer: 3,
        explain: 'נדרשים 3 מתוך ארבעה קריטריונים: סוכר בצום, השמנה מרכזית, Dyslipidemia ולחץ דם.',
        src: ['cad6-coronary:p15']
      },
      {
        q: 'מעל איזה היקף מותניים נחשבת השמנה מרכזית אצל נשים?',
        options: ['80 ס"מ', '102 ס"מ', '88 ס"מ', '94 ס"מ'],
        answer: 2,
        explain: 'השמנה מרכזית: מעל 102 ס"מ אצל גברים ומעל 88 ס"מ אצל נשים.',
        src: ['cad6-coronary:p15']
      },
      {
        q: 'איזה ערך לחץ דם הוא אחד הקריטריונים לתסמונת מטבולית?',
        options: ['מעל 120/80 בלבד', 'מעל 180/120', 'מעל 140/90 בלבד', 'מעל 130/85 קבוע'],
        answer: 3,
        explain: 'לחץ דם מעל 130/85 קבוע (או נטילת תרופות) הוא אחד מארבעת הקריטריונים לתסמונת מטבולית.',
        src: ['cad6-coronary:p15']
      }
    ]
  },
  {
    id: 'smoking',
    nameHe: 'עישון',
    nameEn: 'Smoking (cigarette use)',
    aka: ['Smoking', 'Nicotine', 'ניקוטין', 'סיגריות'],
    category: 'other',
    summary: 'עישון הוא גורם סיכון למחלת לב כלילית ולטרשת עורקים, וניתן למנעו. חומצה ניקוטינית שבסיגריות מעלה לחץ דם ודופק, מכווצת כלי דם, פוגעת באנדותל ומעלה את הסיכון לקרישים, ועשן הסיגריות מעלה רמות CO₂ ומוריד את ריווי החמצן בדם.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Smoking – גורם סיכון למחלת לב כלילית (CAD) שניתן לתיקון.', src: ['cad6-coronary:p14'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'השפעות העישון',
        items: [
          { t: 'חומצה ניקוטינית שבסיגריות מעלה לחץ דם ודופק, מכווצת כלי דם, פוגעת באנדותל ומעלה סיכון להיווצרות קרישים.', src: ['cad6-coronary:p16'] },
          { t: 'עשן מסיגריות מעלה רמות CO₂ ומוריד ריווי חמצן בדם.', src: ['cad6-coronary:p16'] },
          { t: 'עישון הוא אחד הגורמים לפגיעה הראשונית באינטימה, לצד HTN, Hyperlipidemia, תאי דלקת וסוכרת.', src: ['cad6-coronary:p3'] }
        ]
      },
      {
        kind: 'causes',
        title: 'גורם סיכון והקשר להפרעות קצב',
        items: [
          { t: 'המניעה מפני עישון: Don\'t smoke – לא לעשן.', src: ['cad6-coronary:p14'] },
          { t: 'ניקוטין, לצד קפאין ואלכוהול, הוא חומר סטימולנטי שגורם לטכיקרדיה סינוסית.', src: ['ecg2-atrial:p7'] },
          { t: 'ניקוטין מופיע ברשימת הטריגרים ל-SVT, לצד קפאין, סטרס ו-Hypoxia.', src: ['ecg2-atrial:p20'] },
          { t: 'ניקוטין מופיע ברשימת הגורמים להפרעות קצב חדריות, לצד קפאין, אלכוהול ואיסכמיה.', src: ['ecg3-ventricular:p4'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'הדרכה וטיפול סיעודי',
        items: [
          { t: 'הדרכת המטופל כוללת: הפסקת עישון.', src: ['cad6-coronary:p53'] },
          { t: 'בשחרור מטופל עם ACS: סטטינים והפסקת עישון.', src: ['cad6-coronary:p34'] },
          { t: 'במעקב אחרי הפרעות קצב מנסים לקבוע מהי הסיבה, כגון קפה, עישון או מצב נפשי.', src: ['ecg3-ventricular:p29'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'הכנה לבדיקות',
        items: [
          { t: 'לפני מבחן מאמץ: צום של 4 שעות, הימנעות מקפה (או משהו עם קפאין), מאלכוהול ומעישון.', src: ['hemodynamics-tests:p26'] },
          { t: 'לפני בדיקת PET: הימנעות מקפאין ומעישון במשך 4 שעות לפני הבדיקה.', src: ['hemodynamics-tests:p40'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['cad', 'atherosclerosis', 'hypertension', 'svt', 'sinus-tachy', 'pvc'],
      treatments: ['lifestyle-modification', 'lifestyle-education-acs'],
      medications: [],
      tests: ['exercise-stress-test', 'pet']
    },
    quiz: [      {
        q: 'מה עושה חומצה ניקוטינית שבסיגריות לכלי הדם?',
        options: ['מורידה לחץ דם ודופק', 'מרחיבה כלי דם ומונעת קרישים', 'מגבירה ריווי חמצן בדם', 'מכווצת כלי דם, פוגעת באנדותל ומעלה סיכון לקרישים'],
        answer: 3,
        explain: 'חומצה ניקוטינית מכווצת כלי דם, פוגעת באנדותל ומעלה סיכון להיווצרות קרישים.',
        src: ['cad6-coronary:p16']
      },
      {
        q: 'מה ההמלצה המניעתית לגבי עישון במטרה להפחית סיכון למחלת לב כלילית?',
        options: ["Don't smoke – לא לעשן", 'להפחית לחמישה סיגריות ביום', 'לעשן רק לפני מאמץ', 'לעשן רק בזמן מנוחה'],
        answer: 0,
        explain: "ההמלצה המניעתית היא להפסיק לעשן – Don't smoke.",
        src: ['cad6-coronary:p14']
      },
      {
        q: 'בטיפול בתסמונת כלילית חריפה (ACS), מה ניתן בשחרור המטופל?',
        options: ['הפסקת כל טיפול תרופתי', 'מנוחה במיטה 24 שעות', 'סטטינים והפסקת עישון', 'הנשמה מכנית'],
        answer: 2,
        explain: 'בשחרור מטופל עם ACS ניתנים סטטינים, ומומלצת הפסקת עישון.',
        src: ['cad6-coronary:p34']
      }
    ]
  },
  {
    id: 'pericarditis',
    nameHe: 'פריקרדיטיס',
    nameEn: 'Pericarditis',
    aka: ['Pericarditis', 'Pericardium'],
    category: 'other',
    summary: 'פריקרדיטיס היא דלקת של ה-Pericardium. היא מופיעה כסיבוך של אוטם שריר הלב (MI/ACS), ומאפייניה כוללים כאב חד ודוקר שמוקל בישיבה זקופה. היא גם אחת הסיבות ל-Pulsus Paradoxus.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Pericarditis – דלקת של ה-pericardium.', src: ['cad6-coronary:p31'] },
          { t: 'Pericarditis הוא אחד מסיבוכי MI / Acute Coronary Syndrome.', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'causes',
        title: 'גורמים',
        items: [
          { t: 'פגיעה בשריר הלב שגורמת לכך שדם נמצא בפריקרדיום עלולה לגרום לפריקרדיטיס.', src: ['cad6-coronary:p31'] },
          { t: 'סיבוכי MI נוספים: הופעת קולות לב פתולוגיים (S3, S4), אי"ס מסתם מיטרלי, MI חוזר (Dressler Syndrome), Pericarditis, Pericardial effusion ו-Tamponada.', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'symptoms',
        title: 'מאפייני הכאב',
        items: [
          { t: 'הכאב מתחיל בפתאומיות, חד ודוקר (sharp, stabbing), בינוני עד חמור.', src: ['cad6-coronary:p57'] },
          { t: 'מיקומו substernal, ובדרך כלל הוא מתפשט לצד השמאלי או לגב.', src: ['cad6-coronary:p57'] },
          { t: 'הכאב לסירוגין (intermittent) ומוקל בישיבה זקופה, במשככי כאבים (analgesia) או בתרופות נגד דלקת (anti-inflammatory agents).', src: ['cad6-coronary:p57'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'בדיקות וסימנים נוספים',
        items: [
          { t: 'Pulsus Paradoxus = ירידה בלחץ דם סיסטולי של 10 mmHg לפחות בזמן שאיפה. הגורמים ל-Pulsus Paradoxus כוללים: Pericarditis, Tamponada ויתר לחץ תוך ריאתי.', src: ['hemodynamics-tests:p9'] },
          { t: 'TTE (אקו לב) מאפשר, בין השאר, אבחון pericardial effusion.', src: ['hemodynamics-tests:p28'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: Cardiac Tamponada מופיע בחומר לצד תסמונת Dressler.', src: ['cad6-coronary:p31'] }
    ],
    related: {
      conditions: ['mi', 'dressler-syndrome', 'cardiac-tamponade', 'chest-pain', 'acs', 'stemi'],
      treatments: [],
      medications: ['colchicine', 'corticosteroids', 'nsaids', 'analgesics'],
      tests: ['tte', 'pulsus-paradoxus', 'chest-pain-assessment', 'mra']
    },
    quiz: [      {
        q: 'איזה כאב בחזה מתאים לפריקרדיטיס?',
        options: ['כאב של לחץ, כמו מלקחיים, שמוקל במנוחה ובניטרט', 'כאב קהה בינוני המחמיר בשאיפה', 'לחץ או צריבה שמתמתנים באנטי-אציד', 'כאב חד ודוקר, לסירוגין, שמוקל בישיבה זקופה'],
        answer: 3,
        explain: 'בפריקרדיטיס הכאב חד ודוקר, לסירוגין, ומוקל בישיבה זקופה, במשככי כאבים או בתרופות נגד דלקת.',
        src: ['cad6-coronary:p57']
      },
      {
        q: 'מה הוא Pericarditis?',
        options: ['נמק של שריר הלב', 'היצרות של עורק כלילי', 'דלקת של קרום הלב (pericardium)', 'הפרעה בהולכת החשמל בחדרים'],
        answer: 2,
        explain: 'Pericarditis היא דלקת של קרום הלב (pericardium), והיא אחד מסיבוכי MI ו-ACS.',
        src: ['cad6-coronary:p31', 'cad6-coronary:p30']
      },
      {
        q: 'איזה מהבאים גורם ל-Pulsus Paradoxus?',
        options: ['אנמיה', 'Pericarditis', 'היפוגליקמיה', 'דיכוי נשימתי'],
        answer: 1,
        explain: 'Pulsus Paradoxus הוא ירידה בלחץ הדם הסיסטולי בזמן שאיפה. בין הגורמים: Pericarditis, Tamponada ויתר לחץ תוך ריאתי.',
        src: ['hemodynamics-tests:p9']
      }
    ]
  },
  {
    id: 'dressler-syndrome',
    nameHe: 'תסמונת Dressler',
    nameEn: 'Dressler syndrome',
    aka: ['Dressler Syndrome', 'MI חוזר'],
    category: 'other',
    summary: 'תסמונת Dressler היא פריקרדיטיס שמופיעה לאחר אוטם שריר הלב (AMI), כ-2–10 שבועות לאחר האירוע, ומאופיינת בחום תת-חום, כאב פלאוריטי בחזה ופריקרדיטיס. בדרך כלל היא עוברת ללא התערבות; אם נדרשת התערבות תרופתית, האפשרויות הן Colchicine, Steroids או NSAIDs.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'מופיעה לאחר AMI, כ-2–10 שבועות לאחר האירוע.', src: ['cad6-coronary:p31'] },
          { t: 'ברשימת סיבוכי MI / ACS מופיעה תסמונת Dressler בשם "MI חוזר".', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'symptoms',
        title: 'סימנים',
        items: [
          { t: 'חום תת-חום (Sub fibril) של 37.5-38, כאב פלאוריטי בחזה ו-Pericarditis.', src: ['cad6-coronary:p31'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול',
        items: [
          { t: 'בדרך כלל עובר ללא התערבות.', src: ['cad6-coronary:p31'] },
          { t: 'אם נדרשת התערבות תרופתית: Colchicine, Steroids, NSAIDs.', src: ['cad6-coronary:p31'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיע NSAIDs כאחת מאפשרויות הטיפול התרופתי ל-Dressler, ואילו בהדרכה נאמר שרצוי להימנע מלקיחת NSAIDs, שמעלים סיכון ל-MI, stroke ואי ספיקת לב.', src: ['cad6-coronary:p31', 'cad6-coronary:p54'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['mi', 'pericarditis', 'acs', 'cardiac-tamponade', 'stemi'],
      treatments: [],
      medications: ['colchicine', 'corticosteroids', 'nsaids', 'analgesics'],
      tests: []
    },
    quiz: [      {
        q: 'כמה זמן לאחר אירוע AMI מופיעה תסמונת Dressler?',
        options: ['בתוך שעה', '6–12 חודשים', '2–10 שבועות', 'שנה לאחר האירוע'],
        answer: 2,
        explain: 'תסמונת Dressler מופיעה 2–10 שבועות לאחר האירוע (AMI).',
        src: ['cad6-coronary:p31']
      },
      {
        q: 'מה טווח החום שמאפיין Sub fibril בתסמונת Dressler?',
        options: ['36–36.5', '39–40', '38.5–39', '37.5–38'],
        answer: 3,
        explain: 'חום Sub fibril בתסמונת Dressler הוא בטווח 37.5–38.',
        src: ['cad6-coronary:p31']
      },
      {
        q: 'איזו תרופה משתמשים בה לטיפול בתסמונת Dressler, אם נדרש טיפול תרופתי?',
        options: ['Digoxin', 'Amiodarone', 'Heparin', 'Colchicine'],
        answer: 3,
        explain: 'אם נדרש טיפול תרופתי לתסמונת Dressler, משתמשים ב-Colchicine, Steroids או NSAIDs. Digoxin, Amiodarone ו-Heparin אינם חלק מטיפול זה.',
        src: ['cad6-coronary:p31']
      }
    ]
  },
  {
    id: 'cardiogenic-shock',
    nameHe: 'הלם קרדיוגני',
    nameEn: 'Cardiogenic shock',
    aka: ['Cardiogenic Shock', 'שוק קרדיוגני'],
    category: 'other',
    summary: 'הלם קרדיוגני (Cardiogenic Shock) הוא סיבוך של אוטם שריר הלב בחדר השמאלי, וכן עלול להיגרם מהפרעות קצב על-חדריות (SVT). הסימנים כוללים לחץ דם נמוך, אי שקט, עור קר ולח, ירידה בכמות השתן וכאבים בחזה.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Cardiogenic Shock הוא אחד מסיבוכי MI / Acute Coronary Syndrome (ACS).', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'causes',
        title: 'גורמים',
        items: [
          { t: 'הלם קרדיוגני נגרם מנמק של שריר החדר השמאלי (בחומר הקורס מצוין נתון של 40%, עם סימן שאלה – ולכן אינו ודאי).', src: ['cad6-coronary:p30'] },
          { t: 'הפרעות קצב על-חדריות (SVT) יכולות לגרום להלם קרדיוגני.', src: ['ecg2-atrial:p21'] }
        ]
      },
      {
        kind: 'symptoms',
        title: 'סימנים נוספים',
        items: [
          { t: 'לחץ דם של 90 או פחות, וכן "פחות מ-30 ממדידה קודמת".', src: ['cad6-coronary:p30'] },
          { t: 'אי שקט; עור קר ולח.', src: ['cad6-coronary:p30'] },
          { t: 'Oliguria (ירידה בכמות שתן).', src: ['cad6-coronary:p30'] },
          { t: 'כאבים בחזה; טכיפנאה (tachypnea).', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול מיידי ב-ACS (ללא טיפול ייחודי להלם)',
        items: [
          { t: 'הערכה המודינמית של המטופל; אם יש צורך – דפיברילציה.', src: ['cad6-coronary:p33'] },
          { t: 'חיבור למוניטור וביצוע אק"ג תוך 10 דקות מרגע דיווח על כאב.', src: ['cad6-coronary:p33'] },
          { t: 'מעקב צמוד של סימנים חיוניים; שמירה על סטורציה מעל 90%.', src: ['cad6-coronary:p33'] },
          { t: 'להישאר עם המטופל, אם זה אפשרי.', src: ['cad6-coronary:p33'] },
          { t: 'חזרה על הטיפול התרופתי המיועד לכך, ומעקב אחר סימנים חיוניים כל 5 דקות.', src: ['cad6-coronary:p33'] },
          { t: 'לדווח לרופא אם יש שינוי לרעה בסימנים החיוניים של המטופל.', src: ['cad6-coronary:p33'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: ברשימת סיבוכי MI / ACS, לצד Cardiogenic Shock, יש לזכור גם את Pericarditis, אי-ספיקת לב והפרעות קצב.', src: ['cad6-coronary:p30'] }
    ],
    related: {
      conditions: ['mi', 'heart-failure', 'svt', 'pulmonary-edema', 'shock', 'acs', 'stemi', 'hypotension'],
      treatments: ['acs-immediate-care'],
      medications: [],
      tests: ['cardiac-monitor', 'ecg']
    },
    quiz: [      {
        q: 'מה ערך לחץ הדם שמהווה סימן להלם קרדיוגני?',
        options: ['מעל 140', '120/80', '180/120', '90 או פחות'],
        answer: 3,
        explain: 'לחץ דם של 90 או פחות הוא סימן להלם קרדיוגני.',
        src: ['cad6-coronary:p30']
      },
      {
        q: 'איזה סימן מתאים להלם קרדיוגני?',
        options: ['עור חם ויבש', 'אין כאבים בחזה', 'Oliguria (ירידה בכמות השתן)', 'Bradypnea (נשימה איטית)'],
        answer: 2,
        explain: 'סימנים נוספים להלם קרדיוגני: אי שקט, עור קר ולח, Oliguria, כאבים בחזה וטכיפנאה.',
        src: ['cad6-coronary:p30']
      },
      {
        q: 'איזה גורם יכול לגרום להלם קרדיוגני?',
        options: ['הרעלת אלכוהול', 'הפרעות קצב על-חדריות (SVT)', 'היפרגליקמיה', 'דלקת התוספתן'],
        answer: 1,
        explain: 'הפרעות קצב על-חדריות (SVT) יכולות לגרום להלם קרדיוגני.',
        src: ['ecg2-atrial:p21']
      },
      {
        q: 'באיזה אזור בלב נמק גורם להלם קרדיוגני?',
        options: ['נמק של שריר החדר הימני', 'נמק של הפריקרדיום', 'נמק של שריר החדר השמאלי', 'נמק של השסתום המיטרלי'],
        answer: 2,
        explain: 'הלם קרדיוגני מתרחש בנמק של שריר החדר השמאלי.',
        src: ['cad6-coronary:p30']
      }
    ]
  }
);
