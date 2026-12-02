window.CONTENT = window.CONTENT || {};
(CONTENT.medications = CONTENT.medications || []).push(
  {
    id: 'morphine',
    nameHe: 'מורפין',
    nameEn: 'Morphine',
    aka: ['Morphine', 'Morphine Sulfate', 'מורפין'],
    category: 'analgesic',
    drugClass: 'נוגד כאב (Analgesic)',
    summary: 'מורפין הוא תרופה לטיפול בכאב ב-ACS שאינו מגיב ל-Nitro. הוא מוריד את צריכת החמצן של שריר הלב.',
    sections: [
      {
        kind: 'mechanism', title: 'פעולה',
        items: [
          { t: 'מוריד את צריכת החמצן של שריר הלב.', src: ['cad6-coronary:p36'] },
          { t: 'מטפל בכאב (אי נוחות) שאינו מגיב ל-Nitro.', src: ['cad6-coronary:p36'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי נותנים',
        items: [
          { t: 'כאב שאינו מגיב ל-Nitroglycerin. אם הניטרוגליצרין אינו עוזר, ניתן מורפין.', src: ['cad6-coronary:p36', 'cad6-coronary:p34'] },
          { t: 'כאב MI שנמשך 30 דקות או יותר ומוקל רק באופיאטים.', src: ['cad6-coronary:p23'] },
          { t: 'כאב MI מוקל בעזרת morphine ותרופות לב.', src: ['cad6-coronary:p57'] },
          { t: 'בפרוטוקול ה-ACS, מורפין הוא האות M.', src: ['cad6-coronary:p34'] }
        ]
      },
      {
        kind: 'dosage', title: 'מתן ומינון',
        items: [
          { t: 'Morphine Sulfate Injection, USP 10 mg/10 ml, לשימוש IV או IM.', src: ['cad6-coronary:p36'] }
        ]
      },
      {
        kind: 'side-effects', title: 'תופעות לוואי',
        items: [
          { t: 'תופעות לוואי אפשריות: הקאה, דיכוי נשימתי, ירידה בלחץ הדם ובדופק.', src: ['cad6-coronary:p36'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'בהקשר של Sinus Arrhythmia מופיעה השורה "קבלת Morphine או Digoxin", ללא הסבר על הקשר לקצב הסינוסי.', src: ['ecg2-atrial:p12'] }
        ]
      }
    ],
    related: {
      conditions: ['mi', 'angina', 'acs', 'chest-pain', 'sinus-arrhythmia', 'stemi'],
      treatments: ['acs-immediate-care', 'nursing-care-acs', 'oxygen-therapy', 'thrombolysis'],
      medications: ['nitroglycerin', 'aspirin', 'digoxin', 'analgesics', 'nitrates'],
      tests: ['chest-pain-assessment']
    },
    quiz: [
      {
        q: 'מהי הפעולה העיקרית של מורפין על שריר הלב?',
        options: ['מוריד את צריכת החמצן של שריר הלב', 'מגביר את צריכת החמצן של שריר הלב', 'מעלה את הדופק בצורה חדה', 'מונע הצמדות טסיות'],
        answer: 0,
        explain: 'מורפין מוריד את צריכת החמצן של שריר הלב, ולכן הוא עוזר לשריר הלב כשהוא סובל ממחסור בחמצן.',
        src: ['cad6-coronary:p36']
      },
      {
        q: 'באיזה מצב נותנים מורפין במסגרת הטיפול ב-ACS?',
        options: ['שיעול יבש ללא כאב', 'כאב שלא מגיב ל-Nitro', 'כאב קל שמגיב למנוחה', 'כאב שנעלם מעצמו תוך דקה'],
        answer: 1,
        explain: 'מורפין מטפל בכאב שאינו מגיב ל-Nitroglycerin. כאב של MI שנמשך 30 דקות או יותר ומוקל רק באופיאטים גם הוא מטופל במורפין.',
        src: ['cad6-coronary:p36', 'cad6-coronary:p23']
      },
      {
        q: 'איזו תופעת לוואי עלולה להיגרם ממורפין?',
        options: ['עליית דופק חדה', 'דימום מהאף בלבד', 'דיכוי נשימתי', 'עצירת שתן'],
        answer: 2,
        explain: 'מורפין עלול לגרום להקאה, לדיכוי נשימתי, להיפוטנסיה ולירידה בדופק.',
        src: ['cad6-coronary:p36']
      },
      {
        q: 'באילו דרכי מתן ניתן מורפין?',
        options: ['PO בלבד', 'SL בלבד', 'אינהלציה', 'IV או IM'],
        answer: 3,
        explain: 'מורפין ניתן בהזרקה ורידית (IV) או תוך-שרירית (IM).',
        src: ['cad6-coronary:p36']
      }
    ]
  },
  {
    id: 'analgesics',
    nameHe: 'נוגדי כאב (Analgesics)',
    nameEn: 'Analgesics',
    aka: ['Analgesics', 'נוגדי כאב', 'Pain relief'],
    category: 'analgesic',
    drugClass: 'Analgesic',
    summary: 'תרופות להקלת כאב בטיפול סיעודי ובהליכים לבביים (לפני קרדיוורסיון, אחרי צנתור ובטיפול מיידי ב-ACS).',
    sections: [
      {
        kind: 'indications', title: 'מתי נותנים',
        items: [
          { t: 'לפני קרדיוורסיון (Cardioversion) נותנים הרגעה ונוגדי כאב.', src: ['ecg3-ventricular:p33'] },
          { t: 'אחרי צנתור, אם המטופל כואב – נותנים נוגדי כאב.', src: ['hemodynamics-tests:p53'] },
          { t: 'בטיפול המיידי ב-ACS: אומדן כאב וטיפול בו (נוגדי כאב ו-aspirin).', src: ['cad6-coronary:p33'] },
          { t: 'בפריקרדיטיס הכאב מוקל בישיבה זקופה, בנוגדי כאב (analgesia) או בתרופות נוגדות דלקת.', src: ['cad6-coronary:p57'] }
        ]
      },
      {
        kind: 'notes', title: 'סוגי כאב בחזה',
        items: [
          { t: 'כאב של Esophageal-Gastric (קיבה-וושט) עשוי להתמתן עם מתן אנטיאצידים (antacid), אכילה או ישיבה.', src: ['cad6-coronary:p57'] },
          { t: 'כאב של Angina מוקל במנוחה, בניטרט או בחמצן.', src: ['cad6-coronary:p57'] }
        ]
      }
    ],
    related: {
      conditions: ['acs', 'pericarditis', 'chest-pain', 'dressler-syndrome'],
      treatments: ['cardioversion', 'nursing-after-catheterization', 'acs-immediate-care', 'nursing-care-acs'],
      medications: ['morphine', 'nsaids', 'aspirin', 'nitroglycerin', 'sedatives'],
      tests: ['cardiac-catheterization']
    },
    quiz: [
      {
        q: 'מה נותנים לפני קרדיוורסיון (Cardioversion) לגבי הרגעה וכאב?',
        options: ['אין צורך בתרופות', 'הרגעה ונוגדי כאב', 'חמצן בלבד', 'מורפין בלבד'],
        answer: 1,
        explain: 'לפני קרדיוורסיון נותנים הרגעה ונוגדי כאב.',
        src: ['ecg3-ventricular:p33']
      },
      {
        q: 'מטופל מתלונן על כאב לאחר צנתור לב. מה נותנים לו?',
        options: ['מפסיקים את הניטור', 'הפרין בלבד', 'נוגדי כאב', 'שכיבה ללא טיפול'],
        answer: 2,
        explain: 'אחרי צנתור, כשהמטופל כואב, נותנים נוגדי כאב.',
        src: ['hemodynamics-tests:p53']
      },
      {
        q: 'איזה סוג כאב חזה מוקל במנוחה, בניטרט או בחמצן?',
        options: ['Pericarditis (פריקרדיטיס)', 'כאב ריאתי (Pleuropulmonary)', 'Anxiety', 'Angina'],
        answer: 3,
        explain: 'כאב של Angina מוקל בעזרת מנוחה, nitrate או חמצן.',
        src: ['cad6-coronary:p57']
      }
    ]
  },
  {
    id: 'nsaids',
    nameHe: 'NSAIDs (נוגדי דלקת שאינם סטרואידים)',
    nameEn: 'NSAIDs (non-steroidal anti-inflammatory drugs)',
    aka: ['NSAID', 'NSAIDs', 'נוגדי דלקת שאינם סטרואידים'],
    category: 'analgesic',
    drugClass: 'NSAID',
    summary: 'NSAIDs הן קבוצת תרופות נוגדות דלקת. אחרי אוטם שריר הלב רצוי להימנע מהן.',
    sections: [
      {
        kind: 'indications', title: 'אפשרות טיפול',
        items: [
          { t: 'ב-Dressler syndrome, אם נדרשת התערבות תרופתית: Colchicine, Steroids או NSAIDs.', src: ['cad6-coronary:p31'] },
          { t: 'Dressler syndrome מופיע 2-10 שבועות לאחר AMI, ובד"כ עובר ללא התערבות.', src: ['cad6-coronary:p31'] }
        ]
      },
      {
        kind: 'contraindications', title: 'הימנעות לאחר אוטם',
        items: [
          { t: 'לאחר אוטם רצוי להימנע מלקיחת NSAIDs, שמעלים את הסיכון ל-MI, ל-stroke ולאי ספיקת לב.', src: ['cad6-coronary:p54'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מוזכרים NSAIDs כאחת האפשרויות לטיפול ב-Dressler syndrome, ואילו בהמשך מומלץ להימנע מהם לאחר אוטם.', src: ['cad6-coronary:p31', 'cad6-coronary:p54'] }
        ]
      }
    ],
    related: {
      conditions: ['dressler-syndrome', 'mi', 'heart-failure', 'stroke', 'pericarditis', 'acs'],
      treatments: ['cardiac-rehabilitation', 'lifestyle-education-acs', 'lifestyle-modification'],
      medications: ['colchicine', 'corticosteroids', 'analgesics'],
      tests: []
    },
    quiz: [
      {
        q: 'מה ההמלצה לגבי נטילת NSAIDs לאחר אוטם שריר הלב?',
        options: ['יש ליטול אותן באופן קבוע', 'יש ליטול אותן רק לפני צנתור', 'רצוי להימנע מלקיחתן', 'אין להן השפעה על הלב'],
        answer: 2,
        explain: 'לאחר אוטם רצוי להימנע מלקיחת NSAIDs, כי הן מעלות את הסיכון ל-MI, ל-stroke ולאי ספיקת לב.',
        src: ['cad6-coronary:p54']
      },
      {
        q: 'איזה סיכון נטילת NSAIDs לאחר MI מעלה?',
        options: ['היפוקלמיה בלבד', 'ירידת דופק בלבד', 'שיעול כרוני', 'MI, stroke ואי ספיקת לב'],
        answer: 3,
        explain: 'NSAIDs מעלים את הסיכון ל-MI, ל-stroke ולאי ספיקת לב.',
        src: ['cad6-coronary:p54']
      },
      {
        q: 'מה מאפיין את Dressler syndrome לגבי זמן הופעתו?',
        options: ['2-10 שבועות לאחר AMI', 'מיד בדקות הראשונות לאחר AMI', 'בשבוע הראשון לאחר AMI', 'כחצי שנה לאחר AMI'],
        answer: 0,
        explain: 'Dressler syndrome מופיע 2-10 שבועות לאחר AMI, ולרוב עובר ללא התערבות.',
        src: ['cad6-coronary:p31']
      }
    ]
  },
  {
    id: 'aspirin',
    nameHe: 'אספירין (חומצה אצטילסליצילית)',
    nameEn: 'Aspirin (acetylsalicylic acid)',
    aka: ['Aspirin', 'acetylsalicylic acid', 'אספירין', 'חומצה אצטילסליצילית'],
    category: 'antiplatelet',
    drugClass: 'נוגד טסיות (Antiplatelet)',
    summary: 'תרופה לעיכוב טסיות. בטיפול ב-ACS היא ניתנת בלעיסה, בקבלה לבית החולים ובשחרור.',
    sections: [
      {
        kind: 'mechanism', title: 'פעולה ומשך פעולה',
        items: [
          { t: 'התרופה נקשרת לקולטנים של הטסיות ומנטרלת את תפקודן. רק טסיות חדשות יתפקדו כשורה.', src: ['cad6-coronary:p40'] },
          { t: 'יעילות האספירין נמשכת 8 ימים. חשוב להפסיק את התרופה לפני טיפול כירורגי.', src: ['cad6-coronary:p40'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי נותנים',
        items: [
          { t: 'לעיכוב טסיות (antiplatelet).', src: ['cad6-coronary:p40'] },
          { t: 'בטיפול המיידי ב-ACS: אומדן כאב וטיפול בו (נוגדי כאב ו-aspirin).', src: ['cad6-coronary:p33'] },
          { t: 'בפרוטוקול ה-ACS, Aspirin בלעיסה ניתנת בקבלה לבית החולים ובשחרור (האות A).', src: ['cad6-coronary:p34'] },
          { t: 'בגורמי הסיכון לסוכרת מופיעה, כהמלצה למטופלים, Aspirin לצד ויטמינים נוגדי חמצון, דיאטה מתאימה ופעילות גופנית.', src: ['cad6-coronary:p20'] },
          { t: 'אצל חולים עם נטייה רבה לדימום ניתן להחליף את Coumadin ב-Aspirin.', src: ['ecg2-atrial:p39'] },
          { t: 'אצל נשים התרופה מפחיתה אירועים של שבץ מוחי, אך לא בהכרח של התקפי לב.', src: ['cad6-coronary:p40'] }
        ]
      },
      {
        kind: 'dosage', title: 'מינון ומתן',
        items: [
          { t: 'מינון מומלץ לעיכוב טסיות: בין 75 מ"ג ל-100 מ"ג ליום.', src: ['cad6-coronary:p40'] },
          { t: 'בפרוטוקול ה-ACS: בלעיסה – 600 מ"ג, בקבלה לבית החולים ובשחרור.', src: ['cad6-coronary:p34'] },
          { t: 'Aspirin, acetylsalicylic acid, 100 mg, אריזה של 200 טבליות.', src: ['cad6-coronary:p40'] }
        ]
      },
      {
        kind: 'contraindications', title: 'לא מומלץ',
        items: [
          { t: 'לא מומלץ ליטול את התרופה באופן מניעתי, בגלל סכנת דימומים.', src: ['cad6-coronary:p40'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'שימי לב: בפרוטוקול ה-ACS מופיע Aspirin בלעיסה בכמות של 600 מ"ג, ואילו בטיפול המיידי מופיע Aspirin בכמות של 300 מ"ג.', src: ['cad6-coronary:p34', 'cad6-coronary:p33'] },
          { t: 'שימי לב: בגורמי הסיכון לסוכרת Aspirin מופיע כהמלצה, ואילו בהמשך מופיע שלא מומלץ ליטול אותו באופן מניעתי בגלל סכנת דימומים.', src: ['cad6-coronary:p20', 'cad6-coronary:p40'] }
        ]
      }
    ],
    related: {
      conditions: ['acs', 'mi', 'angina', 'diabetes', 'stroke', 'afib', 'stemi', 'nstemi', 'cad', 'chest-pain', 'atherosclerosis', 'bleeding-hematoma'],
      treatments: ['acs-immediate-care', 'nursing-care-acs', 'lifestyle-education-acs', 'pci', 'thrombolysis', 'lifestyle-modification'],
      medications: ['thienopyridines', 'clopidogrel', 'heparin', 'gp-iib-iiia-inhibitors', 'analgesics', 'morphine', 'nitroglycerin', 'warfarin', 'anticoagulants', 'doac'],
      tests: ['inr']
    },
    quiz: [
      {
        q: 'מה מינון האספירין המומלץ לעיכוב טסיות?',
        options: ['10-20 מ"ג ליום', '150-200 מ"ג ליום', '500 מ"ג ליום', '75-100 מ"ג ליום'],
        answer: 3,
        explain: 'המינון המומלץ לעיכוב טסיות הוא בין 75 מ"ג ל-100 מ"ג ליום.',
        src: ['cad6-coronary:p40']
      },
      {
        q: 'כמה זמן נמשכת יעילות האספירין?',
        options: ['8 ימים', '24 שעות', 'שבועיים', '3 חודשים'],
        answer: 0,
        explain: 'יעילות האספירין נמשכת 8 ימים, ולכן חשוב להפסיק את התרופה לפני טיפול כירורגי.',
        src: ['cad6-coronary:p40']
      },
      {
        q: 'מדוע לא מומלץ ליטול אספירין באופן מניעתי?',
        options: ['סכנת אי ספיקת כליות', 'סכנת דימומים', 'סכנת היפוקלמיה', 'סכנת ברדיקרדיה'],
        answer: 1,
        explain: 'לא מומלץ ליטול אספירין באופן מניעתי בגלל סכנת דימומים.',
        src: ['cad6-coronary:p40']
      },
      {
        q: 'באיזה מצב ניתן להחליף Coumadin באספירין?',
        options: ['חולים עם חום', 'חולים עם אי ספיקת לב בלבד', 'חולים עם נטייה רבה לדימום', 'חולים שעברו השתלת Stent בלבד'],
        answer: 2,
        explain: 'אצל חולים עם נטייה רבה לדימום ניתן להחליף Coumadin באספירין.',
        src: ['ecg2-atrial:p39']
      }
    ]
  },
  {
    id: 'heparin',
    nameHe: 'הפרין',
    nameEn: 'Heparin',
    aka: ['Heparin', 'הפרין', 'Clexane'],
    category: 'anticoagulant',
    drugClass: 'נוגד קרישה (Anticoagulant)',
    summary: 'הפרין (Heparin) הוא נוגד קרישה. הוא מופיע בתחילת הטיפול ב-Coumadin (יחד עם Clexane) ובין התרופות שניתנות אחרי PCI.',
    sections: [
      {
        kind: 'indications', title: 'מתי נותנים',
        items: [
          { t: 'בתחילת טיפול ב-Coumadin (INR בין 2 ל-3) מתחילים ב-Clexane ו-Heparin.', src: ['ecg2-atrial:p39'] },
          { t: 'אחרי PTCA / PCI: thrombin / IV Heparin GP IIb/IIIa agent / inhibitor.', src: ['cad6-coronary:p49'] }
        ]
      },
      {
        kind: 'dosage', title: 'דרך מתן',
        items: [
          { t: 'אחרי PCI ניתן Heparin בדרך IV.', src: ['cad6-coronary:p49'] }
        ]
      },
      {
        kind: 'nursing', title: 'טיפול סיעודי',
        items: [
          { t: 'ללמד מטופלים שמקבלים נוגדי קרישה לדווח על דימומים, אפילו בזמן צחצוח שיניים.', src: ['ecg2-atrial:p39'] },
          { t: 'אחרי PCI – מעקב אחר סימני דימום.', src: ['cad6-coronary:p49'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'בחומר לא מופיע מינון של Heparin או של Clexane.', src: ['ecg2-atrial:p39', 'cad6-coronary:p49'] }
        ]
      }
    ],
    related: {
      conditions: ['afib', 'acs', 'mi', 'bleeding-hematoma'],
      treatments: ['pci', 'thrombolysis', 'revascularization'],
      medications: ['warfarin', 'doac', 'anticoagulants', 'clopidogrel', 'gp-iib-iiia-inhibitors', 'aspirin', 'thienopyridines'],
      tests: ['inr', 'cardiac-catheterization', 'laboratory-tests']
    },
    quiz: [
      {
        q: 'בתחילת הטיפול ב-Coumadin (INR בין 2 ל-3), עם אילו תרופות מתחילים?',
        options: ['Clexane ו-Heparin', 'Aspirin בלבד', 'Clopidogrel בלבד', 'Morphine'],
        answer: 0,
        explain: 'בתחילת טיפול ב-Coumadin (INR בין 2 ל-3) מתחילים עם Clexane ו-Heparin.',
        src: ['ecg2-atrial:p39']
      },
      {
        q: 'באיזו דרך מתן ניתן הפרין לאחר PCI?',
        options: ['PO', 'IV', 'SL', 'IM'],
        answer: 1,
        explain: 'לאחר PCI ניתן Heparin בהזרקה ורידית (IV).',
        src: ['cad6-coronary:p49']
      },
      {
        q: 'מה מלמדים מטופלים שמקבלים נוגדי קרישה?',
        options: ['להפסיק את התרופה מיד בכל כאב', 'להימנע משתייה', 'לדווח על דימומים, אפילו בזמן צחצוח שיניים', 'להגביר פעילות גופנית מיד אחרי הנטילה'],
        answer: 2,
        explain: 'מטופלים שמקבלים נוגדי קרישה צריכים לדווח על כל דימום, גם דימום קל שנגרם בזמן צחצוח שיניים.',
        src: ['ecg2-atrial:p39']
      }
    ]
  },
  {
    id: 'gp-iib-iiia-inhibitors',
    nameHe: 'מעכבי GP IIb/IIIa',
    nameEn: 'Glycoprotein IIb/IIIa inhibitors',
    aka: ['GP IIb/IIIa', 'Glycoprotein IIb/IIIa Agents', 'Abciximab', 'ReoPro', 'Eptifibatide', 'Integrilin', 'Tirobifan', 'Aggrastat'],
    category: 'antiplatelet',
    drugClass: 'נוגד טסיות (Antiaggregant)',
    summary: 'קבוצת נוגדי טסיות המונעת הצמדות טסיות. היא ניתנת ב-NSTEMI וב-Unstable Angina לפני PCI, ורק דרך וריד.',
    sections: [
      {
        kind: 'mechanism', title: 'פעולה',
        items: [
          { t: 'מונע הצמדות טסיות.', src: ['cad6-coronary:p42'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי נותנים',
        items: [
          { t: 'ב-NSTEMI וב-Unstable Angina, לפני ביצוע PCI (צנתור).', src: ['cad6-coronary:p42'] },
          { t: 'אחרי PTCA / PCI: thrombin / IV Heparin GP IIb/IIIa agent / inhibitor.', src: ['cad6-coronary:p49'] }
        ]
      },
      {
        kind: 'dosage', title: 'מתן ופינוי',
        items: [
          { t: 'ניתנת רק דרך וריד (IV).', src: ['cad6-coronary:p42'] },
          { t: 'פינוי התרופה תלוי בתפקוד הכליות.', src: ['cad6-coronary:p42'] },
          { t: 'ABCIXIMAB REOPRO, 10 mg/5 mL, בבקבוקון – For intravenous use.', src: ['cad6-coronary:p42'] }
        ]
      },
      {
        kind: 'side-effects', title: 'תופעות לוואי',
        items: [
          { t: 'תופעת הלוואי: דימום.', src: ['cad6-coronary:p42'] }
        ]
      },
      {
        kind: 'notes', title: 'תרופות בקבוצה',
        items: [
          { t: 'התרופות בקבוצה: Abciximab (ReoPro), Eptifibatide (Integrilin) ו-Tirobifan (Aggrastat).', src: ['cad6-coronary:p42'] }
        ]
      }
    ],
    related: {
      conditions: ['nstemi', 'angina-unstable', 'acs', 'mi', 'stemi', 'bleeding-hematoma'],
      treatments: ['pci', 'revascularization'],
      medications: ['heparin', 'aspirin', 'thienopyridines', 'clopidogrel'],
      tests: ['cardiac-catheterization']
    },
    quiz: [
      {
        q: 'באיזה מצב משתמשים במעכבי GP IIb/IIIa?',
        options: ['אי ספיקת לב כרונית', 'NSTEMI ו-Unstable Angina, לפני PCI', 'ברדיקרדיה סימפטומטית', 'היפרטנסיה בלבד'],
        answer: 1,
        explain: 'מעכבי GP IIb/IIIa משתמשים ב-NSTEMI וב-Unstable Angina, לפני ביצוע PCI (צנתור).',
        src: ['cad6-coronary:p42']
      },
      {
        q: 'באיזו דרך מתן ניתנים מעכבי GP IIb/IIIa?',
        options: ['PO בלבד', 'SL', 'רק IV (ורידי)', 'IM'],
        answer: 2,
        explain: 'מעכבי GP IIb/IIIa ניתנים רק דרך הוריד (IV).',
        src: ['cad6-coronary:p42']
      },
      {
        q: 'מה מנגנון הפעולה של מעכבי GP IIb/IIIa?',
        options: ['מרחיב את הורידים', 'מוריד את הדופק', 'מגביר את הפרשת השתן', 'מונע הצמדות טסיות'],
        answer: 3,
        explain: 'מעכבי GP IIb/IIIa מונעים הצמדות טסיות.',
        src: ['cad6-coronary:p42']
      },
      {
        q: 'מהי תופעת הלוואי העיקרית של מעכבי GP IIb/IIIa?',
        options: ['דימום', 'עצירות', 'נפיחות בגפיים', 'דום נשימה'],
        answer: 0,
        explain: 'תופעת הלוואי של מעכבי GP IIb/IIIa היא דימום.',
        src: ['cad6-coronary:p42']
      }
    ]
  },
  {
    id: 'thienopyridines',
    nameHe: 'תיאנופירידינים (נוגדי טסיות)',
    nameEn: 'Thienopyridines (clopidogrel, prasugrel)',
    aka: ['Thienopyridines', 'Antiaggregant', 'Effient', 'Prasugrel', 'Plavix', 'Clopidogrel'],
    category: 'antiplatelet',
    drugClass: 'תיאנופירידין (Antiaggregant)',
    summary: 'קבוצת נוגדי טסיות הניתנת כתוספת ל-Aspirin במטופלים עם סכנת MI ובזמן התערבויות כירורגיות. בקבוצה מופיעות Effient (prasugrel) ו-Plavix (clopidogrel).',
    sections: [
      {
        kind: 'mechanism', title: 'פעולה',
        items: [
          { t: 'חוסמים הפעלת טסיות.', src: ['cad6-coronary:p41'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי נותנים',
        items: [
          { t: 'ניתנת כתוספת ל-Aspirin, במטופלים עם סכנת MI ובזמן התערבויות כירורגיות.', src: ['cad6-coronary:p41'] }
        ]
      },
      {
        kind: 'dosage', title: 'תכשירים',
        items: [
          { t: 'Effient (prasugrel) tablets 5 mg, 30 Tablets.', src: ['cad6-coronary:p41'] },
          { t: 'Plavix 75 mg (Clopidogrel), 14 film-coated tablets.', src: ['cad6-coronary:p41'] }
        ]
      },
      {
        kind: 'side-effects', title: 'תופעות לוואי',
        items: [
          { t: 'דימומים.', src: ['cad6-coronary:p41'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'אין בחומר מידע על זמן תחילת הפעולה של התרופות ועל משך הפעולה.', src: ['cad6-coronary:p41'] }
        ]
      }
    ],
    related: {
      conditions: ['mi', 'acs', 'stemi', 'bleeding-hematoma'],
      treatments: ['pci', 'cabg'],
      medications: ['clopidogrel', 'aspirin', 'heparin', 'gp-iib-iiia-inhibitors'],
      tests: []
    },
    quiz: [
      {
        q: 'בנוסף למה ניתנים תיאנופירידינים בדרך כלל?',
        options: ['במקום Aspirin תמיד', 'רק לאחר השתלת לב', 'כתוספת ל-Aspirin', 'כתרופה נגד כאב'],
        answer: 2,
        explain: 'תיאנופירידינים ניתנים בדרך כלל כתוספת ל-Aspirin, במטופלים עם סכנת MI ובזמן התערבויות כירורגיות.',
        src: ['cad6-coronary:p41']
      },
      {
        q: 'מהי תופעת הלוואי העיקרית של תיאנופירידינים?',
        options: ['היפרטנסיה', 'עצירת נשימה', 'הפרעות שמיעה', 'דימומים'],
        answer: 3,
        explain: 'תופעת הלוואי של תיאנופירידינים היא דימומים.',
        src: ['cad6-coronary:p41']
      },
      {
        q: 'מהו החומר הפעיל בתכשיר Effient?',
        options: ['Prasugrel', 'Abciximab', 'Eptifibatide', 'Morphine Sulfate'],
        answer: 0,
        explain: 'החומר הפעיל ב-Effient הוא prasugrel, והתכשיר שייך לקבוצת התיאנופירידינים.',
        src: ['cad6-coronary:p41']
      },
      {
        q: 'כיצד פועלת קבוצת התיאנופירידינים?',
        options: ['מעלה את קצב הלב', 'חוסמת הפעלת טסיות', 'מגבירה את הפרשת השתן', 'מרחיבה את הוורידים'],
        answer: 1,
        explain: 'תיאנופירידינים חוסמים הפעלת טסיות.',
        src: ['cad6-coronary:p41']
      }
    ]
  },
  {
    id: 'clopidogrel',
    nameHe: 'קלופידוגרל (Plavix)',
    nameEn: 'Clopidogrel (Plavix)',
    aka: ['Clopidogrel', 'Plavix', 'קלופידוגרל'],
    category: 'antiplatelet',
    drugClass: 'תיאנופירידין (Thienopyridine)',
    summary: 'תיאנופירידין. חולים שעברו השתלת Stent בעורקים כלליים חייבים לקבל אותו; ההנחיה מופיעה ברשימת הטיפול ההמשכי שמתחילה ב-Coumadin (INR בין 2 ל-3).',
    sections: [
      {
        kind: 'indications', title: 'מתי נותנים',
        items: [
          { t: 'חולים שעברו השתלת Stent בעורקים כלליים חייבים בנוסף לקבל Clopidogrel (Plavix).', src: ['ecg2-atrial:p39'] },
          { t: 'כחלק מקבוצת התיאנופירידינים: תוספת ל-Aspirin במטופלים עם סכנת MI ובזמן התערבויות כירורגיות.', src: ['cad6-coronary:p41'] }
        ]
      },
      {
        kind: 'dosage', title: 'מינון ותכשיר',
        items: [
          { t: 'Plavix 75 mg (Clopidogrel), אריזה של 14 טבליות מצופות (film-coated tablets).', src: ['cad6-coronary:p41'] }
        ]
      },
      {
        kind: 'side-effects', title: 'תופעות לוואי',
        items: [
          { t: 'תופעת הלוואי של קבוצת התיאנופירידינים: דימומים.', src: ['cad6-coronary:p41'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'ההנחיה מופיעה ברשימת הטיפול ההמשכי שמתחילה ב-Coumadin (INR בין 2 ל-3).', src: ['ecg2-atrial:p39'] },
          { t: 'אין בחומר מידע על משך הטיפול בקלופידוגרל.', src: ['ecg2-atrial:p39', 'cad6-coronary:p41'] }
        ]
      }
    ],
    related: {
      conditions: ['afib', 'mi', 'acs', 'stemi'],
      treatments: ['pci'],
      medications: ['thienopyridines', 'aspirin', 'heparin', 'warfarin', 'doac', 'gp-iib-iiia-inhibitors', 'anticoagulants'],
      tests: []
    },
    quiz: [
      {
        q: 'מי צריך לקבל Clopidogrel (Plavix) לפי החומר?',
        options: ['חולים עם ברדיקרדיה בלבד', 'חולים עם היפוקלמיה', 'חולים עם חום בלבד', 'חולים שעברו השתלת Stent בעורקים כלליים'],
        answer: 3,
        explain: 'חולים שעברו השתלת Stent בעורקים כלליים חייבים בנוסף לקבל Clopidogrel (Plavix).',
        src: ['ecg2-atrial:p39']
      },
      {
        q: 'לאיזו קבוצת תרופות שייך Clopidogrel?',
        options: ['תיאנופירידינים (נוגדי טסיות)', 'נוגדי כאב', 'מעכבי GP IIb/IIIa', 'הפרינים'],
        answer: 0,
        explain: 'Clopidogrel שייך לקבוצת התיאנופירידינים, שהם נוגדי טסיות.',
        src: ['cad6-coronary:p41']
      },
      {
        q: 'מהו המינון של Plavix (Clopidogrel)?',
        options: ['5 mg', '75 mg', '100 mg', '600 mg'],
        answer: 1,
        explain: 'המינון של Plavix (Clopidogrel) הוא 75 mg. ה-5 mg שייך ל-Effient (prasugrel).',
        src: ['cad6-coronary:p41']
      }
    ]
  }
);
