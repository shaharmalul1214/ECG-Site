window.CONTENT = window.CONTENT || {};
(CONTENT.tests = CONTENT.tests || []).push(
  {
    id: 'preload',
    nameHe: 'פרילואד (Preload)',
    nameEn: 'Preload',
    aka: ['Preload', 'מילוי חדרים'],
    category: 'hemodynamics',
    summary: 'Preload הוא כוח המתיחה הפסיבי של שריר חדרי הלב בסוף הדיאסטולה, הנגרם מכמות הדם שבחדר. ה-CVP נותן מידע על מילוי החדר הימני, ולפיו נקבע אם ה-Preload עולה או יורד.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'כוח המתיחה הפסיבי של שריר חדרי הלב בסוף הדיאסטולה, שנגרם כתוצאה מכמות הדם שקיימת בחדר בנקודת זמן זו.', src: ['hemodynamics-tests:p13'] },
        { t: 'בסוף הדיאסטולה מתרחש מילוי החדרים, וכמות הדם שממלאת את החדר מותחת את השריר לפני הכיווץ.', src: ['hemodynamics-tests:p13'] }
      ] },
      { kind: 'normal-values', title: 'מדידה ב-CVP', items: [
        { t: 'בסוף הדיאסטולה לחץ בוורידי, בעלייה הימנית ובחדר הימני שווה; לכן CVP (Central Vein Pressure) נותן מידע על מילוי החדר הימני.', src: ['hemodynamics-tests:p58'] },
        { t: 'ערך CVP תקין: 2–6 ס"מ מים.', src: ['hemodynamics-tests:p58'] }
      ] },
      { kind: 'findings', title: 'שינויים ב-Preload', items: [
        { t: 'מעל 6 ס"מ מים: עליית Preload עקב Hypervolemia ואי ספיקת לב ימנית.', src: ['hemodynamics-tests:p58'] },
        { t: 'מתחת ל-2 ס"מ מים: ירידת Preload עקב Hypovolemia.', src: ['hemodynamics-tests:p58'] },
        { t: 'BNP מופרש מחדרי הלב בתגובה לעליית Preload ולעליית הלחץ על דפנות הלב.', src: ['hemodynamics-tests:p68'] }
      ] },
      { kind: 'findings', title: 'השפעת ניטרטים על Preload', items: [
        { t: 'Nitrates – סטנדרט בטיפול בתעוקת חזה.', src: ['cad6-coronary:p37'] },
        { t: 'Nitroglycerin מורידה את Preload, ולכן מורידה את תצרוכת החמצן.', src: ['cad6-coronary:p37'] }
      ] }
    ],
    teacherNotes: [
      { t: 'הקשר ל-CVP: מטופלים קשים, הלם והיפוולמיה.', src: ['hemodynamics-tests:p58'] }
    ],
    related: {
      conditions: ['hypovolemia', 'heart-failure'],
      treatments: [],
      medications: ['nitroglycerin', 'nitrates'],
      tests: ['cvp', 'bnp', 'cardiac-output', 'stroke-volume', 'ejection-fraction', 'afterload', 'oxygen-supply-demand', 'cardiac-cycle', 'baroreceptor-reflex', 'hemodynamic-monitoring']
    },
    quiz: [
      {
        q: 'מהו Preload?',
        options: [
          'ההתנגדות שכנגדה עובד הלב כדי להוציא דם מהלב אל הגוף',
          'כמות הדם הנפלטת מכל חדר בכל פעימה',
          'שינוי במהירות התכווצות הלב',
          'כוח המתיחה הפסיבי של שריר חדרי הלב בסוף הדיאסטולה, שנגרם מכמות הדם שבחדר'
        ],
        answer: 3,
        explain: 'Preload הוא כוח המתיחה הפסיבי של שריר חדרי הלב בסוף הדיאסטולה, הנגרם מכמות הדם שבחדר. ההתנגדות שכנגדה עובד הלב היא Afterload.',
        src: ['hemodynamics-tests:p13']
      },
      {
        q: 'מה משמעות CVP מעל 6 ס"מ מים?',
        options: [
          'ירידת Preload עקב Hypovolemia',
          'Preload תקין בכל מצב',
          'עליית Preload (למשל עקב Hypervolemia או אי ספיקת לב ימנית)',
          'עלייה ב-Afterload בלבד'
        ],
        answer: 2,
        explain: 'CVP מעל 6 ס"מ מים מציין עליית Preload, למשל עקב Hypervolemia או אי ספיקת לב ימנית.',
        src: ['hemodynamics-tests:p58']
      },
      {
        q: 'מה משמעות CVP מתחת ל-2 ס"מ מים?',
        options: [
          'עליית Preload עקב Hypervolemia',
          'ירידת Preload עקב Hypovolemia',
          'Preload תקין בכל מצב',
          'עלייה ב-Afterload בלבד'
        ],
        answer: 1,
        explain: 'CVP מתחת ל-2 ס"מ מים מציין ירידת Preload עקב Hypovolemia.',
        src: ['hemodynamics-tests:p58']
      },
      {
        q: 'איזו תרופה מורידה את ה-Preload ולכן מורידה את תצרוכת החמצן של הלב?',
        options: [
          'Epinephrine (אדרנלין)',
          'Nitroglycerin',
          'Digoxin',
          'Atropine'
        ],
        answer: 1,
        explain: 'Nitroglycerin מורידה את ה-Preload, ולכן מורידה את תצרוכת החמצן של שריר הלב.',
        src: ['cad6-coronary:p37']
      }
    ]
  },
  {
    id: 'afterload',
    nameHe: 'אפטרלואד (Afterload)',
    nameEn: 'Afterload',
    aka: ['Afterload', 'התנגדות כנגד פליטת הדם'],
    category: 'hemodynamics',
    summary: 'Afterload הוא ההתנגדות שכנגדה עובד הלב כדי להוציא דם מהלב אל הגוף. הוא מתייחס לשלב הסיסטולה (כיווץ) ולפליטת הדם.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'ההתנגדות שכנגדה עובד הלב כדי להוציא דם מהלב אל הגוף.', src: ['hemodynamics-tests:p13'] },
        { t: 'Afterload מתייחס לסוף הסיסטולה (כיווץ), שבו מתרחשת פליטת הדם.', src: ['hemodynamics-tests:p13'] },
        { t: 'ככל שלחץ הדם בעורקים וההתנגדות לפליטת הדם גבוהים יותר, פליטת הדם קשה יותר.', src: ['hemodynamics-tests:p13'] }
      ] },
      { kind: 'findings', title: 'השפעת חמצן על Afterload', items: [
        { t: 'אם אין למטופל hypoxemia, רצוי לא לתת חמצן, כי הדבר מעלה את ה-Afterload ומוריד את הספקת הדם ללב.', src: ['cad6-coronary:p35'] },
        { t: 'טיפול בחמצן: המטרה להגדיל את כמות החמצן שמגיעה לשריר הלב; מתן של 2–4 ליטר לדקה.', src: ['cad6-coronary:p35'] }
      ] },
      { kind: 'findings', title: 'השפעת ניטרוגליצרין על Afterload', items: [
        { t: 'Nitroglycerin מרחיבה את הורידים, ובמינון גבוה גם את העורקים.', src: ['cad6-coronary:p37'] },
        { t: 'ירידה ב-Afterload מורידה את תצרוכת החמצן.', src: ['cad6-coronary:p37'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: [],
      treatments: ['oxygen-therapy'],
      medications: ['nitroglycerin', 'nitrates'],
      tests: ['cardiac-output', 'stroke-volume', 'ejection-fraction', 'preload', 'oxygen-supply-demand', 'cardiac-cycle']
    },
    quiz: [
      {
        q: 'מהו Afterload?',
        options: [
          'כוח המתיחה הפסיבי של שריר הלב בסוף הדיאסטולה',
          'שינוי בקצב הלב',
          'ההתנגדות שכנגדה עובד הלב כדי להוציא דם מהלב אל הגוף',
          'אחוז הדם הנפלט מהחדר בכל פעימה'
        ],
        answer: 2,
        explain: 'Afterload הוא ההתנגדות שכנגדה עובד הלב כדי להוציא דם מהלב אל הגוף. כוח המתיחה בסוף הדיאסטולה הוא Preload.',
        src: ['hemodynamics-tests:p13']
      },
      {
        q: 'מה עלול לקרות כשנותנים חמצן למטופל שאין לו hypoxemia?',
        options: [
          'מוריד Afterload ומעלה הספקת דם ללב',
          'אינו משפיע על Afterload',
          'מעלה את כוח המתיחה הפסיבי של הלב בלבד',
          'מעלה Afterload ומוריד הספקת דם ללב'
        ],
        answer: 3,
        explain: 'אם אין hypoxemia רצוי לא לתת חמצן, כי הדבר מעלה Afterload ומוריד הספקת דם ללב.',
        src: ['cad6-coronary:p35']
      },
      {
        q: 'מה השפעת ניטרטים (Nitrates) במינון גבוה על העורקים?',
        options: [
          'עלייה ב-Afterload, ולכן מעלה תצרוכת החמצן',
          'מונעת התכווצות הורידים בלבד',
          'אין השפעה על Afterload',
          'ירידה ב-Afterload, ולכן מורידה תצרוכת החמצן'
        ],
        answer: 3,
        explain: 'ניטרטים במינון גבוה מרחיבים גם את העורקים (ירידה ב-Afterload) ומורידים את תצרוכת החמצן.',
        src: ['cad6-coronary:p37']
      }
    ]
  },
  {
    id: 'pulsus-paradoxus',
    nameHe: 'פולסוס פרדוקסוס',
    nameEn: 'Pulsus paradoxus',
    aka: ['Pulsus Paradoxus'],
    category: 'hemodynamics',
    summary: 'פולסוס פרדוקסוס (Pulsus paradoxus) הוא ירידה בלחץ הדם הסיסטולי בזמן שאיפה. הוא מופיע בהקשר של פריקרדיטיס, טמפונדה ויתר לחץ תוך ריאתי.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: '**Pulsus Paradoxus** = ירידה בלחץ הדם הסיסטולי של 10 mmHg לפחות בזמן שאיפה (Inspirium).', src: ['hemodynamics-tests:p9'] }
      ] },
      { kind: 'findings', title: 'מופיע בהקשר של', items: [
        { t: 'פריקרדיטיס (Pericarditis), טמפונדה (Tamponada) ויתר לחץ תוך ריאתי.', src: ['hemodynamics-tests:p9'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: ['pericarditis', 'cardiac-tamponade'],
      treatments: [],
      medications: [],
      tests: ['pulse-deficit']
    },
    quiz: [
      {
        q: 'מהי ירידת הערך הסיסטולי המגדירה Pulsus Paradoxus?',
        options: [
          '5 mmHg לפחות',
          '10 mmHg לפחות',
          '20 mmHg לפחות',
          '30 mmHg לפחות'
        ],
        answer: 1,
        explain: 'Pulsus Paradoxus מוגדר כירידה של 10 mmHg לפחות בערך הסיסטולי בזמן שאיפה (Inspirium).',
        src: ['hemodynamics-tests:p9']
      },
      {
        q: 'באיזה שלב של הנשימה מתרחשת הירידה בערך הסיסטולי ב-Pulsus Paradoxus?',
        options: [
          'בזמן נשיפה (Expirium)',
          'בזמן שאיפה (Inspirium)',
          'בזמן כל מחזור הנשימה באופן שווה',
          'רק במנוחה'
        ],
        answer: 1,
        explain: 'הירידה בערך הסיסטולי ב-Pulsus Paradoxus מתרחשת בזמן שאיפה (Inspirium).',
        src: ['hemodynamics-tests:p9']
      }
    ]
  },
  {
    id: 'beta-adrenergic-receptors',
    nameHe: 'קולטני בטא אדרנרגיים (β1 / β2)',
    nameEn: 'Beta-adrenergic receptors (beta1 / beta2)',
    aka: ['β1', 'β2', 'Beta1', 'Beta2', 'בטא-אדרנרגי'],
    category: 'hemodynamics',
    summary: 'יש שני סוגי קולטני בטא: β1 בלב, המעלה את קצב הלב, את עוצמת ההתכווצות ואת מהירות ההולכה; ו-β2 בריאות ובכלי הדם, הגורם להרחבת כלי הדם, לברונכודילטור ולהרפיית שרירים חלקים.',
    sections: [
      { kind: 'definition', title: 'סוגי הקולטנים', items: [
        { t: '**β1** (Beta1) – קולטן בלב.', src: ['hemodynamics-tests:p12'] },
        { t: '**β2** (Beta2) – קולטן בריאות.', src: ['hemodynamics-tests:p12'] }
      ] },
      { kind: 'findings', title: 'השפעות β1', items: [
        { t: 'β1 מעלה את קצב הלב, את עוצמת ההתכווצות ואת מהירות ההולכה.', src: ['hemodynamics-tests:p12'] },
        { t: 'β1 מעלה את הפרשת Renin.', src: ['hemodynamics-tests:p12'] }
      ] },
      { kind: 'findings', title: 'השפעות β2', items: [
        { t: 'β2 גורם להרחבת כלי דם, לברונכודילטור ולהרפיית שרירים חלקים.', src: ['hemodynamics-tests:p12'] }
      ] },
      { kind: 'findings', title: 'בטא-בלוקרס', items: [
        { t: 'בטא-בלוקרס: ירידה בקצב הלב (β1).', src: ['hemodynamics-tests:p12'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: [],
      treatments: [],
      medications: ['beta-blockers', 'epinephrine'],
      tests: ['chronotropic-effect', 'inotropic-effect', 'dromotropic-effect']
    },
    quiz: [
      {
        q: 'איזה קולטן בטא נמצא בלב?',
        options: [
          'β2',
          'Renin',
          'β1',
          'ADH'
        ],
        answer: 2,
        explain: 'הקולטן שנמצא בלב הוא β1. β2 משויך להרחבת כלי דם ולברונכודילטור.',
        src: ['hemodynamics-tests:p12']
      },
      {
        q: 'איזו השפעה מיוחסת ל-β2?',
        options: [
          'עלייה בקצב הלב',
          'הרחבת כלי דם וברונכודילטור',
          'עלייה במהירות ההולכה ב-AV',
          'עלייה בעוצמת ההתכווצות'
        ],
        answer: 1,
        explain: 'β2 גורם להרחבת כלי דם, לברונכודילטור ולהרפיית שרירים חלקים. עלייה בקצב, בעוצמה ובמהירות ההולכה מיוחסת ל-β1.',
        src: ['hemodynamics-tests:p12']
      }
    ]
  },
  {
    id: 'chronotropic-effect',
    nameHe: 'השפעה כרונוטרופית',
    nameEn: 'Chronotropic effect',
    aka: ['Chronotropic', 'כרונוטרופי'],
    category: 'hemodynamics',
    summary: 'Chronotropic הוא שינוי בקצב (מהירות) התכווצות הלב. השפעה חיובית מעלה את הדופק, ושלילית מורידה אותו.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: '**Chronotropic** = שינוי מהירות התכווצות הלב.', src: ['hemodynamics-tests:p12'] }
      ] },
      { kind: 'findings', title: 'השפעה חיובית', items: [
        { t: 'אדרנלין מעלה את הדופק, ולכן ההשפעה שלו על הכרונוטרופי חיובית.', src: ['hemodynamics-tests:p12'] }
      ] },
      { kind: 'findings', title: 'השפעה שלילית', items: [
        { t: 'תרופה שמורידה את הדופק (בטא-בלוקרס) היא בעלת השפעה שלילית על הכרונוטרופי.', src: ['hemodynamics-tests:p12'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: [],
      treatments: [],
      medications: ['epinephrine', 'beta-blockers', 'catecholamines'],
      tests: ['beta-adrenergic-receptors', 'inotropic-effect', 'dromotropic-effect', 'baroreceptor-reflex']
    },
    quiz: [
      {
        q: 'מהי השפעה כרונוטרופית?',
        options: [
          'שינוי מהירות ההולכה ב-AV Node',
          'שינוי עוצמת התכווצות הלב',
          'שינוי מהירות (קצב) התכווצות הלב',
          'שינוי הפרש הדופק בין חוד הלב לדופק הרדיאלי'
        ],
        answer: 2,
        explain: 'Chronotropic הוא שינוי מהירות (קצב) התכווצות הלב. מהירות ההולכה ב-AV היא Dromotropic, ועוצמת ההתכווצות היא Inotropic.',
        src: ['hemodynamics-tests:p12']
      },
      {
        q: 'איזו קבוצת תרופות מורידה דופק, כלומר פועלת כהשפעה כרונוטרופית שלילית?',
        options: [
          'אדרנלין',
          'בטא-בלוקרס',
          'Renin',
          'ADH'
        ],
        answer: 1,
        explain: 'בטא-בלוקרס מורידים דופק, בעוד שאדרנלין מעלה אותו.',
        src: ['hemodynamics-tests:p12']
      }
    ]
  },
  {
    id: 'dromotropic-effect',
    nameHe: 'השפעה דרומוטרופית',
    nameEn: 'Dromotropic effect',
    aka: ['Dromotropic', 'דרומוטרופי'],
    category: 'hemodynamics',
    summary: 'Dromotropic הוא שינוי במהירות ההולכה דרך צומת ה-AV (AV-Node).',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: '**Dromotropic** = שינוי במהירות הולכה ב-AV-Node.', src: ['hemodynamics-tests:p12'] }
      ] },
      { kind: 'findings', title: 'קשר לקולטן β1', items: [
        { t: 'β1 מעלה את מהירות ההולכה.', src: ['hemodynamics-tests:p12'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: [],
      treatments: [],
      medications: [],
      tests: ['beta-adrenergic-receptors', 'chronotropic-effect', 'inotropic-effect']
    },
    quiz: [
      {
        q: 'השפעה דרומוטרופית היא שינוי ב:',
        options: [
          'קצב הלב (הדופק)',
          'עוצמת התכווצות הלב',
          'ההפרש בין דופק בחוד הלב לדופק הרדיאלי',
          'מהירות ההולכה ב-AV-Node'
        ],
        answer: 3,
        explain: 'Dromotropic הוא שינוי במהירות ההולכה ב-AV-Node. קצב הלב הוא Chronotropic, ועוצמת ההתכווצות היא Inotropic.',
        src: ['hemodynamics-tests:p12']
      },
      {
        q: 'מה ההבדל בין השפעה כרונוטרופית להשפעה דרומוטרופית?',
        options: [
          'כרונוטרופית – עוצמה; דרומוטרופית – קצב',
          'שתיהן מתייחסות לעוצמת ההתכווצות',
          'כרונוטרופית – קצב; דרומוטרופית – מהירות ההולכה ב-AV',
          'שתיהן מתייחסות למהירות ההולכה ב-AV'
        ],
        answer: 2,
        explain: 'Chronotropic הוא שינוי בקצב הלב, ו-Dromotropic הוא שינוי במהירות ההולכה ב-AV-Node.',
        src: ['hemodynamics-tests:p12']
      }
    ]
  },
  {
    id: 'inotropic-effect',
    nameHe: 'השפעה אינוטרופית',
    nameEn: 'Inotropic effect',
    aka: ['Inotropic', 'אינוטרופי'],
    category: 'hemodynamics',
    summary: 'Inotropic הוא שינוי בעוצמת התכווצות שריר הלב. ההשפעה יכולה להיות חיובית (עלייה בעוצמה) או שלילית.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: '**Inotropic** = שינוי עוצמת התכווצות של הלב.', src: ['hemodynamics-tests:p12'] },
        { t: 'ההשפעה יכולה להיות חיובית או שלילית.', src: ['hemodynamics-tests:p12'] }
      ] },
      { kind: 'findings', title: 'השפעה חיובית', items: [
        { t: 'β1 מעלה את עוצמת ההתכווצות – זוהי השפעה אינוטרופית חיובית.', src: ['hemodynamics-tests:p12'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: [],
      treatments: [],
      medications: [],
      tests: ['beta-adrenergic-receptors', 'chronotropic-effect', 'dromotropic-effect']
    },
    quiz: [
      {
        q: 'מהי השפעה אינוטרופית?',
        options: [
          'שינוי מהירות התכווצות (קצב) הלב',
          'שינוי מהירות ההולכה ב-AV-Node',
          'ההפרש בין קצב בחוד הלב לדופק הרדיאלי',
          'שינוי עוצמת התכווצות הלב'
        ],
        answer: 3,
        explain: 'Inotropic הוא שינוי עוצמת התכווצות הלב. שינוי קצב הוא Chronotropic, ושינוי הולכה הוא Dromotropic.',
        src: ['hemodynamics-tests:p12']
      },
      {
        q: 'מה β1 עושה לעוצמת התכווצות הלב?',
        options: [
          'מורידה אותה',
          'אינו משפיע עליה',
          'מעלה אותה',
          'מאטה את מהירות ההולכה'
        ],
        answer: 2,
        explain: 'β1 מעלה את עוצמת התכווצות הלב, וכן את הקצב ואת מהירות ההולכה ב-AV.',
        src: ['hemodynamics-tests:p12']
      }
    ]
  },
  {
    id: 'pulse-deficit',
    nameHe: 'גירעון דופק',
    nameEn: 'Pulse deficit',
    aka: ['Pulse Deficit', 'הבדל בין קצב לדופק'],
    category: 'hemodynamics',
    summary: 'Pulse deficit הוא ההבדל בין הקצב הנמדד בחוד הלב לבין הדופק הרדיאלי. הוא מתקשר לתחושת "פעימה חסרה" ולפעימות מוקדמות (PAC).',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: '**Pulse Deficit** = הבדל בין הקצב בחוד הלב לבין הדופק הרדיאלי.', src: ['hemodynamics-tests:p12'] }
      ] },
      { kind: 'findings', title: 'תחושת המטופל', items: [
        { t: 'מטופל יכול להרגיש ש"פעימה חסרה לו".', src: ['ecg2-atrial:p17'] }
      ] },
      { kind: 'causes', title: 'גורמים', items: [
        { t: 'גורמים באוכלוסייה בריאה: קפאין, ניקוטין ואלכוהול.', src: ['ecg2-atrial:p17'] },
        { t: 'במחלות: מתיחה של המיוקרד בעליות – היפרוולמיה, חרדה, היפוקלמיה, מצב היפרמטבולי, חום, איסכמיה או אוטם בעליות, סינוס טכיקרדיה, Cor Pulmonale.', src: ['ecg2-atrial:p17'] }
      ] }
    ],
    teacherNotes: [
      { t: 'הביטוי "פעימה חסרה" מופיע בהקשר של PAC.', src: ['ecg2-atrial:p15'] }
    ],
    related: {
      conditions: ['pac', 'svt'],
      treatments: [],
      medications: [],
      tests: ['pulsus-paradoxus']
    },
    quiz: [
      {
        q: 'מהו Pulse Deficit?',
        options: [
          'מספר הפעימות המוקדמות בדקה',
          'הבדל בין קצב בחוד הלב לבין דופק רדיאלי',
          'הבדל בין הערך הסיסטולי לדיאסטולי',
          'ירידה של 10 mmHg בערך הסיסטולי בזמן שאיפה'
        ],
        answer: 1,
        explain: 'Pulse Deficit הוא ההבדל בין קצב בחוד הלב לדופק הרדיאלי. ירידה של 10 mmHg בערך הסיסטולי בזמן שאיפה מתארת Pulsus Paradoxus.',
        src: ['hemodynamics-tests:p12', 'hemodynamics-tests:p9']
      },
      {
        q: 'איזה ממצא מתאים לתחושה של מטופל ש"פעימה חסרה לו"?',
        options: [
          'Pulse Pressure',
          'Pulsus Paradoxus',
          'Atrial Kick',
          'Pulse Deficit'
        ],
        answer: 3,
        explain: 'התחושה של פעימה חסרה מתאימה ל-Pulse Deficit, שבו קצב בחוד הלב גבוה מהדופק הרדיאלי.',
        src: ['ecg2-atrial:p17']
      }
    ]
  }
);
