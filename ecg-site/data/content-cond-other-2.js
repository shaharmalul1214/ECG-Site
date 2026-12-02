window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'hypovolemia',
    nameHe: 'היפוולמיה',
    nameEn: 'Hypovolemia',
    aka: ['Hypovolemia'],
    category: 'other',
    summary: 'היפוולמיה (Hypovolemia) היא גורם לירידה בלחץ הדופק (Pulse Pressure) ולירידה ב-Preload (CVP מתחת ל-2 ס"מ מים). היא נמנית גם בין הגורמים לטכיקרדיה ולאסיסטולה.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'היפוולמיה (Hypovolemia) נלמדת בהקשר של Preload ושל לחץ דופק ירוד.', src: ['hemodynamics-tests:p16', 'hemodynamics-tests:p58'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'השפעה על המדדים ההמודינמיים',
        items: [
          { t: 'לחץ דופק ירוד (Pulse Pressure) הוא הפרש בין לחץ הדם הסיסטולי לדיאסטולי. היפוולמיה היא אחד הגורמים לירידה בלחץ הדופק.', src: ['hemodynamics-tests:p16'] },
          { t: 'CVP מתחת ל-2 ס"מ מים מעיד על ירידת Preload עקב Hypovolemia. CVP תקין הוא 2-6 ס"מ מים.', src: ['hemodynamics-tests:p58'] }
        ]
      },
      {
        kind: 'causes',
        title: 'גורמים לטכיקרדיה ולאסיסטולה',
        items: [
          { t: 'היפוולמיה נמנית בין הגורמים לטכיקרדיה בקבוצת "סטרס גופני או מנטלי", לצד היפרוולמיה, שוק ואי-ספיקת לב.', src: ['ecg2-atrial:p6-p7'] },
          { t: 'Hypovolemia נמנית גם בין הגורמים לאסיסטולה (Asystole).', src: ['ecg3-ventricular:p27'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: ניטור CVP רלוונטי במטופלים קשים, בהלם ובהיפוולמיה.', src: ['hemodynamics-tests:p58'] }
    ],
    related: {
      conditions: ['shock', 'orthostatic-hypotension', 'asystole', 'hypotension', 'valvular-disease'],
      treatments: [],
      medications: [],
      tests: ['cvp', 'pulse-pressure', 'preload', 'hemodynamic-monitoring', 'baroreceptor-reflex']
    },
    quiz: [
      {
        q: 'ירידה ב-CVP מתחת ל-2 ס"מ מים מעידה על:',
        options: ['Hypervolemia – עליית Preload', 'Hypovolemia – ירידת Preload', 'אי-ספיקת לב ימנית', 'עליית Pulse Pressure'],
        answer: 1,
        explain: 'CVP מתחת ל-2 ס"מ מים מעיד על ירידת Preload עקב Hypovolemia. CVP מעל 6 מעיד על עליית Preload, כולל בהיפרוולמיה ובאי-ספיקת לב ימנית.',
        src: ['hemodynamics-tests:p58']
      },
      {
        q: 'איזה מהבאים הוא גורם לאסיסטולה (Asystole)?',
        options: ['Hypothyroidism', 'Anemia', 'Hypovolemia', 'Hypertension (HTN)'],
        answer: 2,
        explain: 'Hypovolemia הוא אחד הגורמים לאסיסטולה. Hypothyroidism נמנה בין הגורמים לברדיקרדיה, ו-Anemia בין הגורמים לטכיקרדיה.',
        src: ['ecg3-ventricular:p27']
      },
      {
        q: 'איזה גורם מביא לירידה בלחץ הדופק (Pulse Pressure)?',
        options: ['זקנה', 'Aortic regurgitation', 'Bradycardia', 'היפוולמיה'],
        answer: 3,
        explain: 'לחץ הדופק יורד במצבים hypovolemia, shock ובעיות המסתם המיטרלי. זקנה, aortic regurgitation ו-bradycardia מעלים אותו.',
        src: ['hemodynamics-tests:p16']
      }
    ]
  },
  {
    id: 'shock',
    nameHe: 'הלם',
    nameEn: 'Shock',
    aka: ['Shock', 'שוק'],
    category: 'other',
    summary: 'הלם (Shock) נלמד בקשר ללחץ דופק ירוד, לניטור CVP במטופלים קשים, ולרשימת הגורמים לטכיקרדיה.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'הלם (Shock) מופיע בשלושה הקשרים: לחץ דופק ירוד, ניטור CVP ורשימת הגורמים לטכיקרדיה.', src: ['hemodynamics-tests:p16', 'hemodynamics-tests:p58', 'ecg2-atrial:p7'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'השפעה על המדדים ההמודינמיים',
        items: [
          { t: 'הלם, לצד hypovolemia ובעיות המסתם המיטרלי, נמנה בין הגורמים לירידה בלחץ הדופק (Pulse Pressure).', src: ['hemodynamics-tests:p16'] }
        ]
      },
      {
        kind: 'causes',
        title: 'הקשר לאק"ג',
        items: [
          { t: 'שוק (Shock) נמנה ברשימת הגורמים לטכיקרדיה, בקבוצת "סטרס גופני או מנטלי".', src: ['ecg2-atrial:p6-p7'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'קשר לניטור CVP',
        items: [
          { t: 'CVP הוא אחד ממדדי ניטור ההמודינמיקה, ובדרך כלל מבוצע למטופלים במצב קריטי.', src: ['hemodynamics-tests:p57', 'hemodynamics-tests:p58'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: ניטור CVP רלוונטי במטופלים קשים, בהלם ובהיפוולמיה.', src: ['hemodynamics-tests:p58'] }
    ],
    related: {
      conditions: ['hypovolemia', 'cardiogenic-shock', 'hypotension', 'valvular-disease'],
      treatments: [],
      medications: [],
      tests: ['cvp', 'pulse-pressure', 'hemodynamic-monitoring']
    },
    quiz: [
      {
        q: 'באילו מטופלים מבוצע ניטור CVP בדרך כלל?',
        options: ['ילדים עם חום', 'מטופלים קשים, בהלם או עם היפוולמיה', 'מטופלים לאחר TEE בלבד', 'מטופלים עם הפרעות קצב בלבד'],
        answer: 1,
        explain: 'CVP הוא אחד ממדדי ניטור ההמודינמיקה, ובדרך כלל מבוצע למטופלים במצב קריטי, כגון מטופלים קשים, בהלם או עם היפוולמיה.',
        src: ['hemodynamics-tests:p58']
      },
      {
        q: 'שוק (Shock) הוא אחד הגורמים לאיזו הפרעה?',
        options: ['אסיסטולה', 'סיבוך של צנתור ימני', 'תגובה וואגלית', 'טכיקרדיה (סטרס גופני או מנטלי)'],
        answer: 3,
        explain: 'שוק נמנה בין הגורמים לטכיקרדיה תחת "סטרס גופני או מנטלי", לצד היפוולמיה, היפרוולמיה ואי-ספיקת לב.',
        src: ['ecg2-atrial:p6-p7']
      }
    ]
  },
  {
    id: 'orthostatic-hypotension',
    nameHe: 'ירידה בלחץ דם תנוחתי',
    nameEn: 'Orthostatic hypotension',
    aka: ['Orthostatic Hypotension'],
    category: 'other',
    summary: 'ירידה בלחץ דם תנוחתי (Orthostatic Hypotension) נלמדת בהקשר של מנגנוני הפיצוי של לחץ הדם. בהנחיות הסיעוד לאחר צנתור היא מופיעה בזמן הקימה מהמיטה, לצד דימום וסחרחורת.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'ירידה בלחץ דם תנוחתי (Orthostatic Hypotension) עוסקת בשינוי בלחץ הדם בשכיבה ובעמידה, והיא נלמדת לצד מנגנון הפיצוי של לחץ הדם.', src: ['hemodynamics-tests:p16'] }
        ]
      },
      {
        kind: 'mechanism',
        title: 'מנגנון הפיצוי (Baroreceptors)',
        items: [
          { t: 'ירידת לחץ דם: Baroreceptors → ירידה בהפרשת חומרים → העברת מסר ל-CNS → הפעלה סימפתטית.', src: ['hemodynamics-tests:p16'] },
          { t: 'לעומת זאת, עליית לחץ דם: Baroreceptors → עלייה בהפרשת חומרים (NP) → העברת מסר ל-CNS → הפעלה פאראסימפתטית.', src: ['hemodynamics-tests:p16'] },
          { t: 'בתגובה לירידת לחץ דם מופעלים Baroreceptors, ADH ו-RAAS.', src: ['hemodynamics-tests:p16'] },
          { t: 'עם התקדמות הגיל יורדת הרגישות של ה-Baroreceptors, יורד התפקוד של ההיפותלמוס, ופוחתת יעילות מנגנוני הפיצוי.', src: ['hemodynamics-tests:p17'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'טיפול סיעודי אחרי צנתור',
        items: [
          { t: 'מסייעים למטופל לקום מהמיטה, בהשגחה.', src: ['hemodynamics-tests:p54'] },
          { t: 'בזמן הקימה עלולים להופיע דימום, סחרחורת וירידה בלחץ הדם התנוחתי (בחומר הקורס שלושת הסימנים מלווים בסימן שאלה).', src: ['hemodynamics-tests:p54'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: הערך "מתחת ל-20 מ"מ כספית" מתייחס ללחץ הסיסטולי.', src: ['hemodynamics-tests:p16'] }
    ],
    related: {
      conditions: ['pots', 'hypotension', 'hypovolemia'],
      treatments: ['nursing-after-catheterization'],
      medications: [],
      tests: ['baroreceptor-reflex', 'age-related-cv-changes', 'pulse-pressure']
    },
    quiz: [
      {
        q: 'מה מופעל ב-Baroreceptors כאשר לחץ הדם יורד?',
        options: ['הפעלה פאראסימפתטית', 'הפעלה סימפתטית', 'עלייה בהפרשת חומרים (NP)', 'הפסקת העברת מסר ל-CNS'],
        answer: 1,
        explain: 'ירידת לחץ דם → ירידה בהפרשת חומרים → העברת מסר ל-CNS → הפעלה סימפתטית. עליית לחץ דם מפעילה את המסלול הפאראסימפתטי.',
        src: ['hemodynamics-tests:p16']
      },
      {
        q: 'מה מומלץ לעשות כשמטופל קם מהמיטה אחרי צנתור?',
        options: ['להזריק הפרין לפני כל קימה', 'לבדוק רק את רמת הסוכר', 'לעזור לו לקום בהשגחה', 'לאסור על המטופל לשבת במשך 48 שעות'],
        answer: 2,
        explain: 'אחרי צנתור מסייעים למטופל לקום מהמיטה בהשגחה. בזמן הקימה עלולים להופיע דימום, סחרחורת וירידה בלחץ הדם התנוחתי.',
        src: ['hemodynamics-tests:p54']
      },
      {
        q: 'מה קורה לרגישות ה-Baroreceptors עם התקדמות הגיל?',
        options: ['עלייה ברגישות Baroreceptors', 'שיפור בתפקוד ההיפותלמוס', 'ירידה ברגישות Baroreceptors ופגיעה ביעילות מנגנוני הפיצוי', 'עלייה בכוח התכווצות הלב'],
        answer: 2,
        explain: 'עם התקדמות הגיל יורדת רגישות ה-Baroreceptors, ופוחתת יעילות מנגנוני הפיצוי של לחץ הדם.',
        src: ['hemodynamics-tests:p17']
      }
    ]
  },
  {
    id: 'palpitations',
    nameHe: 'דפיקות לב',
    nameEn: 'Palpitations',
    aka: ['Palpitation', 'פלפיטציה'],
    category: 'other',
    summary: 'דפיקות לב (Palpitation) הן תלונה עיקרית של מטופלים, והן אחת האינדיקציות לבדיקת EPS. בהדרכה לפני צנתור מופיעה הנחיה למקרה של דפיקות לב.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'דפיקות לב (Palpitation) הן תלונה עיקרית של מטופלים.', src: ['hemodynamics-tests:p19'] },
          { t: 'דפיקות לב הן גם אחת מהאינדיקציות לבדיקת EPS.', src: ['hemodynamics-tests:p56'] }
        ]
      },
      {
        kind: 'symptoms',
        title: 'תלונות עיקריות',
        items: [
          { t: 'התלונות העיקריות של מטופלים כוללות: כאבים או אי נוחות בחזה, קושי בנשימה, Paroxysmal Nocturnal Dyspnea, בצקות, דפיקות לב, עייפות, עצבנות, חרדות, סחרחורות, שינויים בלחץ דם, Palpitation ועלייה במשקל.', src: ['hemodynamics-tests:p19'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'בדיקת EPS',
        items: [
          { t: 'EPS (Electrophysiological Study) היא בדיקה פולשנית, שבמהלכה נותנים גירוי חשמלי ללב כדי לראות היכן מקור הפרעת הקצב.', src: ['hemodynamics-tests:p56'] },
          { t: 'הבדיקה מתבצעת למטופלים עם Syncope, Palpitation, למי ששעבר דום לב ולמטופלים עם הפרעות קצב מהירות.', src: ['hemodynamics-tests:p56'] },
          { t: 'EPS נותנת מידע על ה-AVN ועל יעילות תרופות אנטיאריתמיות, ועוזרת לבחור או לבצע טיפולים (Ablation).', src: ['hemodynamics-tests:p56'] },
          { t: 'EPS נעשית רק בחדר צנתורים, והסיבוכים שלה דומים לאלה של צנתור.', src: ['hemodynamics-tests:p56'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'הדרכה לפני צנתור',
        items: [
          { t: 'בהדרכה לפני הצנתור (8-12 שעות לפני) מומלץ: אם מופיעות דפיקות לב, לקחת נשימה עמוקה או להשתעל.', src: ['hemodynamics-tests:p51'] }
        ]
      }
    ],
    related: {
      conditions: ['tachyarrhythmia'],
      treatments: ['ablation', 'lifestyle-education-acs'],
      medications: [],
      tests: ['eps']
    },
    quiz: [
      {
        q: 'איזו מהתלונות הבאות נמנית בין התלונות העיקריות של מטופלים?',
        options: ['חום גבוה', 'כאב ראש', 'דפיקות לב (Palpitation)', 'שיעול'],
        answer: 2,
        explain: 'דפיקות לב (Palpitation) הן אחת התלונות העיקריות של מטופלים, לצד כאבים בחזה, קושי בנשימה, בצקות ועייפות.',
        src: ['hemodynamics-tests:p19']
      },
      {
        q: 'לאילו מטופלים מתאימה בדיקת EPS?',
        options: ['למטופלים עם ברדיקרדיה בלבד', 'למטופלים עם Syncope ו-Palpitation', 'לכל מטופל עם כאב בחזה', 'למטופלים עם אנמיה בלבד'],
        answer: 1,
        explain: 'EPS מתבצעת למטופלים עם Syncope, Palpitation, מי ששעברו דום לב והפרעות קצב מהירות.',
        src: ['hemodynamics-tests:p56']
      },
      {
        q: 'מה מומלץ לעשות לפני צנתור כשמרגישים דפיקות לב?',
        options: ['לקום מהמיטה מיד', 'לבקש מנה נוספת של חומר ניגוד', 'לקחת נשימה עמוקה או להשתעל', 'להפסיק לנשום לכמה שניות'],
        answer: 2,
        explain: 'בהדרכה לפני צנתור, כשמרגישים דפיקות לב, מומלץ לקחת נשימה עמוקה או להשתעל.',
        src: ['hemodynamics-tests:p51']
      }
    ]
  },
  {
    id: 'edema',
    nameHe: 'בצקות',
    nameEn: 'Edema',
    aka: ['בצקת'],
    category: 'other',
    summary: 'בצקות הן תלונה עיקרית של מטופלים, סימן למחלה שיש ללמד עליו (לצד Nocturia), וסימן שיש לדווח עליו לרופא לאחר צנתור.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'בצקות מופיעות בשלושה הקשרים: כתלונה עיקרית של מטופל, כסימן למחלה שיש ללמד עליו, וככזו שיש לדווח עליה לרופא לאחר צנתור.', src: ['hemodynamics-tests:p19', 'hemodynamics-tests:p20', 'hemodynamics-tests:p55'] }
        ]
      },
      {
        kind: 'symptoms',
        title: 'בהקשר של תלונות',
        items: [
          { t: 'בצקות נמנות ברשימת התלונות העיקריות של מטופלים, יחד עם כאבים בחזה, קושי בנשימה, Paroxysmal Nocturnal Dyspnea, דפיקות לב, עייפות וסחרחורות.', src: ['hemodynamics-tests:p19'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'אומדן התלונה',
        items: [
          { t: 'באומדן התלונה נשאלים: האם התלונה חדשה, משך הזמן, מה מחמיר ומה מקל, היסטוריה משפחתית, בדיקות דם ותרופות.', src: ['hemodynamics-tests:p19'] },
          { t: 'האומדן כולל גם אומדן גופני של מערכת הלב וכלי הדם.', src: ['hemodynamics-tests:p19'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'הדרכה וסיעוד',
        items: [
          { t: 'בתחומי ההדרכה והבעיות הסיעודיות מלמדים על סימנים עיקריים של מחלות, כמו Nocturia ובצקות.', src: ['hemodynamics-tests:p20'] },
          { t: 'אחרי צנתור יש ליצור קשר עם רופא אם יש עליית חום, בצקת, סימנים כחולים חדשים או כאב במקום הכנסת הצנתר.', src: ['hemodynamics-tests:p55'] }
        ]
      }
    ],
    related: {
      conditions: [],
      treatments: ['nursing-problems-teaching', 'nursing-after-catheterization', 'lifestyle-education-acs'],
      medications: [],
      tests: []
    },
    quiz: [
      {
        q: 'איזה מהבאים נמנה בין התלונות העיקריות של מטופל לב?',
        options: ['ברדיקרדיה', 'בצקות', 'Asystole', 'Hypokalemia'],
        answer: 1,
        explain: 'בצקות נמנות בין התלונות העיקריות של מטופלים, לצד כאבים בחזה, קושי בנשימה, עייפות וסחרחורות.',
        src: ['hemodynamics-tests:p19']
      },
      {
        q: 'מה ההנחיה למטופל אחרי צנתור כשיש לו בצקת?',
        options: ['להמשיך כרגיל ללא דיווח', 'לתת נוגדי קרישה מיד', 'ליצור קשר עם רופא', 'לבצע צנתור חוזר באותו יום'],
        answer: 2,
        explain: 'אחרי צנתור יש ליצור קשר עם רופא אם מופיעים עליית חום, בצקת, סימנים כחולים חדשים או כאב במקום הכנסת הצנתר.',
        src: ['hemodynamics-tests:p55']
      },
      {
        q: 'אילו סימנים של מחלות מופיעים כדוגמה בהדרכה ובבעיות הסיעודיות?',
        options: ['Dysphagia ו-Perforation', 'Asystole ו-PEA', 'Nocturia ובצקות', 'Hypokalemia וטכיקרדיה'],
        answer: 2,
        explain: 'Nocturia ובצקות הם סימנים עיקריים של מחלות, שיש ללמד עליהם את המטופל.',
        src: ['hemodynamics-tests:p20']
      }
    ]
  },
  {
    id: 'vasovagal-reaction',
    nameHe: 'תגובה וואגלית',
    nameEn: 'Vasovagal reaction',
    aka: ['גירוי ואגלי', 'תגובה וואגלית'],
    category: 'other',
    summary: 'תגובה וואגלית (גירוי וואגלי) מופיעה כסיבוך במהלך TEE, כתגובה לאחר צנתור (ירידת לחץ דם, ברדיקרדיה ובחילות), וכגורם לברדיקרדיה.',
    sections: [
      {
        kind: 'complications',
        title: 'סיבוכים במהלך בדיקות',
        items: [
          { t: 'במהלך TEE נמנה גירוי וואגלי בין הסיבוכים שמופיעים בזמן הבדיקה, לצד דיכוי נשימתי, Dysphagia ו-Perforation.', src: ['hemodynamics-tests:p31'] },
          { t: 'לאחר צנתור, תגובה וואגלית (Vasovagal) כוללת Hypotension, Bradycardia ובחילות.', src: ['hemodynamics-tests:p53'] }
        ]
      },
      {
        kind: 'causes',
        title: 'גורמים לברדיקרדיה',
        items: [
          { t: 'גירוי וואגלי נמנה ברשימת הגורמים לברדיקרדיה, לצד שינה, ספורטאים והיפוטירואידיזם.', src: ['ecg2-atrial:p9-p10'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'טיפול סיעודי אחרי צנתור',
        items: [
          { t: 'אחרי צנתור המטופל מחובר למוניטור במשך 24-48 שעות.', src: ['hemodynamics-tests:p53'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['bradycardia', 'hypotension'],
      treatments: ['vagal-maneuvers', 'nursing-after-catheterization'],
      medications: [],
      tests: ['tee', 'cardiac-catheterization']
    },
    quiz: [
      {
        q: 'מה כוללת תגובה וואגלית שמופיעה אחרי צנתור?',
        options: ['Stroke ו-MI', 'Hypertension, Tachycardia וחום', 'Hypotension, Bradycardia ובחילות', 'Pneumothorax ו-Tamponada'],
        answer: 2,
        explain: 'תגובה וואגלית אחרי צנתור כוללת Hypotension, Bradycardia ובחילות. Stroke ו-MI הם סיבוכים של צנתור שמאלי, לא תגובה וואגלית.',
        src: ['hemodynamics-tests:p53']
      },
      {
        q: 'איזה מהבאים הוא סיבוך שעלול להופיע במהלך בדיקת TEE?',
        options: ['צום 6 שעות (הכנה לבדיקה)', 'גירוי וואגלי', 'Hypokalemia', 'טכיקרדיה בלבד'],
        answer: 1,
        explain: 'גירוי וואגלי הוא אחד הסיבוכים שעלולים להתרחש במהלך TEE, לצד דיכוי נשימתי, Dysphagia ו-Perforation. צום 6 שעות הוא חלק מההכנה לבדיקה.',
        src: ['hemodynamics-tests:p31']
      },
      {
        q: 'איזה גורם נמנה בין הגורמים לברדיקרדיה?',
        options: ['אנמיה', 'סטרס גופני', 'קפאין', 'גירוי וואגלי'],
        answer: 3,
        explain: 'גירוי וואגלי נמנה בין הגורמים לברדיקרדיה, לצד שינה, ספורטאים והיפוטירואידיזם. אנמיה, סטרס גופני וקפאין נמנים בין הגורמים לטכיקרדיה.',
        src: ['ecg2-atrial:p9-p10', 'ecg2-atrial:p6-p7']
      }
    ]
  },
  {
    id: 'congenital-heart-defects',
    nameHe: 'מומי לב מולדים',
    nameEn: 'Congenital heart defects',
    aka: ['מומים מולדים'],
    category: 'other',
    summary: 'מומי לב מולדים הם מחלות שמאובחנות בבדיקות CT, MRA וצנתור. צנתור לב מאבחן את רוב מחלות הלב והמומים.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'מומי לב מולדים הם מחלות שמאובחנות בבדיקות הדמיה ובצנתור.', src: ['hemodynamics-tests:p36', 'hemodynamics-tests:p41', 'hemodynamics-tests:p43'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'בדיקות לאבחון',
        items: [
          { t: 'CT לב נותן תמונה אנטומית מדויקת של הלב, כולל מסתמים, עורקים, ורידים ו-pericardium.', src: ['hemodynamics-tests:p36'] },
          { t: 'בבדיקת CT לב ניתן לראות מומים מולדים, עובי שריר הלב בחדרים וגידולים.', src: ['hemodynamics-tests:p36'] },
          { t: 'MRA מעריך את האנטומיה והפיזיולוגיה של הלב, ומאבחן מחלות של אב העורקים, שריר הלב, pericardium ומומי לב מולדים.', src: ['hemodynamics-tests:p41'] },
          { t: 'Aberrant subclavian artery מופיע כדוגמה ב-MRA.', src: ['hemodynamics-tests:p41'] },
          { t: 'צנתור לב מאבחן רוב מחלות הלב והמומים, מעריך את קוטר העורקים הכליליים ומסייע בהחלטה על פתיחת הסתימות (revascularization).', src: ['hemodynamics-tests:p43'] }
        ]
      }
    ],
    related: {
      conditions: [],
      treatments: [],
      medications: [],
      tests: ['cardiac-ct', 'mra', 'cardiac-catheterization']
    },
    quiz: [
      {
        q: 'מה ניתן לראות בבדיקת CT של הלב?',
        options: ['שבר פליטה בלבד', 'רמת טרופונין בדם', 'מומים מולדים, עובי שריר הלב בחדרים וגידולים', 'נפח פעימה בלבד'],
        answer: 2,
        explain: 'בדיקת CT של הלב מציגה תמונה אנטומית מדויקת, ובה ניתן לראות מומים מולדים, עובי שריר הלב בחדרים וגידולים.',
        src: ['hemodynamics-tests:p36']
      },
      {
        q: 'מהי מטרת צנתור הלב האבחנתי?',
        options: ['הכנסת קוצב קבוע בלבד', 'טיפול בהפרעות קצב בלבד', 'מדידת רמת סוכר בלבד', 'אבחון רוב מחלות הלב והמומים'],
        answer: 3,
        explain: 'צנתור לב מאבחן רוב מחלות הלב והמומים, מעריך את קוטר העורקים הכליליים ומסייע בהחלטה על פתיחת סתימות.',
        src: ['hemodynamics-tests:p43']
      },
      {
        q: 'איזו בדיקה מאבחנת מחלות של אב העורקים, שריר הלב וה-pericardium, ומעריכה את אנטומיה ופיזיולוגיה של הלב?',
        options: ['EPS (בדיקה אלקטרופיזיולוגית)', 'MRA', 'ניטור הולטר (Holter)', 'בדיקת צום סוכר (Fasting glucose)'],
        answer: 1,
        explain: 'MRA מעריך את האנטומיה והפיזיולוגיה של הלב, ומאבחן מחלות של אב העורקים, שריר הלב, pericardium ומומי לב מולדים.',
        src: ['hemodynamics-tests:p41']
      }
    ]
  },
  {
    id: 'bleeding-hematoma',
    nameHe: 'דימום / המטומה במקום ההחדרה',
    nameEn: 'Bleeding and hematoma at insertion site',
    aka: ['המטומה', 'דימום'],
    category: 'other',
    summary: 'דימום והמטומה במקום הכנסת הצנתר או האלקטרודה מופיעים כסיבוך של צנתור ושל קוצב. דימום הוא גם תופעת הלוואי העיקרית של נוגדי טסיות, נוגדי קרישה וטרומבוליטיות.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'דימום והמטומה במקום הכנסת הצנתר או האלקטרודה הם סיבוך שמופיע הן ברשימת הסיבוכים של צנתור (דימום עורקי, המטומה במקום הכנסת צנתר) והן ברשימת הסיבוכים של קוצב (דימומים והמטומות).', src: ['hemodynamics-tests:p47', 'ecg4-pacemakers-blocks:p31'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוכים',
        items: [
          { t: 'סיבוכי צנתור כוללים דימום עורקי (קרע בעורקים) והמטומה במקום הכנסת הצנתר.', src: ['hemodynamics-tests:p47'] },
          { t: 'סיבוכי קוצב קבוע וזמני כוללים דימומים והמטומות, לצד זיהומים, Hemathorax / Pneumothorax / Tamponada, הפרעות קצב ותסמונת קוצב.', src: ['ecg4-pacemakers-blocks:p31'] },
          { t: 'אחרי PCI: סגירה פתאומית של כלי דם, דימומים ופגיעה כלייתית.', src: ['cad6-coronary:p50'] }
        ]
      },
      {
        kind: 'nursing',
        title: 'מעקב סיעודי אחרי צנתור',
        items: [
          { t: 'מעקב אחרי מיקום הכנסת הצנתר כולל בדיקת דימום והמטומה, דפקים פריפריים, חום, צבע ומילוי קפילרי בגפיים שדרכן הוכנס הצנתר, וכן ל.ד.', src: ['hemodynamics-tests:p52'] },
          { t: 'בדיקת הדופק: בשעה הראשונה כל 15 דקות, בשעה השנייה כל 30 דקות, ואחר כך כל שעה במשך 4 שעות נוספות.', src: ['hemodynamics-tests:p52'] },
          { t: 'שואלים את המטופל אם יש נימול, כאב או חוסר תחושה בגפה שדרכה נעשה הצנתור.', src: ['hemodynamics-tests:p52'] },
          { t: 'מבקשים מהמטופל להודיע מיד על כאב או אי נוחות בחזה, ועל דימום במקום הכנסת הצנתר.', src: ['hemodynamics-tests:p54'] },
          { t: 'הדרכה לאחר צנתור: אם יש דימום – ללחוץ על המקום ולהזמין אמבולנס.', src: ['hemodynamics-tests:p55'] },
          { t: 'בהתערבות סיעודית לקוצב מטפלים במקום ההשתלה או ההחדרה כמקובל, ובהדרכה מלמדים על החלמה של פצע הניתוח. אם מופיעה המטומה, יש לפנות.', src: ['ecg4-pacemakers-blocks:p37'] }
        ]
      },
      {
        kind: 'treatment',
        title: 'טיפול במקום ההחדרה',
        items: [
          { t: 'אחרי צנתור מניחים חבישת לחץ במקום הכנסת הצנתר (ל-24 שעות), בשילוב הפעלת לחץ ידני ל-4-15 דקות.', src: ['hemodynamics-tests:p46'] },
          { t: 'קיימות גם צורות סגירה אחרות, כמו תפרים ופקקים. כיום שכיח יותר להיכנס דרך עורק רדיאלי.', src: ['hemodynamics-tests:p46'] },
          { t: 'שכיבה במיטה למשך 2-6 שעות, ללא כיפוף הרגל.', src: ['hemodynamics-tests:p46'] },
          { t: 'ניתן לקצר את השכיבה ל-2-3 שעות בעזרת יד, או בסוגרים ומדבקות מיוחדות, עד שעוברת השפעת תרופות ההרגעה. בזמן השכיבה המטופל יכול להסתובב במיטה.', src: ['hemodynamics-tests:p53'] },
          { t: 'אחרי צנתור לא שוכבים על הגפה, לא מרימים כבדות ולא מותחים אותה. רצוי גם לא להתכופף ב-24-48 השעות הראשונות.', src: ['hemodynamics-tests:p53'] }
        ]
      },
      {
        kind: 'notes',
        title: 'דימום כתופעת לוואי של תרופות וטרומבוליזה',
        items: [
          { t: 'אספירין: לא מומלץ לקחת באופן מניעתי בגלל סכנת דימומים, וחשוב להפסיק לפני טיפול כירורגי.', src: ['cad6-coronary:p40'] },
          { t: 'שימי לב: בחומר הקורס מופיעים שני ערכים הקשורים לאספירין: "יעילות האספירין היא למשך 8 ימים" ו"לפחות שבוע" לפני ניתוח.', src: ['cad6-coronary:p40'] },
          { t: 'תופעת הלוואי העיקרית של Thienopyridines (תוספת לאספירין), Glycoprotein IIb/IIIa Agents ו-NOAC/DOAC היא דימום.', src: ['cad6-coronary:p41', 'cad6-coronary:p42', 'cad6-coronary:p43'] },
          { t: 'יש ללמד מטופלים לדווח על דימומים, גם בזמן צחצוח שיניים.', src: ['ecg2-atrial:p39'] },
          { t: 'התווית נגד מוחלטת לטיפול טרומבוליטי היא דימום פעיל או ידוע על נטייה לדימום.', src: ['cad6-coronary:p45'] },
          { t: 'בטיפול טרומבוליטי יש לעקוב אחרי ספירת דם (HCT, HB) ואחרי סימני דימום: דימומים תת-עוריים, כאבי גב או ראש, חולשת שרירים ומצב הכרה.', src: ['cad6-coronary:p46'] },
          { t: 'אחרי PTCA / PCI יש לעקוב אחרי סימני דימום.', src: ['cad6-coronary:p49'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: אחרי צנתור חשוב להשוות את התוצאות שהתקבלו בין שתי הגפיים.', src: ['hemodynamics-tests:p52'] },
      { t: 'לזכור: בתרופות הטרומבוליטיות, הסכנה היא דימום.', src: ['cad6-coronary:p44'] }
    ],
    related: {
      conditions: ['pacemaker-complications'],
      treatments: ['nursing-after-catheterization', 'thrombolysis', 'pci', 'revascularization'],
      medications: ['aspirin', 'thienopyridines', 'gp-iib-iiia-inhibitors', 'doac', 'anticoagulants', 'heparin', 'thrombolytics'],
      tests: ['cardiac-catheterization', 'left-heart-catheterization']
    },
    quiz: [
      {
        q: 'מה עושים כשיש דימום במקום הכנסת הצנתר?',
        options: ['ממתינים 48 שעות לבדיקה', 'מזריקים הפרין', 'דוחסים את המקום ומזמינים אמבולנס', 'מורידים את הגפה לתחתית המיטה'],
        answer: 2,
        explain: 'כשיש דימום במקום הכנסת הצנתר, דוחסים את המקום ומזמינים אמבולנס.',
        src: ['hemodynamics-tests:p55']
      },
      {
        q: 'מה חשוב במיוחד לבדוק אחרי צנתור?',
        options: ['לשכב על הגפה ל-24 שעות', 'לבדוק רק את צבע הגפה', 'להשוות תוצאות בין 2 הגפיים', 'לתת נוגדי כאב לפני כל בדיקה'],
        answer: 2,
        explain: 'אחרי צנתור חשוב להשוות את התוצאות שהתקבלו בין שתי הגפיים. אין לשכב על הגפה שדרכה הוכנס הצנתר.',
        src: ['hemodynamics-tests:p52']
      },
      {
        q: 'איזו תופעת לוואי עיקרית של נוגדי טסיות, Glycoprotein IIb/IIIa ו-NOAC/DOAC?',
        options: ['ברדיקרדיה', 'יתר לחץ דם', 'נימול בגפה', 'דימום'],
        answer: 3,
        explain: 'תופעת הלוואי המרכזית של Thienopyridines, GP IIb/IIIa ו-NOAC/DOAC היא דימום.',
        src: ['cad6-coronary:p41', 'cad6-coronary:p42', 'cad6-coronary:p43']
      }
    ]
  },
  {
    id: 'renal-failure',
    nameHe: 'אי-ספיקת כליות',
    nameEn: 'Renal failure (end-stage)',
    aka: ['אי ספיקת כליות סופנית', 'אי ספיקת כליות כרונית', 'המודיאליזה'],
    category: 'other',
    summary: 'אי-ספיקת כליות כרונית נמנית בין הסיבוכים של יתר לחץ דם, ואסור לבצע CT של הלב במטופלים עם אי-ספיקת כליות. במטופל בהמודיאליזה עם חולשה, האבחנה לפי האק"ג היא היפרקלמיה.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'אי-ספיקת כליות סופנית מופיעה בדוגמה של מטופל בהמודיאליזה.', src: ['ecg5-electrolytes:p6'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוך של יתר לחץ דם',
        items: [
          { t: 'אי-ספיקת כליות כרונית נמנית בין הסיבוכים של יתר לחץ דם, לצד אוטם שריר הלב, אי-ספיקת לב, שבץ מוחי ופגיעה בראייה ובכלי הדם הפריפריים.', src: ['cad6-coronary:p18'] }
        ]
      },
      {
        kind: 'notes',
        title: 'שיקולים בבדיקות',
        items: [
          { t: 'CT לב אסור למטופלים עם אי-ספיקת כליות, וגם לנשים הרות.', src: ['hemodynamics-tests:p36'] },
          { t: 'אחרי צנתור: מעקב בדיקות דם – תפקודי כליות, מתן נוזלים ומאזן נוזלים מדויק.', src: ['hemodynamics-tests:p54'] }
        ]
      },
      {
        kind: 'ecg',
        title: 'אק"ג במטופל בהמודיאליזה',
        items: [
          { t: 'במטופל בהמודיאליזה עם חולשה, שהתקבל למיון, האבחנה לפי האק"ג היא היפרקלמיה.', src: ['ecg5-electrolytes:p6'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['hyperk', 'hypertension', 'hypertensive-crisis'],
      treatments: ['nursing-after-catheterization', 'pci', 'lifestyle-modification'],
      medications: ['iodinated-contrast'],
      tests: ['renal-function', 'cardiac-ct']
    },
    quiz: [
      {
        q: 'מטופל עם אי-ספיקת כליות סופנית בהמודיאליזה מתקבל למיון עם חולשה. איזו הפרעה אלקטרוליטית מתאימה לתיאור?',
        options: ['היפוקלמיה', 'היפומגנזמיה', 'היפרקלמיה', 'היפוקלצמיה'],
        answer: 2,
        explain: 'האבחנה המתאימה במטופל בהמודיאליזה עם חולשה היא היפרקלמיה (עלייה ברמת האשלגן בדם).',
        src: ['ecg5-electrolytes:p6']
      },
      {
        q: 'אילו בדיקות דם נבדקות במעקב אחרי צנתור בהקשר של כליות?',
        options: ['טרופונין בלבד', 'שומנים בדם בלבד', 'ספירת דם (HCT, HB) בלבד', 'תפקודי כליות'],
        answer: 3,
        explain: 'במעקב אחרי צנתור בודקים תפקודי כליות, לצד מתן נוזלים ומאזן נוזלים מדויק.',
        src: ['hemodynamics-tests:p54']
      },
      {
        q: 'איזה מהבאים הוא סיבוך של יתר לחץ דם?',
        options: ['דימום במקום ההחדרה', 'Cardiac tamponade', 'אי-ספיקת כליות כרונית', 'תסחיף ריאתי (PE)'],
        answer: 2,
        explain: 'סיבוכי יתר לחץ דם כוללים אי-ספיקת כליות כרונית, לצד אוטם שריר הלב, אי-ספיקת לב ושבץ מוחי. דימום במקום ההחדרה, Cardiac tamponade ו-PE הם סיבוכי צנתור.',
        src: ['cad6-coronary:p18']
      }
    ]
  },
  {
    id: 'pulmonary-embolism',
    nameHe: 'תסחיף ריאתי (PE)',
    nameEn: 'Pulmonary embolism (PE)',
    aka: ['PE', 'תסחיף ריאתי'],
    category: 'other',
    summary: 'תסחיף ריאתי (PE) מופיע כסיבוך של צנתור ימני וכסיכון של פרפור עליות (AF). BNP יכול לעלות גם במצב של PE.',
    sections: [
      {
        kind: 'complications',
        title: 'סיבוכים',
        items: [
          { t: 'סיבוכי צנתור ימני כוללים PE וגירוי וואגלי.', src: ['hemodynamics-tests:p47'] },
          { t: 'פרפור עליות (AF) מסכן ב-Stroke, Dementia ו-pulmonary embolism.', src: ['ecg2-atrial:p36'] }
        ]
      },
      {
        kind: 'diagnosis',
        title: 'בדיקת BNP',
        items: [
          { t: 'BNP (Brain Natriuretic Peptide) מופרש מחדרי הלב בתגובה לעליית Preload ולעלייה בלחץ על דפנות הלב.', src: ['hemodynamics-tests:p68'] },
          { t: 'BNP יכול לעלות גם במצבים PE, MI ו-Hypertrophy of ventricles.', src: ['hemodynamics-tests:p68'] },
          { t: 'BNP מעל 100 pg/mL מצביע על אי-ספיקת לב.', src: ['hemodynamics-tests:p68'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['afib', 'heart-failure', 'stroke', 'pneumothorax'],
      treatments: [],
      medications: [],
      tests: ['bnp', 'right-heart-catheterization', 'cardiac-catheterization', 'laboratory-tests']
    },
    quiz: [
      {
        q: 'איזה סיבוך מיוחס לצנתור ימני?',
        options: ['Stroke ו-MI', 'Pneumothorax ו-Hypovolemia', 'PE וגירוי וואגלי', 'Digitalis toxicity ו-Hypokalemia'],
        answer: 2,
        explain: 'סיבוכי צנתור ימני כוללים PE וגירוי וואגלי. Stroke ו-MI מופיעים כסיבוכים של צנתור שמאלי.',
        src: ['hemodynamics-tests:p47']
      },
      {
        q: 'איזה מהבאים נכון לגבי BNP במצב של תסחיף ריאתי (PE)?',
        options: ['BNP יורד במצב של PE', 'PE אינו משפיע על BNP', 'BNP יכול לעלות גם במצב של PE', 'BNP נמוך מ-100 pg/mL בכל מצב של PE'],
        answer: 2,
        explain: 'BNP יכול לעלות במצבים PE, MI והיפרטרופיה של החדרים (Hypertrophy of ventricles).',
        src: ['hemodynamics-tests:p68']
      },
      {
        q: 'איזה מהבאים הוא סיכון של פרפור עליות (AF)?',
        options: ['Pulmonary embolism', 'Hyperkalemia', 'Asystole', 'Tamponade'],
        answer: 0,
        explain: 'פרפור עליות מסכן ב-Stroke, Dementia ו-Pulmonary embolism. Hyperkalemia, Asystole ו-Tamponade אינם נמנים בין הסיכונים האלה.',
        src: ['ecg2-atrial:p36']
      }
    ]
  }
);
