window.CONTENT = window.CONTENT || {};
(CONTENT.medications = CONTENT.medications || []).push(
  {
    id: 'warfarin',
    nameHe: 'וורפרין (Coumadin)',
    nameEn: 'Warfarin (Coumadin)',
    aka: ['Coumadin', 'Warfarin', 'וורפרין'],
    category: 'anticoagulant',
    summary: 'Warfarin (Coumadin) הוא נוגד קרישה. הוא משמש בהכנה לפרוצדורות לפרפור עליות (Cardioversion או Ablation) ובטיפול בהפרעות קצב עלייתיות. טווח ה-INR שמצוין בחומר הוא 2-3.',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתן',
        items: [
          { t: 'לפני פרוצדורה להפרעת קצב עלייתית (Cardioversion או Ablation) ניתנת אנטיקואגולציה (Warfarin) במשך 3 שבועות.', src: ['ecg2-atrial:p37'] },
          { t: 'אם עברו יותר מ-48 שעות, חייבים לעשות אקו לב (TEE) כדי לוודא חוסר קרישי דם בעלייה השמאלית של הלב. ניתן לבצע את הפרוצדורות אחרי מתן האנטיקואגולציה.', src: ['ecg2-atrial:p37'] },
          { t: 'אצל חולים עם נטייה רבה לדימום ניתן להחליף את Coumadin ב-Aspirin.', src: ['ecg2-atrial:p39'] },
          { t: 'חולים שעברו השתלת Stent בעורקים כליליים חייבים בנוסף לקבל Clopidogrel (Plavix).', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'dosage', title: 'מתן וערכי INR',
        items: [
          { t: 'Coumadin – INR בין 2 ל-3.', src: ['ecg2-atrial:p39', 'ecg2-atrial:p37'] },
          { t: 'בתחילת הטיפול מתחילים מ-Clexane או מ-Heparin.', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'nursing', title: 'טיפול סיעודי והדרכה',
        items: [
          { t: 'ללמד מטופלים שמקבלים נוגדי קרישה לדווח על דימומים, אפילו בזמן צחצוח שיניים.', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'notes', title: 'שימי לב',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני ערכי INR לטיפול ב-Coumadin: "INR ~3" ו-"INR בין 2 ל-3".', src: ['ecg2-atrial:p37', 'ecg2-atrial:p39'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: טווח ה-INR של Coumadin הוא 2-3.', src: ['ecg2-atrial:p37', 'ecg2-atrial:p39'] }
    ],
    related: {
      conditions: ['afib'],
      treatments: ['cardioversion', 'ablation'],
      medications: ['anticoagulants', 'doac', 'heparin', 'aspirin', 'clopidogrel', 'digoxin'],
      tests: ['inr', 'tee']
    },
    quiz: [
      {
        q: 'מה טווח ה-INR המקובל בטיפול ב-Coumadin (Warfarin)?',
        options: ['INR בין 0.5 ל-1', 'INR בין 4 ל-5', 'INR מעל 10', 'INR בין 2 ל-3'],
        answer: 3,
        explain: 'טווח ה-INR של Coumadin הוא בין 2 ל-3.',
        src: ['ecg2-atrial:p39']
      },
      {
        q: 'במשך כמה זמן ניתנת אנטיקואגולציה (Warfarin) לפני Cardioversion או Ablation לפרפור עליות?',
        options: ['כ-48 שעות', 'כשבוע אחד', 'יום אחד בלבד', 'כ-3 שבועות'],
        answer: 3,
        explain: 'לפני Cardioversion או Ablation לפרפור עליות ניתנת אנטיקואגולציה (Warfarin) במשך 3 שבועות.',
        src: ['ecg2-atrial:p37']
      },
      {
        q: 'מה חשוב ללמד מטופל שמקבל נוגדי קרישה?',
        options: ['להפסיק את התרופה לאחר שבוע', 'להימנע מכל טיפול שיניים בלבד', 'לא לדווח על דימומים קלים', 'לדווח על כל דימום, אפילו בזמן צחצוח שיניים'],
        answer: 3,
        explain: 'מטופלים שמקבלים נוגדי קרישה צריכים לדווח על דימומים, גם על דימום קל כמו בזמן צחצוח שיניים.',
        src: ['ecg2-atrial:p39']
      },
      {
        q: 'איזו תרופה ניתנת במקום Coumadin אצל חולים עם נטייה רבה לדימום?',
        options: ['Digoxin', 'Amiodarone', 'Verapamil', 'Aspirin'],
        answer: 3,
        explain: 'אצל חולים עם נטייה רבה לדימום ניתן להחליף את Coumadin ב-Aspirin.',
        src: ['ecg2-atrial:p39']
      }
    ]
  },
  {
    id: 'anticoagulants',
    nameHe: 'נוגדי קרישה',
    nameEn: 'Anticoagulants',
    aka: ['אנטיקואגולציה', 'Anticoagulants', 'Anticoagulation', 'דימום'],
    category: 'anticoagulant',
    drugClass: 'נוגדי קרישה (Anticoagulant)',
    summary: 'נוגדי קרישה משמשים בהקשר של הפרעות קצב (Cardioversion, Ablation) ובטיפול ב-ACS. בתחילת הטיפול ניתנים Clexane או Heparin, ובהמשך נוגדי קרישה נוספים הם Warfarin (Coumadin) ותרופות DOAC.',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתנים',
        items: [
          { t: 'הפרעת קצב מעל 48 שעות לפני Cardioversion: נוגדי קרישה במשך שבועיים.', src: ['ecg3-ventricular:p33'] },
          { t: 'לפני פרוצדורות לפרפור עליות (Cardioversion או Ablation): אנטיקואגולציה (Warfarin) במשך 3 שבועות.', src: ['ecg2-atrial:p37'] },
          { t: 'בפרוטוקול ACS (Joint Commission, AHA, ACC) מופיע הטיפול "נוגדי קרישה +".', src: ['cad6-coronary:p34'] },
          { t: 'חולים עם נטייה רבה לדימום: ניתן להחליף את Coumadin ב-Aspirin.', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'side-effects', title: 'דימום',
        items: [
          { t: 'דימום הוא תופעה שיש לדווח עליה, אפילו דימום קל כמו בזמן צחצוח שיניים.', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'nursing', title: 'טיפול סיעודי והדרכה',
        items: [
          { t: 'ללמד מטופלים שמקבלים נוגדי קרישה לדווח על כל דימום.', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'notes', title: 'שימי לב',
        items: [
          { t: 'שימי לב: לפני Cardioversion מופיעים שני משכי טיפול בנוגדי קרישה: שבועיים (כשההפרעה מעל 48 שעות) ו-3 שבועות (לפני פרוצדורות לפרפור עליות).', src: ['ecg3-ventricular:p33', 'ecg2-atrial:p37'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['afib', 'acs', 'mi', 'stroke', 'bleeding-hematoma'],
      treatments: ['cardioversion', 'ablation', 'acs-immediate-care'],
      medications: ['warfarin', 'doac', 'heparin', 'aspirin', 'clopidogrel', 'digoxin'],
      tests: ['inr', 'tee', 'laboratory-tests']
    },
    quiz: [
      {
        q: 'מהו משך הטיפול בנוגדי קרישה לפני Cardioversion כשההפרעה נמשכת יותר מ-48 שעות?',
        options: ['נוגדי קרישה במשך שבועיים', 'אין צורך בנוגדי קרישה', 'הפסקת נוגדי קרישה 48 שעות לפני', 'נוגדי קרישה במשך יום אחד'],
        answer: 0,
        explain: 'כשההפרעה נמשכת מעל 48 שעות, נותנים נוגדי קרישה במשך שבועיים לפני Cardioversion.',
        src: ['ecg3-ventricular:p33']
      },
      {
        q: 'אילו תרופות ניתנות בתחילת הטיפול לפני מעבר ל-Coumadin?',
        options: ['Sotalol או Amiodarone', 'Dipyridamole בלבד', 'Clexane או Heparin', 'Glucagon'],
        answer: 2,
        explain: 'בתחילת הטיפול מתחילים מ-Clexane או Heparin, ואחר כך עוברים ל-Coumadin (INR בין 2 ל-3).',
        src: ['ecg2-atrial:p39']
      },
      {
        q: 'בנוסף לנוגדי קרישה, מה נדרש לתת לחולים שעברו השתלת Stent בעורקים כליליים?',
        options: ['Glucagon', 'Theophylline', 'Clopidogrel (Plavix)', 'Dipyridamole'],
        answer: 2,
        explain: 'חולים שעברו השתלת Stent בעורקים כליליים צריכים בנוסף לנוגדי הקרישה לקבל Clopidogrel (Plavix).',
        src: ['ecg2-atrial:p39']
      }
    ]
  },
  {
    id: 'doac',
    nameHe: 'DOAC – אנטיקואגולנטים חדשים',
    nameEn: 'Direct oral anticoagulants (DOAC / new anticoagulants)',
    aka: ['DOAC', 'NOAC', 'D.O.A.C.', 'N.O.A.C.', 'אנטיקואגולנטים חדשים', 'Eliquis', 'Xarelto', 'Pradaxa', 'Lixiana', 'Apixaban', 'Rivaroxaban', 'Dabigatran', 'Edoxaban'],
    category: 'anticoagulant',
    drugClass: 'NOAC/DOAC (Anticoagulants)',
    summary: 'DOAC (Direct/New oral anticoagulants, או NOAC/DOAC) הן אנטיקואגולנטים חדשים הניתנים דרך הפה בלבד (PO). הן פועלות ישירות על גורמי הקרישה, ובהן Eliquis, Xarelto ו-Pradaxa.',
    sections: [
      {
        kind: 'definition', title: 'מהן?',
        items: [
          { t: 'Eliquis, Xarelto ו-Pradaxa הם N.O.A.C. או D.O.A.C. (Direct/New oral anticoagulants).', src: ['ecg2-atrial:p39'] },
          { t: 'התרופות בקבוצה: dabigatran, rivaroxaban, apixaban, or edoxaban.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'mechanism', title: 'פעולה',
        items: [
          { t: 'התרופות פועלות ישירות על גורמי הקרישה.', src: ['ecg2-atrial:p39'] },
          { t: 'מעכבים ישירים של גורם הקרישה Xa: Lixiana, Xarelto, Eliquis ו-Edoxaban.', src: ['cad6-coronary:p43'] },
          { t: 'מעכב ישיר של גורם הקרישה IIa (Thrombin): Pradaxa (Dabigatran).', src: ['cad6-coronary:p43'] }
        ]
      },
      {
        kind: 'dosage', title: 'מתן',
        items: [
          { t: 'ניתנות רק דרך הפה (PO).', src: ['cad6-coronary:p43'] }
        ]
      },
      {
        kind: 'indications', title: 'מופיעות בטיפולים',
        items: [
          { t: 'DOAC מופיעה בקבוצת תרופות ההפרעות קצב, ללא מצבי שימוש מוגדרים לשורה.', src: ['ecg3-ventricular:p25'] },
          { t: 'בטיפול בפרפור עליות מוזכרות Eliquis, Xarelto ו-Pradaxa כתרופות חדשות לנוגדי קרישה.', src: ['ecg2-atrial:p39'] },
          { t: 'בפרוטוקול ACS מופיעים נוגדי קרישה (+).', src: ['cad6-coronary:p34'] }
        ]
      },
      {
        kind: 'side-effects', title: 'תופעות לוואי',
        items: [
          { t: 'תופעת לוואי: דימום.', src: ['cad6-coronary:p43'] }
        ]
      },
      {
        kind: 'notes', title: 'שימי לב',
        items: [
          { t: 'שימי לב: Edoxaban מופיע בחומר הקורס גם לצד Eliquis וגם לצד Lixiana.', src: ['cad6-coronary:p43'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: טבלת תרופות ההפרעות קצב, כולל שורת DOAC, נלמדת בעל פה.', src: ['ecg3-ventricular:p25'] }
    ],
    related: {
      conditions: ['afib', 'acs', 'stroke', 'bleeding-hematoma'],
      treatments: ['cardioversion', 'ablation'],
      medications: ['warfarin', 'anticoagulants', 'heparin', 'aspirin', 'clopidogrel', 'antiarrhythmic-classes'],
      tests: ['inr']
    },
    quiz: [
      {
        q: 'איך פועלות תרופות DOAC?',
        options: ['פועלות ישירות על גורמי הקרישה', 'פועלות על הדופק בלבד', 'ניתנות בזריקה בלבד', 'מונעות כאב בלבד'],
        answer: 0,
        explain: 'תרופות DOAC פועלות ישירות על גורמי הקרישה.',
        src: ['ecg2-atrial:p39']
      },
      {
        q: 'באיזו דרך ניתנות תרופות DOAC?',
        options: ['IV בלבד', 'תת-עורית בלבד', 'רק PO (דרך הפה)', 'בשאיפה'],
        answer: 2,
        explain: 'תרופות DOAC ניתנות רק דרך הפה (PO).',
        src: ['cad6-coronary:p43']
      },
      {
        q: 'איזה גורם קרישה מעכב Dabigatran (Pradaxa)?',
        options: ['Xa', 'גורם קרישה מסוג VIII', 'גורם קרישה מסוג V', 'IIa (Thrombin)'],
        answer: 3,
        explain: 'Dabigatran (Pradaxa) מעכבת ישירות את גורם הקרישה IIa (Thrombin). Xa הוא היעד של Lixiana, Xarelto, Eliquis ו-Edoxaban.',
        src: ['cad6-coronary:p43']
      },
      {
        q: 'אילו תרופות נמנות בקבוצת DOAC (אנטיקואגולנטים חדשים)?',
        options: ['Propranolol או Sotalol', 'Verapamil או diltiazem', 'dabigatran, rivaroxaban, apixaban, or edoxaban', 'Amiodarone או Dronedarone'],
        answer: 2,
        explain: 'קבוצת DOAC – אנטיקואגולנטים חדשים כוללת dabigatran, rivaroxaban, apixaban, or edoxaban.',
        src: ['ecg3-ventricular:p25']
      }
    ]
  },
  {
    id: 'magnesium',
    nameHe: 'מגנזיום IV',
    nameEn: 'Magnesium (IV)',
    aka: ['Magnesium', 'IV Magnesium', 'מגנזיום'],
    category: 'electrolyte',
    summary: 'מגנזיום IV הוא הטיפול הראשון ברשימת הטיפולים ב-Torsade de Pointes. Hypomagnesemia נמנית בין הסיבות הנרכשות ל-QT מאורך, שממנו מתחיל Torsade de Pointes.',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתן',
        items: [
          { t: 'ב-Torsade de Pointes ניתן IV Magnesium, שמופיע ראשון ברשימת הטיפול.', src: ['ecg3-ventricular:p20'] },
          { t: 'רשימת הטיפול ב-Torsade de Pointes כוללת גם: IV Isoproterenol (לא במקרים שיש איסכמיה או HTN), IV Beta blockers וקוצב.', src: ['ecg3-ventricular:p20'] }
        ]
      },
      {
        kind: 'causes', title: 'סיבות ל-QT מאורך (Torsade)',
        items: [
          { t: 'סיבות נרכשות ל-QT מאורך: מחלות מערכת עצבים מרכזית, תרופות, Hypokalemia, Hypomagnesemia ו-Hypocalcemia.', src: ['ecg3-ventricular:p19'] }
        ]
      },
      {
        kind: 'notes', title: 'Torsade de Pointes ו-QT מאורך',
        items: [
          { t: 'Torsade de Pointes מתחיל מ-QT מאורך.', src: ['ecg3-ventricular:p19'] }
        ]
      }
    ],
    related: {
      conditions: ['torsades', 'long-qt', 'hypomg', 'electrolyte-disturbances'],
      treatments: ['temporary-pacemaker', 'electrolyte-correction'],
      medications: ['isoproterenol', 'beta-blockers'],
      tests: []
    },
    quiz: [
      {
        q: 'איזה טיפול IV נמנה בין הטיפולים ב-Torsade de Pointes?',
        options: ['Glucagon', 'Theophylline', 'IV Magnesium', 'Warfarin'],
        answer: 2,
        explain: 'מגנזיום IV הוא אחד מהטיפולים ב-Torsade de Pointes.',
        src: ['ecg3-ventricular:p20']
      },
      {
        q: 'ממה מתחיל Torsade de Pointes?',
        options: ['QT מקוצר', 'QT מאורך', 'PR מאורך', 'QRS צר'],
        answer: 1,
        explain: 'Torsade de Pointes מתחיל מ-QT מאורך.',
        src: ['ecg3-ventricular:p19']
      }
    ]
  },
  {
    id: 'atropine',
    nameHe: 'אטרופין',
    nameEn: 'Atropine',
    aka: ['Atropine', 'IV atropine', 'אטרופין לוריד'],
    category: 'other',
    summary: 'אטרופין (Atropine) משמש כטיפול IV בברדיקרדיה סינוסית עם סימפטומים ובאסיסטולה, והוא נמנה גם בין הגורמים לטכיקרדיה. במצבי חירום קוצב זמני מיועד למטופלים שאינם מגיבים לאטרופין.',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתן',
        items: [
          { t: 'בברדיקרדיה סינוסית עם סימפטומים הדורשים טיפול: אטרופין לוריד (IV atropine), לצד נוזלים, קיצוב חיצוני וקטכולאמינים (catecholamines).', src: ['ecg2-atrial:p9-p11'] },
          { t: 'באסיסטולה הטיפול כולל CPR והנשמה, טיפול בסיבה, IV epinephrine, atropine ו-vasopressor medications.', src: ['ecg3-ventricular:p26'] },
          { t: 'במצבי חירום קוצב זמני מיועד למטופלים שלא מגיבים ל-Atropine, כטיפול מגשר עד השתלת קוצב קבוע.', src: ['ecg4-pacemakers-blocks:p16'] }
        ]
      },
      {
        kind: 'side-effects', title: 'גורם לטכיקרדיה',
        items: [
          { t: 'אטרופין נמנית בין הגורמים לטכיקרדיה, יחד עם קטכולאמינים (catecholamines) ואמינופילין.', src: ['ecg2-atrial:p7'] }
        ]
      },
      {
        kind: 'notes', title: 'אטרופין בשני הקשרים',
        items: [
          { t: 'אטרופין מופיעה גם כגורם לטכיקרדיה וגם כטיפול בסימפטומים של ברדיקרדיה סינוסית.', src: ['ecg2-atrial:p7', 'ecg2-atrial:p11'] }
        ]
      }
    ],
    related: {
      conditions: ['asystole', 'sinus-brady', 'sinus-tachy', 'bradycardia', 'hypotension'],
      treatments: ['temporary-pacemaker', 'cpr', 'permanent-pacemaker', 'transcutaneous-pacing'],
      medications: ['epinephrine', 'glucagon', 'theophylline', 'beta-blockers', 'catecholamines', 'vasopressin'],
      tests: []
    },
    quiz: [
      {
        q: 'במצבי חירום, למי מיועד קוצב זמני?',
        options: ['לכל מטופל עם Asystole', 'רק לאחר השתלת קוצב קבוע', 'למטופלים שלא מגיבים ל-Atropine', 'למטופלים עם Torsade de Pointes בלבד'],
        answer: 2,
        explain: 'במצבי חירום קוצב זמני מיועד למטופלים שלא מגיבים ל-Atropine, כטיפול מגשר עד השתלת קוצב קבוע.',
        src: ['ecg4-pacemakers-blocks:p16']
      },
      {
        q: 'איזה טיפול יסודי באסיסטולה נמנה לצד IV epinephrine ו-atropine?',
        options: ['Cardioversion', 'CPR + הנשמה', 'Glucagon', 'Magnesium IV'],
        answer: 1,
        explain: 'באסיסטולה הטיפול כולל CPR והנשמה, טיפול בסיבה, IV epinephrine, atropine ותרופות vasopressor.',
        src: ['ecg3-ventricular:p26']
      },
      {
        q: 'איזו תרופה נמנית בין הגורמים לטכיקרדיה?',
        options: ['מגנזיום', 'וורפרין', 'גלוקגון', 'אטרופין'],
        answer: 3,
        explain: 'אטרופין נמנית בין הגורמים לטכיקרדיה, יחד עם אמינופילין.',
        src: ['ecg2-atrial:p7']
      }
    ]
  },
  {
    id: 'glucagon',
    nameHe: 'גלוקגון',
    nameEn: 'Glucagon',
    aka: ['Glucagon'],
    category: 'other',
    summary: 'Glucagon משמש בטיפול בסימפטומים של ברדיקרדיה סינוסית, והוא יכול לעזור להעלות דופק למטופלים שמקבלים חוסמי בטא.',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתן',
        items: [
          { t: 'למטופלים שמקבלים חוסמי בטא, Glucagon יכול לעזור להעלות דופק.', src: ['ecg2-atrial:p11'] }
        ]
      },
      {
        kind: 'notes', title: 'שימוש עם אטרופין',
        items: [
          { t: 'Glucagon ואטרופין לוריד נמנים יחד בין הטיפולים בסימפטומים של ברדיקרדיה סינוסית.', src: ['ecg2-atrial:p9-p11'] }
        ]
      }
    ],
    related: {
      conditions: ['sinus-brady', 'bradycardia', 'hypotension'],
      treatments: ['temporary-pacemaker', 'permanent-pacemaker'],
      medications: ['atropine', 'beta-blockers', 'theophylline', 'catecholamines'],
      tests: []
    },
    quiz: [
      {
        q: 'למי Glucagon יכול לעזור להעלות דופק?',
        options: ['למטופלים עם VF', 'למטופלים שמקבלים חוסמי בטא', 'למטופלים עם Torsade de Pointes', 'למטופלים שאחרי השתלת לב בלבד'],
        answer: 1,
        explain: 'Glucagon יכול לעזור להעלות דופק למטופלים שמקבלים חוסמי בטא.',
        src: ['ecg2-atrial:p11']
      },
      {
        q: 'לאיזו בעיה משמשות Glucagon ואטרופין לוריד יחד?',
        options: ['ברדיקרדיה סינוסלית עם סימפטומים', 'Torsade de Pointes', 'VF', 'SVT'],
        answer: 0,
        explain: 'Glucagon ואטרופין לוריד נמנים בין הטיפולים בסימפטומים של ברדיקרדיה סינוסלית.',
        src: ['ecg2-atrial:p11']
      }
    ]
  },
  {
    id: 'theophylline',
    nameHe: 'תיאופילין (ואמינופילין)',
    nameEn: 'Theophylline (and aminophylline)',
    aka: ['Theophylline', 'Aminophylline', 'אמינופילין', 'תיאופילין'],
    category: 'other',
    summary: 'Aminophylline נמנית בין הגורמים לטכיקרדיה, ו-Theophylline מופיעה בחומר הקורס בין הטיפולים בברדיקרדיה, ללא הסבר להקשר. התרופות Aminophylline, Theophylline ו-Dipyridamole מופסקות 24–48 שעות לפני מבחן מאמץ.',
    sections: [
      {
        kind: 'side-effects', title: 'גורם לטכיקרדיה',
        items: [
          { t: 'אמינופילין (Aminophylline) נמנית בין הגורמים לטכיקרדיה.', src: ['ecg2-atrial:p7'] }
        ]
      },
      {
        kind: 'indications', title: 'טיפול בברדיקרדיה',
        items: [
          { t: 'Theophylline ניתנת למטופלים אחרי השתלת לב, MI תחתון ופגיעה בחוט השדרה. (בחומר הקורס אין הסבר להקשר)', src: ['ecg2-atrial:p11'] }
        ]
      },
      {
        kind: 'nursing', title: 'הכנה למבחן מאמץ',
        items: [
          { t: 'להפסיק Aminophylline, Theophylline ו-Dipyridamole 24–48 שעות לפני מבחן המאמץ.', src: ['hemodynamics-tests:p26'] }
        ]
      },
      {
        kind: 'notes', title: 'שני הקשרים',
        items: [
          { t: 'Aminophylline מופיעה כגורם לטכיקרדיה, ו-Theophylline כטיפול בברדיקרדיה.', src: ['ecg2-atrial:p7', 'ecg2-atrial:p11'] }
        ]
      }
    ],
    related: {
      conditions: ['sinus-tachy', 'sinus-brady', 'bradycardia', 'inferior-mi'],
      treatments: [],
      medications: ['dipyridamole', 'beta-blockers', 'atropine', 'glucagon', 'dobutamine', 'catecholamines'],
      tests: ['exercise-stress-test', 'pharmacological-stress-test']
    },
    quiz: [
      {
        q: 'כמה שעות לפני מבחן מאמץ מפסיקים Aminophylline, Theophylline ו-Dipyridamole?',
        options: ['1–2 שעות', '4 שעות', '24–48 שעות', '7 ימים'],
        answer: 2,
        explain: 'לפני מבחן מאמץ מפסיקים Aminophylline, Theophylline ו-Dipyridamole 24–48 שעות לפני הבדיקה.',
        src: ['hemodynamics-tests:p26']
      },
      {
        q: 'לאילו מטופלים ניתנת Theophylline בטיפול בברדיקרדיה?',
        options: ['למטופלים עם VF', 'למטופלים אחרי השתלת לב, MI תחתון ופגיעה בחוט השדרה', 'למטופלים עם Torsade de Pointes', 'למטופלים עם PVC בלבד'],
        answer: 1,
        explain: 'Theophylline ניתנת למטופלים אחרי השתלת לב, MI תחתון ופגיעה בחוט השדרה.',
        src: ['ecg2-atrial:p11']
      }
    ]
  },
  {
    id: 'sedatives',
    nameHe: 'תרופות הרגעה',
    nameEn: 'Sedatives and calming drugs',
    aka: ['תרופה להרגעה', 'תרופות הרגעה', 'הרגעה', 'Sedatives'],
    category: 'other',
    drugClass: 'תרופות הרגעה',
    summary: 'תרופות הרגעה ניתנות לפני Cardioversion, לפני צנתור ולפני בדיקת PET, וגם נמנות בטיפול ביתר לחץ דם. אחרי צנתור, משך השכיבה קשור להשפעת תרופות ההרגעה.',
    sections: [
      {
        kind: 'indications', title: 'מתי ניתנות',
        items: [
          { t: 'לפני Cardioversion: הרגעה ונוגדי כאב.', src: ['ecg3-ventricular:p33'] },
          { t: 'לפני צנתור (8–12 שעות לפני) המטופל יקבל טשטוש קל ותרופה להרגעה.', src: ['hemodynamics-tests:p51'] },
          { t: 'לפני בדיקת PET יש לבדוק שהמטופל קיבל תרופות הרגעה.', src: ['hemodynamics-tests:p39'] },
          { t: 'בטיפול ביתר לחץ דם (אחד מגורמי הסיכון ל-CAD) נמנות תרופות הרגעה בין התרופות.', src: ['cad6-coronary:p18'] }
        ]
      },
      {
        kind: 'nursing', title: 'אחרי צנתור',
        items: [
          { t: 'שכיבה 2–6 שעות אחרי צנתור. שימוש בסוגרים ומדבקות מיוחדות מקצר את השכיבה ל-2–3 שעות, עד שעוברת השפעת תרופות ההרגעה.', src: ['hemodynamics-tests:p53'] },
          { t: 'המטופל יכול להסתובב במיטה.', src: ['hemodynamics-tests:p53'] },
          { t: 'חיבור למוניטור; תגובות שנמנות: Hypotension, Bradycardia ובחילות (בחומר הקורס הן אינן מקושרות במפורש לתרופה).', src: ['hemodynamics-tests:p53'] },
          { t: 'אם כואב – נוגדי כאב.', src: ['hemodynamics-tests:p53'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: המטופל יהיה מחובר למוניטור 24–48 שעות.', src: ['hemodynamics-tests:p53'] }
    ],
    related: {
      conditions: ['hypertension'],
      treatments: ['cardioversion', 'nursing-before-catheterization', 'nursing-after-catheterization'],
      medications: ['analgesics', 'diuretics'],
      tests: ['pet', 'cardiac-catheterization']
    },
    quiz: [
      {
        q: 'לפני Cardioversion, מה ניתן לצד תרופות ההרגעה?',
        options: ['Clexane', 'Sotalol', 'נוגדי כאב', 'Propranolol'],
        answer: 2,
        explain: 'לפני Cardioversion ניתנות הרגעה ונוגדי כאב.',
        src: ['ecg3-ventricular:p33']
      },
      {
        q: 'כמה שעות שוכבים בדרך כלל אחרי צנתור?',
        options: ['24 שעות בדיוק', 'לא שוכבים כלל', '2–6 שעות', '30 דקות בלבד'],
        answer: 2,
        explain: 'אחרי צנתור שוכבים בדרך כלל 2–6 שעות. שימוש בסוגרים ובמדבקות מיוחדות מקצר את השכיבה ל-2–3 שעות.',
        src: ['hemodynamics-tests:p53']
      },
      {
        q: 'מה יש לוודא לפני בדיקת PET לגבי המטופל?',
        options: ['שהוא לא לוקח נוגדי קרישה', 'שהוא קיבל תרופות הרגעה', 'שהוא צם 12 שעות', 'שהוא נמצא בשכיבה'],
        answer: 1,
        explain: 'לפני בדיקת PET יש לוודא שהמטופל קיבל תרופות הרגעה.',
        src: ['hemodynamics-tests:p39']
      }
    ]
  }
);
