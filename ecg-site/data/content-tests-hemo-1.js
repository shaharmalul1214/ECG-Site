window.CONTENT = window.CONTENT || {};
(CONTENT.tests = CONTENT.tests || []).push(
  {
    id: 'oxygen-supply-demand',
    nameHe: 'איזון אספקת חמצן וצריכתו בשריר הלב',
    nameEn: 'Myocardial oxygen supply vs demand',
    aka: ['איסכמיה'],
    category: 'hemodynamics',
    summary: 'שריר הלב צריך לאזן בין אספקת החמצן אליו לבין צריכתו. כשהאספקה נמוכה מהדרישה של הגוף נוצרת איסכמיה. ניטרטים וחוסמי בטא משפיעים על הצריכה, ומתן חמצן משפיע על האספקה.',
    sections: [
      {
        kind: 'definition',
        title: 'הגדרות',
        items: [
          { t: 'איזון בין צריכת חמצן ע"י שריר הלב לבין אספקתו הוא המטרה.', src: ['cad6-coronary:p39'] },
          { t: 'איסכמיה – חוסר הספקת חמצן לרקמות פחות מדרישות בגוף.', src: ['cad6-coronary:p5'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'איך הטיפול משפיע על האיזון',
        items: [
          { t: 'ניטרטים (Nitrates) מורידים את ה-preload, ולכן מורידים את תצרוכת החמצן של שריר הלב.', src: ['cad6-coronary:p37'] },
          { t: 'ניטרטים מרחיבים את הורידים, ובמינון גבוה גם את העורקים; ירידת ה-Afterload מורידה את תצרוכת החמצן.', src: ['cad6-coronary:p37'] },
          { t: 'ניטרטים מונעים התכווצות של העורקים (Spasm).', src: ['cad6-coronary:p37'] },
          { t: 'חוסמי בטא (Beta-blockers) מדכאים את פעילות המערכת הסימפתטית, ולכן יורדים הדופק, מהירות ההעברה ב-AVN, ל.ד. וכוח כיווץ שריר הלב.', src: ['cad6-coronary:p39'] },
          { t: 'בהקשר של איזון צריכת החמצן ואספקתו, חוסמי בטא מעכבים את תחילת הכאבים בזמן פעילות פיזית.', src: ['cad6-coronary:p39'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול בחמצן',
        items: [
          { t: 'מטרת מתן החמצן: להגדיל את כמות החמצן שמגיעה לשריר הלב.', src: ['cad6-coronary:p35'] },
          { t: 'מתן החמצן: 2-4 ליטר/לדקה.', src: ['cad6-coronary:p35'] },
          { t: 'אם למטופל אין hypoxemia, רצוי לא לתת חמצן, כי הדבר מעלה את ה-afterload ומוריד את הספקת הדם ללב.', src: ['cad6-coronary:p35'] },
          { t: 'מעקב אחר יעילות הטיפול: קצב נשימות, צבע עור וריריות, SPO2.', src: ['cad6-coronary:p35'] },
          { t: 'בטיפול המיידי ב-ACS שומרים על סטורציה מעל 90%, ולכן נותנים חמצן כשהסטורציה מתחת ל-90.', src: ['cad6-coronary:p33'] },
          { t: 'בטיפול הסיעודי במטופל עם ACS: חמצן 2 l/min דרך משקפיים.', src: ['cad6-coronary:p47'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר מופיעים שני תיאורים של החסימה: "50% חסימה...." ו"חסימה מלאה וכמעט מלאה".', src: ['cad6-coronary:p5'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: אין לתת ניטרטים כאשר ל.ד. נמוך.', src: ['cad6-coronary:p37'] }
    ],
    related: {
      conditions: ['ischemia', 'cad', 'angina', 'mi', 'acs'],
      treatments: ['oxygen-therapy', 'acs-immediate-care'],
      medications: ['nitrates', 'nitroglycerin', 'beta-blockers'],
      tests: ['preload', 'afterload', 'cardiac-cycle']
    },
    quiz: [
      {
        q: 'מהי איסכמיה (Ischemia)?',
        options: [
          'פגיעה בלתי הפיכה בתאים של רקמות עקב איסכמיה ממושכת',
          'שם כללי למחלת לב איסכמית',
          'חוסר הספקת חמצן לרקמות פחות מדרישות הגוף',
          'הספקת חמצן לרקמות גבוהה מדרישות הגוף'
        ],
        answer: 2,
        explain: 'איסכמיה היא חוסר הספקת חמצן לרקמות פחות מדרישות הגוף. פגיעה בלתי הפיכה היא Infarction, ו-CAD הוא השם הכללי למחלת הלב האיסכמית.',
        src: ['cad6-coronary:p5']
      },
      {
        q: 'מדוע ניטרטים מורידים את תצרוכת החמצן של שריר הלב?',
        options: [
          'כי הם מעלים את ה-preload',
          'כי הם מורידים את ה-preload',
          'כי הם מעלים את ה-afterload',
          'כי הם מורידים את הדופק בלבד'
        ],
        answer: 1,
        explain: 'ניטרטים מורידים את ה-preload, ולכן מורידים את תצרוכת החמצן של שריר הלב.',
        src: ['cad6-coronary:p37']
      },
      {
        q: 'מה רצוי לעשות אם למטופל אין hypoxemia?',
        options: [
          'לתת חמצן 2-4 ליטר/לדקה בכל מקרה',
          'לא לתת חמצן, כי זה מעלה afterload ומוריד הספקת דם ללב',
          'לתת חמצן 100%',
          'לתת nitrates ללא הגבלה'
        ],
        answer: 1,
        explain: 'אם אין hypoxemia רצוי לא לתת חמצן, כי הדבר מעלה afterload ומוריד הספקת דם ללב.',
        src: ['cad6-coronary:p35']
      }
    ]
  },
  {
    id: 'blood-pressure-measurement',
    nameHe: 'מדידת לחץ דם',
    nameEn: 'Blood pressure measurement',
    aka: ['ל.ד.', 'לחץ דם'],
    category: 'hemodynamics',
    summary: 'יתר לחץ דם הוא לחץ גבוה מתמיד על דפנות כלי הדם. הוא נקבע לפי מספר מדידות, ולצורך מעקב אחר טיפול יש למדוד בתנאים זהים. בקורס מוצגים טווחי סיווג ללחץ הדם, אך הגבולות בין חלק מהקטגוריות אינם מוגדרים במלואם.',
    sections: [
      {
        kind: 'definition',
        title: 'הגדרה',
        items: [
          { t: 'יתר לחץ דם – לחץ גבוה מתמיד על דפנות כלי הדם.', src: ['cad6-coronary:p17'] }
        ]
      },
      {
        kind: 'types',
        title: 'סוגי יתר לחץ דם',
        items: [
          { t: 'סוגי יתר לחץ דם: ראשוני, משני, White coat Hypertension (פחד מרופאים) ו-Malignant.', src: ['cad6-coronary:p17'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'קביעת האבחנה ומעקב',
        items: [
          { t: 'קביעת האבחנה: ל.ד. גבוה בשלוש מדידות אקראיות בהפרש של שבוע.', src: ['cad6-coronary:p17'] },
          { t: 'כדי להעריך יעילות טיפול, יש למדוד ל.ד. באותה שעה, באותה תנוחה ובאותו מצב גופני.', src: ['cad6-coronary:p17'] }
        ]
      },
      {
        kind: 'normal-values',
        title: 'טווחי ערכים (ל.ד.)',
        items: [
          { t: 'ל.ד. תקין הוא עד 120/80.', src: ['cad6-coronary:p17'] },
          { t: 'High Normal – פחות מ-130-80.', src: ['cad6-coronary:p17'] },
          { t: 'High BP stage 1 – פחות מ-140-90.', src: ['cad6-coronary:p17'] },
          { t: 'High BP stage 2 – יותר מ-140-90.', src: ['cad6-coronary:p17'] },
          { t: 'Hypertensive crisis – מעל 180/120.', src: ['cad6-coronary:p17'] },
          { t: 'שימי לב: הערך 140-90 מופיע גם ב-High BP stage 1 וגם ב-High BP stage 2, ולכן הגבולות בין הקטגוריות אינם מוגדרים במלואם בחומר.', src: ['cad6-coronary:p17'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['hypertension', 'hypertensive-crisis', 'cad', 'metabolic-syndrome', 'hypotension'],
      treatments: ['nursing-problems-teaching', 'nursing-after-catheterization', 'lifestyle-education-acs', 'lifestyle-modification'],
      medications: [],
      tests: ['vital-signs', 'map', 'fasting-glucose', 'pulse-pressure']
    },
    quiz: [
      {
        q: 'כמה מדידות נדרשות לאבחנת Hypertension, ובאיזה מרווח?',
        options: [
          'מדידה אחת במרפאה',
          'שתי מדידות באותו יום',
          'שלוש מדידות אקראיות בהפרש של שבוע',
          'חמש מדידות בהפרש של יום'
        ],
        answer: 2,
        explain: 'Hypertension נקבע כאשר ל.ד. גבוה בשלוש מדידות אקראיות בהפרש של שבוע.',
        src: ['cad6-coronary:p17']
      },
      {
        q: 'מהו ל.ד. תקין?',
        options: [
          'עד 140/90',
          'עד 120/80',
          'עד 130/80',
          'עד 180/120'
        ],
        answer: 1,
        explain: 'ל.ד. תקין הוא עד 120/80. הערכים 130-80 ו-140-90 מתארים טווחים של High Normal ו-High BP, ומעל 180/120 מוגדר Hypertensive crisis.',
        src: ['cad6-coronary:p17']
      },
      {
        q: 'באילו תנאים יש למדוד ל.ד. כדי להעריך את יעילות הטיפול?',
        options: [
          'בשעה שונה בכל יום, כדי לקבל תמונה רחבה',
          'רק בשכיבה',
          'רק מיד אחרי מאמץ גופני',
          'באותה שעה, באותה תנוחה ובאותו מצב גופני'
        ],
        answer: 3,
        explain: 'כדי להעריך יעילות טיפול יש למדוד באותה שעה, באותה תנוחה ובאותו מצב גופני.',
        src: ['cad6-coronary:p17']
      }
    ]
  },
  {
    id: 'atrial-kick',
    nameHe: 'דחיפת העליות (Atrial kick)',
    nameEn: 'Atrial kick and cardiac output',
    aka: ['Atrial kick', 'פוש כוח'],
    category: 'hemodynamics',
    summary: 'Atrial kick הוא "פוש כוח" בסוף התכווצות העליות, שממלא את החדרים בסוף הדיאסטולה החדרית. הוא כולל 25%-30% מה-Cardiac Output, ובפרפור עליות הוא נאבד.',
    sections: [
      {
        kind: 'mechanism',
        title: 'מהו?',
        items: [
          { t: 'Atrial kick – "פוש כוח" בסוף התכווצות העליות, שממלא את החדרים בסוף הדיאסטולה החדרית.', src: ['hemodynamics-tests:p62'] }
        ]
      },
      {
        kind: 'complications',
        title: 'השפעה בפרפור עליות',
        items: [
          { t: 'בפרפור עליות אין סינכרוניזציה (תיאום) בין התכווצות העליות להתכווצות החדרים.', src: ['ecg2-atrial:p35'] },
          { t: 'נאבד נפח של Atrial Kick, שכולל 25%-30% מה-Cardiac Output.', src: ['ecg2-atrial:p35'] },
          { t: 'התגובה החדרית המהירה גורמת לירידה בזמן מילוי החדר וב-Stroke Volume.', src: ['ecg2-atrial:p35'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['afib', 'paf', 'caf', 'raf', 'aflutter'],
      treatments: [],
      medications: [],
      tests: ['cardiac-output', 'stroke-volume', 'cardiac-cycle']
    },
    quiz: [
      {
        q: 'איזה חלק מתפוקת הלב (Cardiac Output) מהווה ה-Atrial Kick?',
        options: [
          '5%-10%',
          '25%-30%',
          '50%-60%',
          '80%-90%'
        ],
        answer: 1,
        explain: 'ה-Atrial Kick כולל 25%-30% מה-Cardiac Output. בפרפור עליות נאבד נפח זה.',
        src: ['ecg2-atrial:p35']
      },
      {
        q: 'מה גורם לאובדן ה-Atrial Kick בפרפור עליות?',
        options: [
          'הארכת הדיאסטולה',
          'הרחבה של דופן החדר השמאלי',
          'הפסקת פעילות הצומת הסינוסי',
          'אין סינכרוניזציה בין התכווצות העליות להתכווצות החדרים'
        ],
        answer: 3,
        explain: 'בפרפור עליות אין סינכרוניזציה (תיאום) בין התכווצות העליות להתכווצות החדרים, ולכן נאבד ה-Atrial Kick.',
        src: ['ecg2-atrial:p35']
      }
    ]
  },
  {
    id: 'vital-signs',
    nameHe: 'מעקב סימנים חיוניים (ס.ח.)',
    nameEn: 'Vital signs monitoring',
    aka: ['ס.ח.', 'סימנים חיוניים'],
    category: 'hemodynamics',
    summary: 'מעקב ס.ח. (סימנים חיוניים) רלוונטי בהפרעות קצב, אחרי VF ואחרי קרדיוברסיה, ובטיפול המיידי והסיעודי במטופל עם ACS.',
    sections: [
      {
        kind: 'definition',
        title: 'מה כולל האומדן',
        items: [
          { t: 'האומדן כולל סימנים חיוניים נוספים (דופק, לחץ דם, נשימה, ולפי הצורך מדידת חום), עור, הכרה והחזר קפילרי.', src: ['cad6-coronary:p8'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'מעקב סיעודי בהפרעות קצב',
        items: [
          { t: 'בדיקה כל 4 שעות כוללת אומדני בצקות, החזר קפילרי, כל הסימנים החיוניים, עור וחיבור למוניטור.', src: ['ecg2-atrial:p4'] },
          { t: 'בנוסף: מעקב אחר בדיקות דם (אנזימים ואלקטרוליטים) ותמיכה למשפחה.', src: ['ecg2-atrial:p4'] },
          { t: 'מעקב אחר Cardiac Output (CO), סימנים חיוניים, וסימנים כמו כאב, סחרחורת והתעלפות.', src: ['ecg3-ventricular:p29'] },
          { t: 'במטופל עם מכשיר קוצב, סימנים חיוניים הם חלק מהאומדן הסיעודי.', src: ['ecg4-pacemakers-blocks:p32'] }
        ]
      },
      {
        kind: 'nursing-during',
        title: 'טיפול מיידי וסיעודי ב-ACS',
        items: [
          { t: 'מעקב צמוד אחר ס.ח. ומנוחה.', src: ['cad6-coronary:p33'] },
          { t: 'חוזרים על הטיפול התרופתי המיועד לכך, ומודדים ס.ח. כל 5 דקות.', src: ['cad6-coronary:p33'] },
          { t: 'מדווחים לרופא על כל שינוי לרעה ב-ס.ח. של המטופל.', src: ['cad6-coronary:p33'] },
          { t: 'אומדן ס.ח. כולל אומדן נשימה מלא.', src: ['cad6-coronary:p47'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'אחרי טיפולים',
        items: [
          { t: 'אחרי קרדיוברסיה (Cardioversion) מודדים ס.ח., גם אחרי הפעולה.', src: ['ecg3-ventricular:p33'] },
          { t: 'אחרי VF (טיפול ב-ICU): מעקב חום הגוף, אומדן מע\' עצבים, ס.ח., סוכר, ת.קרישה, אלקטרוליטים וחיבור למוניטור.', src: ['ecg3-ventricular:p24'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: הבדיקה כל 4 שעות היא התערבות אחות.', src: ['ecg2-atrial:p4'] }
    ],
    related: {
      conditions: ['acs', 'vf', 'afib', 'hypotension'],
      treatments: ['cardioversion', 'icu-care-after-vf', 'nursing-care-acs', 'nursing-care-arrhythmia', 'pacemaker-assessment', 'acs-immediate-care', 'nursing-before-catheterization', 'nursing-after-catheterization', 'oxygen-therapy', 'therapeutic-hypothermia'],
      medications: ['catecholamines'],
      tests: ['cardiac-monitor', 'ecg', 'blood-pressure-measurement', 'map', 'cardiac-output']
    },
    quiz: [
      {
        q: 'מה נמדד במעקב סיעודי אחרי קרדיוברסיה (Cardioversion)?',
        options: [
          'מעקב חום הגוף, אומדן מע\' עצבים וסוכר (כמו אחרי VF)',
          'אומדן כאב בלבד, ללא סימנים חיוניים',
          'ס.ח. (גם אחרי הפעולה)',
          'מעקב אחר בדיקות דם לאנזימים ואלקטרוליטים'
        ],
        answer: 2,
        explain: 'אחרי קרדיוברסיה מודדים ס.ח., גם אחרי הפעולה עצמה. מעקב חום הגוף ואומדן מערכת העצבים והסוכר מתייחסים לטיפול אחרי VF.',
        src: ['ecg3-ventricular:p33']
      },
      {
        q: 'כל כמה דקות מודדים ס.ח. במהלך חזרה על טיפול תרופתי בטיפול המיידי ב-ACS?',
        options: [
          'כל 5 דקות',
          'כל 4 שעות',
          'כל 10 דקות',
          'כל 12-14 שעות'
        ],
        answer: 0,
        explain: 'בטיפול המיידי ב-ACS, בזמן חזרה על טיפול תרופתי, מודדים ס.ח. כל 5 דקות.',
        src: ['cad6-coronary:p33']
      },
      {
        q: 'במעקב סיעודי בהפרעות קצב, באיזה מרווח מבוצעת בדיקה הכוללת את כל הסימנים החיוניים?',
        options: [
          'כל 24 שעות',
          'כל 10 דקות',
          'כל 5 דקות',
          'כל 4 שעות'
        ],
        answer: 3,
        explain: 'במעקב סיעודי בהפרעות קצב בודקים כל 4 שעות, כולל כל הסימנים החיוניים, אומדני בצקות והחזר קפילרי.',
        src: ['ecg2-atrial:p4']
      }
    ]
  },
  {
    id: 'heart-valves',
    nameHe: 'מסתמי הלב',
    nameEn: 'Heart valves (AV and semilunar)',
    aka: ['מסתמים', 'AV', 'Semilunar'],
    category: 'hemodynamics',
    summary: 'הלב מכיל ארבעה מסתמים: מסתמי ה-AV (Tricuspid ו-Mitral) המפרידים בין העליות לחדרים, ומסתמי היציאה מחדרי הלב (Pulmonic ו-Aortic), הנקראים Semilunar. מסתמי ה-AV נסגרים כשהלחץ בחדר עולה על הלחץ בעלייה, ומסתמי ה-Semilunar נשארים סגורים בדיאסטולה החדרית.',
    sections: [
      {
        kind: 'definition',
        title: 'סוגי המסתמים',
        items: [
          { t: 'מסתמי AV (Atrioventricular) נמצאים בין העליות לחדרים: Tricuspid valve ו-Mitral valve.', src: ['hemodynamics-tests:p7', 'hemodynamics-tests:p5'] },
          { t: 'מסתמי Semilunar נמצאים בין החדרים לעורקים: Pulmonic valve ו-Aortic valve, המסתמים ביציאה מחדרי הלב.', src: ['hemodynamics-tests:p8', 'hemodynamics-tests:p5', 'hemodynamics-tests:p6'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'סגירת המסתמים בזמן הסיסטולה והדיאסטולה',
        items: [
          { t: 'בזמן הסיסטולה החדרית, chordae tendineae ו-papillary muscles עוזרים למסתמי ה-AV להישאר סגורים.', src: ['hemodynamics-tests:p7'] },
          { t: 'כשהלחץ בחדר עולה על הלחץ בעלייה, נוצר הפרש לחצים והמסתם נסגר.', src: ['hemodynamics-tests:p7'] },
          { t: 'בזמן הדיאסטולה החדרית מסתמי ה-Semilunar נשארים סגורים, כי הלחץ בעורקים גבוה מהלחץ בחדרים.', src: ['hemodynamics-tests:p8'] },
          { t: 'בדיאסטולה החדרית יורד הלחץ בחדרים (הרפיה).', src: ['hemodynamics-tests:p8'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['valvular-disease'],
      treatments: [],
      medications: [],
      tests: ['cardiac-cycle', 'normal-chamber-pressures']
    },
    quiz: [
      {
        q: 'אילו מבנים עוזרים למסתמי ה-AV להישאר סגורים בזמן הסיסטולה החדרית?',
        options: [
          'צומת הסינוס (SA)',
          'Bundle of His ו-Purkinje fibers',
          'chordae tendineae ו-papillary muscles',
          'Tricuspid ו-Mitral'
        ],
        answer: 2,
        explain: 'chordae tendineae ו-papillary muscles עוזרים למסתמי ה-AV להישאר סגורים בזמן הסיסטולה החדרית.',
        src: ['hemodynamics-tests:p7']
      },
      {
        q: 'מדוע מסתמי ה-Semilunar נשארים סגורים בזמן הדיאסטולה החדרית?',
        options: [
          'Pressure בחדרים גבוה מה-Pressure בעורקים',
          'chordae tendineae מושכים את המסתם',
          'שריר הלב מתכווץ',
          'Pressure בעורקים גבוה מה-Pressure בחדרים'
        ],
        answer: 3,
        explain: 'בדיאסטולה ה-Pressure בעורקים גבוה מה-Pressure בחדרים, ולכן מסתמי ה-Semilunar נשארים סגורים.',
        src: ['hemodynamics-tests:p8']
      },
      {
        q: 'איזה זוג מסתמים נמצא ביציאה מחדרי הלב?',
        options: [
          'Pulmonic ו-Aortic',
          'Tricuspid ו-Mitral',
          'Mitral ו-Aortic',
          'Tricuspid ו-Pulmonic'
        ],
        answer: 0,
        explain: 'מסתמי היציאה מחדרי הלב (Semilunar) הם Pulmonic ו-Aortic. מסתמי ה-AV (Tricuspid ו-Mitral) נמצאים בין העליות לחדרים.',
        src: ['hemodynamics-tests:p5-p6']
      }
    ]
  },
  {
    id: 'cardiac-cycle',
    nameHe: 'מחזור הלב – סיסטולה ודיאסטולה',
    nameEn: 'Cardiac cycle (systole and diastole)',
    aka: ['סיסטולה', 'דיאסטולה', 'Systole', 'Diastole'],
    category: 'hemodynamics',
    summary: 'מחזור הלב מחולק לסיסטולה (כיווץ החדרים) ולדיאסטולה (הרפיית החדרים). קצב הלב משנה את אורך הדיאסטולה ואת הספקת הדם לשריר הלב.',
    sections: [
      {
        kind: 'definition',
        title: 'סיסטולה ודיאסטולה',
        items: [
          { t: 'Systole – כיווץ החדרים.', src: ['hemodynamics-tests:p4'] },
          { t: 'Diastole – הרפיית החדרים.', src: ['hemodynamics-tests:p4'] },
          { t: 'הרפיה – ירידת לחץ בחדרים (דיאסטולה חדרית).', src: ['hemodynamics-tests:p8'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'מה קורה בכל שלב',
        items: [
          { t: 'גירוי חשמלי של שריר הלב גורם להתכווצות המכאנית של החדר (סיסטולה).', src: ['hemodynamics-tests:p64'] },
          { t: 'בסיסטולה החדרית מסתמי ה-AV סגורים; בדיאסטולה החדרית מסתמי ה-Semilunar סגורים.', src: ['hemodynamics-tests:p7-p8'] },
          { t: 'Atrial kick – בסוף הדיאסטולה החדרית, "פוש כוח" של העליות שממלא את החדרים.', src: ['hemodynamics-tests:p62'] }
        ]
      },
      {
        kind: 'complications',
        title: 'השפעת קצב הלב על הדיאסטולה',
        items: [
          { t: 'בהפרעת קצב מהירה (Tachyarrhythmia) הדיאסטולה קצרה, ולכן נפגעת הספקת הדם לשריר הלב ותפוקת הלב (SV נמוך).', src: ['ecg2-atrial:p4'] },
          { t: 'בהפרעת קצב איטית (Bradyarrhythmia) הדיאסטולה ארוכה, ויש סחרחורות ו-SV עולה, עם או בלי פגיעה בתפוקת הלב.', src: ['ecg2-atrial:p4'] }
        ]
      },
      {
        kind: 'notes',
        title: 'מושגים קשורים (Preload ו-Afterload)',
        items: [
          { t: 'Preload – כוח המתיחה הפסיבי של שריר חדרי הלב בסוף הדיאסטולה, הנגרם מכמות הדם שבחדר באותה נקודת זמן.', src: ['hemodynamics-tests:p13'] },
          { t: 'Afterload – ההתנגדות שכנגדה עובד הלב כדי להוציא דם מהלב אל הגוף.', src: ['hemodynamics-tests:p13'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['tachyarrhythmia', 'bradycardia'],
      treatments: [],
      medications: [],
      tests: ['heart-valves', 'atrial-kick', 'preload', 'afterload', 'oxygen-supply-demand', 'normal-chamber-pressures']
    },
    quiz: [
      {
        q: 'מה קורה בדיאסטולה החדרית?',
        options: [
          'כיווץ החדרים',
          'פליטת הדם מהחדרים לגוף',
          'סגירת מסתמי ה-AV',
          'הרפיה של החדרים'
        ],
        answer: 3,
        explain: 'Diastole הוא הרפיית החדרים, ו-Systole הוא כיווץ החדרים.',
        src: ['hemodynamics-tests:p4']
      },
      {
        q: 'מה הסיבה לפגיעה בהספקת הדם לשריר הלב בהפרעת קצב מהירה (Tachyarrhythmia)?',
        options: [
          'דיאסטולה ארוכה',
          'דיאסטולה קצרה',
          'סיסטולה ארוכה',
          'תפוקת לב גבוהה (SV גבוה)'
        ],
        answer: 1,
        explain: 'בהפרעת קצב מהירה הדיאסטולה מתקצרת, ולכן נפגעת הספקת הדם לשריר הלב.',
        src: ['ecg2-atrial:p4']
      }
    ]
  },
  {
    id: 'map',
    nameHe: 'לחץ דם ממוצע (MAP)',
    nameEn: 'Mean arterial pressure (MAP)',
    aka: ['MAP', 'Mean Arterial Pressure'],
    category: 'hemodynamics',
    summary: 'MAP הוא לחץ הדם הממוצע בעורקים, והוא מחושב לפי הנוסחה (2xDBP+SBP)/3. הוא מייצג הספקת דם לאיברים חשובים – מוח וכליות, וטווחו הוא 60-70 mmHg.',
    sections: [
      {
        kind: 'definition',
        title: 'נוסחה',
        items: [
          { t: 'MAP (Mean Arterial Pressure) = (2xDBP+SBP)/3', src: ['hemodynamics-tests:p4'] }
        ]
      },
      {
        kind: 'normal-values',
        title: 'טווח',
        items: [
          { t: '60-70 mmHg', src: ['hemodynamics-tests:p4'] }
        ]
      },
      {
        kind: 'purpose',
        title: 'משמעות',
        items: [
          { t: 'MAP מייצג הספקת דם לאיברים חשובים – מוח וכליות.', src: ['hemodynamics-tests:p4'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: [],
      treatments: [],
      medications: [],
      tests: ['blood-pressure-measurement', 'vital-signs', 'normal-chamber-pressures', 'baroreceptor-reflex', 'pulse-pressure']
    },
    quiz: [
      {
        q: 'מהי הנוסחה ל-MAP?',
        options: [
          '(2xSBP+DBP)/3',
          '(SBP+DBP)/2',
          'SBP-DBP',
          '(2xDBP+SBP)/3'
        ],
        answer: 3,
        explain: 'MAP (Mean Arterial Pressure) = (2xDBP+SBP)/3.',
        src: ['hemodynamics-tests:p4']
      },
      {
        q: 'מה הטווח של MAP?',
        options: [
          '90-120 mmHg',
          '60-70 mmHg',
          '110-130 mmHg',
          '120/80 mmHg'
        ],
        answer: 1,
        explain: 'טווח MAP הוא 60-70 mmHg.',
        src: ['hemodynamics-tests:p4']
      },
      {
        q: 'אילו איברים מקבלים הספקת דם שה-MAP מייצג?',
        options: [
          'ריאות וכבד',
          'עור ושרירי שלד',
          'מוח וכליות',
          'ורידי הרגליים'
        ],
        answer: 2,
        explain: 'MAP מייצג הספקת דם לאיברים חשובים – מוח וכליות.',
        src: ['hemodynamics-tests:p4']
      }
    ]
  },
  {
    id: 'normal-chamber-pressures',
    nameHe: 'לחצים תקינים בחדרי הלב ובכלי הדם הגדולים',
    nameEn: 'Normal pressures in heart chambers and great vessels',
    category: 'hemodynamics',
    summary: 'מוצגים טווחי הלחצים התקינים בחדרי הלב, בפרוזדורים ובכלי הדם הגדולים.',
    sections: [
      {
        kind: 'normal-values',
        title: 'טווחים תקינים לפי מיקום',
        items: [
          { t: 'Superior vena cava – 8–10', src: ['hemodynamics-tests:p5'] },
          { t: 'Right atrium – 0–8', src: ['hemodynamics-tests:p5'] },
          { t: 'Right ventricle – 15–25 / 0–8', src: ['hemodynamics-tests:p5'] },
          { t: 'Pulmonary artery – 15–25 / 8–15', src: ['hemodynamics-tests:p5'] },
          { t: 'Left atrium – 4–12', src: ['hemodynamics-tests:p5'] },
          { t: 'Left ventricle – 110–130 / 4–12', src: ['hemodynamics-tests:p5'] },
          { t: 'Aorta – 110–130 / 70–90', src: ['hemodynamics-tests:p5'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר מופיעה התשובה "Pulmonary artery" לשאלה מאיזה כלי דם הלב השמאלי מקבל דם עורקי, ואילו לצד Left atrium מופיע Pulmonary veins.', src: ['hemodynamics-tests:p4', 'hemodynamics-tests:p5'] }
        ]
      }
    ],
    related: {
      conditions: [],
      treatments: [],
      medications: [],
      tests: ['right-heart-catheterization', 'left-heart-catheterization', 'cvp', 'heart-valves', 'cardiac-cycle', 'map']
    },
    quiz: [
      {
        q: 'מה טווח הערכים התקינים בחדר השמאלי (Left ventricle)?',
        options: [
          '15–25 / 0–8',
          '0–8',
          '110–130 / 4–12',
          '70–90'
        ],
        answer: 2,
        explain: 'בחדר השמאלי הטווח התקין הוא 110–130 / 4–12.',
        src: ['hemodynamics-tests:p5']
      },
      {
        q: 'מה טווח הערכים התקינים בעורק הריאתי (Pulmonary artery)?',
        options: [
          '110–130 / 70–90',
          '15–25 / 8–15',
          '4–12',
          '8–10'
        ],
        answer: 1,
        explain: 'בעורק הריאתי הטווח התקין הוא 15–25 / 8–15.',
        src: ['hemodynamics-tests:p5']
      },
      {
        q: 'מה טווח הערכים התקינים בפרוזדור הימני (Right atrium)?',
        options: [
          '4–12',
          '8–10',
          '15–25',
          '0–8'
        ],
        answer: 3,
        explain: 'בפרוזדור הימני הטווח הוא 0–8. הטווח 4–12 שייך לפרוזדור השמאלי, ו-8–10 ל-Superior vena cava.',
        src: ['hemodynamics-tests:p5']
      }
    ]
  }
);
