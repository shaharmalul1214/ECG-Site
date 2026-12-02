window.CONTENT = window.CONTENT || {};
(CONTENT.treatments = CONTENT.treatments || []).push(
  {
    id: 'cpr',
    nameHe: 'החייאה (CPR)',
    nameEn: 'Cardiopulmonary resuscitation (CPR)',
    aka: ['CPR', 'החייאה'],
    category: 'resuscitation',
    summary: 'החייאה (CPR) היא טיפול במטופל ללא דופק, הכולל לחיצות חזה בשילוב הנשמה. היא מבוצעת ב-VF, ב-Asystole וב-PEA, ובמקרה של VF מוסיפים דפיברילציה (Defibrillation).',
    sections: [
      {
        kind: 'procedure',
        title: 'שלבי ביצוע',
        items: [
          { t: 'קוראים לעזרה.', src: ['ecg3-ventricular:p30'] },
          { t: 'מתחילים בלחיצות חזה, מהר ככל האפשר.', src: ['ecg3-ventricular:p30'] },
          { t: 'מבצעים 5 מחזורים (15:2) במשך 2 דקות, ואז בודקים דופק.', src: ['ecg3-ventricular:p30'] },
          { t: 'ב-VF וב-Asystole מבצעים הנשמה (ventilation) לצד CPR.', src: ['ecg3-ventricular:p24', 'ecg3-ventricular:p26'] }
        ]
      },
      {
        kind: 'indications',
        title: 'מתי? לפי סוג הקצב',
        items: [
          { t: 'VF (Ventricular Fibrillation): CPR + דפיברילציה (Defibrillation).', src: ['ecg3-ventricular:p24'] },
          { t: 'Asystole: CPR והנשמה, ותרופות IV: epinephrine, atropine ו-vasopressor medications.', src: ['ecg3-ventricular:p26'] },
          { t: 'PEA (Pulseless Electrical Activity) – כל צורות האק"ג עם אין דופק. הטיפול הוא CPR, והקצב מסווג כ-Non Shockable.', src: ['ecg3-ventricular:p28'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'דפיברילציה (Defibrillation)',
        items: [
          { t: 'במכשיר מונופאזי: 360 J; במכשיר ביפאזי: 150–200 J.', src: ['ecg3-ventricular:p34'] },
          { t: 'בין המכות מזריקים Epinephrine or vasopressin, ומבצעים CPR אם צריך.', src: ['ecg3-ventricular:p34'] },
          { t: 'אחוזים לפי הזמן: 1 דק\' – 90%; 12 דק\' – 2–5%.', src: ['ecg3-ventricular:p34'] },
          { t: '5 דק\' – שמירה על פעילות מערכת העצבים.', src: ['ecg3-ventricular:p34'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'הדרכה',
        items: [
          { t: 'בהדרכה לטיפול עצמי במטופל עם הפרעות קצב נכללת גם יכולת בני המשפחה לבצע CPR במקרה הצורך.', src: ['ecg3-ventricular:p29'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: CPR + Defibrillation הם עיסוי ודפיברילציה.', src: ['ecg3-ventricular:p24'] },
      { t: 'לזכור: באסיסטולה מנסים להפעיל את הלב.', src: ['ecg3-ventricular:p26'] }
    ],
    related: {
      conditions: ['vf', 'asystole', 'pea', 'cardiac-arrest'],
      treatments: ['defibrillation', 'icu-care-after-vf', 'therapeutic-hypothermia', 'precordial-thump', 'nursing-care-arrhythmia'],
      medications: ['epinephrine', 'vasopressin', 'atropine'],
      tests: []
    },
    quiz: [
      { q: 'כמה מחזורים (15:2) מבצעים לפני בדיקת דופק בהחייאה?', options: ['3 מחזורים', '5 מחזורים במשך 2 דקות', '10 מחזורים במשך 5 דקות', 'בודקים דופק מיד ללא מחזורים'], answer: 1, explain: 'מבצעים 5 מחזורים (15:2) במשך 2 דקות, ואז בודקים דופק.', src: ['ecg3-ventricular:p30'] },
      { q: 'מה מוסיפים ל-CPR כשמדובר ב-VF?', options: ['קיצוב עלייתי', 'Beta-blockers', 'אטרופין', 'דפיברילציה (Defibrillation)'], answer: 3, explain: 'ב-VF מבצעים CPR ומוסיפים דפיברילציה (Defibrillation).', src: ['ecg3-ventricular:p24'] },
      { q: 'מה הטיפול ב-PEA (Pulseless Electrical Activity)?', options: ['Cardioversion מסונכרן', 'דפיברילציה מיידית ב-360 J', 'קיצוב חדרי', 'Non Shockable – CPR'], answer: 3, explain: 'ב-PEA מופיעים כל צורות האק"ג אך אין דופק; הקצב מסווג כ-Non Shockable והטיפול הוא CPR.', src: ['ecg3-ventricular:p28'] },
      { q: 'מה מבצעים באסיסטולה (Asystole) לצד CPR?', options: ['דפיברילציה', 'הנשמה', 'Cardioversion', 'Sotalol'], answer: 1, explain: 'באסיסטולה מבצעים CPR והנשמה (ventilation), ונותנים תרופות IV: epinephrine, atropine ו-vasopressor medications.', src: ['ecg3-ventricular:p26'] }
    ]
  },
  {
    id: 'ventricular-pacing',
    nameHe: 'קיצוב חדרי',
    nameEn: 'Ventricular pacing',
    aka: ['Ventricular Pace', 'Ventricular Pacing'],
    category: 'pacing',
    summary: 'קיצוב חדרי (Ventricular pacing) הוא הכנסת חוט קיצוב לחדר כדי לגרום לדה-פולריזציה של החדר. על האק"ג הוא נראה כספייק (Spike) לפני כל QRS.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Ventricular Pacing – חוט הקיצוב מוכנס לחדר כדי לגרום לדה-פולריזציה של החדר (ventricular depolarization).', src: ['ecg4-pacemakers-blocks:p26'] },
          { t: 'קצה החוט נמצא בחדר הימני.', src: ['ecg4-pacemakers-blocks:p26'] }
        ]
      },
      {
        kind: 'notes',
        title: 'איך נראה על האק"ג',
        items: [
          { t: 'ספייק (Spike) מופיע לפני כל QRS; בדוגמה מופיעים כ-4 ספייקים ברצף.', src: ['ecg4-pacemakers-blocks:p38'] },
          { t: 'הספייק הרביעי מוגדר כ-Ventricular Pace, וה-QRS שאחריו כ-QRS Complex.', src: ['ecg4-pacemakers-blocks:p38'] }
        ]
      },
      {
        kind: 'complications',
        title: 'Loss of Capture (גירוי חלש)',
        items: [
          { t: 'ספייק שאחריו אין QRS הוא Loss of Capture.', src: ['ecg4-pacemakers-blocks:p33'] },
          { t: 'סיבות ל-Loss of Capture: עוצמה חלשה, תזוזה של ליד, סוללה לא תקינה ואיסכמיה.', src: ['ecg4-pacemakers-blocks:p33'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: בקיצוב חדרי, אחרי הספייק מופיע QRS.', src: ['ecg4-pacemakers-blocks:p33'] }
    ],
    related: {
      conditions: ['loss-of-capture', 'pacemaker-complications', 'undersensing', 'loss-of-pacing', 'lead-displacement'],
      treatments: ['atrial-pacing', 'av-sequential-pacing', 'temporary-pacemaker', 'permanent-pacemaker', 'pacing-sensing'],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'באיזה תא בלב מוכנס חוט הקיצוב בקיצוב חדרי?', options: ['החדר', 'העליה בלבד', 'שריר החזה', 'הוושט'], answer: 0, explain: 'בקיצוב חדרי חוט הקיצוב מוכנס לחדר, כדי לגרום לדה-פולריזציה של החדר.', src: ['ecg4-pacemakers-blocks:p26'] },
      { q: 'איזה דפוס באק"ג מעיד על קיצוב חדרי?', options: ['QRS רחב ללא ספייקים', 'ספייק אחרי כל גל T', 'ספייק לפני כל QRS', 'ספייק אחרי כל QRS'], answer: 2, explain: 'בקיצוב חדרי מופיע ספייק (Spike) לפני כל QRS.', src: ['ecg4-pacemakers-blocks:p38'] },
      { q: 'מה משמעות ספייק שאחריו אין QRS?', options: ['Atrial flutter', 'Loss of Capture (גירוי חלש)', 'Sinus tachycardia', 'Torsades de pointes'], answer: 1, explain: 'ספייק ללא QRS אחריו נקרא Loss of Capture (גירוי חלש).', src: ['ecg4-pacemakers-blocks:p33'] }
    ]
  },
  {
    id: 'atrial-pacing',
    nameHe: 'קיצוב עלייתי',
    nameEn: 'Atrial pacing',
    aka: ['Atrial Pacing'],
    category: 'pacing',
    summary: 'קיצוב עלייתי (Atrial Pacing) הוא הכנסת חוט קיצוב לעליה כדי לגרום לדה-פולריזציה שלה (atrial depolarization).',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Atrial Pacing – חוט הקיצוב מוכנס לעליה, וקצהו נמצא בעליה הימנית, כדי לגרום לדה-פולריזציה של העליה (atrial depolarization).', src: ['ecg4-pacemakers-blocks:p26'] }
        ]
      },
      {
        kind: 'types',
        title: 'השוואה לסוגי קיצוב אחרים',
        items: [
          { t: 'Ventricular Pacing – חוט הקיצוב מוכנס לחדר (ventricular depolarization).', src: ['ecg4-pacemakers-blocks:p26'] },
          { t: 'A-V Sequential Pacing – חוטים מוכנסים גם לעליה וגם לחדר ומגרים במרווחים קבועים (set intervals).', src: ['ecg4-pacemakers-blocks:p26'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: בקיצוב עלייתי, אחרי הספייק מופיע גל P (עליות).', src: ['ecg4-pacemakers-blocks:p33'] }
    ],
    related: {
      conditions: ['loss-of-capture'],
      treatments: ['ventricular-pacing', 'av-sequential-pacing', 'temporary-pacemaker', 'permanent-pacemaker'],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'באיזה תא בלב מוכנס חוט הקיצוב בקיצוב עלייתי?', options: ['החדר בלבד', 'העליה', 'שני התאים יחד', 'שריר החזה'], answer: 1, explain: 'בקיצוב עלייתי חוט הקיצוב מוכנס לעליה.', src: ['ecg4-pacemakers-blocks:p26'] },
      { q: 'מה מטרת הקיצוב העלייתי?', options: ['חסימת הולכת ה-AV', 'נטרול הדופק', 'דה-פולריזציה של העליה', 'דה-פולריזציה של החדר'], answer: 2, explain: 'הקיצוב העלייתי גורם לדה-פולריזציה של העליה (atrial depolarization).', src: ['ecg4-pacemakers-blocks:p26'] },
      { q: 'איזה סוג קיצוב מוכנס לשני התאים (עליה וחדר) ומגרה במרווחים קבועים?', options: ['Atrial Pacing', 'A-V Sequential Pacing', 'Ventricular Pacing', 'Loss of Capture'], answer: 1, explain: 'ב-A-V Sequential Pacing חוטים מוכנסים לעליה ולחדר ומגרים במרווחים קבועים.', src: ['ecg4-pacemakers-blocks:p26'] }
    ]
  },
  {
    id: 'fluid-intake',
    nameHe: 'נוזלים',
    nameEn: 'Fluid intake',
    aka: ['Increase Fluid Intake', 'נוזלים'],
    category: 'supportive',
    summary: 'הגדלת צריכת נוזלים היא חלק מהטיפול ב-POTS, לצד הגדלת צריכת נתרן. היא מופיעה גם בטיפול בברדיקרדיה עם סימפטומים, לצד טיפול בסיבה.',
    sections: [
      {
        kind: 'indications',
        title: 'מתי?',
        items: [
          { t: 'ב-POTS (Postural Orthostatic Tachycardia Syndrome) מומלצים נוזלים, נתרן וחבישות אלסטיות ברגליים.', src: ['ecg2-atrial:p8'] },
          { t: 'בברדיקרדיה עם סימפטומים הטיפול כולל טיפול בסיבה ונוזלים.', src: ['ecg2-atrial:p9-p11'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'המלצות נוספות ב-POTS',
        items: [
          { t: 'Increase Fluid Intake – הגדלת צריכת נוזלים; Increase Salt Intake – הגדלת צריכת נתרן.', src: ['ecg2-atrial:p8'] },
          { t: 'מומלץ להימנע מקפאין (Avoid Caffeine).', src: ['ecg2-atrial:p8'] },
          { t: 'מומלץ להימנע מעמידה ממושכת (Avoid Prolonged Standing).', src: ['ecg2-atrial:p8'] },
          { t: 'מומלץ לאכול ארוחות קטנות ופחות פחמימות (Eat Smaller Meals & Fewer Carbohydrates).', src: ['ecg2-atrial:p8'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['pots', 'sinus-brady', 'bradycardia', 'sinus-tachy', 'tachyarrhythmia', 'hypotension'],
      treatments: ['treat-underlying-cause', 'nursing-care-arrhythmia'],
      medications: [],
      tests: []
    },
    quiz: [
      { q: 'באיזה מצב מומלצת הגדלת צריכת נוזלים?', options: ['Atrial Fibrillation', 'POTS', 'Torsades de pointes', 'Asystole'], answer: 1, explain: 'ב-POTS (Postural Orthostatic Tachycardia Syndrome) ממליצים על נוזלים, נתרן וחבישות אלסטיות ברגליים.', src: ['ecg2-atrial:p8'] },
      { q: 'מה מומלץ ב-POTS לצד הגדלת צריכת הנוזלים?', options: ['קפאין', 'עמידה ממושכת', 'Digoxin', 'הגדלת צריכת נתרן (מלח)'], answer: 3, explain: 'ב-POTS מגדילים גם את צריכת הנתרן (Increase Salt Intake); קפאין ועמידה ממושכת הם דברים שיש להימנע מהם.', src: ['ecg2-atrial:p8'] },
      { q: 'מה כולל הטיפול בברדיקרדיה עם סימפטומים שדורשים טיפול, מלבד טיפול בסיבה?', options: ['דפיברילציה', 'החשמלה מסונכרנת', 'נוזלים', 'אדנוזין'], answer: 2, explain: 'בברדיקרדיה עם סימפטומים הטיפול כולל טיפול בסיבה ונוזלים.', src: ['ecg2-atrial:p9-p11'] }
    ]
  },
  {
    id: 'treat-underlying-cause',
    nameHe: 'טיפול בסיבה',
    nameEn: 'Treating the underlying cause',
    aka: ['בסיבה'],
    category: 'supportive',
    summary: 'הטיפול הראשון בהפרעת קצב הוא טיפול בסיבה. אם לא מוצאים סיבה, ההפרעה בדרך כלל נעלמת ללא התערבות, ואם יש צורך בטיפול תרופתי נותנים תרופות אנטיאריתמיות.',
    sections: [
      {
        kind: 'indications',
        title: 'סדר הטיפול',
        items: [
          { t: 'קודם כל – טיפול בסיבה.', src: ['ecg2-atrial:p19'] },
          { t: 'אם לא מוצאים סיבה, ההפרעה בדרך כלל נעלמת ללא התערבות.', src: ['ecg2-atrial:p19'] },
          { t: 'גם באסיסטולה מופיע טיפול בסיבה, לצד CPR והנשמה.', src: ['ecg3-ventricular:p26'] }
        ]
      },
      {
        kind: 'indications',
        title: 'לפי סוג ההפרעה',
        items: [
          { t: 'Sinus Tachycardia – הטיפול הוא בגורם, ותלוי בחומרת הסימפטומים.', src: ['ecg2-atrial:p6-p8'] },
          { t: 'Sinus Bradycardia – סימפטומים הדורשים טיפול: קוצר נשימה, שינויים המודינמיים, שינויים במצב מנטלי/הכרה וכאבים בחזה.', src: ['ecg2-atrial:p9-p11'] },
          { t: 'Sinus Bradycardia – סימפטומים נוספים הדורשים טיפול: ירידת לחץ דם, שינויים במקטע ST באק"ג ופעימות חדריות מוקדמות.', src: ['ecg2-atrial:p9-p11'] },
          { t: 'Sinus Bradycardia – הטיפול הוא בסיבה ובנוזלים.', src: ['ecg2-atrial:p9-p11'] }
        ]
      },
      {
        kind: 'types',
        title: 'אם יש צורך בטיפול תרופתי – תרופות אנטיאריתמיות',
        items: [
          { t: 'Na-blockers – Lidocaine, Propaphenon ועוד.', src: ['ecg2-atrial:p19'] },
          { t: 'Beta-blockers – Sotalol.', src: ['ecg2-atrial:p19'] },
          { t: 'Potassium Channel blockers – Amiodarone.', src: ['ecg2-atrial:p19'] },
          { t: 'Ca Channel blockers – Verapamil.', src: ['ecg2-atrial:p19'] },
          { t: 'תרופות נוספות: Digoxin.', src: ['ecg2-atrial:p19'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: Na-blockers, Beta-blockers ו-Digoxin הם חשובים במיוחד.', src: ['ecg2-atrial:p19'] }
    ],
    related: {
      conditions: ['pac', 'sinus-tachy', 'sinus-brady', 'afib', 'bradycardia'],
      treatments: ['fluid-intake', 'vagal-maneuvers', 'electrolyte-correction', 'nursing-care-arrhythmia'],
      medications: ['antiarrhythmic-classes', 'class-i-antiarrhythmics', 'sotalol', 'amiodarone', 'calcium-channel-blockers', 'digoxin'],
      tests: []
    },
    quiz: [
      { q: 'מה הדבר הראשון בטיפול בהפרעת קצב?', options: ['מתן Digoxin', 'טיפול בסיבה', 'קיצוב חדרי', 'דפיברילציה'], answer: 1, explain: 'בהפרעת קצב מטפלים קודם כל בסיבה שגרמה לה.', src: ['ecg2-atrial:p19'] },
      { q: 'מה בדרך כלל קורה להפרעת קצב כשלא מוצאים לה סיבה?', options: ['תמיד נדרש קוצב לב', 'מתחילים מיד ב-Class I', 'בד"כ נעלמת ללא התערבות', 'היא מתקדמת ל-VF'], answer: 2, explain: 'כשלא מוצאים סיבה, ההפרעה בדרך כלל נעלמת ללא התערבות.', src: ['ecg2-atrial:p19'] },
      { q: 'איזו תרופה אנטיאריתמית שייכת לקבוצת Potassium Channel blockers?', options: ['Lidocaine', 'Sotalol', 'Verapamil', 'Amiodarone'], answer: 3, explain: 'Amiodarone שייך ל-Potassium Channel blockers; Lidocaine ל-Na-blockers, Sotalol ל-Beta-blockers ו-Verapamil ל-Ca Channel blockers.', src: ['ecg2-atrial:p19'] }
    ]
  },
  {
    id: 'electrolyte-correction',
    nameHe: 'תיקון אלקטרוליטים',
    nameEn: 'Electrolyte correction',
    aka: ['תיקון אלקטרוליטים'],
    category: 'supportive',
    summary: 'כאשר ה-PVC קשור להפרעה אלקטרוליטית, מתקנים את ההפרעה האלקטרוליטית. בין הגורמים ל-PVC מופיעות גם היפוקלמיה והיפומגנזמיה.',
    sections: [
      {
        kind: 'indications',
        title: 'מתי?',
        items: [
          { t: 'כאשר ה-PVC קשור להפרעה אלקטרוליטית, מתקנים אלקטרוליטים.', src: ['ecg3-ventricular:p12'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הקשר: טיפול ב-PVC',
        items: [
          { t: 'בין הגורמים ל-PVC: הפרעה במאזן האלקטרוליטים (במיוחד היפוקלמיה) והיפומגנזמיה.', src: ['ecg3-ventricular:p4'] },
          { t: 'ברוב המקרים אין צורך בטיפול ב-PVC.', src: ['ecg3-ventricular:p12'] },
          { t: 'אם ה-PVC נמשך יותר מ-24 שעות בשכיחות גבוהה, מטפלים ב-Beta-blockers.', src: ['ecg3-ventricular:p12'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['pvc', 'electrolyte-disturbances', 'hypok', 'hyperk', 'hypomg', 'hyperca', 'hypoca'],
      treatments: ['treat-underlying-cause'],
      medications: ['magnesium', 'beta-blockers'],
      tests: ['potassium-level', 'laboratory-tests']
    },
    quiz: [
      { q: 'מתי מתקנים אלקטרוליטים בטיפול ב-PVC?', options: ['לכל PVC בודד', 'רק כשה-QRS צר', 'כשה-PVC קשור להפרעה אלקטרוליטית', 'לעולם לא'], answer: 2, explain: 'כשה-PVC קשור להפרעה אלקטרוליטית, מתקנים את ההפרעה האלקטרוליטית.', src: ['ecg3-ventricular:p12'] },
      { q: 'איזה מבין הגורמים הבאים ל-PVC הוא הפרעה במאזן האלקטרוליטים?', options: ['קפאין', 'הרעלת דיגוקסין', 'אטרופין', 'היפוקלמיה'], answer: 3, explain: 'היפוקלמיה היא הפרעה במאזן האלקטרוליטים. קפאין והרעלת דיגוקסין נמנים בין הגורמים ל-PVC אך אינם הפרעה אלקטרוליטית, ואטרופין אינו נמנה בין הגורמים.', src: ['ecg3-ventricular:p4'] },
      { q: 'מה לרוב נעשה בטיפול ב-PVC?', options: ['דפיברילציה', 'לרוב אין צורך בטיפול', 'החשמלה מסונכרנת', 'מתן Digoxin'], answer: 1, explain: 'ברוב המקרים אין צורך בטיפול ב-PVC.', src: ['ecg3-ventricular:p12'] }
    ]
  },
  {
    id: 'icu-care-after-vf',
    nameHe: 'טיפול נמרץ ומעקב לאחר VF',
    nameEn: 'ICU care and monitoring after VF',
    aka: ['ICU', 'VF'],
    category: 'supportive',
    summary: 'הטיפול ב-VF כולל, לצד CPR ודפיברילציה, טיפול נמרץ (ICU) והיפותרמיה. לאחר מכן נדרש מעקב אחר חום הגוף, מערכת העצבים, הסימנים החיוניים, סוכר, ת.קרישה, אלקטרוליטים וחיבור למוניטור.',
    sections: [
      {
        kind: 'procedure',
        title: 'שלבי הטיפול ב-VF',
        items: [
          { t: 'CPR + Defibrillation והנשמה.', src: ['ecg3-ventricular:p24'] },
          { t: 'טיפול נמרץ (ICU).', src: ['ecg3-ventricular:p24'] },
          { t: 'היפותרמיה (Hypothermia) של 32–34 מעלות, שמתחילים בה תוך שעה משיש דופק ונמשכת 12–24 שעות (ראו היפותרמיה טיפולית).', src: ['ecg3-ventricular:p24'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'מעקב לאחר VF',
        items: [
          { t: 'מעקב אחר חום הגוף ואומדן מערכת העצבים.', src: ['ecg3-ventricular:p24'] },
          { t: 'מעקב אחר ס.ח. (סימנים חיוניים), סוכר, ת.קרישה ואלקטרוליטים.', src: ['ecg3-ventricular:p24'] },
          { t: 'חיבור למוניטור.', src: ['ecg3-ventricular:p24'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['vf', 'cardiac-arrest'],
      treatments: ['cpr', 'defibrillation', 'therapeutic-hypothermia'],
      medications: [],
      tests: ['vital-signs', 'laboratory-tests', 'cardiac-monitor']
    },
    quiz: [
      { q: 'מה נכלל במעקב לאחר VF?', options: ['רק מדידת חום הגוף', 'מעקב אחר משקל בלבד', 'אלקטרוליטים, סוכר, ת.קרישה וחיבור למוניטור', 'אין צורך במעקב לאחר דפיברילציה'], answer: 2, explain: 'במעקב לאחר VF נכללים חום הגוף, אומדן מערכת העצבים, סימנים חיוניים, סוכר, ת.קרישה, אלקטרוליטים וחיבור למוניטור.', src: ['ecg3-ventricular:p24'] },
      { q: 'מה כולל הטיפול ב-VF מעבר ל-CPR ולדפיברילציה?', options: ['קיצוב עלייתי בלבד', 'מתן Digoxin בלבד', 'צינתור לב מיידי', 'הנשמה, טיפול נמרץ (ICU) והיפותרמיה'], answer: 3, explain: 'בטיפול ב-VF מוסיפים הנשמה, טיפול נמרץ (ICU) והיפותרמיה של 32–34 מעלות.', src: ['ecg3-ventricular:p24'] }
    ]
  },
  {
    id: 'therapeutic-hypothermia',
    nameHe: 'היפותרמיה טיפולית',
    nameEn: 'Therapeutic hypothermia',
    aka: ['Hypothermia'],
    category: 'supportive',
    summary: 'היפותרמיה טיפולית היא חלק מהטיפול ב-VF, בטמפרטורה של 32–34 מעלות, שמתחילים בה תוך שעה משיש דופק ונמשכת 12–24 שעות.',
    sections: [
      {
        kind: 'procedure',
        title: 'פרמטרים לטיפול',
        items: [
          { t: 'טמפרטורה של 32–34 מעלות.', src: ['ecg3-ventricular:p24'] },
          { t: 'מתחילים תוך שעה משיש דופק, ונמשכת 12–24 שעות.', src: ['ecg3-ventricular:p24'] },
          { t: 'במעקב נכלל חום הגוף.', src: ['ecg3-ventricular:p24'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['vf', 'cardiac-arrest'],
      treatments: ['cpr', 'icu-care-after-vf', 'defibrillation'],
      medications: [],
      tests: ['vital-signs']
    },
    quiz: [
      { q: 'באיזה טווח טמפרטורה נעשית היפותרמיה טיפולית לאחר VF?', options: ['36–38 מעלות', '40–42 מעלות', '32–34 מעלות', '28–30 מעלות'], answer: 2, explain: 'היפותרמיה טיפולית נעשית בטווח של 32–34 מעלות.', src: ['ecg3-ventricular:p24'] },
      { q: 'כמה שעות נמשכת היפותרמיה טיפולית לאחר VF?', options: ['1–2 שעות', '12–24 שעות', 'שבוע', '48–72 שעות'], answer: 1, explain: 'היפותרמיה טיפולית נמשכת 12–24 שעות.', src: ['ecg3-ventricular:p24'] },
      { q: 'מתי מתחילים בהיפותרמיה טיפולית לאחר VF?', options: ['מיד לפני הדפיברילציה', 'אחרי 24 שעות', 'בזמן הנשמה בלבד', 'תוך שעה משיש דופק'], answer: 3, explain: 'ההיפותרמיה מתחילה תוך שעה משיש דופק.', src: ['ecg3-ventricular:p24'] }
    ]
  }
);
