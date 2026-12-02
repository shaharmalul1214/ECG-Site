window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'hypertensive-crisis',
    nameHe: 'משבר יתר לחץ דם',
    nameEn: 'Hypertensive crisis',
    aka: ['Hypertensive crisis', 'משבר לחץ דם'],
    category: 'other',
    summary: 'משבר יתר לחץ דם (Hypertensive crisis) היא הקטגוריה הגבוהה ביותר בסיווג ערכי לחץ הדם: ערך לחץ דם גבוה מ-180/120.',
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'הקטגוריה הגבוהה ביותר בסיווג ערכי לחץ הדם היא **Hypertensive crisis** – ערך לחץ דם **גבוה מ-180/120**.', src: ['cad6-coronary:p17'] },
          { t: 'זוהי השורה האחרונה בסיווג, אחרי High BP stage 2.', src: ['cad6-coronary:p17'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות לסיווג',
        items: [
          { t: 'שימי לב: הערך 140-90 מופיע גם כגבול של High BP stage 1 וגם כגבול של High BP stage 2, ולכן הטווחים חופפים.', src: ['cad6-coronary:p17'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['hypertension', 'stroke', 'mi', 'heart-failure', 'renal-failure'],
      treatments: ['lifestyle-modification'],
      medications: ['ace-inhibitors', 'diuretics', 'calcium-channel-blockers', 'beta-blockers'],
      tests: ['blood-pressure-measurement', 'pulse-pressure']
    },
    quiz: [
      {
        q: 'מהו ערך לחץ הדם שמעליו מדובר במשבר יתר לחץ דם (Hypertensive crisis)?',
        options: ['מעל 180/120', 'מעל 140/90', 'מעל 130/80', 'מעל 120/80'],
        answer: 0,
        explain: 'משבר יתר לחץ דם הוא הקטגוריה הגבוהה ביותר בסיווג ערכי לחץ הדם: ערך לחץ דם גבוה מ-180/120.',
        src: ['cad6-coronary:p17']
      },
      {
        q: 'לאיזו קטגוריה בסיווג ערכי לחץ הדם שייך ערך של 125/78?',
        options: ['ל.ד. תקין', 'Hypertensive crisis', 'High Normal', 'High BP stage 1'],
        answer: 2,
        explain: 'ל.ד. תקין הוא עד 120/80, ו-High Normal מוגדר עד 130/80. הערך 125/78 חורג מהתקין אך נמצא בטווח של High Normal.',
        src: ['cad6-coronary:p17']
      }
    ]
  },
  {
    id: 'hypertension',
    nameHe: 'יתר לחץ דם (HTN)',
    nameEn: 'Hypertension (HTN)',
    aka: ['HTN', 'Hypertension', 'יתר לחץ דם', 'לחץ דם גבוה'],
    category: 'other',
    summary: 'יתר לחץ דם (HTN) הוא לחץ גבוה מתמיד על דפנות כלי הדם. הוא גורם סיכון למחלת לב כלילית (CAD) וגורם לסיבוכים בלב, במוח, בכליות ובכלי הדם. בנוסף, הוא מופיע ברשימה הקשורה לגל U באק"ג.',
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'יתר לחץ דם (HTN) הוא לחץ גבוה מתמיד על דפנות כלי הדם.', src: ['cad6-coronary:p17'] },
          { t: 'האבחנה נקבעת כאשר לחץ הדם גבוה **בשלוש מדידות אקראיות בהפרש של שבוע**.', src: ['cad6-coronary:p17'] }
        ]
      },
      {
        kind: 'causes', title: 'גורם סיכון',
        items: [
          { t: 'יתר לחץ דם (Hypertension) מופיע בין גורמי הסיכון למחלת לב כלילית (CAD).', src: ['cad6-coronary:p14'] },
          { t: 'המניעה כוללת בדיקה שגרתית ובקרה על לחץ הדם (Regular check-up and control of blood pressure).', src: ['cad6-coronary:p14'] }
        ]
      },
      {
        kind: 'types', title: 'סוגים',
        items: [
          { t: 'יתר לחץ דם מחולק לראשוני ולמשני.', src: ['cad6-coronary:p17'] },
          { t: '**White coat Hypertension** הוא יתר לחץ דם הקשור לפחד מרופאים.', src: ['cad6-coronary:p17'] },
          { t: 'סוג נוסף הוא **Malignant**.', src: ['cad6-coronary:p17'] }
        ]
      },
      {
        kind: 'mechanism', title: 'מנגנון',
        items: [
          { t: 'לחץ גבוה מתמיד על דפנות כלי הדם מתבטא בדלקת ב-Intima, שהיא פגיעה מכאנית בדופן הכלי.', src: ['cad6-coronary:p17'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'סיווג ערכי לחץ הדם',
        items: [
          { t: 'ל.ד. תקין עד **120/80**.', src: ['cad6-coronary:p17'] },
          { t: 'High Normal – עד 130-80.', src: ['cad6-coronary:p17'] },
          { t: 'High BP stage 1 – עד 140-90.', src: ['cad6-coronary:p17'] },
          { t: 'High BP stage 2 – מעל 140-90.', src: ['cad6-coronary:p17'] },
          { t: 'Hypertensive crisis – מעל 180/120 (ראו משבר יתר לחץ דם).', src: ['cad6-coronary:p17'] },
          { t: 'צנתור לב (Cardiac Catheterization) הוא חלק מאבחון יתר לחץ דם ומחלות מסתמים.', src: ['hemodynamics-tests:p43'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים',
        items: [
          { t: 'יתר לחץ דם עלול לגרום לאוטם שריר הלב, לאי-ספיקת לב ולשבץ מוחי.', src: ['cad6-coronary:p18'] },
          { t: 'הוא עלול לגרום גם לאי-ספיקת כליות כרונית, לפגיעה בראייה ובכלי הדם (Retinopathy) ולפגיעה בכלי הדם הפריפריים.', src: ['cad6-coronary:p18'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: '**תרופות:** חוסמי ACE, חוסמי אנגיוטנסין II, חוסמי קולטנים מסוג ביתא ומסוג אלפא, חוסמי תעלות סידן, Diuretics ותרופות הרגעה.', src: ['cad6-coronary:p18'] },
          { t: '**שינוי באורח חיים:** לא לעשן, שמירה על משקל תקין, פחות נתרן בתזונה ויותר סיבים, הימנעות מאלכוהול, הגברת פעילות גופנית והימנעות ממתח / סטרס.', src: ['cad6-coronary:p18'] }
        ]
      },
      {
        kind: 'nursing', title: 'הערכה וטיפול סיעודי',
        items: [
          { t: 'כדי להעריך את יעילות הטיפול, יש למדוד באותה שעה, באותה תנוחה ובאותו מצב גופני.', src: ['cad6-coronary:p17'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'יתר לחץ דם מופיע ברשימה הקשורה לגל U באק"ג, לצד Hypokalemia ומחלות לב אחרות.', src: ['ecg1-basics:p17'] }
        ]
      },
      {
        kind: 'notes', title: 'הקשרים נוספים',
        items: [
          { t: 'הפרש הלחץ (**Pulse Pressure** – הפרש בין ל.ד. סיסטולי לדיאסטולי) עולה במצבים: זקנה, **HTN**, aortic regurgitation ו-bradycardia.', src: ['hemodynamics-tests:p16'] },
          { t: 'בטיפול ב-Torsade de Pointes מופיע IV Isoproterenol, אך לא במקרים של איסכמיה או יתר לחץ דם.', src: ['ecg3-ventricular:p20'] },
          { t: 'שימי לב: הערך 140-90 מופיע גם כגבול של High BP stage 1 וגם כגבול של High BP stage 2, ולכן הטווחים חופפים (ראו משבר יתר לחץ דם).', src: ['cad6-coronary:p17'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['hypertensive-crisis', 'cad', 'mi', 'heart-failure', 'stroke', 'renal-failure', 'hypok', 'atherosclerosis', 'afib', 'diabetes', 'metabolic-syndrome', 'smoking', 'valvular-disease'],
      treatments: ['lifestyle-modification', 'nursing-problems-teaching', 'lifestyle-education-acs', 'thrombolysis'],
      medications: ['ace-inhibitors', 'diuretics', 'calcium-channel-blockers', 'beta-blockers', 'sedatives', 'isoproterenol'],
      tests: ['blood-pressure-measurement', 'pulse-pressure', 'cardiac-catheterization', 'ecg', 'age-related-cv-changes', 'baroreceptor-reflex']
    },
    quiz: [
      {
        q: 'כיצד נקבעת האבחנה של יתר לחץ דם?',
        options: ['מדידה אחת בבית החולים', 'שלוש מדידות אקראיות בהפרש של שבוע', 'מדידה אחת ביום במשך חודש', 'שתי מדידות באותו יום'],
        answer: 1,
        explain: 'האבחנה נקבעת כאשר לחץ הדם גבוה בשלוש מדידות אקראיות בהפרש של שבוע.',
        src: ['cad6-coronary:p17']
      },
      {
        q: 'מהו ערך לחץ הדם התקין?',
        options: ['עד 140/90', 'עד 130/80', 'עד 120/80', 'עד 180/120'],
        answer: 2,
        explain: 'ל.ד. תקין הוא עד 120/80. הקטגוריה High Normal, עד 130/80, מוגדרת בנפרד.',
        src: ['cad6-coronary:p17']
      },
      {
        q: 'איזה סוג של יתר לחץ דם נקשר לפחד מרופאים?',
        options: ['Malignant', 'White coat Hypertension', 'יתר לחץ דם משני', 'יתר לחץ דם ראשוני'],
        answer: 1,
        explain: 'White coat Hypertension הוא סוג של יתר לחץ דם הקשור לפחד מרופאים.',
        src: ['cad6-coronary:p17']
      },
      {
        q: 'איזה מהבאים הוא סיבוך של יתר לחץ דם?',
        options: ['היפרקלמיה', 'Pulsus Paradoxus', 'שבץ מוחי', 'Torsades de Pointes'],
        answer: 2,
        explain: 'סיבוכי יתר לחץ דם כוללים אוטם שריר הלב, אי-ספיקת לב, שבץ מוחי, אי-ספיקת כליות כרונית, פגיעה בראייה (Retinopathy) ופגיעה בכלי הדם הפריפריים.',
        src: ['cad6-coronary:p18']
      }
    ]
  },
  {
    id: 'hypotension',
    nameHe: 'לחץ דם נמוך (Hypotension)',
    nameEn: 'Hypotension (low blood pressure)',
    aka: ['Hypotension', 'לחץ דם נמוך', 'ירידת לחץ דם', 'תת לחץ דם'],
    category: 'other',
    summary: 'ירידה בלחץ הדם שמופיעה כסימן או תסמין של הפרעות קצב מהירות ואיטיות, וכתסמין של אוטם בעורק Rt. Posterior Descending Artery (RPDA). בלחץ דם נמוך אין לתת ניטרוגליצרין.',
    sections: [
      {
        kind: 'symptoms', title: 'סימנים ותסמינים',
        items: [
          { t: '**הפרעות קצב מהירות (Tachyarrhythmia):** ירידת לחץ דם נמנית בין הסימנים, לצד קושי בנשימה, כאבים בחזה, אי-שקט והתעלפות.', src: ['ecg2-atrial:p4'] },
          { t: '**הפרעות קצב איטיות (Bradyarrhythmia):** כאשר יש סימפטומים (איבוד הכרה, חולשה קיצונית, **לחץ דם נמוך מאוד**, כאבים בחזה, זיעת יתר, בלבול), מדובר בדרך כלל במצבים הדורשים טיפול מיידי.', src: ['ecg2-atrial:p4'] },
          { t: 'סימפטומים הדורשים טיפול כוללים **ירידת לחץ דם**, לצד קוצר נשימה, שינויים המודינמיים, שינויים במצב המנטלי או בהכרה, כאבים בחזה, שינויים במקטע ST ופעימות חדריות מוקדמות.', src: ['ecg2-atrial:p11'] },
          { t: 'ב-AVNRT / SVT מופיעים **לחץ דם נמוך**, לצד אי-שקט, כאבים בחזה, קוצר נשימה, חיוורון ואיבוד הכרה, וזה יכול לגרום לשוק קרדיוגני.', src: ['ecg2-atrial:p20', 'ecg2-atrial:p21'] },
          { t: 'פלוטר עליות (Atrial Flutter) – סימפטומים: כאבים בחזה, קוצר נשימה ו**לחץ דם נמוך**.', src: ['ecg2-atrial:p30'] },
          { t: 'פרפור עליות (AF) – סימנים: **תת לחץ דם**, לצד אי-ספיקת לב, קוצר נשימה, עייפות ופלפיטציות.', src: ['ecg2-atrial:p35'] }
        ]
      },
      {
        kind: 'mechanism', title: 'מנגנון פיצוי',
        items: [
          { t: 'ירידת לחץ דם מזוהה על ידי **Baroreceptors**, ומכאן: ירידה בהפרשת חומרים, העברת מסר ל-CNS והפעלה סימפתטית.', src: ['hemodynamics-tests:p16'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים והקשרים',
        items: [
          { t: 'ירידה חדה בלחץ הדם נמנית ברשימת הגורמים לסטרס גופני או מנטלי, לצד אנמיה, היפוולמיה, שוק, אי-ספיקת לב, כאב, חום וחרדה.', src: ['ecg2-atrial:p7'] },
          { t: 'אוטם בעורק Rt. Posterior Descending Artery (MI אחורי, תחתון) מלווה בעיקר בהפרעות קצב עלייתיות, בלחץ דם נמוך ובברדיקרדיה.', src: ['cad6-coronary:p27'] },
          { t: 'אוטם בעורק הכלילי הימני (RCA) פוגע ב-SAN וב-AVN; הפרעות הקצב האופייניות לו הן AV-block II וברדיקרדיה.', src: ['cad6-coronary:p27'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'הטיפול כולל טיפול בסיבה ומתן נוזלים.', src: ['ecg2-atrial:p11'] },
          { t: 'מוזכרים גם אטרופין לוריד (Atropine IV), קיצוב חיצוני וקטכולאמינים.', src: ['ecg2-atrial:p11'] },
          { t: 'למטופלים שמקבלים חוסמי בטא, Glucagon יכול לעזור להעלות דופק.', src: ['ecg2-atrial:p11'] },
          { t: 'מוזכר גם קוצב לב.', src: ['ecg2-atrial:p11'] },
          { t: 'אין לתת ניטרוגליצרין (Nitroglycerin) כאשר לחץ הדם נמוך.', src: ['cad6-coronary:p37', 'cad6-coronary:p34'] }
        ]
      },
      {
        kind: 'notes', title: 'תופעות לוואי והקשרים נוספים',
        items: [
          { t: 'תופעות הלוואי של ניטרוגליצרין (Nitroglycerin) כוללות אודם בפנים, כאב ראש פועם, **ירידת ל.ד.** ועליית דופק.', src: ['cad6-coronary:p37'] },
          { t: 'תופעות הלוואי של חוסמי בטא (Metoprolol / Carvedilol) כוללות ירידת ל.ד., Bradycardia, AV-block, אי-ספיקת לב חדה, דיכאון, עייפות, סחרחורת וירידה בליבידו.', src: ['cad6-coronary:p39'] },
          { t: 'לאחר צנתור עלולה להופיע תגובה וזו-וגלית (Vasovagal), שמלווה ב-Hypotension, Bradycardia ובחילות.', src: ['hemodynamics-tests:p53'] },
          { t: 'Pulse Pressure **יורד** במצבים: hypovolemia, shock ובעיות המסתם המיטרלי.', src: ['hemodynamics-tests:p16'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['orthostatic-hypotension', 'shock', 'cardiogenic-shock', 'hypovolemia', 'vasovagal-reaction', 'bradycardia', 'sinus-tachy', 'svt', 'afib', 'aflutter', 'mi', 'pulmonary-edema'],
      treatments: ['fluid-intake', 'temporary-pacemaker'],
      medications: ['atropine', 'catecholamines', 'glucagon', 'nitroglycerin', 'nitrates', 'beta-blockers'],
      tests: ['blood-pressure-measurement', 'pulse-pressure', 'vital-signs', 'baroreceptor-reflex']
    },
    quiz: [
      {
        q: 'מתי הפרעת קצב איטית (Bradyarrhythmia) בדרך כלל דורשת טיפול מיידי?',
        options: ['כאשר הדופק מהיר בלבד', 'כאשר יש לחץ דם גבוה בלבד', 'כאשר יש סימפטומים כמו איבוד הכרה או לחץ דם נמוך מאוד', 'כאשר אין שום סימפטום, גם אם הדופק איטי'],
        answer: 2,
        explain: 'כשמופיעים סימפטומים כמו איבוד הכרה, חולשה קיצונית או לחץ דם נמוך מאוד, הפרעת קצב איטית בדרך כלל דורשת טיפול מיידי.',
        src: ['ecg2-atrial:p4']
      },
      {
        q: 'באיזה מצב אין לתת ניטרוגליצרין (Nitroglycerin)?',
        options: ['כאשר יש כאב בחזה', 'כאשר ל.ד. נמוך', 'כאשר הדופק מהיר', 'כאשר יש ל.ד. גבוה'],
        answer: 1,
        explain: 'אין לתת ניטרוגליצרין כאשר לחץ הדם נמוך.',
        src: ['cad6-coronary:p37', 'cad6-coronary:p34']
      },
      {
        q: 'איזו תופעת לוואי מאפיינת חוסמי בטא (Metoprolol / Carvedilol)?',
        options: ['עליית דופק', 'אודם בפנים וכאב ראש פועם', 'ירידת ל.ד., Bradycardia, AV-block', 'שיעול יבש'],
        answer: 2,
        explain: 'חוסמי בטא עלולים לגרום לירידת לחץ דם, Bradycardia ו-AV-block, ולא לעלייה בדופק. אודם בפנים וכאב ראש פועם הם תופעות לוואי של ניטרוגליצרין.',
        src: ['cad6-coronary:p39']
      },
      {
        q: 'איזה מנגנון מזהה ירידת לחץ דם ומעביר מסר ל-CNS?',
        options: ['Isoproterenol', 'Pulsus Paradoxus', 'Nitroglycerin', 'Baroreceptors'],
        answer: 3,
        explain: 'Baroreceptors מזהים ירידה בלחץ הדם, מעבירים מסר ל-CNS, וההפעלה הסימפתטית שבאה בעקבותיו היא מנגנון הפיצוי.',
        src: ['hemodynamics-tests:p16']
      }
    ]
  },
  {
    id: 'stroke',
    nameHe: 'שבץ מוחי (CVA) / TIA',
    nameEn: 'Stroke (CVA) / TIA',
    aka: ['CVA', 'TIA', 'Stroke', 'שבץ מוחי', 'Ischemic TIA/stroke', 'Hemorrhagic stroke'],
    category: 'other',
    summary: 'שבץ מוחי (CVA) ו-TIA הם אחת התוצאות של אתרוטרומבוזיס (Ischemic TIA/stroke). הם מופיעים גם בקשר לפרפור עליות (AF) ולסיבוך של יתר לחץ דם (HTN). שבץ מוחי המורגי (hemorrhagic stroke) שהתרחש בעבר הוא התוויה נגד לטרומבוליזה.',
    sections: [
      {
        kind: 'causes', title: 'הקשרים וגורמים',
        items: [
          { t: 'ברשימת התוצאות של אתרוטרומבוזיס (Atherothrombosis) מופיעים **Ischemic TIA/stroke**, Critical leg ischemia, Cardiovascular death, כאב ללא מאמץ ו-MI.', src: ['cad6-coronary:p4'] },
          { t: 'גורמי הסיכון לפרפור עליות (AF) כוללים HTN, סוכרת ו-**CVA**.', src: ['ecg2-atrial:p34'] },
          { t: 'פרפור עליות (AF) גורם לשבץ מוחי, למוות, לדמנציה ולכישלון לבבי.', src: ['ecg2-atrial:p36'] },
          { t: 'בפרפור עליות (AF) קיים סיכון ל-Stroke, Dementia ו-pulmonary embolism; אם קריש נוצר בלב ימני, הסיכון כולל גם אי-ספיקת לב ומוות.', src: ['ecg2-atrial:p36'] },
          { t: 'שבץ מוחי הוא סיבוך של יתר לחץ דם (HTN).', src: ['cad6-coronary:p18'] },
          { t: 'סיבוכי צנתור לב כוללים **Stroke** ו-MI (בצנתור שמאלי).', src: ['hemodynamics-tests:p47'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול ותרופות',
        items: [
          { t: 'Aspirin: אצל נשים התרופה מפחיתה אירועים של **שבץ מוחי**, אך לא בהכרח של התקפי לב.', src: ['cad6-coronary:p40'] },
          { t: 'טיפול טרומבוליטי – התוויות נגד מוחלטות: **בעבר hemorrhagic stroke** או intracranial vessel malformation (חיבור לא תקין של עורקים וורידים).', src: ['cad6-coronary:p45'] }
        ]
      },
      {
        kind: 'notes', title: 'שימי לב',
        items: [
          { t: 'שימי לב: "HTN לא מאוזן" מופיע בחומר כהתוויה נגד לטרומבוליזה, וגם שאחרי איזון הלחץ ניתן לתת טרומבוליזה.', src: ['cad6-coronary:p45'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['afib', 'paf', 'caf', 'raf', 'hypertension', 'hypertensive-crisis', 'mi', 'atherosclerosis', 'pulmonary-embolism', 'heart-failure', 'cad', 'pulmonary-edema'],
      treatments: ['thrombolysis', 'lifestyle-modification'],
      medications: ['aspirin', 'anticoagulants', 'doac', 'nsaids'],
      tests: ['ecg', 'cardiac-catheterization', 'left-heart-catheterization']
    },
    quiz: [
      {
        q: 'מה פרפור עליות (AF) עלול לגרום?',
        options: ['היפוקלמיה', 'טמפונדה לבבית', 'אוטם תחתון', 'שבץ מוחי'],
        answer: 3,
        explain: 'פרפור עליות גורם לשבץ מוחי, מוות, דמנציה וכישלון לבבי.',
        src: ['ecg2-atrial:p36']
      },
      {
        q: 'איזו תרופה מפחיתה אצל נשים אירועים של שבץ מוחי, אך לא בהכרח של התקפי לב?',
        options: ['Nitroglycerin', 'Colchicine', 'Aspirin', 'Morphine'],
        answer: 2,
        explain: 'Aspirin מפחיתה אצל נשים אירועים של שבץ מוחי, אבל לא בהכרח של התקפי לב.',
        src: ['cad6-coronary:p40']
      },
      {
        q: 'מהי התוויה נגד מוחלטת לטיפול טרומבוליטי?',
        options: ['כאב ללא מאמץ', 'שבץ מוחי המורגי (hemorrhagic stroke) בעבר', 'עליות ST', 'Aspirin'],
        answer: 1,
        explain: 'שבץ מוחי המורגי שהתרחש בעבר הוא התוויה נגד מוחלטת לטרומבוליזה. עליות ST ו-Aspirin אינן התוויות נגד.',
        src: ['cad6-coronary:p45']
      },
      {
        q: 'איזה מהבאים הוא גורם סיכון לפרפור עליות (AF)?',
        options: ['סוכרת', 'Bradycardia', 'Asystole', 'Pulsus Paradoxus'],
        answer: 0,
        explain: 'בין גורמי הסיכון לפרפור עליות מופיעים יתר לחץ דם, סוכרת, CVA, אי-ספיקת לב ובעיות מסתם מיטרלי.',
        src: ['ecg2-atrial:p34']
      }
    ]
  },
  {
    id: 'pulmonary-edema',
    nameHe: 'בצקת ריאות',
    nameEn: 'Pulmonary edema',
    aka: ['Pulmonary edema', 'בצקת ריאות'],
    category: 'other',
    summary: 'בצקת ריאות מופיעה בין הסימנים של פרפור עליות (AF), וכסיבוך של אוטם לבבי / ACS, שבו קושי בנשימה עלול להתקדם לבצקת ריאות. היא מופיעה גם ברשימת הסיבוכים של צנתור לב.',
    sections: [
      {
        kind: 'symptoms', title: 'סימנים והקשרים',
        items: [
          { t: 'פרפור עליות (AF) – סימנים: אי-ספיקת לב, קוצר נשימה, עייפות, חוסר סבילות לפעילות גופנית, חולשה, תת לחץ דם, פלפיטציות, כאבים במפרקים, **בצקת ריאות** וירידה במצב ההכרה.', src: ['ecg2-atrial:p35'] },
          { t: 'סיבוכי MI / ACS כוללים "קושי בנשימה עד **בצקת ריאות**", לצד הופעת קולות לב פתולוגיים, אי-ספיקת לב, הפרעות קצב ו-Pericardial effusion.', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים של צנתור לב',
        items: [
          { t: 'סיבוכי צנתור לב כוללים **בצקת ריאות**, לצד Stroke, MI, דימום עורקי, Thromboembolism, Cardiac Tamponada, הפרעות קצב ותגובה לחומר ניגוד.', src: ['hemodynamics-tests:p47'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['afib', 'mi', 'acs', 'heart-failure', 'hypotension', 'cardiac-tamponade', 'stroke', 'cardiogenic-shock'],
      treatments: [],
      medications: [],
      tests: ['cardiac-catheterization', 'left-heart-catheterization']
    },
    quiz: [
      {
        q: 'איזה מהבאים הוא סימן של פרפור עליות (AF)?',
        options: ['היפרקלמיה', 'עליית ST בליד III', 'בצקת ריאות', 'טמפונדה לבבית'],
        answer: 2,
        explain: 'סימני AF כוללים בצקת ריאות, לצד אי-ספיקת לב, קוצר נשימה, עייפות ותת לחץ דם.',
        src: ['ecg2-atrial:p35']
      },
      {
        q: 'באיזה מצב קושי בנשימה שמתקדם עד בצקת ריאות מופיע כסיבוך?',
        options: ['סוכרת', 'היפומגנזמיה', 'אוטם לבבי / ACS', 'היפוקלמיה'],
        answer: 2,
        explain: 'בסיבוכי MI / ACS מופיע קושי בנשימה שעלול להתקדם לבצקת ריאות.',
        src: ['cad6-coronary:p30']
      },
      {
        q: 'איזה מהבאים הוא סיבוך של צנתור לב?',
        options: ['Hypokalemia', 'בצקת ריאות', 'Pericarditis', 'יתר לחץ דם כאבחנה'],
        answer: 1,
        explain: 'סיבוכי צנתור לב כוללים בצקת ריאות, Stroke, MI, דימום ועוד. יתר לחץ דם הוא אחד מאבחוני הצנתור, לא סיבוך שלו.',
        src: ['hemodynamics-tests:p47', 'hemodynamics-tests:p43']
      }
    ]
  },
  {
    id: 'heart-failure',
    nameHe: 'אי-ספיקת לב (HF)',
    nameEn: 'Heart failure (HF)',
    aka: ['HF', 'CHF', 'אי ספיקת לב', 'כשלון לבבי', 'Heart failure'],
    category: 'other',
    summary: 'אי-ספיקת לב (HF) מופיעה בקורס כגורם או כסיבוך של הפרעות קצב (טכיקרדיה כרונית, PVC, פרפור עליות), של אוטם לבבי, של יתר לחץ דם ושל קוצב. בבדיקות, BNP מעל 100 pg/mL מצביע על אי-ספיקת לב, ו-CVP מעל 6 מצביע על עליית Preload.',
    sections: [
      {
        kind: 'causes', title: 'גורמים והקשרים',
        items: [
          { t: 'הפרעות קצב טכיקרדיות שמתקיימות בצורה כרונית יכולות לגרום לאי-ספיקת לב.', src: ['ecg2-atrial:p4'] },
          { t: 'אי-ספיקת לב נמנית ברשימת הגורמים לסטרס גופני או מנטלי, בהקשר של Sinus Tachycardia.', src: ['ecg2-atrial:p7'] },
          { t: 'כישלון לבבי נמנה בין הגורמים ל-PVC, לצד טכיקרדיה, איסכמיה ואוטם.', src: ['ecg3-ventricular:p4'] },
          { t: 'אי-ספיקת לב ובעיות מסתם מיטרלי נמנות בין גורמי הסיכון לפרפור עליות (AF).', src: ['ecg2-atrial:p34'] },
          { t: 'אוטם בעורק הכלילי השמאלי הקדמי (LAD) נושא סיכון גבוה לאי-ספיקת לב שמאלית ולהפרעות קצב מסכנות חיים.', src: ['cad6-coronary:p27'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימנים ותסמינים',
        items: [
          { t: 'פרפור עליות (AF) – סימנים: **אי-ספיקת לב**, קוצר נשימה, עייפות, חוסר סבילות לפעילות גופנית, חולשה ועוד.', src: ['ecg2-atrial:p35'] },
          { t: 'סיבוכי MI / ACS כוללים חוסר איזון ל.ד. ועליית JVP, שמצביעים על אי-ספיקת לב.', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים',
        items: [
          { t: 'פרפור עליות (AF) גורם לכישלון לבבי, ואם קריש נוצר בלב ימני – גם לאי-ספיקת לב ולמוות.', src: ['ecg2-atrial:p36'] },
          { t: 'אוטם שריר הלב ואי-ספיקת לב הם סיבוכים של יתר לחץ דם (HTN).', src: ['cad6-coronary:p18'] },
          { t: 'סיבוכי קוצב קבוע וזמני כוללים **אי-ספיקת לב**.', src: ['ecg4-pacemakers-blocks:p31'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'בדיקות והערכה',
        items: [
          { t: '**BNP** (Brain Natriuretic Peptide) הוא נוירוהורמון המשתתף באיזון ל.ד. ונוזלים בגוף, ומופרש מחדרי הלב בתגובה לעליית Preload.', src: ['hemodynamics-tests:p68'] },
          { t: 'הרחבת שריר הלב גורמת לעליית רמות BNP, ולכן בודקים BNP לאבחון של HF.', src: ['hemodynamics-tests:p68'] },
          { t: 'BNP מעל **100 pg/mL** מצביע על אי-ספיקת לב.', src: ['hemodynamics-tests:p68'] },
          { t: 'BNP יכול לעלות גם במצבים PE, MI ו-Hypertrophy of ventricles.', src: ['hemodynamics-tests:p68'] },
          { t: '**CVP** מעל 6 (ס"מ מים) מצביע על עליית Preload עקב Hypervolemia ואי-ספיקת לב ימנית.', src: ['hemodynamics-tests:p58'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול תרופתי',
        items: [
          { t: 'טכיקרדיה חדרית (VT) – טיפול יציב: **Procainamide (Pronestil)** ו-**Sotalol**, כאשר אין MI או HF.', src: ['ecg3-ventricular:p16'] },
          { t: 'טכיקרדיה חדרית (VT) – טיפול יציב: **Amiodarone (Procor)**, כאשר יש HF או MI.', src: ['ecg3-ventricular:p16'] },
          { t: '**Dronedarone** – אין לתת למטופלים עם HF.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'nursing', title: 'הדרכה',
        items: [
          { t: 'בהדרכת מטופל לאחר אוטם (ACS) מומלץ להימנע מנטילת NSAIDS, שמעלה את הסיכון ל-MI, ל-stroke ולאי-ספיקת לב.', src: ['cad6-coronary:p54'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור בעל פה: טבלת התרופות האנטי-אריתמיות Class I–IV, ובכללה Amiodarone כתרופה מסוג Class III. כמו כן: Dronedarone אין לתת למטופלים עם HF.', src: ['ecg3-ventricular:p25'] }
    ],
    related: {
      conditions: ['pvc', 'vt', 'afib', 'aflutter', 'sinus-tachy', 'mi', 'hypertension', 'valvular-disease', 'cardiomyopathy', 'pulmonary-edema', 'cardiogenic-shock', 'pacemaker-complications', 'acs', 'anterior-mi', 'hypertensive-crisis', 'stroke', 'pulmonary-embolism'],
      treatments: ['cardiac-rehabilitation', 'lifestyle-modification', 'nursing-care-arrhythmia'],
      medications: ['amiodarone', 'dronedarone', 'sotalol', 'procainamide', 'nsaids', 'ace-inhibitors', 'diuretics'],
      tests: ['bnp', 'cvp', 'tte', 'ejection-fraction', 'laboratory-tests', 'preload', 'cardiac-output']
    },
    quiz: [
      {
        q: 'מהו ערך BNP שמעליו מצביע על אי-ספיקת לב?',
        options: ['מעל 6 ס"מ מים', 'מעל 180/120', 'מעל 100 pg/mL', 'מעל 140/90'],
        answer: 2,
        explain: 'BNP מעל 100 pg/mL מצביע על אי-ספיקת לב.',
        src: ['hemodynamics-tests:p68']
      },
      {
        q: 'מה קורה לרמות BNP כאשר שריר הלב מתרחב?',
        options: ['הן יורדות', 'הן נשארות ללא שינוי', 'הן עולות', 'הן עולות רק בשעת מאמץ'],
        answer: 2,
        explain: 'הרחבת שריר הלב גורמת לעליית רמות BNP, ולכן רמת BNP משמשת לאבחון אי-ספיקת לב.',
        src: ['hemodynamics-tests:p68']
      },
      {
        q: 'איזו תרופה מתאימה לטיפול ב-VT יציבה כאשר יש HF או MI?',
        options: ['Sotalol', 'Dronedarone', 'Procainamide', 'Amiodarone'],
        answer: 3,
        explain: 'Amiodarone (Procor) הוא הטיפול ב-VT יציבה כאשר יש HF או MI. Procainamide ו-Sotalol מופיעים לטיפול ב-VT יציבה ללא MI או HF.',
        src: ['ecg3-ventricular:p16']
      },
      {
        q: 'איזה מהבאים הוא גורם להפרעות קצב מסוג PVC?',
        options: ['Asystole', 'ברדיקרדיה', 'Pulsus Paradoxus', 'כישלון לבבי'],
        answer: 3,
        explain: 'כישלון לבבי הוא אחד הגורמים ל-PVC, לצד טכיקרדיה, איסכמיה, אוטם והרעלת דיגוקסין.',
        src: ['ecg3-ventricular:p4']
      }
    ]
  },
  {
    id: 'cardiomyopathy',
    nameHe: 'קרדיומיופתיה (מורחבת לא איסכמית)',
    nameEn: 'Cardiomyopathy (incl. nonischemic dilated)',
    aka: ['Cardiomyopathy', 'קרדיומיופתיה', 'Nonischemic dilated cardiomyopathy', 'קרדיומיופתיה מורחבת לא איסכמית'],
    category: 'other',
    summary: 'קרדיומיופתיה, ובכללה קרדיומיופתיה מורחבת לא איסכמית (nonischemic dilated cardiomyopathy), מופיעה כגורם לפרפור חדרים (VF) ובין הגורמים האפשריים ל-AVNRT / SVT. היא גם אחד המצבים שבהם מוצע ICD.',
    sections: [
      {
        kind: 'causes', title: 'גורמים והקשרים',
        items: [
          { t: 'סיבות לפרפור חדרים (VF): מחלות עורקים כליליים, MI, VT, **Cardiomyopathy**, הפרעות אלקטרוליטיות, פגיעה במאזן חומצי-בסיס ו-electrical shock.', src: ['ecg3-ventricular:p22'] },
          { t: 'Cardiomyopathy נמנית ברשימת הגורמים האפשריים ל-AVNRT / SVT, לצד הרעלת Digitalis, hypokalemia, איסכמיה של שריר הלב, COPD, קפאין, ניקוטין, סטרס ו-Hypoxia.', src: ['ecg2-atrial:p20'] }
        ]
      },
      {
        kind: 'treatment', title: 'אינדיקציה ל-ICD',
        items: [
          { t: '**ICD = implantable cardioverter defibrillator** מוצע למטופלים עם הפרעות קצב מסכנות חיים, וכן לאחר MI המלווה בירידה ב-EF ל-35% או פחות.', src: ['ecg4-pacemakers-blocks:p30'] },
          { t: 'ICD מוצע גם למטופלים עם **nonischemic dilated cardiomyopathy** וכן עם Atrial Fibrillation.', src: ['ecg4-pacemakers-blocks:p30'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['vf', 'vt', 'svt', 'afib', 'mi', 'heart-failure', 'hypok', 'digitalis-toxicity', 'ischemia'],
      treatments: ['icd', 'defibrillation'],
      medications: ['digoxin'],
      tests: ['ejection-fraction']
    },
    quiz: [
      {
        q: 'באיזה מצב מוצע ICD (implantable cardioverter defibrillator) כטיפול?',
        options: ['Sinus arrhythmia', 'Dressler syndrome', 'קרדיומיופתיה מורחבת לא איסכמית', 'יתר לחץ דם ללא סיבוכים'],
        answer: 2,
        explain: 'ICD מוצע למטופלים עם קרדיומיופתיה מורחבת לא איסכמית, לאחר MI עם ירידה ב-EF ל-35% או פחות, עם הפרעות קצב מסכנות חיים ועם פרפור עליות.',
        src: ['ecg4-pacemakers-blocks:p30']
      },
      {
        q: 'למטופל לאחר MI, באיזה ערך EF מוצע ICD?',
        options: ['EF של 50% או יותר', 'EF של 35% או פחות', 'EF של 60% או יותר', 'EF של 40% או יותר'],
        answer: 1,
        explain: 'לאחר MI המלווה בירידה ב-EF ל-35% או פחות מוצע ICD. ערכי EF של 40% ומעלה אינם מוגדרים כאינדיקציה לכך.',
        src: ['ecg4-pacemakers-blocks:p30']
      },
      {
        q: 'איזה מהבאים הוא גורם לפרפור חדרים (VF)?',
        options: ['יתר לחץ דם', 'Bradycardia', 'Cardiomyopathy', 'Dressler syndrome'],
        answer: 2,
        explain: 'בין הסיבות ל-VF: מחלות עורקים כליליים, MI, VT, Cardiomyopathy, הפרעות אלקטרוליטיות ופגיעה במאזן חומצי-בסיס.',
        src: ['ecg3-ventricular:p22']
      }
    ]
  },
  {
    id: 'cardiac-tamponade',
    nameHe: 'טמפונדה לבבית',
    nameEn: 'Cardiac tamponade',
    aka: ['Tamponade', 'Tamponada', 'Cardiac Tamponada', 'טמפונדה', 'Pericardial effusion', 'נוזל בפריקרדיום'],
    category: 'other',
    summary: 'טמפונדה לבבית (Cardiac Tamponada) מופיעה בקורס בהקשר של נפיחות בשק הפריקרדיום (Pericardial effusion). היא מופיעה כסיבוך של אוטם לבבי, צנתור לב, קוצב ואבלציה, וכגורם לאסיסטולה.',
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: '**Pericardial effusion** הוא נפיחות בשק הפריקרדיום.', src: ['cad6-coronary:p30'] },
          { t: '**Pericardial effusion** ו-**Tamponada** מופיעים יחד ברשימת הסיבוכים של MI / ACS.', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים והקשרים',
        items: [
          { t: 'Asystole – סיבות כוללות **tamponade (cardiac)**, לצד tension pneumothorax, Toxins, Trauma, thrombus (coronary or pulmonary) ו-Hypoxia ועוד.', src: ['ecg3-ventricular:p27'] },
          { t: 'Pulsus Paradoxus הוא ירידת לחץ דם סיסטולי ב-10 mmHg לפחות בזמן Inspirium. הוא נקשר ל-Pericarditis, ל-**Tamponada** וליתר לחץ תוך ריאתי.', src: ['hemodynamics-tests:p9'] },
          { t: 'Dressler syndrome: פגיעה בשריר הלב שגורמת לדם להימצא בשק הפריקרדיום יכולה לגרום לפריקרדיטיס. בחומר הקורס מופיעה גם הערה על Cardiac Tamponada לצד Dressler syndrome, ללא פירוט הקשר.', src: ['cad6-coronary:p31'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים',
        items: [
          { t: 'סיבוכי MI / ACS כוללים Pericardial effusion ו-Tamponada, לצד הופעת קולות לב פתולוגיים, MI חוזר, Pericarditis, אי-ספיקת לב והפרעות קצב.', src: ['cad6-coronary:p30'] },
          { t: 'סיבוכי קוצב קבוע וזמני כוללים **Hemathorax / Pneumothorax / Tamponada**.', src: ['ecg4-pacemakers-blocks:p31'] },
          { t: 'סיבוכי אבלציה כוללים התנקבות שריר הלב ו-**Tamponada**.', src: ['ecg3-ventricular:p38'] },
          { t: 'סיבוכי צנתור לב כוללים **Cardiac Tamponada**, לצד Stroke, MI, בצקת ריאות ו-Thromboembolism.', src: ['hemodynamics-tests:p47'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'אבחון',
        items: [
          { t: 'בדיקת TTE (Transthoracic Echocardiography) מאפשרת **אבחון pericardial effusion**, לצד מדידת EF ובדיקת גודל, צורה ותנועה של מרכיבי הלב.', src: ['hemodynamics-tests:p28'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['mi', 'pericarditis', 'dressler-syndrome', 'asystole', 'pacemaker-complications', 'pneumothorax', 'accessory-pathways', 'pulmonary-edema'],
      treatments: ['ablation', 'permanent-pacemaker', 'temporary-pacemaker'],
      medications: [],
      tests: ['tte', 'pulse-pressure', 'cardiac-catheterization', 'pulsus-paradoxus', 'left-heart-catheterization']
    },
    quiz: [
      {
        q: 'איזו הפרעה היא גורם לאסיסטולה (Asystole)?',
        options: ['יתר לחץ דם', 'Dressler syndrome', 'פלוטר עליות (Atrial Flutter)', 'Tamponada (cardiac)'],
        answer: 3,
        explain: 'בין גורמי האסיסטולה: tamponade (cardiac), tension pneumothorax, toxins, trauma, Hypoxia ועוד.',
        src: ['ecg3-ventricular:p27']
      },
      {
        q: 'מהי Pulsus Paradoxus?',
        options: ['ירידת לחץ דם סיסטולי ב-10 mmHg לפחות בזמן Inspirium', 'עלייה בלחץ הדם הדיאסטולי בזמן נשיפה', 'עלייה בדופק בזמן מנוחה', 'ירידת לחץ דם דיאסטולי ב-10 mmHg לפחות'],
        answer: 0,
        explain: 'Pulsus Paradoxus הוא ירידת לחץ דם סיסטולי ב-10 mmHg לפחות בזמן שאיפה (Inspirium).',
        src: ['hemodynamics-tests:p9']
      },
      {
        q: 'איזה מהבאים הוא סיבוך של אבלציה?',
        options: ['Pneumothorax בלבד', 'התנקבות שריר הלב ו-Tamponada', 'Stroke', 'Hypovolemia'],
        answer: 1,
        explain: 'סיבוכי אבלציה כוללים התנקבות שריר הלב ו-Tamponada.',
        src: ['ecg3-ventricular:p38']
      }
    ]
  },
  {
    id: 'pneumothorax',
    nameHe: 'פנאומותורקס / חזה אוויר',
    nameEn: 'Pneumothorax',
    aka: ['Pneumothorax', 'Tension pneumothorax', 'פנאומותורקס', 'חזה אוויר', 'tension pneumothorax'],
    category: 'other',
    summary: 'פנאומותורקס (חזה אוויר) מופיע בקורס כסיבוך של קוצב קבוע או זמני, כסיבוך של ניטור המודינמי (Hemodynamic Monitoring), וכ-tension pneumothorax, אחד הגורמים לאסיסטולה.',
    sections: [
      {
        kind: 'complications', title: 'סיבוכים',
        items: [
          { t: 'סיבוכי קוצב קבוע וזמני כוללים דימומים והמטומות, **Hemathorax / Pneumothorax / Tamponada**.', src: ['ecg4-pacemakers-blocks:p31'] },
          { t: 'סיבוכי ניטור המודינמי (Hemodynamic Monitoring, בדרך כלל למטופלים במצב קריטי) כוללים **Pneumothorax**, זיהום (72-96 שעות) ותסחיפי אוויר.', src: ['hemodynamics-tests:p57'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'Asystole – סיבות כוללות **tension pneumothorax**, לצד tamponade (cardiac), Toxins, Trauma, thrombus ועוד.', src: ['ecg3-ventricular:p27'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['cardiac-tamponade', 'asystole', 'pacemaker-complications', 'pulmonary-embolism'],
      treatments: ['temporary-pacemaker', 'permanent-pacemaker'],
      medications: [],
      tests: ['hemodynamic-monitoring', 'cvp']
    },
    quiz: [
      {
        q: 'איזה מהבאים הוא סיבוך של קוצב קבוע או זמני?',
        options: ['Digitalis toxicity', 'Hypokalemia', 'Pneumothorax', 'Dressler syndrome'],
        answer: 2,
        explain: 'סיבוכי קוצב קבוע וזמני כוללים דימומים והמטומות, hemathorax, pneumothorax ו-tamponade.',
        src: ['ecg4-pacemakers-blocks:p31']
      },
      {
        q: 'איזה סיבוך של ניטור המודינמי (Hemodynamic Monitoring) נמנה לצד זיהום (72-96 שעות) ותסחיפי אוויר?',
        options: ['Torsades', 'Pneumothorax', 'Bradycardia', 'Hypotension'],
        answer: 1,
        explain: 'סיבוכי ניטור המודינמי כוללים pneumothorax, זיהום (72-96 שעות) ותסחיפי אוויר.',
        src: ['hemodynamics-tests:p57']
      },
      {
        q: 'Tension pneumothorax הוא אחד הגורמים ל:',
        options: ['Atrial Flutter', 'Sinus tachycardia', 'Torsades', 'Asystole'],
        answer: 3,
        explain: 'בין גורמי האסיסטולה מופיע tension pneumothorax.',
        src: ['ecg3-ventricular:p27']
      }
    ]
  },
  {
    id: 'valvular-disease',
    nameHe: 'מחלות מסתמים',
    nameEn: 'Valvular heart disease',
    aka: ['Valvular disease', 'Valvular heart disease', 'מחלת מסתמים', 'מסתמים', 'Mitral valve prolapse', 'Mitral valve insufficiency', 'Aortic regurgitation'],
    category: 'other',
    summary: 'מחלות מסתמים הלב הן גורם ל-AV Block, ומופיעות גם בין הגורמים לפלוטר עליות, לפרפור עליות ול-ST Depression (Mitral Valve Prolapse). בעיות במסתם המיטרלי ו-aortic regurgitation משפיעות על הפרש הלחץ (Pulse Pressure).',
    sections: [
      {
        kind: 'causes', title: 'גורמים והקשרים באק"ג',
        items: [
          { t: 'AV Block הוא הפרעת הולכה, שבה הולכת הגירוי מהעליות דרך ה-A.V Node מופחתת או מופסקת.', src: ['ecg4-pacemakers-blocks:p3'] },
          { t: 'גורמים לדוגמה ל-AV Block: תרופות (digitalis, חוסמי תעלות סידן, חוסמי ביתא), איסכמיה או אוטם של שריר הלב, **מחלת מסתמים** ומיוקרדיטיס.', src: ['ecg4-pacemakers-blocks:p3'] },
          { t: 'Atrial Flutter – גורמים: מחלות ריאה חסימתיות כרוניות, **מחלות מסתמים**, יתר לחץ דם ריאתי, Thyrotoxicosis וניתוח לב פתוח.', src: ['ecg2-atrial:p30'] },
          { t: 'פרפור עליות (AF) – בין גורמי הסיכון מופיעים **אי-ספיקת לב ובעיות מסתם מיטרלי**.', src: ['ecg2-atrial:p34'] },
          { t: 'ST Depression – סיבות כוללות **Mitral Valve Prolapse**, לצד איסכמיה, Subendocardial infarction, Non Q-wave MI ו-Hypokalemia.', src: ['cad6-coronary:p29'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים',
        items: [
          { t: 'סיבוכי MI / ACS כוללים הופעת קולות לב פתולוגיים (S3, S4), **אי"ס מסתם מיטרלי**, MI חוזר, Pericarditis, Pericardial effusion ואי-ספיקת לב. קולות לב פתולוגיים הם סימנים מסתמים.', src: ['cad6-coronary:p30'] }
        ]
      },
      {
        kind: 'findings', title: 'הקשר ל-Pulse Pressure',
        items: [
          { t: '**Pulse Pressure** – הפרש בין ל.ד. סיסטולי לדיאסטולי.', src: ['hemodynamics-tests:p16'] },
          { t: 'Pulse Pressure **יורד** במצבים: hypovolemia, shock ו**בעיות המסתם המיטרלי**.', src: ['hemodynamics-tests:p16'] },
          { t: 'Pulse Pressure **עולה** במצבים: זקנה, HTN, **aortic regurgitation** ו-bradycardia.', src: ['hemodynamics-tests:p16'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'אבחון',
        items: [
          { t: 'צנתור לב (Cardiac Catheterization) הוא חלק מאבחון יתר לחץ דם ומחלות מסתמים.', src: ['hemodynamics-tests:p43'] },
          { t: 'צנתור שמאלי (Lt. Cardiac Catheterization) משמש להערכת מצב האאורטה וכלי הדם היוצאים ממנה, להערכת תפקוד החדר השמאלי ולבדיקת **מסתמים מיטרליים ואאורטליים**.', src: ['hemodynamics-tests:p49'] }
        ]
      },
      {
        kind: 'notes', title: 'הקשרים נוספים',
        items: [
          { t: 'בהתקדמות הגיל מופיעה, בין שאר השינויים, פגיעה בסגירת מסתמים.', src: ['hemodynamics-tests:p17'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['av-block', 'aflutter', 'afib', 'heart-failure', 'mi', 'hypertension', 'shock', 'hypovolemia', 'ischemia', 'sinus-arrhythmia'],
      treatments: [],
      medications: ['digoxin'],
      tests: ['left-heart-catheterization', 'cardiac-catheterization', 'pulse-pressure', 'tte', 'heart-valves', 'age-related-cv-changes', 'ecg']
    },
    quiz: [
      {
        q: 'איזה מהבאים הוא גורם לדוגמה ל-AV Block?',
        options: ['Asystole', 'Torsades de Pointes', 'Pulsus Paradoxus', 'מחלת מסתמים'],
        answer: 3,
        explain: 'גורמים לדוגמה ל-AV Block: תרופות (digitalis, חוסמי תעלות סידן, חוסמי ביתא), איסכמיה או אוטם, מחלת מסתמים ומיוקרדיטיס.',
        src: ['ecg4-pacemakers-blocks:p3']
      },
      {
        q: 'באיזה מצב הפרש הלחץ (Pulse Pressure) עולה?',
        options: ['hypovolemia', 'בעיות המסתם המיטרלי', 'aortic regurgitation', 'shock'],
        answer: 2,
        explain: 'Pulse Pressure עולה במצבים: זקנה, יתר לחץ דם, aortic regurgitation ו-bradycardia. Hypovolemia, shock ובעיות המסתם המיטרלי מורידים אותו.',
        src: ['hemodynamics-tests:p16']
      },
      {
        q: 'איזו בדיקה היא חלק מאבחון יתר לחץ דם ומחלות מסתמים?',
        options: ['בדיקת צום סוכר (Fasting glucose)', 'צנתור לב (Cardiac Catheterization)', 'צילום חזה (Chest X-ray)', 'ניטור הולטר (Holter)'],
        answer: 1,
        explain: 'צנתור לב (Cardiac Catheterization) הוא חלק מאבחון יתר לחץ דם ומחלות מסתמים.',
        src: ['hemodynamics-tests:p43']
      },
      {
        q: 'איזו מהבאות היא סיבה ל-ST Depression?',
        options: ['Asystole', 'Mitral Valve Prolapse', 'Pulsus Paradoxus', 'Torsades de Pointes'],
        answer: 1,
        explain: 'ST Depression יכול לנבוע, בין השאר, מ-Mitral Valve Prolapse, לצד איסכמיה, Subendocardial infarction, Non Q-wave MI ו-Hypokalemia.',
        src: ['cad6-coronary:p29']
      }
    ]
  }
);
