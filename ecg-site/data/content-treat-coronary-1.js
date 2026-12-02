window.CONTENT = window.CONTENT || {};
(CONTENT.treatments = CONTENT.treatments || []).push(
  {
    id: 'acs-immediate-care',
    nameHe: 'טיפול מיידי באירוע כלילי חריף (ACS)',
    nameEn: 'Immediate ACS / MI care',
    aka: ['ACS', 'MONA', 'טיפול מיידי ב-MI'],
    category: 'nursing',
    summary: 'הטיפול המיידי באירוע כלילי חריף נועד למנוע פגיעה רחבה בשריר הלב, לשמור על תפקודו ולמנוע סיבוכים. הוא כולל הערכה המודינמית, אק"ג מהיר, שליטה בכאב, מתן Aspirin ופרוטוקול M-O-N-A.',
    sections: [
      {
        kind: 'definition',
        title: 'מטרות הטיפול',
        items: [
          { t: 'מטרות הטיפול המיידי: למנוע פגיעה רחבה בשריר הלב, לשמור על תפקודו ולמנוע סיבוכים.', src: ['cad6-coronary:p32'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'טיפול מיידי כולל',
        items: [
          { t: 'הערכה המודינמית של המטופל; אם יש צורך – דפיברילציה.', src: ['cad6-coronary:p33'] },
          { t: 'חיבור למוניטור וביצוע אק"ג **תוך 10 דקות** מרגע דיווח על כאב.', src: ['cad6-coronary:p33'] },
          { t: 'אומדן כאב וטיפול בו, כולל נוגדי כאב ו-**aspirin**.', src: ['cad6-coronary:p33'] },
          { t: 'מעקב צמוד אחר ס.ח. ומנוחה, ושמירה על סטורציה מעל 90%.', src: ['cad6-coronary:p33'] },
          { t: 'להישאר עם המטופל, אם זה אפשרי.', src: ['cad6-coronary:p33'] },
          { t: 'חזרה על הטיפול התרופתי המיועד לכך, עם מעקב ס.ח. כל 5 דקות.', src: ['cad6-coronary:p33'] },
          { t: 'דיווח לרופא על כל שינוי לרעה ב-ס.ח. של המטופל.', src: ['cad6-coronary:p33'] },
          { t: 'מטופל שקיבל לפני האירוע תרופות לשיפור זקפה (PDE5): אין לתת nitrates במשך **24-48 שעות** מהתרופה.', src: ['cad6-coronary:p33', 'cad6-coronary:p38'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'פרוטוקול (Joint Commission, AHA, ACC)',
        items: [
          { t: '**M** – מורפין (Morphine)', src: ['cad6-coronary:p34'] },
          { t: '**O** – חמצן (Oxygen), 2-4 ליטר/לדקה', src: ['cad6-coronary:p34', 'cad6-coronary:p35'] },
          { t: '**N** – Nitroglycerin', src: ['cad6-coronary:p34'] },
          { t: '**A** – Aspirin (בלעיסה – 600 מ"ג, בקבלת לב"ח ובשחרור)', src: ['cad6-coronary:p34'] },
          { t: 'חוסמי בטא: תוך 24 שעות, וממשיכים לאחר השחרור.', src: ['cad6-coronary:p34'] },
          { t: 'ARBs/ACEI: תוך 24 שעות, ולאחר השחרור אם קיים תפקוד לקוי של החדר השמאלי.', src: ['cad6-coronary:p34'] },
          { t: 'נוגדי קרישה.', src: ['cad6-coronary:p34'] },
          { t: 'התוויה לצנתור או לטיפול טרומבוליטי: צנתור **עד 60 דק׳ מרגע הגעה**; טיפול טרומבוליטי (החלטה) – **עד 30 דק׳ מרגע הגעה**.', src: ['cad6-coronary:p34'] },
          { t: 'אשפוז בטיפול נמרץ לב.', src: ['cad6-coronary:p34'] },
          { t: 'מנוחה במיטה 12-24 שעות.', src: ['cad6-coronary:p34'] },
          { t: 'סטטינים (בשחרור) והפסקת עישון.', src: ['cad6-coronary:p34'] }
        ]
      },
      {
        kind: 'notes',
        title: 'מורפין בטיפול המיידי',
        items: [
          { t: 'מורפין מטפל באי נוחות שלא מגיבה ל-Nitro, ומוריד את צריכת החמצן של שריר הלב.', src: ['cad6-coronary:p36'] },
          { t: 'מורפין עלול להוביל להופעת הקאה, דיכוי נשימתי, ירידה בלחץ דם ובדופק.', src: ['cad6-coronary:p36'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני מינונים של Aspirin: 600 מ"ג (בלעיסה) בטיפול המיידי, ו-75–100 מ"ג ליום לעיכוב טסיות.', src: ['cad6-coronary:p34', 'cad6-coronary:p40'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: חמצן (O) ניתן כשהסטורציה מתחת ל-90.', src: ['cad6-coronary:p34'] },
      { t: 'לזכור: Nitroglycerin לא ניתן כשיש לחץ דם נמוך.', src: ['cad6-coronary:p34', 'cad6-coronary:p47'] },
      { t: 'מורפין ניתן אם הניטרוגליצרין לא עוזר, או כשלא ניתן לתת ניטרוגליצרין.', src: ['cad6-coronary:p34'] },
      { t: 'TPA ניתן בורידי.', src: ['cad6-coronary:p34'] },
      { t: 'לזכור: זמן הצנתור (עד 60 דק׳) וזמן הטרומבוליזה (עד 30 דק׳) נמדדים מרגע ההגעה.', src: ['cad6-coronary:p34'] }
    ],
    related: {
      conditions: ['acs', 'mi', 'stemi', 'nstemi', 'angina-unstable', 'ischemia', 'chest-pain', 'cardiogenic-shock'],
      treatments: ['oxygen-therapy', 'pci', 'thrombolysis', 'cabg', 'nursing-care-acs', 'lifestyle-education-acs', 'revascularization', 'cardiac-rehabilitation'],
      medications: ['morphine', 'nitroglycerin', 'nitrates', 'aspirin', 'analgesics', 'beta-blockers', 'ace-inhibitors', 'anticoagulants', 'statins', 'pde5-inhibitors', 'thrombolytics'],
      tests: ['ecg', 'vital-signs', 'oxygen-supply-demand']
    },
    quiz: [
      {
        q: 'תוך כמה דקות מרגע דיווח המטופל על כאב יש לחבר למוניטור ולבצע אק"ג בטיפול המיידי באירוע כלילי חריף?',
        options: [
          '5 דקות',
          '10 דקות',
          '30 דקות',
          '60 דקות'
        ],
        answer: 1,
        explain: 'בטיפול המיידי באירוע כלילי חריף מחברים את המטופל למוניטור ומבצעים אק"ג תוך 10 דקות מרגע דיווח על כאב.',
        src: ['cad6-coronary:p33']
      },
      {
        q: 'איזו תרופה מייצגת את האות A בפרוטוקול M-O-N-A לטיפול המיידי ב-ACS?',
        options: [
          'Nitroglycerin',
          'Morphine',
          'Aspirin',
          'Oxygen'
        ],
        answer: 2,
        explain: 'A הוא Aspirin. בפרוטוקול ה-M-O-N-A האחרות הן מורפין, חמצן ו-Nitroglycerin.',
        src: ['cad6-coronary:p34']
      },
      {
        q: 'מטופל שקיבל לפני האירוע תרופה לשיפור זקפה (PDE5). כמה זמן אין לתת לו nitrates?',
        options: [
          'עד 2 שעות',
          '24-48 שעות',
          '3-5 ימים',
          'שבוע'
        ],
        answer: 1,
        explain: 'לאחר תרופה לשיפור זקפה (PDE5) אין לתת nitrates במשך 24-48 שעות מהתרופה.',
        src: ['cad6-coronary:p33']
      },
      {
        q: 'בפרוטוקול ACS, עד כמה דקות מרגע ההגעה יש להחליט על טיפול טרומבוליטי?',
        options: [
          '10 דקות',
          '30 דקות',
          '60 דקות',
          '90 דקות'
        ],
        answer: 1,
        explain: 'טיפול טרומבוליטי (החלטה) עד 30 דקות מרגע ההגעה. צנתור עד 60 דקות מרגע ההגעה.',
        src: ['cad6-coronary:p34']
      }
    ]
  },
  {
    id: 'nursing-care-acs',
    nameHe: 'טיפול סיעודי במטופל עם ACS',
    nameEn: 'Nursing care of the patient with ACS',
    aka: ['ACS', 'סיעוד ACS'],
    category: 'nursing',
    summary: 'צעדי הסיעוד למטופל עם ACS: ישיבה גבוהה והפסקת פעילות בזמן כאב, בדיקת סימנים חיוניים ואק"ג, מתן Nitroglycerin וחמצן לפי הצורך, והדרכה למניעת חרדות, לטיפול עצמי ולשינוי אורח חיים.',
    sections: [
      {
        kind: 'nursing-during',
        title: 'צעדי סיעוד בזמן כאב ובמעקב',
        items: [
          { t: 'בזמן כאבים: הפסקת הפעילות והושבת המטופל בישיבה גבוהה.', src: ['cad6-coronary:p47'] },
          { t: 'בדיקה האם קיימים סימנים חדשים.', src: ['cad6-coronary:p47'] },
          { t: 'אומדן ס.ח., כולל אומדן נשימה מלא.', src: ['cad6-coronary:p47'] },
          { t: 'ביצוע אק"ג.', src: ['cad6-coronary:p47'] },
          { t: 'מתן Nitroglycerin.', src: ['cad6-coronary:p47'] },
          { t: 'מתן חמצן בקצב של 2 l/min דרך משקפיים.', src: ['cad6-coronary:p47'] },
          { t: 'הערכת רמת חרדה.', src: ['cad6-coronary:p47'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'הדרכת המטופל',
        items: [
          { t: 'מניעת חרדות והבנת הטיפול.', src: ['cad6-coronary:p47'] },
          { t: 'דיווח מיידי על כאב או על סימנים אחרים.', src: ['cad6-coronary:p47'] },
          { t: 'הרחבת הידע על סיבוכים וטיפול עצמי.', src: ['cad6-coronary:p47'] },
          { t: 'איזון גורמי סיכון ושינויים באורח החיים.', src: ['cad6-coronary:p47'] },
          { t: 'חשיבות המעקב.', src: ['cad6-coronary:p47'] },
          { t: 'פעילות גופנית מבוקרת: המלצה על מאמץ פיזי עם הפסקות למנוחה, טיפול במוזיקה ודימוי מודרך לשחרור חרדות ולחצים.', src: ['cad6-coronary:p47'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הנחיות לפנייה ומטרה',
        items: [
          { t: 'כל כאב שלא מגיב לטיפול המאושר בבית במשך 15 דקות דורש פנייה למיון או לרופא.', src: ['cad6-coronary:p47'] },
          { t: 'מטרה: זיהוי ומתן טיפול מיידי מדויק, ומניעת הופעת תסמונת Angina Pectoris.', src: ['cad6-coronary:p47'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: ישיבה גבוהה מקלה על הנשימה.', src: ['cad6-coronary:p47'] },
      { t: 'חמצן ניתן רק אם יש צורך (מתחת ל-90).', src: ['cad6-coronary:p47', 'cad6-coronary:p33'] }
    ],
    related: {
      conditions: ['acs', 'angina', 'angina-unstable', 'chest-pain', 'mi'],
      treatments: ['acs-immediate-care', 'oxygen-therapy', 'lifestyle-education-acs', 'lifestyle-modification', 'cardiac-rehabilitation', 'thrombolysis'],
      medications: ['nitroglycerin', 'analgesics', 'morphine', 'aspirin', 'nitrates'],
      tests: ['ecg', 'vital-signs']
    },
    quiz: [
      {
        q: 'מה נעשה כשמטופל עם ACS חש כאב בזמן פעילות?',
        options: [
          'להמשיך בפעילות ולנשום עמוק',
          'להפסיק את הפעילות',
          'להגביר את הפעילות הגופנית',
          'לשכב שטוח בלי להזיז את הראש'
        ],
        answer: 1,
        explain: 'בזמן כאבים מפסיקים את הפעילות ומושיבים את המטופל בישיבה גבוהה.',
        src: ['cad6-coronary:p47']
      },
      {
        q: 'כאב שלא מגיב לטיפול המאושר בבית במשך כמה דקות דורש הפנייה למיון או לרופא?',
        options: [
          '5 דקות',
          '15 דקות',
          '30 דקות',
          '60 דקות'
        ],
        answer: 1,
        explain: 'כאב שלא מגיב לטיפול המאושר בבית במשך 15 דקות דורש הפנייה למיון או לרופא.',
        src: ['cad6-coronary:p47']
      },
      {
        q: 'איזה קצב חמצן לדקה מתאים למטופל עם ACS בטיפול הסיעודי?',
        options: [
          '1 ליטר לדקה',
          '2 ליטר לדקה',
          '10 ליטר לדקה',
          '6 ליטר לדקה'
        ],
        answer: 1,
        explain: 'חמצן בקצב של 2 ליטר לדקה דרך צינורית לאף.',
        src: ['cad6-coronary:p47']
      }
    ]
  },
  {
    id: 'pci',
    nameHe: 'צנתור טרנסלומינלי / PCI',
    nameEn: 'Percutaneous coronary intervention (PCI, PTCA + stent)',
    aka: ['PCI', 'PTCA', 'צנתור טרנסלומינלי', 'סטנט'],
    category: 'reperfusion',
    summary: 'PTCA / PCI הוא צנתור טרנסלומינלי לפתיחת היצרות בעורק כלילי: צנתר מחליק דרך החסימה, בלון מתנפח למספר שניות ומתרוקן, ובסופה נשאר סטנט בכלי. המטרה: היצרות של העורק הכלילי עד 20%.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'PTCA / PCI הוא צנתור טרנסלומינלי (percutaneous transluminal coronary angioplasty), שבו משתילים סטנט תוך כדי הצנתור.', src: ['cad6-coronary:p49'] },
          { t: 'אחת משיטות ה-reperfusion, לצד CABG.', src: ['cad6-coronary:p48'] }
        ]
      },
      {
        kind: 'indications',
        title: 'מתי?',
        items: [
          { t: 'צנתור (או טרומבוליזה) לפי פרוטוקול ACS – צנתור עד 60 דק׳ מרגע הגעה.', src: ['cad6-coronary:p34'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'שלבי ההתערבות',
        items: [
          { t: 'צנתר מחליק דרך החסימה (פלאק).', src: ['cad6-coronary:p49'] },
          { t: 'מנפחים בלון למספר שניות ואז מוציאים את האוויר. המטופל עלול להרגיש כאב, ויכולים להופיע שינויים ב-ST.', src: ['cad6-coronary:p49'] },
          { t: 'לפעמים חוזרים מספר פעמים עם בלונים במידות שונות.', src: ['cad6-coronary:p49'] },
          { t: 'מטרה: היצרות של עורק כלילי עד **20%**.', src: ['cad6-coronary:p49'] },
          { t: 'בסיום ההתערבות משאירים סטנט בכלי.', src: ['cad6-coronary:p49'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'אחרי הפרוצדורה',
        items: [
          { t: 'אשפוז של מספר ימים בטיפול נמרץ קרדיאלי.', src: ['cad6-coronary:p49'] },
          { t: 'מקבלים thrombin / IV Heparin GP IIb/IIIa agent / inhibitor.', src: ['cad6-coronary:p49'] },
          { t: 'מעקב אחר סימני דימום.', src: ['cad6-coronary:p49'] },
          { t: 'שאר הטיפול כמו בצנתור.', src: ['cad6-coronary:p49'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוכים בזמן ההתערבות',
        items: [
          { t: 'כיווץ פתאומי של כלי הדם.', src: ['cad6-coronary:p50'] },
          { t: 'קרע בכלי הדם.', src: ['cad6-coronary:p50'] },
          { t: 'Acute MI.', src: ['cad6-coronary:p50'] },
          { t: 'הפרעות קצב (VT) ודום לב.', src: ['cad6-coronary:p50'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוכים לאחר ההתערבות',
        items: [
          { t: 'סגירה פתאומית של כלי הדם.', src: ['cad6-coronary:p50'] },
          { t: 'דימומים.', src: ['cad6-coronary:p50'] },
          { t: 'פגיעה כלייתית.', src: ['cad6-coronary:p50'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני מיקומי זמן ל-GP IIb/IIIa: לפני ביצוע PCI (ב-NSTEMI וב-Unstable Angina), ואחרי ההתערבות.', src: ['cad6-coronary:p42', 'cad6-coronary:p49'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['mi', 'vt', 'cardiac-arrest', 'bleeding-hematoma', 'renal-failure', 'nstemi', 'angina-unstable', 'acs', 'stemi', 'anterior-mi', 'ischemia', 'cad', 'atherosclerosis'],
      treatments: ['revascularization', 'cabg', 'nursing-before-catheterization', 'nursing-after-catheterization', 'acs-immediate-care', 'thrombolysis'],
      medications: ['heparin', 'gp-iib-iiia-inhibitors', 'aspirin', 'thienopyridines', 'clopidogrel', 'iodinated-contrast', 'thrombolytics'],
      tests: ['cardiac-catheterization', 'fluoroscopy', 'ecg', 'left-heart-catheterization']
    },
    quiz: [
      {
        q: 'מהי רמת ההיצרות של העורק הכלילי שאליה שואפים בהתערבות של צנתור טרנסלומינלי (PCI)?',
        options: [
          'עד 20%',
          'עד 60%',
          'סגירה מלאה של העורק',
          'הגדלת לב מיידית'
        ],
        answer: 0,
        explain: 'המטרה בצנתור היא להביא להיצרות של העורק הכלילי עד 20%.',
        src: ['cad6-coronary:p49']
      },
      {
        q: 'מה נשאר בכלי הדם בסוף ההתערבות של צנתור טרנסלומינלי?',
        options: [
          'סטנט',
          'בלון מנופח',
          'צנתר',
          'קרישי דם'
        ],
        answer: 0,
        explain: 'בסוף ההתערבות משאירים סטנט בכלי הדם.',
        src: ['cad6-coronary:p49']
      },
      {
        q: 'איזה מהבאים הוא סיבוך שעלול להופיע במהלך צנתור טרנסלומינלי?',
        options: [
          'פגיעה כלייתית',
          'סגירה פתאומית של כלי דם',
          'קרע בכלי הדם',
          'דימומים'
        ],
        answer: 2,
        explain: 'במהלך ההתערבות עלולים להופיע כיווץ פתאומי של כלי הדם, קרע, Acute MI, הפרעות קצב (VT) ודום לב.',
        src: ['cad6-coronary:p50']
      },
      {
        q: 'איזה מהבאים הוא סיבוך שיש לעקוב אחריו לאחר צנתור טרנסלומינלי?',
        options: [
          'קרע בכלי הדם',
          'דימומים',
          'Acute MI',
          'כיווץ פתאומי של כלי הדם'
        ],
        answer: 1,
        explain: 'סיבוכים לאחר ההתערבות כוללים סגירה פתאומית של כלי דם, דימומים ופגיעה כלייתית, ולכן יש לעקוב אחר סימני דימום.',
        src: ['cad6-coronary:p50', 'cad6-coronary:p49']
      }
    ]
  },
  {
    id: 'nursing-problems-teaching',
    nameHe: 'בעיות סיעודיות ותחומי הדרכה למטופל לבבי',
    nameEn: 'Nursing problems and patient-teaching areas (cardiac patient)',
    aka: ['הדרכה למטופל לבבי', 'בעיות סיעודיות'],
    category: 'nursing',
    summary: 'תחומי ההדרכה והבעיות הסיעודיות של המטופל הלבבי: תרופות, תזונה, מעקב לחץ דם וסוכר, סימני מחלה, פעילות גופנית, שינה ומנוחה, דימוי עצמי, תמיכה במשפחה, יחסי מין והימנעות מלחצים נפשיים.',
    sections: [
      {
        kind: 'teaching',
        title: 'תחומי הדרכה',
        items: [
          { t: '**תרופות** – הדרכה על כל הרשימה.', src: ['hemodynamics-tests:p20'] },
          { t: '**תזונה**', src: ['hemodynamics-tests:p20'] },
          { t: '**מעקב לחץ דם וסוכר**', src: ['hemodynamics-tests:p20'] },
          { t: '**סימנים עיקריים של מחלות**, כמו Nocturia, בצקות, מנגנון ולסלווה (Valsalva).', src: ['hemodynamics-tests:p20'] },
          { t: '**פעילות גופנית**', src: ['hemodynamics-tests:p20'] },
          { t: '**שינה ומנוחה**', src: ['hemodynamics-tests:p20'] },
          { t: '**דימוי עצמי**', src: ['hemodynamics-tests:p20'] },
          { t: '**מקורות תמיכה ושינוי תפקיד במשפחה**', src: ['hemodynamics-tests:p20'] },
          { t: '**יחסי מין**', src: ['hemodynamics-tests:p20'] },
          { t: '**הימנעות מלחצים נפשיים ודיכאון**', src: ['hemodynamics-tests:p20'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['hypertension', 'diabetes', 'edema'],
      treatments: ['lifestyle-modification', 'lifestyle-education-acs', 'cardiac-rehabilitation', 'nursing-after-catheterization'],
      medications: [],
      tests: ['blood-pressure-measurement']
    },
    quiz: [
      {
        q: 'איזה תחום הדרכה למטופל לבבי מתייחס למעקב עצמי אחרי ערכי לחץ דם וסוכר?',
        options: [
          'מעקב לחץ דם וסוכר',
          'תזונה',
          'פעילות גופנית',
          'יחסי מין'
        ],
        answer: 0,
        explain: 'בתחומי ההדרכה למטופל לבבי נכלל מעקב לחץ דם וסוכר.',
        src: ['hemodynamics-tests:p20']
      },
      {
        q: 'איזה תחום הדרכה מתייחס לתמיכה במשפחה?',
        options: [
          'מקורות תמיכה ושינוי תפקיד במשפחה',
          'יחסי מין',
          'פעילות גופנית',
          'תרופות'
        ],
        answer: 0,
        explain: 'מקורות תמיכה ושינוי תפקיד במשפחה הם חלק מתחומי ההדרכה למטופל לבבי.',
        src: ['hemodynamics-tests:p20']
      },
      {
        q: 'באיזה תחום הדרכה למטופל לבבי נכללים סימנים כמו Nocturia, בצקות ומנוף Valsalva?',
        options: [
          'סימנים עיקריים של מחלות',
          'דימוי עצמי',
          'שינה ומנוחה',
          'יחסי מין'
        ],
        answer: 0,
        explain: 'תחום הסימנים העיקריים של מחלות כולל סימנים כמו Nocturia, בצקות ומנוף Valsalva.',
        src: ['hemodynamics-tests:p20']
      }
    ]
  },
  {
    id: 'nursing-before-catheterization',
    nameHe: 'טיפול סיעודי לפני צנתור',
    nameEn: 'Nursing care before cardiac catheterization',
    aka: ['הכנה לצנתור', 'צנתור לב'],
    category: 'nursing',
    summary: 'ההכנה לצנתור לב כוללת אשפוז של 12-24 שעות לפני הפעולה, הדרכה על הפעולה, זיהוי רמת חרדה, הכנה למטופל הרגיש ליוד (סטרואידים ואנטיהיסטמינים), מתן נוזלים, אק"ג ובדיקות דם. ההדרכה המפורטת ניתנת 8-12 שעות לפני הצנתור.',
    sections: [
      {
        kind: 'nursing-before',
        title: 'הכנה לפני הפעולה',
        items: [
          { t: 'המטופל מאושפז 12-24 שעות לפני הפעולה, ומקבל הדרכה עליה.', src: ['hemodynamics-tests:p45'] },
          { t: 'זיהוי רמת חרדה.', src: ['hemodynamics-tests:p45'] },
          { t: '**מטופל הרגיש ליוד** – הכנה באמצעות סטרואידים ואנטיהיסטמינים.', src: ['hemodynamics-tests:p45'] },
          { t: 'מתן נוזלים ואק"ג.', src: ['hemodynamics-tests:p45'] },
          { t: 'בדיקות דם: תפקודי כליות (BUN + Creatinine) ותפקודי קרישה (PTT, PT, INR).', src: ['hemodynamics-tests:p45'] },
          { t: 'בדיקות דם: מספר טסיות, HB, HCT ורמות אלקטרוליטים.', src: ['hemodynamics-tests:p45'] }
        ]
      },
      {
        kind: 'nursing-before',
        title: 'הדרכה 8-12 שעות לפני הצנתור',
        items: [
          { t: 'הבדיקה נמשכת פחות משעתיים.', src: ['hemodynamics-tests:p51'] },
          { t: 'המטופל שוכב על אלונקה.', src: ['hemodynamics-tests:p51'] },
          { t: 'המטופל יקבל טשטוש קל ותרופה להרגעה.', src: ['hemodynamics-tests:p51'] },
          { t: 'אם ירגיש דפיקות לב – לקחת נשימה עמוקה או להשתעל.', src: ['hemodynamics-tests:p51'] },
          { t: 'חומר הניגוד גורם לגל חום בכל הגוף, ויכול לגרום לעליית דופק, אך רק לדקה או שתיים.', src: ['hemodynamics-tests:p51'] },
          { t: 'אם הבדיקה אלקטיבית – המטופל צריך להגיע עם מלווה.', src: ['hemodynamics-tests:p51'] }
        ]
      },
      {
        kind: 'nursing-during',
        title: 'תהליך הצנתור – ניטור והכנות',
        items: [
          { t: 'מספר VL להזלפת תרופות ומעקב ס.ח.', src: ['hemodynamics-tests:p44'] },
          { t: 'חיבור למוניטור ועגלת החייאה.', src: ['hemodynamics-tests:p44'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: הדרכה על הפעולה היא דגש חשוב בהכנה לצנתור.', src: ['hemodynamics-tests:p45'] }
    ],
    related: {
      conditions: [],
      treatments: ['nursing-after-catheterization', 'revascularization', 'pci'],
      medications: ['corticosteroids', 'antihistamines', 'iodinated-contrast', 'sedatives'],
      tests: ['cardiac-catheterization', 'ecg', 'renal-function', 'laboratory-tests', 'inr', 'vital-signs', 'cardiac-monitor', 'left-heart-catheterization', 'right-heart-catheterization']
    },
    quiz: [
      {
        q: 'כמה שעות לפני צנתור לב מאושפז בדרך כלל המטופל?',
        options: [
          '1-2 שעות',
          '12-24 שעות',
          '48-72 שעות',
          'שבוע'
        ],
        answer: 1,
        explain: 'המטופל מאושפז 12-24 שעות לפני הפעולה.',
        src: ['hemodynamics-tests:p45']
      },
      {
        q: 'מה נותנים למטופל שרגיש ליוד לפני הצנתור?',
        options: [
          'סטרואידים ואנטיהיסטמינים',
          'נוגדי קרישה בלבד',
          'אספירין בלבד',
          'משתנים בלבד'
        ],
        answer: 0,
        explain: 'למטופל הרגיש ליוד מכינים מראש בסטרואידים ובאנטיהיסטמינים.',
        src: ['hemodynamics-tests:p45']
      },
      {
        q: 'אילו ערכים נבדקים כחלק מתפקודי הכליות לפני צנתור לב?',
        options: [
          'BUN ו-Creatinine',
          'PTT ו-INR',
          'מספר טסיות',
          'HB ו-HCT'
        ],
        answer: 0,
        explain: 'תפקודי הכליות לפני צנתור כוללים BUN ו-Creatinine.',
        src: ['hemodynamics-tests:p45']
      },
      {
        q: 'כמה שעות לפני הצנתור ניתנת ההדרכה המפורטת למטופל על הבדיקה?',
        options: [
          '1 שעה',
          '8-12 שעות',
          '24-48 שעות',
          '3 ימים'
        ],
        answer: 1,
        explain: 'ההדרכה המפורטת על הצנתור ניתנת 8-12 שעות לפני הבדיקה.',
        src: ['hemodynamics-tests:p51']
      }
    ]
  },
  {
    id: 'nursing-after-catheterization',
    nameHe: 'טיפול סיעודי אחרי צנתור והדרכה לשחרור',
    nameEn: 'Nursing care after cardiac catheterization',
    aka: ['צנתור לב', 'אחרי צנתור'],
    category: 'nursing',
    summary: 'אחרי צנתור: שכיבה במיטה 2-6 שעות ללא כפיפת הרגל, חבישת לחץ ל-24 שעות, מעקב אחר אתר ההחדרה, פולסים, צבע ומילוי קפילרי, ל.ד. ודופק בתדירות קבועה והשוואה בין שתי הגפיים. בשחרור: ללא סאונה או אמבטיה ל-48 שעות, חזרה לעבודה רק באישור רופא ופנייה לרופא בסימנים.',
    sections: [
      {
        kind: 'nursing-after',
        title: 'מיד אחרי הפעולה',
        items: [
          { t: '**שכיבה במיטה 2-6 שעות**, ללא כפיפת הרגל.', src: ['hemodynamics-tests:p46'] },
          { t: 'חבישת לחץ במקום הכנסת הקטטר ל-24 שעות, בשילוב הפעלת לחץ ידני ל-4-15 דקות.', src: ['hemodynamics-tests:p46'] },
          { t: 'קיימים גם סוגרים אחרים, כגון תפרים ופקקים.', src: ['hemodynamics-tests:p46'] },
          { t: 'כיום שכיח יותר להיכנס דרך עורק רדיאלי.', src: ['hemodynamics-tests:p46'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'מעקב אתר ההחדרה והגפיים',
        items: [
          { t: 'הערכת מיקום הכנסת הצנתר: דימום והמטומה.', src: ['hemodynamics-tests:p52'] },
          { t: 'בדיקת דפקים פריפריים, חום, צבע ומילוי קפילרי בגפיים שדרכן הוכנס הצנתר, וכן ל.ד. ודופק.', src: ['hemodynamics-tests:p52'] },
          { t: 'ל.ד. ודופק: בשעה הראשונה – כל 15 דקות; בשעה השנייה – כל 30 דקות; אחר כך כל שעה במשך 4 שעות נוספות.', src: ['hemodynamics-tests:p52'] },
          { t: 'לשאול את המטופל אם יש נימול, כאב או חוסר תחושה בגפה שדרכה נעשה הצנתור.', src: ['hemodynamics-tests:p52'] },
          { t: '**להשוות את התוצאות שהתקבלו בין שתי הגפיים.**', src: ['hemodynamics-tests:p52'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'ניטור, תגובות וכללי פעילות',
        items: [
          { t: 'חיבור למוניטור.', src: ['hemodynamics-tests:p53'] },
          { t: 'תגובה וזו-וגלית (vasovagal): Hypotension, Bradycardia, בחילות.', src: ['hemodynamics-tests:p53'] },
          { t: 'שכיבה של 2-6 שעות; שימוש בסוגרים ומדבקות מיוחדות מקצר אותה עד 2-3 שעות, עד שעוברת השפעת תרופות ההרגעה.', src: ['hemodynamics-tests:p53'] },
          { t: 'המטופל יכול להסתובב במיטה.', src: ['hemodynamics-tests:p53'] },
          { t: 'אם יש כאב – נוגדי כאב.', src: ['hemodynamics-tests:p53'] },
          { t: 'ב-24-48 השעות הראשונות לאחר הצנתור: לא לשכב על הגפה, לא להרים כבדות, לא למתוח אותה, ורצוי גם לא להתכופף.', src: ['hemodynamics-tests:p53'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'מעקב וסיבוכים אפשריים',
        items: [
          { t: 'לבקש מהמטופל להודיע מיד על כאב או אי נוחות בחזה, ועל דימום במקום הכנסת הצנתר.', src: ['hemodynamics-tests:p54'] },
          { t: 'מעקב אחר בדיקות דם של תפקודי כליות, מתן נוזלים ומאזן נוזלים מדויק.', src: ['hemodynamics-tests:p54'] },
          { t: '**הקימה מהמיטה** – לעזור למטופל לקום, בהשגחה. בזמן הקימה יש לשים לב לדימום, לסחרחורת ולירידת לחץ דם תנוחתי.', src: ['hemodynamics-tests:p54'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'הדרכה לשחרור',
        items: [
          { t: 'במשך 48 שעות לא הולכים לסאונה ולא עושים אמבטיות, אלא רק מקלחת.', src: ['hemodynamics-tests:p55'] },
          { t: 'חזרה לעבודה רק באישור רופא.', src: ['hemodynamics-tests:p55'] },
          { t: 'אם יש דימום – ללחוץ על המקום ולהזמין אמבולנס.', src: ['hemodynamics-tests:p55'] },
          { t: 'פנייה לרופא אם יש עליית חום, בצקות, סימנים כחולים חדשים או כאב במקום הכנסת הצנתר.', src: ['hemodynamics-tests:p55'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: המטופל צריך להיות מחובר למוניטור 24-48 שעות.', src: ['hemodynamics-tests:p53'] }
    ],
    related: {
      conditions: ['bleeding-hematoma', 'orthostatic-hypotension', 'vasovagal-reaction', 'edema', 'renal-failure'],
      treatments: ['nursing-before-catheterization', 'pci', 'nursing-problems-teaching', 'revascularization'],
      medications: ['analgesics', 'sedatives', 'iodinated-contrast'],
      tests: ['cardiac-catheterization', 'left-heart-catheterization', 'right-heart-catheterization', 'cardiac-monitor', 'renal-function', 'vital-signs', 'blood-pressure-measurement', 'laboratory-tests']
    },
    quiz: [
      {
        q: 'כמה שעות שכיבה במיטה נדרשות בדרך כלל אחרי צנתור לב?',
        options: [
          '1 שעה',
          '2-6 שעות',
          '12 שעות',
          '24-48 שעות'
        ],
        answer: 1,
        explain: 'לאחר צנתור נדרשת שכיבה במיטה של 2-6 שעות.',
        src: ['hemodynamics-tests:p46']
      },
      {
        q: 'כמה זמן נשמרת חבישת לחץ במקום הכנסת הקטטר אחרי צנתור?',
        options: [
          'שעה',
          '4 שעות',
          '24 שעות',
          'שבוע'
        ],
        answer: 2,
        explain: 'חבישת לחץ במקום הכנסת הקטטר נשמרת 24 שעות, בשילוב לחץ ידני של 4-15 דקות.',
        src: ['hemodynamics-tests:p46']
      },
      {
        q: 'אחרי צנתור, מה חשוב לעשות כדי להעריך את הגפה שדרכה הוכנס הצנתר?',
        options: [
          'להשוות את התוצאות בין שתי הגפיים',
          'למדוד משקל לפני ואחרי',
          'לבדוק רמת סוכר שעה לשעה',
          'לבדוק גודל הלב בצילום'
        ],
        answer: 0,
        explain: 'חשוב להשוות את תוצאות הבדיקה בין שתי הגפיים, כולל דפקים פריפריים, חום, צבע ומילוי קפילרי.',
        src: ['hemodynamics-tests:p52']
      },
      {
        q: 'כמה זמן לאחר צנתור לב יש להימנע מסאונה ומאמבטיות ולהסתפק במקלחת?',
        options: [
          '24 שעות',
          '48 שעות',
          '1 שבוע',
          '2 שבועות'
        ],
        answer: 1,
        explain: 'במשך 48 שעות לאחר צנתור לא הולכים לסאונה ולא עושים אמבטיות, ומסתפקים במקלחת.',
        src: ['hemodynamics-tests:p55']
      }
    ]
  },
  {
    id: 'lifestyle-education-acs',
    nameHe: 'הדרכה לאורח חיים ופעילות לאחר ACS / MI',
    nameEn: 'Lifestyle and activity teaching after ACS / MI',
    aka: ['ACS', 'MI', 'אחרי אוטם'],
    category: 'nursing',
    summary: 'הדרכת המטופל לאחר ACS / MI: הימנעות ממאמץ שמעורר כאב, עייפות או קוצר נשימה; הימנעות מחום, קור או רוח קיצונית; ירידה במשקל, הפסקת עישון, תזונה בריאה במנות קטנות; מעקב לחץ דם וסוכר; פעילות גופנית הדרגתית והימנעות מ-NSAIDs.',
    sections: [
      {
        kind: 'teaching',
        title: 'אורח חיים',
        items: [
          { t: 'למנוע מאמץ פיזי שיגרום לכאבים בחזה, עייפות יתר או קוצר נשימה.', src: ['cad6-coronary:p53'] },
          { t: 'להימנע מהליכה בסביבה חמה או קרה מדי, ומרוח בפנים.', src: ['cad6-coronary:p53'] },
          { t: 'אם יש עודף משקל – לרדת במשקל.', src: ['cad6-coronary:p53'] },
          { t: 'הפסקת עישון.', src: ['cad6-coronary:p53'] },
          { t: 'לאכול אוכל בריא, במנות קטנות ולאט.', src: ['cad6-coronary:p53'] },
          { t: 'להתמיד בקבלת הטיפול התרופתי.', src: ['cad6-coronary:p53'] },
          { t: 'מעקב לחץ דם (ל.ד.) וסוכר בדם.', src: ['cad6-coronary:p53'] },
          { t: 'ללמוד טכניקות המקלות על סטרס.', src: ['cad6-coronary:p53'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'פעילות גופנית והליכה יומית',
        items: [
          { t: 'פעילות פיזית והליכה יומית: מעלים בהדרגה את משך הזמן, ואחר כך את האינטנסיביות.', src: ['cad6-coronary:p54'] },
          { t: 'לאמוד את קצב הלב בזמן הפעילות.', src: ['cad6-coronary:p54'] },
          { t: 'לא לבצע פעילות מיד אחרי אוכל.', src: ['cad6-coronary:p54'] },
          { t: 'לשלב פעילות עם מנוחה.', src: ['cad6-coronary:p54'] },
          { t: 'לפנות לרופא אם מופיעים קוצר נשימה, איבוד הכרה, בצקות, הפרעות קצב מהירות או איטיות.', src: ['cad6-coronary:p54'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'הדרכה על תזונה, פעילות מינית וטיפול תרופתי',
        items: [
          { t: 'הדרכה על תזונה.', src: ['cad6-coronary:p54'] },
          { t: 'פעילות מינית – אפשר לחדש כשניתן ללכת למרחק של קילומטר לפחות, או לעלות 2 קומות ללא מנוחה.', src: ['cad6-coronary:p54'] },
          { t: 'טיפול תרופתי: רצוי להימנע מלקיחת NSAIDs, שמעלים את הסיכון ל-MI, ל-stroke ולאי ספיקת לב.', src: ['cad6-coronary:p54'] },
          { t: 'בהדרכה על הטיפול התרופתי נכללת גם לקיחת Nitro.', src: ['cad6-coronary:p54'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'פעילות שבועית מומלצת (לכל מטופל)',
        items: [
          { t: '**150 דקות** בשבוע של תרגילים בעוצמה בינונית.', src: ['cad6-coronary:p55'] },
          { t: '**75 דקות** בשבוע של תרגילים מואצים.', src: ['cad6-coronary:p55'] },
          { t: 'פעמיים בשבוע תרגילי חיזוק.', src: ['cad6-coronary:p55'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני ערכים לעליית קומות בפעילות המינית: 2 קומות ו-3 קומות.', src: ['cad6-coronary:p54'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: 150 דקות הפעילות בשבוע הן המינימום.', src: ['cad6-coronary:p54'] },
      { t: 'לזכור: הליכה היא דוגמה לפעילות בעוצמה בינונית.', src: ['cad6-coronary:p55'] }
    ],
    related: {
      conditions: ['mi', 'acs', 'edema', 'palpitations', 'dyslipidemia', 'diabetes', 'hypertension', 'smoking', 'cad'],
      treatments: ['cardiac-rehabilitation', 'lifestyle-modification', 'nursing-care-acs', 'acs-immediate-care', 'nursing-problems-teaching'],
      medications: ['nsaids', 'nitroglycerin', 'aspirin', 'statins'],
      tests: ['blood-pressure-measurement']
    },
    quiz: [
      {
        q: 'כמה דקות תרגילים בעוצמה בינונית מומלצות בשבוע לאחר ACS / MI?',
        options: [
          '75 דקות',
          '150 דקות',
          'פעמיים בשבוע',
          'שעה ביום'
        ],
        answer: 1,
        explain: 'מומלצות 150 דקות בשבוע של תרגילים בעוצמה בינונית. 75 דקות הן של תרגילים מואצים, ופעמיים בשבוע מתבצעים תרגילי חיזוק.',
        src: ['cad6-coronary:p55']
      },
      {
        q: 'איזו קבוצת תרופות יש להימנע ממנה לאחר ACS / MI בשל סיכון ל-MI, stroke ואי ספיקת לב?',
        options: [
          'חוסמי בטא',
          'NSAIDs',
          'סטטינים',
          'נוגדי קרישה'
        ],
        answer: 1,
        explain: 'רצוי להימנע מ-NSAIDs, שמעלים את הסיכון ל-MI, stroke ואי ספיקת לב.',
        src: ['cad6-coronary:p54']
      },
      {
        q: 'מתי אפשר לחדש פעילות מינית לאחר ACS / MI?',
        options: [
          'כשניתן ללכת קילומטר לפחות ולעלות קומות ללא מנוחה',
          'מיד לאחר השחרור',
          'רק לאחר שנה',
          'אף פעם לאחר ACS'
        ],
        answer: 0,
        explain: 'אפשר לחדש פעילות מינית כשניתן ללכת קילומטר לפחות ולעלות קומות ללא מנוחה.',
        src: ['cad6-coronary:p54']
      },
      {
        q: 'מתי יש לפנות לרופא לאחר ACS / MI?',
        options: [
          'כשיש עייפות קלה בלבד',
          'אחרי כל ארוחה',
          'כשיש קוצר נשימה, איבוד הכרה או בצקות',
          'כשיש שיעול קל בלבד'
        ],
        answer: 2,
        explain: 'יש לפנות לרופא כשיש קוצר נשימה, איבוד הכרה, בצקות, או הפרעות קצב מהירות או איטיות.',
        src: ['cad6-coronary:p54']
      }
    ]
  }
);
