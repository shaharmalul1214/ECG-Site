window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'nsr',
    nameHe: 'קצב סינוס תקין',
    nameEn: 'Normal Sinus Rhythm (NSR)',
    aka: ['NSR', 'Normal Sinus Rhythm', 'Normal Sinus', 'קצב סינוסי תקין'],
    category: 'sinus',
    summary: 'קצב סינוס תקין (NSR) – האימפולס החשמלי נוצר ב-S.A Node ועובר בהולכה תקינה. באק"ג מזהים אותו לפי הקיצוב, הקצב, גל P, ה-QRS ומרווח ה-PR.',
    ecg: { gen: 'nsr', real: ['NORM'] },
    criteria: {
      rhythm: 'סדיר',
      rate: 'פחות מ-100 פעימות בדקה',
      p: 'לפני כל QRS',
      qrs: 'צר'
    },
    criteriaSrc: ['ecg2-atrial:p2', 'ecg5-electrolytes:p9', 'ecg5-electrolytes:p23'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'קצב סינוס תקין (NSR) – האימפולס החשמלי (הקצב והקיצוב) מתחיל ב-S.A Node ועובר בהולכה תקינה.', src: ['ecg2-atrial:p2'] },
          { t: 'באק"ג בודקים: קיצוב, קצב עליות וחדרים, QRS (משך ומבנה), גל P, מרווח PR ויחס P:QRS.', src: ['ecg2-atrial:p2'] },
          { t: 'NSR נמצא בקבוצת ה-SA-Node, לצד Sinus Tachycardia, Sinus Bradycardia ו-Sinus Arrhythmia.', src: ['ecg5-electrolytes:p8'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קיצוב סדיר; גל P נראה לפני כל QRS; QRS צר.', src: ['ecg2-atrial:p2'] },
          { t: 'בדוגמה נוספת של NSR: קצב סדיר, QRS צרים וגל T אחרי כל QRS.', src: ['ecg5-electrolytes:p23'] },
          { t: 'ב-"If EKG Rhythms Were Songs" מופיע Normal Sinus כקומפלקסים צרים וסדירים.', src: ['ecg4-pacemakers-blocks:p41'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'קצב ה-PVC תלוי בקצב הבסיסי, שיכול להיות סינוס, פרפור עליות ועוד.', src: ['ecg3-ventricular:p11'] },
          { t: 'ב-PVC: פעימות סינוס צרות עם גל P לפני כל QRS צר, ופעימה רחבה מוקדמת אחת.', src: ['ecg3-ventricular:p3'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: NSR הוא קצב סדיר בפחות מ-100 פעימות בדקה.', src: ['ecg5-electrolytes:p9'] },
      { t: 'לזכור: סינוס = SA Node.', src: ['ecg2-atrial:p5'] }
    ],
    related: {
      conditions: ['sinus-brady', 'sinus-tachy', 'sinus-arrhythmia', 'pvc', 'dysrhythmia'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מהו מקור האימפולס החשמלי בקצב סינוס תקין (NSR)?', options: ['A.V Node', 'Ventricle', 'S.A Node', 'Atrium'], answer: 2, explain: 'בקצב סינוס תקין האימפולס החשמלי נוצר ב-S.A Node ועובר בהולכה תקינה.', src: ['ecg2-atrial:p2'] },
      { q: 'מה מאפיין את גל P בקצב סינוס תקין?', options: ['נראה לפני כל QRS', 'אינו נראה לעולם', 'נראה רק אחרי כל שני QRS', 'נראה אחרי כל QRS'], answer: 0, explain: 'בקצב סינוס תקין גל P נראה לפני כל QRS, והקיצוב סדיר.', src: ['ecg2-atrial:p2'] },
      { q: 'מהו קצב הלב בקצב סינוס תקין (NSR)?', options: ['מעל 100 פעימות בדקה', 'מתחת ל-60 פעימות בדקה', 'לא סדיר', 'פחות מ-100 פעימות בדקה'], answer: 3, explain: 'קצב סינוס תקין הוא סדיר ופחות מ-100 פעימות בדקה. טכיקרדיה סינוסית מוגדרת מעל 100, וברדיקרדיה סינוסית מתחת ל-60.', src: ['ecg5-electrolytes:p9', 'ecg2-atrial:p6', 'ecg2-atrial:p9'] }
    ]
  },
  {
    id: 'sinus-tachy',
    nameHe: 'טכיקרדיה סינוסית',
    nameEn: 'Sinus Tachycardia (ST)',
    aka: ['ST', 'S.Tachycardia', 'Sinus Tachycardia', 'טכיקרדיה סינוסית'],
    category: 'sinus',
    summary: 'טכיקרדיה סינוסית – קצב סינוס מעל 100 פעימות בדקה, שהאימפולס שלו נוצר ב-S.A Node. הגורמים כוללים סטרס, תרופות, חומרים סטימולנטים, סמים ממריצים, שינוי בטונוס האוטונומי ו-POTS.',
    ecg: { gen: 'sinus-tachy', real: ['STACH'] },
    criteria: {
      rhythm: 'סדיר',
      rate: 'מעל 100 פעימות בדקה',
      p: 'תקין ובעל צורה קבועה; תמיד בא לפני QRS; יכול להיות "מוחבא" בגל T',
      pr: 'בין 0.12 ל-0.20 שניות',
      qrs: 'תקין'
    },
    criteriaSrc: ['ecg2-atrial:p6', 'ecg2-atrial:p16'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'טכיקרדיה סינוסית (Sinus Tachycardia, ST): האימפולס נוצר ב-S.A Node, והקצב מעל 100 פעימות בדקה.', src: ['ecg2-atrial:p6'] },
          { t: 'Sinus Tachycardia נמצא בקבוצת ה-SA-Node, לצד Sinus Bradycardia ו-Sinus Arrhythmia.', src: ['ecg2-atrial:p5', 'ecg5-electrolytes:p8'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קיצוב סדיר; QRS תקין (צר); גל P תקין ובעל צורה קבועה, תמיד לפני QRS, ויכול להיות "מוחבא" בגל T.', src: ['ecg2-atrial:p6'] },
          { t: 'מרווח PR בין 0.12 ל-0.20 שניות.', src: ['ecg2-atrial:p6'] },
          { t: 'באק"ג של ST: QRS צרים וקצב סדיר.', src: ['ecg5-electrolytes:p19'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'סטרס גופני או מנטלי; ירידה חדה בלחץ דם, אנמיה, היפוולמיה, היפרוולמיה, שוק, אי ספיקת לב, כאב, מצבים היפרמטבוליים, חום, התעמלות וחרדה.', src: ['ecg2-atrial:p7'] },
          { t: 'תרופות: קטכולאמינים (Catecholamines), אמינופילין, אטרופין.', src: ['ecg2-atrial:p7'] },
          { t: 'חומרים סטימולנטים: קפאין, אלכוהול, ניקוטין.', src: ['ecg2-atrial:p7'] },
          { t: 'סמים ממריצים: אמפטמינים, קוקאין, אקסטזי.', src: ['ecg2-atrial:p7'] },
          { t: 'הגברת טונוס סימפתטי וירידה בטונוס פאראסימפתטי.', src: ['ecg2-atrial:p7'] },
          { t: 'חוסר תפקוד של המערכת האוטונומית (Postural Orthostatic Tachycardia Syndrome) – ראו POTS.', src: ['ecg2-atrial:p7'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'הטיפול הוא בגורם, ותלוי בחומרת הסימפטומים.', src: ['ecg2-atrial:p8'] },
          { t: 'כש-QRS צר: חוסמי בטא וחוסמי קלציום.', src: ['ecg2-atrial:p8'] },
          { t: 'גירוי עצב הוואגוס (Vagus).', src: ['ecg2-atrial:p8'] },
          { t: 'כש-QRS רחב: Sotalol, Amiodarone ו-Procainamide.', src: ['ecg2-atrial:p8'] },
          { t: 'במקרים שאינם מגיבים לטיפול ניתן לשקול Cardioversion מסונכרן או Ablation.', src: ['ecg2-atrial:p8'] },
          { t: 'ב-POTS: נוזלים, נתרן וחבישות אלסטיות ברגליים; נמנעים מקפאין ומעמידה ממושכת (ראו POTS).', src: ['ecg2-atrial:p8'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעה "Sinus tachycardia without a pulse" בהקשר של PEA (slow PEA), ואילו טכיקרדיה סינוסית מוגדרת כקצב מעל 100 פעימות בדקה. הקשר ביניהם אינו מוסבר בחומר.', src: ['ecg3-ventricular:p28', 'ecg2-atrial:p6'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: חוסמי בטא וחוסמי קלציום הם כרונוטרופים שליליים.', src: ['ecg2-atrial:p8'] }
    ],
    related: {
      conditions: ['nsr', 'sinus-brady', 'sinus-arrhythmia', 'tachyarrhythmia', 'pots', 'svt', 'pea', 'pac', 'dysrhythmia', 'smoking', 'hypotension', 'heart-failure'],
      treatments: ['vagal-maneuvers', 'cardioversion', 'ablation', 'fluid-intake', 'treat-underlying-cause'],
      medications: ['beta-blockers', 'calcium-channel-blockers', 'sotalol', 'amiodarone', 'procainamide', 'catecholamines', 'atropine', 'theophylline'],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מהו קצב הלב בטכיקרדיה סינוסית?', options: ['מעל 100 פעימות בדקה', 'סדיר בין 60 ל-100 פעימות בדקה', 'מתחת ל-60 פעימות בדקה', 'לא סדיר'], answer: 0, explain: 'טכיקרדיה סינוסית היא קצב סינוס מעל 100 פעימות בדקה, והאימפולס נוצר ב-S.A Node.', src: ['ecg2-atrial:p6'] },
      { q: 'איזו קבוצת תרופות מתאימה לטיפול בטכיקרדיה סינוסית כש-QRS צר?', options: ['Sotalol, Amiodarone, Procainamide', 'בטא בלוקרס וחוסמי קלציום', 'Digoxin', 'Lidocaine'], answer: 1, explain: 'כש-QRS צר מטפלים בבטא בלוקרס ובחוסמי קלציום. כש-QRS רחב נבחרות Sotalol, Amiodarone או Procainamide.', src: ['ecg2-atrial:p8'] },
      { q: 'איזה מהבאים הוא גורם לטכיקרדיה סינוסית?', options: ['היפוטירואידיזם', 'חוסמי בטא', 'תרופות שמדכאות קצב', 'קפאין'], answer: 3, explain: 'קפאין הוא חומר סטימולנטי שנמנה בין הגורמים לטכיקרדיה סינוסית. היפוטירואידיזם, חוסמי בטא ותרופות שמדכאות קצב הם גורמים לברדיקרדיה.', src: ['ecg2-atrial:p7', 'ecg2-atrial:p10'] }
    ]
  },
  {
    id: 'sinus-brady',
    nameHe: 'ברדיקרדיה סינוסית',
    nameEn: 'Sinus Bradycardia',
    aka: ['Sinus Bradycardia', 'S.Bradycardia', 'SB', 'ברדיקרדיה סינוסית'],
    category: 'sinus',
    summary: 'ברדיקרדיה סינוסית – קצב סינוס איטי של פחות מ-60 פעימות בדקה, שהאימפולס שלו נוצר ב-S.A Node. מפורטים גורמים לברדיקרדיה וטיפול בה.',
    ecg: { gen: 'sinus-brady', real: ['SBRAD'] },
    criteria: {
      rhythm: 'סדיר',
      rate: 'פחות מ-60 פעימות בדקה',
      p: 'תקין ובעל צורה קבועה; תמיד בא לפני QRS (גל P קטן)',
      pr: 'בין 0.12 ל-0.20 שניות',
      qrs: 'תקין (צר)'
    },
    criteriaSrc: ['ecg2-atrial:p9', 'ecg2-atrial:p16'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'האימפולס החשמלי נוצר ב-S.A Node, והקצב פחות מ-60 פעימות בדקה.', src: ['ecg2-atrial:p9'] },
          { t: 'Sinus Bradycardia נמצא בקבוצת ה-SA-Node, לצד Sinus Tachycardia ו-Sinus Arrhythmia.', src: ['ecg2-atrial:p5', 'ecg5-electrolytes:p8'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קיצוב סדיר; QRS תקין (צר ודק); גל P תקין ובעל צורה קבועה, תמיד לפני QRS; מרווח PR בין 0.12 ל-0.20 שניות.', src: ['ecg2-atrial:p9'] },
          { t: 'גל P קטן לפני כל QRS.', src: ['ecg2-atrial:p9'] },
          { t: 'בין הקומפלקסים יש גלים רחבים ומעוגלים (ST/T).', src: ['ecg2-atrial:p9'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'שינה, ספורטאים, היפוטירואידיזם (Hypothyroidism), גירוי ואגאלי (Vagal).', src: ['ecg2-atrial:p10'] },
          { t: 'תרופות שמדכאות קצב: חוסמי קלציום, Amiodarone, חוסמי בטא.', src: ['ecg2-atrial:p10'] },
          { t: 'לחץ תוך גולגולתי גבוה, אוטם תחתון.', src: ['ecg2-atrial:p10'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'טיפול בסיבה ונוזלים.', src: ['ecg2-atrial:p11'] },
          { t: 'אטרופין לוריד (Atropine IV), קיצוב חיצוני, קטכולאמינים (Catecholamines).', src: ['ecg2-atrial:p11'] },
          { t: 'למטופלים שמקבלים חוסמי בטא יכול לעזור Glucagon להעלאת הדופק.', src: ['ecg2-atrial:p11', 'ecg2-atrial:p10'] },
          { t: 'קוצב לב.', src: ['ecg2-atrial:p11'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'Theophylline – למטופלים אחרי השתלת לב, אוטם תחתון (MI תחתון) ופגיעה בחוט השדרה. (בחומר הקורס אין הסבר להקשר)', src: ['ecg2-atrial:p11'] }
        ]
      }
    ],
    related: {
      conditions: ['bradycardia', 'nsr', 'sinus-arrhythmia', 'av-block', 'sinus-tachy', 'dysrhythmia', 'inferior-mi'],
      treatments: ['transcutaneous-pacing', 'permanent-pacemaker', 'temporary-pacemaker', 'fluid-intake', 'treat-underlying-cause'],
      medications: ['atropine', 'catecholamines', 'glucagon', 'theophylline', 'beta-blockers', 'calcium-channel-blockers', 'amiodarone', 'epinephrine'],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מהו קצב הלב בברדיקרדיה סינוסית?', options: ['מעל 100 פעימות בדקה', 'בין 60 ל-100 פעימות בדקה', 'פחות מ-60 פעימות בדקה', 'לא סדיר בלבד'], answer: 2, explain: 'ברדיקרדיה סינוסית היא קצב סינוס איטי, של פחות מ-60 פעימות בדקה.', src: ['ecg2-atrial:p9'] },
      { q: 'איזו תרופה משמשת לטיפול בברדיקרדיה סינוסית בהזרקה לוריד?', options: ['אטרופין (Atropine IV)', 'Lidocaine', 'Amiodarone', 'Digoxin'], answer: 0, explain: 'לטיפול בברדיקרדיה ניתן אטרופין לוריד. Amiodarone הוא תרופה שמדכאת קצב, ולכן הוא גורם לברדיקרדיה ולא טיפול בה.', src: ['ecg2-atrial:p11', 'ecg2-atrial:p10'] },
      { q: 'איזו קבוצת תרופות נמנית בין הגורמים לברדיקרדיה סינוסית?', options: ['קטכולאמינים', 'תרופות שמדכאות קצב (כגון Amiodarone וחוסמי בטא)', 'סמים ממריצים', 'חומרים סטימולנטים'], answer: 1, explain: 'תרופות שמדכאות קצב, כמו חוסמי קלציום, Amiodarone וחוסמי בטא, הן גורמים לברדיקרדיה. קטכולאמינים, חומרים סטימולנטים וסמים ממריצים הם גורמים לטכיקרדיה.', src: ['ecg2-atrial:p10', 'ecg2-atrial:p7'] }
    ]
  },
  {
    id: 'bradycardia',
    nameHe: 'ברדיקרדיה',
    nameEn: 'Bradycardia (Bradyarrhythmia)',
    aka: ['Bradyarrhythmia', 'הפרעת קצב איטית', 'ברדיקרדיה'],
    category: 'other',
    summary: 'ברדיקרדיה (Bradyarrhythmia) – הפרעת קצב איטית. מתבטאת בסחרחורות ובעליית SV, עם או בלי פגיעה בתפוקת הלב. סימפטומים מסוימים נחשבים בדרך כלל למצבים הדורשים טיפול מיידי.',
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'Bradyarrhythmia – הפרעת קצב איטית, שמתבטאת בסחרחורות ובעליית SV, עם או בלי פגיעה בתפוקת הלב.', src: ['ecg2-atrial:p4'] },
          { t: 'ברדיקרדיה סינוסית היא אחד הסוגים של ברדיקרדיה (ראו ברדיקרדיה סינוסית).', src: ['ecg2-atrial:p5', 'ecg2-atrial:p9'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימפטומים',
        items: [
          { t: 'סימפטומים כמו איבוד הכרה, חולשה קיצונית, לחץ דם נמוך מאוד, כאבים בחזה, זיעת יתר ובלבול – בדרך כלל מדובר במצבים הדורשים טיפול מיידי.', src: ['ecg2-atrial:p4'] },
          { t: 'סימפטומים הדורשים טיפול: קוצר נשימה, שינויים המודינמיים, שינויים במצב המנטלי או בהכרה, כאבים בחזה, ירידת לחץ דם, שינויים במקטע ST באק"ג ופעימות חדריות מוקדמות.', src: ['ecg2-atrial:p11'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'שינה, ספורטאים, היפוטירואידיזם, גירוי ואגאלי (Vagal).', src: ['ecg2-atrial:p10'] },
          { t: 'תרופות שמדכאות קצב: חוסמי קלציום, Amiodarone וחוסמי בטא.', src: ['ecg2-atrial:p10'] },
          { t: 'לחץ תוך גולגולתי גבוה ואוטם תחתון.', src: ['ecg2-atrial:p10'] },
          { t: 'RPDA (Rt. Posterior Descending Artery) – MI אחורי, תחתון: הפרעות קצב עלייתיות בעיקר, לחץ דם נמוך וברדיקרדיה.', src: ['cad6-coronary:p27'] },
          { t: 'RCA (Right Coronary Artery) – MI ימני, תחתון: פגיעה ב-SAN וב-AVN; הפרעות קצב: AV-block II ו-bradycardia.', src: ['cad6-coronary:p27'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'טיפול בסיבה ונוזלים.', src: ['ecg2-atrial:p11'] },
          { t: 'אטרופין לוריד (Atropine IV), קיצוב חיצוני וקטכולאמינים (Catecholamines).', src: ['ecg2-atrial:p11'] },
          { t: 'Theophylline למטופלים אחרי השתלת לב, MI תחתון ופגיעה בחוט השדרה. (בחומר הקורס אין הסבר להקשר)', src: ['ecg2-atrial:p11'] },
          { t: 'למטופלים שמקבלים חוסמי בטא יכול לעזור Glucagon להעלאת הדופק.', src: ['ecg2-atrial:p11', 'ecg2-atrial:p10'] },
          { t: 'קוצב לב.', src: ['ecg2-atrial:p11'] },
          { t: 'קוצבים עוריים (Transcutaneous) הם זמניים בלבד ועלולים להיות כואבים.', src: ['ecg4-pacemakers-blocks:p17'] },
          { t: 'שתי אלקטרודות חיצוניות מעבירות גירוי דרך עור המטופל (בד"כ מד"א) ושומרות על קצב במקרים של ברדיקרדיה קיצונית.', src: ['ecg4-pacemakers-blocks:p17'] }
        ]
      },
      {
        kind: 'nursing', title: 'התערבות אחות',
        items: [
          { t: 'בדיקה כל 4 שעות: אומדני בצקות, החזר קפילרי, כל הסימנים החיוניים, מצב העור, חיבור למוניטור ומעקב אחר בדיקות דם (אנזימים ואלקטרוליטים); תמיכה למשפחה.', src: ['ecg2-atrial:p4'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים ותופעות לוואי',
        items: [
          { t: 'לאחר בדיקות אבחון עלולה להופיע תגובה וזו-וגלית (vasovagal): Hypotension, Bradycardia ובחילות.', src: ['hemodynamics-tests:p53'] },
          { t: 'לחוסמי בטא (Beta-adrenergic blocking agents) תופעות לוואי: ירידת לחץ דם, Bradycardia, AV-block, אי ספיקת לב חדה, דיכאון, עייפות, סחרחורת וירידה בליבידו.', src: ['cad6-coronary:p39'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'לחץ הדופק (Pulse Pressure – הפרש בין לחץ דם סיסטולי לדיאסטולי) עולה, בין היתר, בברדיקרדיה (לצד זקנה, HTN ו-aortic regurgitation).', src: ['hemodynamics-tests:p16'] },
          { t: 'תרופות Class I (להפרעות קצב) מהוות סכנה של הארכת QT וברדיקרדיה.', src: ['ecg3-ventricular:p25'] },
          { t: 'בזמן הזרקת חומר ניגוד (CT) יש להדריך את המטופל על טעם מתכתי, גל חום, בחילות וירידה בדופק.', src: ['hemodynamics-tests:p37'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: בברדיקרדיה הדיאסטולה ארוכה, ובהפרעת קצב מהירה היא קצרה.', src: ['ecg2-atrial:p4'] },
      { t: 'לזכור בהתערבות האחות: כחול או חיוור.', src: ['ecg2-atrial:p4'] }
    ],
    related: {
      conditions: ['sinus-brady', 'av-block', 'inferior-mi', 'dysrhythmia', 'vasovagal-reaction', 'tachyarrhythmia', 'hypotension'],
      treatments: ['transcutaneous-pacing', 'temporary-pacemaker', 'permanent-pacemaker', 'treat-underlying-cause', 'fluid-intake', 'nursing-care-arrhythmia', 'vagal-maneuvers'],
      medications: ['atropine', 'glucagon', 'theophylline', 'catecholamines', 'beta-blockers', 'iodinated-contrast', 'calcium-channel-blockers'],
      tests: ['ecg', 'cardiac-catheterization', 'cardiac-cycle', 'cardiac-output', 'stroke-volume', 'pulse-pressure']
    },
    quiz: [
      { q: 'איזה סימפטום של הפרעת קצב איטית מחייב בדרך כלל טיפול מיידי?', options: ['סחרחורת קלה', 'עייפות קלה', 'איבוד הכרה', 'אי שקט'], answer: 2, explain: 'סימפטומים כמו איבוד הכרה, חולשה קיצונית, לחץ דם נמוך מאוד, כאבים בחזה, זיעת יתר או בלבול בדרך כלל מחייבים טיפול מיידי.', src: ['ecg2-atrial:p4'] },
      { q: 'איזה טיפול זמני דרך העור משמש לשמירה על קצב במקרה של ברדיקרדיה קיצונית?', options: ['קוצבים עוריים (Transcutaneous)', 'ניתוח עוקף עורקים (CABG)', 'אבלציה', 'צנתור PCI'], answer: 0, explain: 'קוצבים עוריים הם זמניים בלבד, ומשמשים לשמירה על קצב במקרים של ברדיקרדיה קיצונית.', src: ['ecg4-pacemakers-blocks:p17'] },
      { q: 'איזו תרופה יכולה לעזור להעלאת הדופק במטופלים שמקבלים חוסמי בטא ויש להם ברדיקרדיה?', options: ['Amiodarone', 'Lidocaine', 'Digoxin', 'Glucagon'], answer: 3, explain: 'למטופלים שמקבלים חוסמי בטא יכול לעזור Glucagon להעלאת הדופק.', src: ['ecg2-atrial:p11', 'ecg2-atrial:p10'] }
    ]
  },
  {
    id: 'tachyarrhythmia',
    nameHe: 'הפרעת קצב מהירה',
    nameEn: 'Tachyarrhythmia',
    aka: ['Tachyarrhythmia', 'הפרעת קצב מהירה', 'טכיקרדיה'],
    category: 'other',
    summary: 'הפרעת קצב מהירה (Tachyarrhythmia) – פוגעת בהספקת הדם לשריר הלב (דיאסטולה קצרה) ובתפוקת הלב (SV נמוך). בצורה כרונית יכולה לגרום לאי ספיקת לב.',
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'Tachyarrhythmia – פגיעה בהספקת הדם לשריר הלב (דיאסטולה קצרה) ובתפוקת הלב (SV נמוך).', src: ['ecg2-atrial:p4'] },
          { t: 'לצידה נמצאת הפרעת הקצב האיטית (Bradyarrhythmia), ראו ברדיקרדיה.', src: ['ecg2-atrial:p4'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימפטומים',
        items: [
          { t: 'אי שקט, כאבים בחזה, ירידה של לחץ דם, קושי בנשימה, התעלפות.', src: ['ecg2-atrial:p4'] },
          { t: 'בצורה כרונית יכולות לגרום לאי ספיקת לב.', src: ['ecg2-atrial:p4'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'הטיפול בטכיקרדיה סינוסית תלוי בגורם ובחומרת הסימפטומים (ראו טכיקרדיה סינוסית).', src: ['ecg2-atrial:p8'] }
        ]
      },
      {
        kind: 'nursing', title: 'התערבות אחות',
        items: [
          { t: 'בדיקה כל 4 שעות: אומדני בצקות, החזר קפילרי, כל הסימנים החיוניים, מצב העור, חיבור למוניטור ומעקב אחר בדיקות דם (אנזימים ואלקטרוליטים); תמיכה למשפחה.', src: ['ecg2-atrial:p4'] }
        ]
      }
    ],
    related: {
      conditions: ['sinus-tachy', 'dysrhythmia', 'bradycardia', 'pots', 'afib', 'svt', 'palpitations'],
      treatments: ['cardioversion', 'ablation', 'vagal-maneuvers', 'fluid-intake', 'nursing-care-arrhythmia'],
      medications: ['beta-blockers', 'calcium-channel-blockers', 'sotalol', 'amiodarone', 'procainamide', 'catecholamines'],
      tests: ['ecg', 'eps', 'cardiac-cycle', 'cardiac-output', 'stroke-volume']
    },
    quiz: [
      { q: 'מה הפגיעה בהספקת הדם לשריר הלב בהפרעת קצב מהירה?', options: ['דיאסטולה ארוכה', 'SV עולה', 'דיאסטולה קצרה', 'תפוקת לב עולה'], answer: 2, explain: 'בהפרעת קצב מהירה ההספקה לשריר הלב נפגעת משום שהדיאסטולה מתקצרת.', src: ['ecg2-atrial:p4'] },
      { q: 'מה עלול להתפתח בצורה כרונית בהפרעות קצב מהירות?', options: ['אי ספיקת לב', 'אנמיה', 'שבץ מוחי', 'צנתור לב'], answer: 0, explain: 'בצורה כרונית יכולות הפרעות קצב מהירות לגרום לאי ספיקת לב.', src: ['ecg2-atrial:p4'] }
    ]
  },
  {
    id: 'dysrhythmia',
    nameHe: 'הפרעת קצב (דיסריתמיה)',
    nameEn: 'Dysrhythmia',
    aka: ['Dysrhythmia', 'הפרעת קצב', 'arrhythmia', 'הפרעות קצב'],
    category: 'other',
    summary: 'דיסריתמיה (Dysrhythmia) – אי סדירות בקצב הלב בתדירות ו/או במבנה. קצב לא סדיר מוביל לעבודת לב לא יעילה. ההפרעה נקראת על שם האתר בו נוצרה.',
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'דיסריתמיה – אי סדירות בתדירות ו/או במבנה של קצב הלב; קצב לא סדיר מוביל לעבודת לב לא יעילה.', src: ['ecg2-atrial:p3'] },
          { t: 'ההפרעה נקראת על שם האתר שבו נוצרה.', src: ['ecg2-atrial:p3'] },
          { t: 'באק"ג אפשר לזהות את ההפרעה: מה (what), מתי (when) ומאיפה (where).', src: ['ecg2-atrial:p3'] }
        ]
      },
      {
        kind: 'types', title: 'סיווג לפי מקור ההפרעה',
        items: [
          { t: 'מקור ב-SA-Node: NSR, Sinus Tachycardia, Sinus Bradycardia ו-Sinus Arrhythmia.', src: ['ecg5-electrolytes:p8'] },
          { t: 'Atrium: PAC/APB ו-Atrial Fibrillation (RAF, CAF, PAF).', src: ['ecg5-electrolytes:p8'] },
          { t: 'Ventricular: PVC/VPB, VT, VF ו-Asystole.', src: ['ecg5-electrolytes:p8'] },
          { t: 'AV-Node: SVT/AVNRT, AV-Block I, II (Mobitz 1, 2) ו-III (complete).', src: ['ecg5-electrolytes:p8'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימפטומים והשלכות',
        items: [
          { t: 'הפרעות קצב יכולות להתגלות לראשונה באמצעות שינויים המודינמיים או במקרה.', src: ['ecg2-atrial:p3'] },
          { t: 'הסימפטומים של הפרעות קצב מהירות ואיטיות מפורטים בערכים Tachyarrhythmia ו-Bradycardia.', src: ['ecg2-atrial:p4'] }
        ]
      },
      {
        kind: 'nursing', title: 'הדרכה למטופל',
        items: [
          { t: 'לפנות לרופא אם קיימים: קוצר נשימה, איבוד הכרה, בצקות, הפרעות קצב מהירות/איטיות.', src: ['cad6-coronary:p54'] }
        ]
      }
    ],
    related: {
      conditions: ['tachyarrhythmia', 'bradycardia', 'sinus-brady', 'sinus-tachy', 'sinus-arrhythmia', 'nsr', 'pac', 'afib', 'pvc', 'vt', 'vf', 'asystole', 'svt', 'av-block'],
      treatments: ['nursing-care-arrhythmia'],
      medications: [],
      tests: ['ecg', 'cardiac-monitor', 'cardiac-catheterization', 'left-heart-catheterization']
    },
    quiz: [
      { q: 'מה הכוונה ב"דיסריתמיה" (Dysrhythmia)?', options: ['קצב סדיר מעל 100 פעימות', 'האטה בקצב בלבד', 'אי סדירות בתדירות ו/או במבנה של הקצב', 'ירידה בלחץ הדם בלבד'], answer: 2, explain: 'דיסריתמיה היא אי סדירות בתדירות ו/או במבנה של הקצב, והקצב הלא סדיר מוביל לעבודת לב לא יעילה.', src: ['ecg2-atrial:p3'] },
      { q: 'לפי מה נקראת הפרעת קצב?', options: ['לפי התרופה שמטפלת בה', 'לפי האתר בו נוצרה', 'לפי גילו של המטופל', 'לפי תוצאת האק"ג'], answer: 1, explain: 'הפרעת קצב נקראת על שם האתר בו נוצרה, למשל SA-Node, Atrium, Ventricular או AV-Node.', src: ['ecg2-atrial:p3', 'ecg5-electrolytes:p8'] },
      { q: 'מה אפשר לזהות באק"ג בהפרעת קצב?', options: ['מה קורה, מתי ואיפה (what, when, where)', 'רמות סוכר בדם', 'לחץ דם', 'זיהום בגוף'], answer: 0, explain: 'באק"ג אפשר לזהות את ההפרעה: מה קורה, מתי ואיפה (what, when, where).', src: ['ecg2-atrial:p3'] }
    ]
  },
  {
    id: 'sinus-arrhythmia',
    nameHe: "ארית'מיה סינוסית",
    nameEn: 'Sinus Arrhythmia',
    aka: ['Sinus Arrhythmia', "סינוס ארית'מיה", "ארית'מיה סינוסית"],
    category: 'sinus',
    summary: 'ארית\'מיה סינוסית – קצב סינוסי לא סדיר: הקצב עולה בשאיפה (inspiration) ויורד בנשיפה (expiration). באק"ג רואים מרווחי RR משתנים לאורך הרצף.',
    ecg: { gen: 'sinus-arrhythmia', real: ['SARRH'] },
    criteria: {
      rhythm: 'לא סדיר – מרווחי RR משתנים',
      p: 'נראים לפני כל QRS, בצורה דומה',
      qrs: 'צר, נראה תקין',
      st: 'T חיובי נראה, ללא שינויים בולטים'
    },
    criteriaSrc: ['ecg2-atrial:p12'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'הקצב עולה בשאיפה (increases with inspiration) ויורד בנשיפה (decreases with expiration).', src: ['ecg2-atrial:p12'] },
          { t: 'Sinus Arrhythmia נמצאת בקבוצת ה-SA-Node, לצד NSR, Sinus Tachycardia ו-Sinus Bradycardia.', src: ['ecg2-atrial:p5', 'ecg5-electrolytes:p8'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קצב לא סדיר: מרווחי RR משתנים, עם האצה והאטה לסירוגין; בדוגמה יש כ-8 קומפלקסים.', src: ['ecg2-atrial:p12'] },
          { t: 'גלי P נראים לפני כל QRS, בצורה דומה; QRS צר ותקין; T חיובי ללא שינויים בולטים.', src: ['ecg2-atrial:p12'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'בחומר מופיעים גם "heart disease and valvular disease" וקבלת Morphine או Digoxin, בהקשר של ארית\'מיה סינוסית.', src: ['ecg2-atrial:p12'] }
        ]
      }
    ],
    related: {
      conditions: ['nsr', 'sinus-brady', 'sinus-tachy', 'valvular-disease', 'dysrhythmia'],
      treatments: [],
      medications: ['digoxin', 'morphine'],
      tests: ['ecg']
    },
    quiz: [
      { q: "איך משתנה הקצב בארית'מיה סינוסית?", options: ['עולה בנשיפה ויורד בשאיפה', 'עולה בשאיפה ויורד בנשיפה', 'קבוע בכל מצב', 'נמוך מ-60 בלבד'], answer: 1, explain: "בארית'מיה סינוסית הקצב עולה בשאיפה (inspiration) ויורד בנשיפה (expiration).", src: ['ecg2-atrial:p12'] },
      { q: "מה מאפיין את מרווחי ה-RR בארית'מיה סינוסית?", options: ['מרווחי RR קבועים ומדויקים', 'היעדר גלי P', 'QRS רחב מאוד', 'מרווחי RR משתנים (לא סדיר)'], answer: 3, explain: 'מרווחי ה-RR משתנים לאורך הרצועה והקצב אינו סדיר. גלי P נראים לפני כל QRS וה-QRS צר.', src: ['ecg2-atrial:p12'] }
    ]
  },
  {
    id: 'pots',
    nameHe: 'תסמונת טכיקרדיה אורתוסטטית (POTS)',
    nameEn: 'Postural Orthostatic Tachycardia Syndrome (POTS)',
    aka: ['POTS', 'Postural Orthostatic Tachycardia Syndrome', 'תסמונת טכיקרדיה אורתוסטטית'],
    category: 'sinus',
    summary: 'תסמונת טכיקרדיה אורתוסטטית (POTS) – חוסר תפקוד של המערכת האוטונומית, שהוא אחד הגורמים לטכיקרדיה. התסמינים כוללים סחרחורת, הזעה, עייפות, קוצר נשימה וכאבי חזה או פעימות לב, והטיפול כולל נוזלים, נתרן וחבישות אלסטיות.',
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'POTS (Postural Orthostatic Tachycardia Syndrome) הוא חוסר תפקוד של המערכת האוטונומית, והוא גורם לטכיקרדיה.', src: ['ecg2-atrial:p7'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימפטומים',
        items: [
          { t: 'Dizziness (סחרחורת), Sweating (הזעה), Fatigue (עייפות) ו-Shortness of Breath (קוצר נשימה).', src: ['ecg2-atrial:p8'] },
          { t: 'Chest Pains & Heart Palpitations – כאבי חזה ופעימות לב.', src: ['ecg2-atrial:p8'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'Eat Smaller Meals & Fewer Carbohydrates – לאכול ארוחות קטנות ופחות פחמימות.', src: ['ecg2-atrial:p8'] },
          { t: 'Increase Fluid Intake – להגביר צריכת נוזלים.', src: ['ecg2-atrial:p8'] },
          { t: 'Avoid Caffeine – להימנע מקפאין.', src: ['ecg2-atrial:p8'] },
          { t: 'Increase Salt Intake – להגביר צריכת מלח (נתרן).', src: ['ecg2-atrial:p8'] },
          { t: 'Avoid Prolonged Standing – להימנע מעמידה ממושכת.', src: ['ecg2-atrial:p8'] },
          { t: 'חבישות אלסטיות ברגליים.', src: ['ecg2-atrial:p8'] }
        ]
      }
    ],
    related: {
      conditions: ['sinus-tachy', 'tachyarrhythmia', 'orthostatic-hypotension'],
      treatments: ['fluid-intake'],
      medications: [],
      tests: []
    },
    quiz: [
      { q: 'איזה מהבאים מומלץ למטופל עם POTS לגבי קפאין?', options: ['להגביר את צריכתו', 'אין לכך השפעה על התסמינים', 'לשתות ממנו במקום נוזלים', 'להימנע ממנו'], answer: 3, explain: 'במטופל עם POTS יש להימנע מקפאין (Avoid Caffeine).', src: ['ecg2-atrial:p8'] },
      { q: 'איזה מהבאים הוא טיפול מומלץ ב-POTS?', options: ['הגברת נוזלים וצריכת נתרן (מלח)', 'הגבלת נוזלים', 'עמידה ממושכת', 'ארוחות גדולות ורבות פחמימות'], answer: 0, explain: 'במטופל עם POTS מומלץ להגביר צריכת נוזלים ונתרן (מלח) וללבוש חבישות אלסטיות ברגליים. יש להימנע מעמידה ממושכת ומארוחות גדולות ורבות פחמימות.', src: ['ecg2-atrial:p8'] }
    ]
  }
);
