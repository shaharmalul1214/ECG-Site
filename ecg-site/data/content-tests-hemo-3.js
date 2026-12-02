window.CONTENT = window.CONTENT || {};
(CONTENT.tests = CONTENT.tests || []).push(
  {
    id: 'cardiac-output',
    nameHe: 'תפוקת לב (CO)',
    nameEn: 'Cardiac output (CO)',
    aka: ['CO', 'Cardiac Output', 'תפוקה'],
    category: 'hemodynamics',
    summary: 'Cardiac Output (CO) הוא כמות הדם שכל חדר פולט בליטרים לדקה. הערך התקין הוא 2.8–4.2 ליטר לדקה לכל מטר מרובע של הגוף.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: '**Cardiac Output (CO)** – כמות הדם הנפלטת על ידי כל חדר בליטרים לדקה.', src: ['hemodynamics-tests:p14'] }
        ]
      },
      {
        kind: 'normal-values',
        title: 'ערך תקין',
        items: [
          { t: '2.8–4.2 ליטר לדקה לכל מטר מרובע של הגוף.', src: ['hemodynamics-tests:p14'] }
        ]
      },
      {
        kind: 'findings',
        title: 'גורמים וממצאים הקשורים ל-CO',
        items: [
          { t: 'עם התקדמות הגיל יורד ה-CO, לצד ירידה בדופק ובכוח ההתכווצות ופגיעה בסגירת המסתמים.', src: ['hemodynamics-tests:p17'] },
          { t: 'עייפות יכולה להיות סימפטום לירידה ב-CO.', src: ['hemodynamics-tests:p19'] },
          { t: 'בהפרעת קצב מהירה (Tachyarrhythmia) נפגעת תפוקת הלב (SV נמוך).', src: ['ecg2-atrial:p4'] },
          { t: 'בהפרעת קצב איטית (Bradyarrhythmia) ה-SV עולה, עם או בלי פגיעה בתפוקת הלב.', src: ['ecg2-atrial:p4'] },
          { t: 'בפרפור עליות (AF) נאבד נפח של Atrial Kick, שכולל 25%–30% מה-Cardiac Output.', src: ['ecg2-atrial:p35'] }
        ]
      },
      {
        kind: 'notes',
        title: 'מעקב סיעודי',
        items: [
          { t: 'בטיפול סיעודי במטופל עם הפרעות קצב כוללים מעקב CO, מעקב סימנים חיוניים (ס.ח.) ומעקב סימנים כמו כאב, סחרחורת והתעלפות.', src: ['ecg3-ventricular:p29'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['afib', 'tachyarrhythmia', 'bradycardia', 'heart-failure'],
      treatments: [],
      medications: [],
      tests: ['stroke-volume', 'ejection-fraction', 'preload', 'afterload', 'atrial-kick', 'age-related-cv-changes', 'vital-signs', 'hemodynamic-monitoring', 'cvp']
    },
    quiz: [
      {
        q: 'מהו הטווח התקין של תפוקת הלב (CO)?',
        options: [
          '55–65% מנפח הדם בסוף דיאסטולה',
          '2–6 ס"מ מים',
          '2.8–4.2 ליטר לדקה לכל מטר מרובע של הגוף',
          '60–70 מ"מ כספית (MAP)'
        ],
        answer: 2,
        explain: 'CO נמדד בליטרים לדקה, והטווח התקין שלו הוא 2.8–4.2 לכל מטר מרובע של הגוף. האפשרויות האחרות הן ערכים של EF, CVP ו-MAP.',
        src: ['hemodynamics-tests:p14', 'hemodynamics-tests:p4', 'hemodynamics-tests:p58']
      },
      {
        q: 'בפרפור עליות, כמה אחוזים מתפוקת הלב נאבדים עם ה-Atrial Kick?',
        options: [
          'כ-5%–10%',
          '50%–60%',
          '70%–80%',
          '25%–30%'
        ],
        answer: 3,
        explain: 'בפרפור עליות נאבד נפח של Atrial Kick, שכולל 25%-30% מה-Cardiac Output.',
        src: ['ecg2-atrial:p35']
      },
      {
        q: 'עייפות אצל מטופל עשויה להצביע על איזה שינוי?',
        options: [
          'עלייה בתפוקת הלב (CO)',
          'ירידה בתפוקת הלב (CO)',
          'SV עולה בכל הפרעות הקצב',
          'SV נשאר ללא שינוי בכל מצב'
        ],
        answer: 1,
        explain: 'עייפות יכולה להיות סימפטום של ירידה בתפוקת הלב (CO).',
        src: ['hemodynamics-tests:p19']
      }
    ]
  },
  {
    id: 'stroke-volume',
    nameHe: 'נפח פעימה (SV)',
    nameEn: 'Stroke volume (SV)',
    aka: ['SV', 'Stroke Volume'],
    category: 'hemodynamics',
    summary: 'Stroke Volume (SV) הוא כמות הדם שנפלטת מכל חדר בכל פעימה. ה-SV יורד בהפרעת קצב מהירה ועולה בהפרעת קצב איטית.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: '**Stroke Volume (SV)** – כמות הדם הנפלטת מכל חדר בכל פעימה.', src: ['hemodynamics-tests:p14'] }
        ]
      },
      {
        kind: 'findings',
        title: 'השפעת קצב הלב על SV',
        items: [
          { t: 'בהפרעת קצב מהירה (Tachyarrhythmia) יש פגיעה בתפוקת הלב, וה-SV נמוך.', src: ['ecg2-atrial:p4'] },
          { t: 'בהפרעת קצב איטית (Bradyarrhythmia) ה-SV עולה, עם או בלי פגיעה בתפוקת הלב.', src: ['ecg2-atrial:p4'] },
          { t: 'בפרפור עליות (AF) התגובה החדרית המהירה גורמת לירידה בזמן מילוי החדר וב-Stroke Volume.', src: ['ecg2-atrial:p35'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['tachyarrhythmia', 'bradycardia', 'afib'],
      treatments: [],
      medications: [],
      tests: ['cardiac-output', 'ejection-fraction', 'atrial-kick', 'preload', 'afterload']
    },
    quiz: [
      {
        q: 'מה קורה ל-SV בהפרעת קצב איטית (Bradyarrhythmia)?',
        options: [
          'SV יורד תמיד',
          'SV נמדד בליטרים לדקה',
          'SV עולה, עם או בלי פגיעה בתפוקת הלב',
          'SV נשאר ללא שינוי'
        ],
        answer: 2,
        explain: 'בהפרעת קצב איטית ה-SV עולה, עם או בלי פגיעה בתפוקת הלב. ליטרים לדקה מתארים את CO, לא את SV.',
        src: ['ecg2-atrial:p4', 'hemodynamics-tests:p14']
      },
      {
        q: 'מה גורם לירידה ב-Stroke Volume בפרפור עליות (AF)?',
        options: [
          'הפעלת המערכת הפאראסימפתטית בלבד',
          'התגובה החדרית המהירה, שמקצרת את זמן מילוי החדר',
          'הגדלה של העליות בלי שינוי בקצב',
          'עלייה בשבר הפליטה מעל 55%'
        ],
        answer: 1,
        explain: 'בפרפור עליות התגובה החדרית המהירה מקצרת את זמן מילוי החדר, ולכן יורד ה-Stroke Volume.',
        src: ['ecg2-atrial:p35']
      }
    ]
  },
  {
    id: 'ejection-fraction',
    nameHe: 'שבר פליטה (EF)',
    nameEn: 'Ejection fraction (EF)',
    aka: ['EF', 'Ejection Fraction', 'שיעור הדם'],
    category: 'hemodynamics',
    summary: 'Ejection Fraction (EF) הוא אחוז מנפח הדם שבסוף דיאסטולה נפלט מהחדר בכל פעימה. הטווח התקין הוא 55–65%. בהפרעות קצב חדריות (VT) מוצג טיפול שונה לפי ערך ה-EF.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: '**Ejection Fraction (EF)** – אחוז מנפח הדם שבסוף דיאסטולה הנפלט מן החדר בכל פעימה.', src: ['hemodynamics-tests:p14'] },
          { t: 'Ejection fraction מכונה גם "שיעור הדם".', src: ['hemodynamics-tests:p15'] }
        ]
      },
      {
        kind: 'normal-values',
        title: 'ערך תקין',
        items: [
          { t: 'טווח תקין: 55–65%.', src: ['hemodynamics-tests:p14'] }
        ]
      },
      {
        kind: 'purpose',
        title: 'איפה נמדד?',
        items: [
          { t: 'מדידת EF נעשית באקו לב דרך החזה (TTE).', src: ['hemodynamics-tests:p28'] },
          { t: 'MUGA – המטרה: פעילות חדרים, תנועת קיר הלב ו-EF.', src: ['hemodynamics-tests:p35'] }
        ]
      },
      {
        kind: 'findings',
        title: 'EF נמוך והקשר להפרעות קצב',
        items: [
          { t: 'EF נמוך מופיע ברשימת הגורמים ל-VT, לצד PVC, תרופות אנטיאריתמיות, אנטי פסיכוטיות, MI רחב, הפרעות באלקטרוליטים ו-QT ארוך.', src: ['ecg3-ventricular:p14'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שימוש קליני לפי EF',
        items: [
          { t: 'EF מעל 35% – טיפול ב-Amiodarone (Procor).', src: ['ecg3-ventricular:p18'] },
          { t: 'EF מתחת ל-35% – ICD.', src: ['ecg3-ventricular:p18'] },
          { t: 'ICD למטופלים לאחר MI המלווה בירידה ב-EF ל-35% או פחות.', src: ['ecg4-pacemakers-blocks:p30'] },
          { t: 'שימי לב: בחומר מופיע ICD עבור EF "מתחת ל-35%", ובמקום אחר ICD עבור EF של "35% או פחות". הגבול המדויק של 35% אינו מנוסח באותו אופן.', src: ['ecg3-ventricular:p18', 'ecg4-pacemakers-blocks:p30'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'EF מראה כמה אחוזים מהנפח נפלטים בסיסטולה וכמה נשארים.', src: ['hemodynamics-tests:p14'] }
    ],
    related: {
      conditions: ['vt', 'cardiomyopathy', 'heart-failure', 'mi'],
      treatments: ['icd'],
      medications: ['amiodarone', 'radioisotopes'],
      tests: ['tte', 'muga', 'cardiac-output', 'stroke-volume', 'radionuclide-imaging', 'pet', 'left-heart-catheterization', 'preload', 'afterload']
    },
    quiz: [
      {
        q: 'מהו שבר פליטה (EF)?',
        options: [
          'כמות הדם הנפלטת מכל חדר בליטרים לדקה',
          'כמות הדם הנפלטת מכל חדר בכל פעימה',
          '% מנפח הדם בסוף דיאסטולה הנפלט מהחדר בכל פעימה',
          'ההפרש בין הערך הסיסטולי לדיאסטולי'
        ],
        answer: 2,
        explain: 'EF הוא אחוז מנפח הדם בסוף הדיאסטולה שנפלט מהחדר בכל פעימה. כמות הדם בליטרים לדקה היא CO, כמות בכל פעימה היא SV, וההפרש בין הערך הסיסטולי לדיאסטולי הוא Pulse Pressure.',
        src: ['hemodynamics-tests:p14']
      },
      {
        q: 'מהו הטווח התקין של EF?',
        options: [
          '2.8–4.2 ליטר לדקה',
          '55–65%',
          '2–6 ס"מ מים',
          '35% או פחות'
        ],
        answer: 1,
        explain: 'הטווח התקין של EF הוא 55–65%. 35% הוא הגבול לטיפול ב-VT, ו-2–6 ס"מ מים הוא הטווח של CVP.',
        src: ['hemodynamics-tests:p14', 'ecg3-ventricular:p18', 'hemodynamics-tests:p58']
      },
      {
        q: 'מה הטיפול בחולה עם VT כאשר ה-EF נמוך מ-35%?',
        options: [
          'Amiodarone (Procor)',
          'Cardioversion',
          'ICD',
          'חבטת בית חזה'
        ],
        answer: 2,
        explain: 'בחולה עם VT ו-EF מתחת ל-35% הטיפול הוא ICD. כאשר EF מעל 35% הטיפול הוא Amiodarone (Procor).',
        src: ['ecg3-ventricular:p18']
      }
    ]
  },
  {
    id: 'baroreceptor-reflex',
    nameHe: 'מנגנון הברורספטורים (פיצוי ללחץ דם)',
    nameEn: 'Baroreceptor reflex (compensation for BP changes)',
    aka: ['Baroreceptors', 'ברורספטורים', 'ברורצפטורים', 'מנגנון פיצוי'],
    category: 'hemodynamics',
    summary: 'מנגנון פיצוי לשינויים בלחץ הדם. עליית לחץ דם מפעילה תגובה פאראסימפתטית, וירידת לחץ דם מפעילה תגובה סימפתטית. עם הגיל רגישות הברורספטורים יורדת.',
    sections: [
      {
        kind: 'findings',
        title: 'איך פועל המנגנון?',
        items: [
          { t: '**עליית לחץ דם** → עלייה בהפרשת חומרים (NP; בחומר הקורס מצוין לצד זה גם ANP, ולא ברור אם זה אותו חומר) → העברת מסר ל-CNS → הפעלה פאראסימפתטית.', src: ['hemodynamics-tests:p16'] },
          { t: '**ירידת לחץ דם** → ירידה בהפרשת חומרים → העברת מסר ל-CNS → הפעלה סימפתטית.', src: ['hemodynamics-tests:p16'] },
          { t: 'ירידת לחץ דם מפעילה גם ADH ו-RAAS.', src: ['hemodynamics-tests:p16'] }
        ]
      },
      {
        kind: 'findings',
        title: 'השפעת הגיל',
        items: [
          { t: 'עם התקדמות הגיל יורדת רגישות הברורספטורים, וגם תפקוד ההיפותלמוס יורד.', src: ['hemodynamics-tests:p17'] },
          { t: 'עם התקדמות הגיל נפגעת יעילות מנגנוני הפיצוי.', src: ['hemodynamics-tests:p17'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'Orthostatic Hypotension – שינוי לחץ הדם בשכיבה ובעמידה: סיסטולי "מתחת ל-20 מ"מ כספית", דיאסטולי "מתחת ל-10 מ"מ כספית".', src: ['hemodynamics-tests:p16'] }
    ],
    related: {
      conditions: ['orthostatic-hypotension', 'hypotension', 'hypovolemia', 'hypertension'],
      treatments: [],
      medications: [],
      tests: ['pulse-pressure', 'map', 'age-related-cv-changes', 'chronotropic-effect', 'preload']
    },
    quiz: [
      {
        q: 'מה קורה כאשר ל.ד. עולה והברורספטורים מופעלים?',
        options: [
          'הפעלה סימפתטית',
          'לא מופעלת תגובה כלל',
          'הפעלה פאראסימפתטית',
          'ירידה בהפרשת חומרים (NP)'
        ],
        answer: 2,
        explain: 'עליית ל.ד. מביאה לעלייה בהפרשת חומרים (NP), להעברת מסר ל-CNS ולהפעלה פאראסימפתטית.',
        src: ['hemodynamics-tests:p16']
      },
      {
        q: 'מה קורה כאשר ל.ד. יורד והברורספטורים מופעלים?',
        options: [
          'עלייה בהפרשת חומרים (NP)',
          'הפעלה פאראסימפתטית בלבד',
          'לא מופעלת תגובה כלל',
          'הפעלה סימפתטית'
        ],
        answer: 3,
        explain: 'ירידת ל.ד. מביאה לירידה בהפרשת חומרים (NP), להעברת מסר ל-CNS ולהפעלה סימפתטית.',
        src: ['hemodynamics-tests:p16']
      },
      {
        q: 'מה קורה לרגישות הברורספטורים עם הגיל?',
        options: [
          'עולה',
          'יורדת',
          'נשארת ללא שינוי',
          'נעלמת לחלוטין'
        ],
        answer: 1,
        explain: 'עם התקדמות הגיל יורדת הרגישות של הברורספטורים, ופוגעת ביעילות מנגנוני הפיצוי.',
        src: ['hemodynamics-tests:p17']
      }
    ]
  },
  {
    id: 'pulse-pressure',
    nameHe: 'לחץ דופק (Pulse pressure)',
    nameEn: 'Pulse pressure',
    aka: ['Pulse Pressure', 'לחץ הדופק', 'הפרש לחץ דם'],
    category: 'hemodynamics',
    summary: 'Pulse pressure הוא ההפרש בין לחץ הדם הסיסטולי לדיאסטולי. הוא יורד בהיפוולמיה, בהלם ובבעיות במסתם המיטרלי, ועולה בזקנה, ב-HTN, ב-aortic regurgitation וב-bradycardia.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: '**Pulse Pressure** – הפרש בין לחץ הדם הסיסטולי לדיאסטולי.', src: ['hemodynamics-tests:p16'] }
        ]
      },
      {
        kind: 'findings',
        title: 'ירידה ב-Pulse Pressure',
        items: [
          { t: 'Hypovolemia (היפוולמיה) ו-Shock (הלם).', src: ['hemodynamics-tests:p16', 'hemodynamics-tests:p58'] },
          { t: 'בעיות המסתם המיטרלי.', src: ['hemodynamics-tests:p16'] }
        ]
      },
      {
        kind: 'findings',
        title: 'עלייה ב-Pulse Pressure',
        items: [
          { t: 'זקנה, HTN, aortic regurgitation ו-bradycardia.', src: ['hemodynamics-tests:p16'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['hypovolemia', 'shock', 'valvular-disease', 'hypertension', 'bradycardia', 'orthostatic-hypotension', 'hypertensive-crisis', 'hypotension', 'cardiac-tamponade'],
      treatments: [],
      medications: [],
      tests: ['map', 'baroreceptor-reflex', 'age-related-cv-changes', 'blood-pressure-measurement']
    },
    quiz: [
      {
        q: 'מהו Pulse Pressure?',
        options: [
          'MAP (הממוצע בעורקים)',
          'כמות הדם הנפלטת מכל חדר בכל פעימה',
          'הפרש בין הערך הסיסטולי לדיאסטולי',
          'הערך של הווריד המרכזי (CVP)'
        ],
        answer: 2,
        explain: 'Pulse Pressure הוא ההפרש בין הערך הסיסטולי לדיאסטולי. MAP הוא הממוצע בעורקים, CVP הוא הערך של הווריד המרכזי, ו-SV הוא כמות הדם הנפלטת מכל חדר בכל פעימה.',
        src: ['hemodynamics-tests:p16', 'hemodynamics-tests:p4', 'hemodynamics-tests:p58']
      },
      {
        q: 'איזה מצב מגביר את Pulse Pressure?',
        options: [
          'Aortic regurgitation',
          'Hypovolemia',
          'Shock',
          'בעיות המסתם המיטרלי'
        ],
        answer: 0,
        explain: 'Pulse Pressure עולה ב-Aortic regurgitation, וכן בזקנה, ב-HTN וב-Bradycardia. Hypovolemia, Shock ובעיות המסתם המיטרלי מורידים אותו.',
        src: ['hemodynamics-tests:p16']
      },
      {
        q: 'איזה מצב מוריד את Pulse Pressure?',
        options: [
          'HTN',
          'Bradycardia',
          'זקנה',
          'Shock'
        ],
        answer: 3,
        explain: 'Pulse Pressure יורד ב-Hypovolemia, ב-Shock ובבעיות המסתם המיטרלי. זקנה, HTN ו-Bradycardia מעלים אותו.',
        src: ['hemodynamics-tests:p16']
      }
    ]
  },
  {
    id: 'hemodynamic-monitoring',
    nameHe: 'ניטור המודינמי',
    nameEn: 'Hemodynamic monitoring',
    aka: ['Hemodynamic Monitoring', 'ניטור המודינמיקה'],
    category: 'hemodynamics',
    summary: 'Hemodynamic monitoring הוא שיטות לניטור פרמטרים המודינמיים, בדרך כלל למטופלים במצב קריטי. השיטות הן CVP, לחץ העורק הריאתי ולחץ דם תוך-עורקי, והסיבוכים כוללים Pneumothorax, זיהום ותסחיפי אוויר.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Hemodynamic Monitoring – שיטות אבחון, בדרך כלל למטופלים במצב קריטי.', src: ['hemodynamics-tests:p57'] }
        ]
      },
      {
        kind: 'findings',
        title: 'שיטות הניטור',
        items: [
          { t: '**CVP** (Central Vein Pressure) – לחץ ורידי מרכזי.', src: ['hemodynamics-tests:p57', 'hemodynamics-tests:p58'] },
          { t: 'Pulmonary Artery Pressure – לחץ בעורק הריאתי.', src: ['hemodynamics-tests:p57'] },
          { t: 'Intra-arterial BP Monitoring – ניטור לחץ דם תוך-עורקי.', src: ['hemodynamics-tests:p57'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוכים',
        items: [
          { t: 'סיבוכים: Pneumothorax, זיהום (72-96 שעות) ותסחיפי אוויר (air embolism).', src: ['hemodynamics-tests:p57'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'הקשר ל-CVP: מטופלים קשים, הלם והיפוולמיה.', src: ['hemodynamics-tests:p58'] }
    ],
    related: {
      conditions: ['shock', 'hypovolemia', 'pneumothorax'],
      treatments: [],
      medications: [],
      tests: ['cvp', 'right-heart-catheterization', 'left-heart-catheterization', 'cardiac-output', 'preload']
    },
    quiz: [
      {
        q: 'למי בד"כ מיועד ניטור המודינמי?',
        options: [
          'למטופלים לאחר צנתור בלבד',
          'למטופלים שעושים בדיקת מאמץ',
          'למטופלים במצב קריטי',
          'למטופלים שמקבלים תרופות להרגעה בלבד'
        ],
        answer: 2,
        explain: 'ניטור המודינמי בד"כ נעשה למטופלים במצב קריטי.',
        src: ['hemodynamics-tests:p57']
      },
      {
        q: 'איזה מהבאים הוא סיבוך של ניטור המודינמי?',
        options: [
          'Pulmonary Artery Pressure',
          'Pneumothorax',
          'Intra-arterial BP Monitoring',
          'CVP'
        ],
        answer: 1,
        explain: 'סיבוכים של ניטור המודינמי הם pneumothorax, זיהום (72-96 שעות) ותסחיפי אוויר. Pulmonary Artery Pressure, Intra-arterial BP Monitoring ו-CVP הן שיטות ניטור.',
        src: ['hemodynamics-tests:p57']
      },
      {
        q: 'לאחר כמה שעות מתרחש זיהום כסיבוך של ניטור המודינמי?',
        options: [
          '24–48 שעות',
          '15 דקות',
          '72–96 שעות',
          '2–6 ס"מ מים'
        ],
        answer: 2,
        explain: 'זיהום הוא סיבוך של ניטור המודינמי, ומתרחש בדרך כלל לאחר 72-96 שעות.',
        src: ['hemodynamics-tests:p57']
      }
    ]
  },
  {
    id: 'cvp',
    nameHe: 'לחץ ורידי מרכזי (CVP)',
    nameEn: 'Central venous pressure (CVP)',
    aka: ['CVP', 'Central Vein Pressure', 'Central venous pressure', 'לחץ וריד מרכזי'],
    category: 'hemodynamics',
    summary: 'CVP (Central Vein Pressure) הוא לחץ ורידי מרכזי, שנותן מידע על מילוי החדר הימני. הטווח התקין הוא 2–6 ס"מ מים; מעל 6 מציין עליית Preload, ומתחת ל-2 מציין ירידה ב-Preload.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: '**CVP** – לחץ בוורידי. בסוף הדיאסטולה העלייה הימנית והחדר הימני שווים בלחץ, לכן CVP נותן מידע על מילוי החדר הימני.', src: ['hemodynamics-tests:p58'] }
        ]
      },
      {
        kind: 'normal-values',
        title: 'ערך תקין',
        items: [
          { t: 'תקין: 2–6 ס"מ מים.', src: ['hemodynamics-tests:p58'] }
        ]
      },
      {
        kind: 'findings',
        title: 'סטייה מהטווח',
        items: [
          { t: 'מעל 6 ס"מ מים: עליית Preload עקב Hypervolemia ואי ספיקת לב ימנית.', src: ['hemodynamics-tests:p58'] },
          { t: 'מתחת ל-2 ס"מ מים: ירידת Preload עקב Hypovolemia.', src: ['hemodynamics-tests:p58'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'אתר הכנסה',
        items: [
          { t: 'אתר שכיח להכנסה: Subclavian Vein.', src: ['hemodynamics-tests:p58'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'הקשר ל-CVP: מטופלים קשים, הלם והיפוולמיה.', src: ['hemodynamics-tests:p58'] }
    ],
    related: {
      conditions: ['hypovolemia', 'heart-failure', 'shock', 'pneumothorax'],
      treatments: [],
      medications: [],
      tests: ['hemodynamic-monitoring', 'preload', 'cardiac-output', 'right-heart-catheterization', 'bnp', 'normal-chamber-pressures']
    },
    quiz: [
      {
        q: 'מהו הטווח התקין של CVP?',
        options: [
          '55–65%',
          '2–6 ס"מ מים',
          '60–70 מ"מ כספית',
          '2.8–4.2 ליטר לדקה לכל מטר מרובע'
        ],
        answer: 1,
        explain: 'CVP התקין הוא 2–6 ס"מ מים. 55–65% הוא EF, 2.8–4.2 הוא CO, ו-60–70 הוא טווח MAP.',
        src: ['hemodynamics-tests:p58', 'hemodynamics-tests:p14', 'hemodynamics-tests:p4']
      },
      {
        q: 'מה קורה ל-Preload כאשר CVP גבוה מ-6?',
        options: [
          'נשאר ללא שינוי',
          'עולה עקב Hypervolemia או אי ספיקת לב ימנית',
          'יורד עקב Hypovolemia',
          'עולה עקב Hypovolemia'
        ],
        answer: 1,
        explain: 'CVP מעל 6 מציין עליית Preload עקב Hypervolemia או אי ספיקת לב ימנית. מתחת ל-2 יש ירידת Preload עקב Hypovolemia.',
        src: ['hemodynamics-tests:p58']
      },
      {
        q: 'CVP נותן מידע על מילוי איזה חדר?',
        options: [
          'החדר השמאלי',
          'העלייה השמאלית',
          'החדר הימני',
          'הוורידים הריאתיים'
        ],
        answer: 2,
        explain: 'CVP נותן מידע על מילוי החדר הימני, כי העלייה הימנית והחדר הימני שווים בסוף דיאסטולה. אתר ההכנסה השכיח הוא Subclavian Vein.',
        src: ['hemodynamics-tests:p58']
      }
    ]
  }
);
