window.CONTENT = window.CONTENT || {};
(CONTENT.medications = CONTENT.medications || []).push(
  {
    id: 'antiarrhythmic-classes',
    nameHe: 'תרופות להפרעות קצב (טבלת Class I-IV)',
    nameEn: 'Antiarrhythmic drugs (Class I-IV table)',
    aka: ['Class I', 'Class II', 'Class III', 'Class IV', 'אנטיאריתמיות', 'תרופות אנטיאריתמיות', 'DOAC'],
    category: 'antiarrhythmic',
    drugClass: 'Class I–IV',
    summary: 'התרופות האנטיאריתמיות מחולקות ל-Class I–IV; בטבלת הקורס מופיעה גם שורה של DOAC (נוגדי קרישה חדשים). לכל קבוצה יש פעילות משלה, הפרעות קצב שהיא משמשת למניעתן, ודוגמאות לתרופות בה.',
    sections: [
      {
        kind: 'mechanism', title: 'פעילות לפי קבוצה',
        items: [
          { t: '**Class I:** מייצבת את קרומי התאים ומורידה automaticity. סכנה: הארכת QT וברדיקרדיה.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class II:** חוסמי בטא (Beta-blockers), שמורידים מהירות הולכה.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class III:** מאריכים רה-פולריזציה ועוזרים לכיווץ תאים איסכמיים.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class IV:** חוסמי סידן. מורידים automaticity ב-AVN וב-SAN, ומאריכים זמן המתנה ב-AVN.', src: ['ecg3-ventricular:p25'] },
          { t: '**DOAC:** אנטיקואגולנטים חדשים.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'indications', title: 'מניעה בהפרעות קצב מסכנות חיים',
        items: [
          { t: '**Class I:** PVC, SVT, VF, VT.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class II:** Tachyarrhythmias, VT, SVT.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class III:** VF, VT, PVC.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class IV:** SVT, AF.', src: ['ecg3-ventricular:p25'] },
          { t: 'ב-SVT תרופות אנטיאריתמיות יכולות למנוע את ההתקף.', src: ['ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'notes', title: 'דוגמאות לתרופות לפי קבוצה',
        items: [
          { t: '**Class IA:** procainamide.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class IB:** Lidocaine.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class IC:** Propafenone.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class II:** Propranolol, Sotalol.', src: ['ecg3-ventricular:p25'] },
          { t: '**Class III:** Amiodarone, Sotalol, Dronedarone (אין לתת למטופלים עם HF).', src: ['ecg3-ventricular:p25'] },
          { t: '**Class IV:** Verapamil; diltiazem.', src: ['ecg3-ventricular:p25'] },
          { t: '**DOAC:** dabigatran, rivaroxaban, apixaban, or edoxaban.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'indications', title: 'טיפול בהפרעות קצב עלייתיות',
        items: [
          { t: 'קודם כל מטפלים בסיבה. אם לא מוצאים סיבה, בדרך כלל נאלם ללא התערבות.', src: ['ecg2-atrial:p19'] },
          { t: 'אם יש צורך בטיפול תרופתי, נותנים תרופות אנטיאריתמיות: Na-blockers (Lidocaine, Propafenone…); Beta-blockers (Sotalol); Potassium Channel blockers (Amiodarone); Ca Channel blockers (Verapamil); אחרים (Digoxin).', src: ['ecg2-atrial:p19'] }
        ]
      },
      {
        kind: 'indications', title: 'טיפול המשך בהפרעות קצב עלייתיות',
        items: [
          { t: 'Sotalol או Amiodarone, Flecainide, Ibutilide, Propafenone.', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'notes', title: 'מכשיר ICD ותרופות אנטיאריתמיות',
        items: [
          { t: 'ICD (implantable cardioverter defibrillator) מופעל אוטומטית או על ידי המטופל.', src: ['ecg4-pacemakers-blocks:p29'] },
          { t: 'מטפלים ב-ICD יחד עם תרופות אנטיאריתמיות, וכך מקטינים את שכיחות המכות.', src: ['ecg4-pacemakers-blocks:p29'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: את טבלת Class I–IV לומדים בעל פה.', src: ['ecg3-ventricular:p25'] }
    ],
    related: {
      conditions: ['pvc', 'svt', 'vt', 'vf', 'afib', 'aflutter', 'pac'],
      treatments: ['icd', 'cardioversion', 'defibrillation', 'ablation', 'maze', 'vagal-maneuvers', 'treat-underlying-cause'],
      medications: ['amiodarone', 'sotalol', 'procainamide', 'dronedarone', 'adenosine', 'class-i-antiarrhythmics', 'class-iii-antiarrhythmics', 'beta-blockers', 'calcium-channel-blockers', 'digoxin', 'doac'],
      tests: ['eps']
    },
    quiz: [
      {
        q: 'איזו קבוצה של תרופות אנטיאריתמיות מייצבת את קרומי התאים, מורידה automaticity, וסכנתה העיקרית היא הארכת QT וברדיקרדיה?',
        options: ['Class I', 'Class II', 'Class III', 'Class IV'],
        answer: 0,
        explain: 'Class I מייצבת את קרומי התאים ומורידה automaticity. הסכנות שלה: הארכת QT וברדיקרדיה.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'לאיזו קבוצה של תרופות אנטיאריתמיות שייכת Amiodarone?',
        options: ['Class I', 'Class II', 'Class IV', 'Class III'],
        answer: 3,
        explain: 'Amiodarone שייכת ל-Class III, קבוצת מאריכי רה-פולריזציה.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'איזו קבוצה כוללת את Verapamil ו-diltiazem?',
        options: ['Class IV', 'Class I', 'Class II', 'DOAC'],
        answer: 0,
        explain: 'Verapamil ו-diltiazem הן חוסמי סידן, השייכים ל-Class IV.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'לאיזו קבוצה מתאימה מניעה של PVC, SVT, VF ו-VT?',
        options: ['Class II', 'Class III', 'Class I', 'Class IV'],
        answer: 2,
        explain: 'Class I מתאימה למניעה של PVC, SVT, VF ו-VT. Class III כוללת VF, VT ו-PVC אך לא SVT.',
        src: ['ecg3-ventricular:p25']
      }
    ]
  },
  {
    id: 'class-i-antiarrhythmics',
    nameHe: 'Class I – מייצבי קרום',
    nameEn: 'Class I antiarrhythmics',
    aka: ['Class I', 'IA', 'IB', 'IC', 'מייצבי קרום', 'Na-blockers'],
    category: 'antiarrhythmic',
    drugClass: 'Class I (IA, IB, IC)',
    summary: 'Class I היא קבוצת תרופות אנטיאריתמיות שמייצבת את קרומי התאים ומורידה automaticity. היא מחולקת לשלוש תת-קבוצות – IA, IB ו-IC – ויש בה סכנה להארכת QT וברדיקרדיה.',
    sections: [
      {
        kind: 'mechanism', title: 'פעילות',
        items: [
          { t: 'מייצבת את קרומי התאים ומורידה automaticity.', src: ['ecg3-ventricular:p25'] },
          { t: 'שלוש תת-קבוצות: IA, IB ו-IC.', src: ['ecg3-ventricular:p25'] },
          { t: 'בטיפול בהפרעות קצב עלייתיות מופיעות Lidocaine ו-Propafenone בקבוצת ה-Na-blockers.', src: ['ecg2-atrial:p19'] }
        ]
      },
      {
        kind: 'indications', title: 'מניעה',
        items: [
          { t: 'משמשת למניעה של PVC, SVT, VF ו-VT.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'notes', title: 'דוגמאות',
        items: [
          { t: 'IA – procainamide.', src: ['ecg3-ventricular:p25'] },
          { t: 'IB – Lidocaine.', src: ['ecg3-ventricular:p25'] },
          { t: 'IC – Propafenone.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'side-effects', title: 'סכנות',
        items: [
          { t: 'הארכת QT וברדיקרדיה.', src: ['ecg3-ventricular:p25'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['pvc', 'svt', 'vt', 'vf', 'afib', 'long-qt'],
      treatments: ['treat-underlying-cause'],
      medications: ['antiarrhythmic-classes', 'procainamide', 'class-iii-antiarrhythmics', 'beta-blockers'],
      tests: []
    },
    quiz: [
      {
        q: 'איזו תרופה היא דוגמה ל-Class IA?',
        options: ['procainamide', 'Lidocaine', 'propaphenone', 'Amiodarone'],
        answer: 0,
        explain: 'Procainamide היא Class IA. Lidocaine היא IB ו-propaphenone היא IC.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'מהן הסכנות העיקריות של תרופות Class I?',
        options: ['הארכת QT וברדיקרדיה', 'טכיקרדיה ו-QT קצר', 'היפרקלמיה בלבד', 'ירידה בהולכה ללא ברדיקרדיה'],
        answer: 0,
        explain: 'הסכנות של Class I: הארכת QT וברדיקרדיה.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'לאילו הפרעות קצב משמשת Class I למניעה?',
        options: ['SVT ו-AF', 'ברדיקרדיה בלבד', 'PVC, SVT, VF, VT', 'Torsade de Pointes בלבד'],
        answer: 2,
        explain: 'Class I משמשת למניעה של PVC, SVT, VF ו-VT. SVT ו-AF הם המצבים של Class IV.',
        src: ['ecg3-ventricular:p25']
      }
    ]
  },
  {
    id: 'class-iii-antiarrhythmics',
    nameHe: 'Class III – מאריכי רה-פולריזציה',
    nameEn: 'Class III antiarrhythmics',
    aka: ['Class III', 'מאריכי רה-פולריזציה', 'Amiodarone', 'Sotalol', 'Dronedarone'],
    category: 'antiarrhythmic',
    drugClass: 'Class III',
    summary: 'Class III היא קבוצת מאריכי רה-פולריזציה. תרופות הקבוצה עוזרות לכיווץ של תאים איסכמיים, ומשמשות למניעה של VF, VT ו-PVC.',
    sections: [
      {
        kind: 'mechanism', title: 'פעילות',
        items: [
          { t: 'תרופות הקבוצה מאריכות רה-פולריזציה ועוזרות לכיווץ תאים איסכמיים.', src: ['ecg3-ventricular:p25'] },
          { t: 'בטיפול בהפרעות קצב עלייתיות Amiodarone מסווגת כ-Potassium Channel blockers.', src: ['ecg2-atrial:p19'] }
        ]
      },
      {
        kind: 'indications', title: 'מניעה',
        items: [
          { t: 'מניעה של VF, VT ו-PVC.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'notes', title: 'דוגמאות',
        items: [
          { t: 'Amiodarone.', src: ['ecg3-ventricular:p25'] },
          { t: 'Sotalol.', src: ['ecg3-ventricular:p25'] },
          { t: 'Dronedarone.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'contraindications', title: 'אזהרה',
        items: [
          { t: 'Dronedarone – אין לתת למטופלים עם HF.', src: ['ecg3-ventricular:p25'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: ב-Class III יש לזכור במיוחד את Amiodarone.', src: ['ecg3-ventricular:p25'] }
    ],
    related: {
      conditions: ['vt', 'vf', 'pvc'],
      treatments: ['icd', 'defibrillation'],
      medications: ['amiodarone', 'sotalol', 'dronedarone', 'antiarrhythmic-classes', 'class-i-antiarrhythmics', 'beta-blockers', 'calcium-channel-blockers'],
      tests: ['eps']
    },
    quiz: [
      {
        q: 'איזו קבוצה של תרופות אנטיאריתמיות מאריכה רה-פולריזציה?',
        options: ['Class I', 'Class III', 'Class IV', 'DOAC'],
        answer: 1,
        explain: 'Class III היא קבוצת מאריכי רה-פולריזציה.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'לאילו הפרעות קצב משמשת Class III למניעה?',
        options: ['SVT, AF', 'VF, VT, PVC', 'Tachyarrhythmias, VT, SVT', 'PVC, SVT, VF, VT'],
        answer: 1,
        explain: 'Class III משמשת למניעה של VF, VT ו-PVC. Tachyarrhythmias, VT ו-SVT הם של Class II, ו-PVC, SVT, VF, VT הם של Class I.',
        src: ['ecg3-ventricular:p25']
      }
    ]
  },
  {
    id: 'amiodarone',
    nameHe: 'אמיודרון (פרוקור)',
    nameEn: 'Amiodarone (Procor)',
    aka: ['Amiodarone', 'Procor', 'פרוקור', 'אמיודרון'],
    category: 'antiarrhythmic',
    drugClass: 'Class III',
    summary: 'Amiodarone (Procor) היא תרופה אנטיאריתמית מקבוצת Class III. היא משמשת ב-VT מונומורפי יציב כשיש HF או MI, וכטיפול ב-VT כשה-EF מעל 35%. היא מופיעה גם בטיפול בטכיקרדיה עם QRS רחב ובהפרעות קצב עלייתיות, וברשימת הגורמים לברדיקרדיה כ"תרופות שמדכאות קצב".',
    sections: [
      {
        kind: 'indications', title: 'מצבים לשימוש',
        items: [
          { t: 'VT מונומורפי יציב: Amiodarone (Procor) כשיש HF או MI.', src: ['ecg3-ventricular:p16'] },
          { t: 'VT: כשה-EF מעל 35% מטפלים ב-Amiodarone (Procor); כשה-EF מתחת ל-35% נותנים ICD.', src: ['ecg3-ventricular:p18'] },
          { t: 'בטכיקרדיה עם QRS רחב נותנים Sotalol, Amiodarone או Procainamide.', src: ['ecg2-atrial:p8'] },
          { t: 'טיפול המשך בהפרעות קצב עלייתיות: Sotalol או Amiodarone, Flecainide, Ibutilide, Propafenone.', src: ['ecg2-atrial:p39'] },
          { t: 'בטיפול ברפרוף עליות: Amiodarone לצד חוסמי בטא, חוסמי סידן ו-Digoxin.', src: ['ecg2-atrial:p31'] }
        ]
      },
      {
        kind: 'side-effects', title: 'השפעה על הקצב',
        items: [
          { t: 'Amiodarone נמנית בין הגורמים לברדיקרדיה כתרופה שמדכאת קצב, יחד עם חוסמי קלציום וחוסמי בטא.', src: ['ecg2-atrial:p10'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: ב-VT על המוניטור, כשהמטופל בהכרה, הטיפול הוא Amiodarone. Cardioversion ו-Defibrillator מופיעים באותה שאלה.', src: ['ecg3-ventricular:p17'] },
      { t: 'שאלת מבחן: נושא הדפיברילטור (ICD) בטיפול ב-VT כשה-EF מתחת ל-35%.', src: ['ecg3-ventricular:p18'] }
    ],
    related: {
      conditions: ['vt', 'vf', 'sinus-tachy', 'afib', 'aflutter', 'sinus-brady', 'tachyarrhythmia', 'heart-failure'],
      treatments: ['icd', 'cardioversion', 'defibrillation', 'vagal-maneuvers', 'ablation', 'precordial-thump', 'treat-underlying-cause'],
      medications: ['sotalol', 'procainamide', 'class-iii-antiarrhythmics', 'antiarrhythmic-classes', 'beta-blockers', 'calcium-channel-blockers', 'digoxin', 'dronedarone', 'adenosine'],
      tests: ['ejection-fraction', 'cardiac-monitor']
    },
    quiz: [
      {
        q: 'מתי נותנים Amiodarone (Procor) ל-VT מונומורפי יציב?',
        options: ['כשיש HF או MI', 'כשאין HF ואין MI', 'בכל VT לא יציב', 'כשה-EF מתחת ל-35% בלבד'],
        answer: 0,
        explain: 'Amiodarone (Procor) ניתנת ל-VT מונומורפי יציב כאשר יש HF או MI.',
        src: ['ecg3-ventricular:p16']
      },
      {
        q: 'מהו הטיפול ב-VT כאשר ה-EF מעל 35%?',
        options: ['ICD', 'טיפול ב-Amiodarone (Procor)', 'Cardioversion', 'Digoxin'],
        answer: 1,
        explain: 'כאשר ה-EF מעל 35% מטפלים ב-VT ב-Amiodarone (Procor). כאשר ה-EF מתחת ל-35% נותנים ICD.',
        src: ['ecg3-ventricular:p18']
      },
      {
        q: 'מהו הטיפול ב-VT כאשר ה-EF מתחת ל-35%?',
        options: ['Amiodarone (Procor)', 'Sotalol', 'ICD', 'Procainamide'],
        answer: 2,
        explain: 'כאשר ה-EF מתחת ל-35% נותנים ICD.',
        src: ['ecg3-ventricular:p18']
      },
      {
        q: 'לאיזו קבוצה של תרופות אנטיאריתמיות שייכת Amiodarone?',
        options: ['Class I', 'Class II', 'Class IV', 'Class III'],
        answer: 3,
        explain: 'Amiodarone שייכת ל-Class III, קבוצת מאריכי רה-פולריזציה.',
        src: ['ecg3-ventricular:p25']
      }
    ]
  },
  {
    id: 'sotalol',
    nameHe: 'סוטלול',
    nameEn: 'Sotalol',
    aka: ['Sotalol', 'סוטלול'],
    category: 'antiarrhythmic',
    drugClass: 'Class II / Class III',
    summary: 'Sotalol היא תרופה אנטיאריתמית. היא משמשת ב-VT מונומורפי יציב ללא MI או HF, בטיפול בטכיקרדיה עם QRS רחב, ובין האפשרויות לטיפול המשך בהפרעות קצב עלייתיות.',
    sections: [
      {
        kind: 'indications', title: 'מצבים לשימוש',
        items: [
          { t: 'VT מונומורפי יציב ללא MI או HF: Procainamide (Pronestil), Sotalol.', src: ['ecg3-ventricular:p16'] },
          { t: 'בטכיקרדיה עם QRS רחב נותנים Sotalol, Amiodarone או Procainamide.', src: ['ecg2-atrial:p8'] },
          { t: 'טיפול המשך בהפרעות קצב עלייתיות: Sotalol או Amiodarone, Flecainide, Ibutilide, Propafenone.', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'mechanism', title: 'סיווג',
        items: [
          { t: 'Sotalol נמנית בשתי הקבוצות: Class II ו-Class III.', src: ['ecg3-ventricular:p25'] },
          { t: 'בטיפול בהפרעות קצב עלייתיות Sotalol מסווגת כ-Beta-blockers.', src: ['ecg2-atrial:p19'] }
        ]
      },
      {
        kind: 'notes', title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס Sotalol מסווגת לפעמים כ-Beta-blockers בלבד, ולפעמים כ-Class II וכ-Class III.', src: ['ecg2-atrial:p19', 'ecg3-ventricular:p25'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['vt', 'sinus-tachy', 'afib', 'tachyarrhythmia', 'heart-failure'],
      treatments: ['vagal-maneuvers', 'cardioversion', 'precordial-thump', 'treat-underlying-cause'],
      medications: ['amiodarone', 'procainamide', 'class-iii-antiarrhythmics', 'antiarrhythmic-classes', 'beta-blockers', 'dronedarone'],
      tests: []
    },
    quiz: [
      {
        q: 'באיזה VT נותנים Sotalol (יחד עם Procainamide)?',
        options: ['VT מונומורפי יציב עם MI בלבד', 'VT לא יציב עם הכרה', 'VT מונומורפי יציב ללא MI או HF', 'VT פולימורפי עם EF נמוך'],
        answer: 2,
        explain: 'Sotalol ו-Procainamide ניתנות ל-VT מונומורפי יציב ללא MI או HF.',
        src: ['ecg3-ventricular:p16']
      },
      {
        q: 'באיזו טכיקרדיה עם QRS רחב נותנים Sotalol?',
        options: ['טכיקרדיה עם QRS צר', 'טכיקרדיה עם QRS רחב', 'ברדיקרדיה עם QRS רחב', 'בלוק AV מדרגה ראשונה'],
        answer: 1,
        explain: 'בטכיקרדיה עם QRS רחב נותנים Sotalol, Amiodarone או Procainamide.',
        src: ['ecg2-atrial:p8']
      },
      {
        q: 'איזו מהתרופות הבאות נמנית באפשרויות לטיפול המשך בהפרעות קצב עלייתיות?',
        options: ['Digoxin', 'Verapamil', 'Sotalol', 'Adenosine'],
        answer: 2,
        explain: 'באפשרויות לטיפול המשך נמנות Sotalol או Amiodarone, Flecainide, Ibutilide ו-Propafenone.',
        src: ['ecg2-atrial:p39']
      }
    ]
  },
  {
    id: 'procainamide',
    nameHe: 'פרוקאינאמיד (פרונסטיל)',
    nameEn: 'Procainamide (Pronestil)',
    aka: ['Procainamide', 'Pronestil', 'פרונסטיל', 'פרוקאינאמיד'],
    category: 'antiarrhythmic',
    drugClass: 'Class IA',
    summary: 'Procainamide (Pronestil) היא תרופה אנטיאריתמית מקבוצת Class IA. היא משמשת ב-VT מונומורפי יציב ללא MI או HF, ובטיפול בטכיקרדיה עם QRS רחב.',
    sections: [
      {
        kind: 'indications', title: 'מצבים לשימוש',
        items: [
          { t: 'VT מונומורפי יציב ללא MI או HF: Procainamide (Pronestil), Sotalol.', src: ['ecg3-ventricular:p16'] },
          { t: 'בטכיקרדיה עם QRS רחב נותנים Sotalol, Amiodarone או Procainamide.', src: ['ecg2-atrial:p8'] }
        ]
      },
      {
        kind: 'mechanism', title: 'קבוצה',
        items: [
          { t: 'Procainamide נמנית ב-Class I, בקבוצת IA.', src: ['ecg3-ventricular:p25'] },
          { t: 'Class I מייצבת את קרומי התאים ומורידה automaticity, ויש בה סכנה להארכת QT וברדיקרדיה.', src: ['ecg3-ventricular:p25'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['vt', 'sinus-tachy', 'svt', 'pvc', 'vf', 'tachyarrhythmia', 'heart-failure'],
      treatments: ['cardioversion', 'defibrillation', 'vagal-maneuvers', 'precordial-thump'],
      medications: ['sotalol', 'amiodarone', 'antiarrhythmic-classes', 'class-i-antiarrhythmics'],
      tests: []
    },
    quiz: [
      {
        q: 'לאיזו קבוצה של תרופות אנטיאריתמיות שייכת Procainamide (Pronestil)?',
        options: ['IA', 'IB', 'IC', 'Class III'],
        answer: 0,
        explain: 'Procainamide שייכת ל-IA (Class I). Lidocaine היא IB ו-propaphenone היא IC.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'מתי נותנים Procainamide (Pronestil) ב-VT?',
        options: ['VT מונומורפי יציב כשיש HF', 'VT מונומורפי יציב ללא MI או HF', 'VT פולימורפי כטיפול ראשון', 'רק כשה-EF מתחת ל-35%'],
        answer: 1,
        explain: 'Procainamide (Pronestil) ניתנת ל-VT מונומורפי יציב ללא MI או HF.',
        src: ['ecg3-ventricular:p16']
      },
      {
        q: 'באילו תרופות משתמשים בטכיקרדיה עם QRS רחב?',
        options: ['Verapamil, Diltiazem', 'Sotalol, Amiodarone, Procainamide', 'Adenosine בלבד', 'Digoxin בלבד'],
        answer: 1,
        explain: 'בטכיקרדיה עם QRS רחב נותנים Sotalol, Amiodarone או Procainamide.',
        src: ['ecg2-atrial:p8']
      }
    ]
  },
  {
    id: 'dronedarone',
    nameHe: 'דרונדרון',
    nameEn: 'Dronedarone',
    aka: ['Dronedarone', 'דרונדרון'],
    category: 'antiarrhythmic',
    drugClass: 'Class III',
    summary: 'Dronedarone היא תרופה מקבוצת Class III. אין לתת אותה למטופלים עם HF.',
    sections: [
      {
        kind: 'mechanism', title: 'קבוצה',
        items: [
          { t: 'Dronedarone שייכת ל-Class III, קבוצת מאריכי רה-פולריזציה.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'indications', title: 'מצבים לפי קבוצת Class III',
        items: [
          { t: 'הקבוצה משמשת למניעה של VF, VT ו-PVC.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'contraindications', title: 'אזהרה',
        items: [
          { t: 'אין לתת למטופלים עם HF.', src: ['ecg3-ventricular:p25'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['vt', 'vf', 'pvc', 'heart-failure'],
      treatments: [],
      medications: ['amiodarone', 'sotalol', 'class-iii-antiarrhythmics', 'antiarrhythmic-classes'],
      tests: []
    },
    quiz: [
      {
        q: 'למי אין לתת Dronedarone?',
        options: ['למטופלים עם PVC', 'למטופלים עם HF', 'למטופלים עם VT', 'למטופלים עם VF'],
        answer: 1,
        explain: 'אין לתת Dronedarone למטופלים עם HF.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'לאיזו קבוצה של תרופות אנטיאריתמיות שייכת Dronedarone?',
        options: ['Class I', 'Class II', 'Class IV', 'Class III'],
        answer: 3,
        explain: 'Dronedarone שייכת ל-Class III, קבוצת מאריכי רה-פולריזציה.',
        src: ['ecg3-ventricular:p25']
      }
    ]
  },
  {
    id: 'adenosine',
    nameHe: 'אדנוזין',
    nameEn: 'Adenosine',
    aka: ['Adenosine', 'אדנוזין'],
    category: 'antiarrhythmic',
    summary: 'Adenosine משמשת בטיפול ב-SVT (AVNRT) כשהצעדים הקודמים אינם יעילים, וברפרוף עליות. היא משמשת גם באקו-סטרס תרופתי.',
    sections: [
      {
        kind: 'indications', title: 'טיפול ב-SVT',
        items: [
          { t: 'המטרה העיקרית בטיפול ב-SVT היא הקלת סימפטומים.', src: ['ecg2-atrial:p20', 'ecg2-atrial:p23'] },
          { t: 'לפני התרופה מבצעים: עיסוי Carotids (יש סיכוי שליחת Emboli), לאצור נשימה, שטיפת פנים במים קרים ותנועה דמוי הקאה.', src: ['ecg2-atrial:p23'] },
          { t: 'אם הדברים הקודמים אינם יעילים, נותנים Adenosine (לפי הקורס: יעילות של 100%).', src: ['ecg2-atrial:p23'] },
          { t: 'אם המטופל לא מגיב לתרופות, אפשר לבצע Cardioversion.', src: ['ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'indications', title: 'טיפול ברפרוף עליות',
        items: [
          { t: 'בטיפול ברפרוף עליות: 1. גירוי עצב Vagus; 2. Adenosine; 3. תרופות: חוסמי בטא, חוסמי סידן, Digoxin, Amiodarone.', src: ['ecg2-atrial:p31'] }
        ]
      },
      {
        kind: 'dosage', title: 'מתן',
        items: [
          { t: 'T1/2 קצר, לכן ייתכן שיהיה צורך לתת כמה בולוסים.', src: ['ecg2-atrial:p23'] },
          { t: 'מתן ביחד עם Ca-blockers.', src: ['ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'side-effects', title: 'תופעות לוואי',
        items: [
          { t: 'יכול לגרום לברדיקרדיה, בחילות והקאות.', src: ['ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'notes', title: 'Digoxin ב-SVT',
        items: [
          { t: 'בטיפול ב-SVT לא נותנים Digoxin, כי הוא מתחיל להשפיע מאוחר.', src: ['ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'notes', title: 'אקו-סטרס תרופתי',
        items: [
          { t: 'אקו-סטרס תרופתי מיועד למטופלים שלא יכולים לבצע פעילות פיזית; מזריקים בו Dobutamine, Dipyridamole, Adenosine או regadenoson.', src: ['hemodynamics-tests:p25'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: יהיה שאלה על הטיפול ב-SVT.', src: ['ecg2-atrial:p23'] }
    ],
    related: {
      conditions: ['svt', 'aflutter', 'afib'],
      treatments: ['vagal-maneuvers', 'cardioversion', 'ablation'],
      medications: ['calcium-channel-blockers', 'digoxin', 'amiodarone', 'antiarrhythmic-classes', 'beta-blockers', 'dipyridamole', 'radioisotopes', 'dobutamine'],
      tests: ['pharmacological-stress-test', 'exercise-stress-test']
    },
    quiz: [
      {
        q: 'מתי נותנים Adenosine בהתקף SVT?',
        options: ['כטיפול ראשון לפני כל פעולה אחרת', 'רק אחרי מתן Digoxin', 'אם תמרוני וגאל (כמו עיסוי Carotids) אינם יעילים', 'רק בברדיקרדיה'],
        answer: 2,
        explain: 'Adenosine ניתנת כאשר תמרוני וגאל, כמו עיסוי Carotids, אינם יעילים.',
        src: ['ecg2-atrial:p23']
      },
      {
        q: 'מהן תופעות הלוואי של Adenosine?',
        options: ['טכיקרדיה חדרית', 'היפרקלמיה', 'דימום מוחי', 'ברדיקרדיה, בחילות והקאות'],
        answer: 3,
        explain: 'Adenosine יכולה לגרום לברדיקרדיה, בחילות והקאות.',
        src: ['ecg2-atrial:p23']
      },
      {
        q: 'מדוע לעיתים צריך לתת כמה בולוסים של Adenosine?',
        options: ['T1/2 ארוך', 'T1/2 קצר', 'ההשפעה מתחילה מאוחר', 'הוא נותן ברדיקרדיה חזקה'],
        answer: 1,
        explain: 'ל-Adenosine T1/2 קצר, ולכן ייתכן שיהיה צורך לתת כמה בולוסים.',
        src: ['ecg2-atrial:p23']
      },
      {
        q: 'למי מיועד אקו-סטרס תרופתי, שבו משתמשים ב-Adenosine?',
        options: ['למטופלים עם PVC בלבד', 'למטופלים עם VF בלבד', 'למטופלים שלא יכולים לבצע פעילות פיזית', 'למטופלים עם Torsade de Pointes בלבד'],
        answer: 2,
        explain: 'אקו-סטרס תרופתי מיועד למטופלים שלא יכולים לבצע פעילות פיזית. משתמשים בו ב-Dobutamine, Dipyridamole, Adenosine או regadenoson.',
        src: ['hemodynamics-tests:p25']
      }
    ]
  }
);
