window.CONTENT = window.CONTENT || {};
(CONTENT.medications = CONTENT.medications || []).push(
  {
    id: 'digoxin',
    nameHe: 'דיגוקסין (דיגיטליס)',
    nameEn: 'Digoxin (Digitalis)',
    aka: ['Digoxin', 'Digitalis', 'דיגיטליס', 'דיגוקסין'],
    category: 'rate-control',
    drugClass: 'דיגיטליס (Digitalis)',
    summary: 'Digoxin הוא דיגיטליס. הוא מופיע כתרופה אנטיאריתמית בקבוצת "אחרים", כגורם אפשרי להפרעות קצב ולחסם AV, וכתרופה שיש להפסיק לפני Cardioversion. בהיפוקלמיה יש סיכוי להרעלה של דיגיטליס.',
    sections: [
      {
        kind: 'mechanism', title: 'מנגנון והשפעת האשלגן',
        items: [
          { t: 'הדיגוקסין נכנס לתאים עם אשלגן. בחסר אשלגן הדיגוקסין יהיה זמין בדם.', src: ['ecg5-electrolytes:p5'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי משתמשים',
        items: [
          { t: 'בטיפול בהפרעות קצב עלייתיות, אם יש צורך בטיפול תרופתי, נותנים תרופות אנטיאריתמיות, וביניהן Digoxin בקבוצת "אחרים".', src: ['ecg2-atrial:p19'] },
          { t: 'בטיפול בהפרעה עלייתית נמנים Digoxin יחד עם חוסמי בטא, חוסמי סידן ו-Amiodarone.', src: ['ecg2-atrial:p31'] }
        ]
      },
      {
        kind: 'contraindications', title: 'לא נותנים / זהירות',
        items: [
          { t: 'בטיפול בהתקף הפרעת קצב לא נותנים Digoxin, כי הוא מתחיל להשפיע מאוחר.', src: ['ecg2-atrial:p23'] },
          { t: 'לא עושים Cardioversion במצבים של הרעלת Digoxin או Hypokalemia.', src: ['ecg2-atrial:p37'] },
          { t: 'בהיפוקלמיה יש סיכוי להרעלה של דיגיטליס.', src: ['ecg5-electrolytes:p5'] }
        ]
      },
      {
        kind: 'side-effects', title: 'השפעות ותופעות לוואי',
        items: [
          { t: 'הרעלת דיגוקסין מופיעה ברשימת הגורמים ל-PVC.', src: ['ecg3-ventricular:p4'] },
          { t: 'ברשימת הגורמים האפשריים ל-AVNRT (SVT) מופיעה הרעלת Digitalis, לצד hypokalemia ו-COPD.', src: ['ecg2-atrial:p20'] },
          { t: 'Digoxin (digitalis) נמנה בין התרופות שגורמות לחסם AV.', src: ['ecg4-pacemakers-blocks:p3'] },
          { t: 'ST Depression: בין הגורמים נמנים תופעת לוואי של Digoxin ו-Hypokalemia.', src: ['cad6-coronary:p29'] }
        ]
      },
      {
        kind: 'nursing', title: 'סיעוד והכנה',
        items: [
          { t: 'לפני Cardioversion אלקטיבית מפסיקים מתן Digoxin 48 שעות לפני הטיפול.', src: ['ecg3-ventricular:p33', 'ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'notes', title: 'שימי לב',
        items: [
          { t: 'שימי לב: בהתקף SVT לא נותנים Digoxin, אך בטיפול בהפרעות קצב עלייתיות הוא נמנה בין תרופות הטיפול.', src: ['ecg2-atrial:p23', 'ecg2-atrial:p31'] },
          { t: 'ב-Sinus Arrhythmia מופיע "קבלת Morphine או Digoxin", ללא הסבר להקשר.', src: ['ecg2-atrial:p12'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: בהיפוקלמיה יש סיכוי להרעלה של דיגיטליס.', src: ['ecg5-electrolytes:p5'] },
      { t: 'שאלת מבחן: יהיה שאלה על הטיפול ב-SVT.', src: ['ecg2-atrial:p23'] },
      { t: 'שאלת מבחן: בשאלה 12 אחת התשובות היא "מטופל מקבל Digoxin", והתשובה הנכונה היא היפרקלמיה.', src: ['ecg5-electrolytes:p6'] }
    ],
    related: {
      conditions: ['digitalis-effect', 'digitalis-toxicity', 'hypok', 'pvc', 'av-block', 'svt', 'aflutter', 'afib', 'sinus-arrhythmia', 'ischemia', 'electrolyte-disturbances', 'cardiomyopathy', 'valvular-disease'],
      treatments: ['cardioversion', 'vagal-maneuvers', 'treat-underlying-cause'],
      medications: ['beta-blockers', 'calcium-channel-blockers', 'amiodarone', 'adenosine', 'antiarrhythmic-classes', 'morphine', 'warfarin', 'anticoagulants'],
      tests: ['potassium-level', 'ecg']
    },
    quiz: [
      {
        q: 'מה הסיכון למטופל המקבל דיגיטליס כשיש לו היפוקלמיה (חסר אשלגן)?',
        options: ['הדיגיטליס מפסיק להשפיע לגמרי', 'הדיגיטליס הופך לבטוח יותר', 'אין שינוי בסיכון', 'סיכוי להרעלה של דיגיטליס'],
        answer: 3,
        explain: 'בהיפוקלמיה יש סיכוי להרעלה של דיגיטליס. בחסר אשלגן הדיגוקסין זמין יותר בדם.',
        src: ['ecg5-electrolytes:p5']
      },
      {
        q: 'כמה שעות לפני Cardioversion אלקטיבית מפסיקים מתן Digoxin?',
        options: ['24 שעות לפני הטיפול', '48 שעות לפני הטיפול', 'רק אחרי הטיפול', 'לא צריך להפסיק כלל'],
        answer: 1,
        explain: 'לפני Cardioversion אלקטיבית מפסיקים מתן Digoxin 48 שעות לפני הטיפול.',
        src: ['ecg3-ventricular:p33', 'ecg2-atrial:p37']
      },
      {
        q: 'מדוע לא נותנים Digoxin בטיפול בהתקף הפרעת קצב?',
        options: ['כי הוא מעלה את הדופק', 'כי הוא מתחיל להשפיע מאוחר', 'כי הוא גורם לאסיסטולה', 'כי הוא חוסם תעלות סידן'],
        answer: 1,
        explain: 'בטיפול בהתקף לא נותנים Digoxin, כי הוא מתחיל להשפיע מאוחר.',
        src: ['ecg2-atrial:p23']
      },
      {
        q: 'איזה גורם נמנה בין הגורמים לירידה במקטע ST (ST Depression)?',
        options: ['ST elevation in III', 'Hyperkalemia בלבד', 'ת.ל. של Digoxin', 'Digoxin אינו משפיע על ה-ST'],
        answer: 2,
        explain: 'תופעת לוואי של Digoxin (ת.ל.) היא אחד הגורמים לירידה במקטע ST. גורם נוסף הוא Hypokalemia.',
        src: ['cad6-coronary:p29']
      }
    ]
  },
  {
    id: 'beta-blockers',
    nameHe: 'חוסמי בטא (Class II)',
    nameEn: 'Beta-blockers (Class II)',
    aka: ['Beta-blockers', 'Beta blockers', 'חוסמי בטא', 'חוסמי ביתא', 'בטא בלוקרס', 'Class II'],
    category: 'rate-control',
    drugClass: 'Class II (חוסמי קולטני בטא)',
    summary: 'חוסמי בטא (Class II, Beta-Adrenergic Blocking Agents) מורידים מהירות הולכה, דופק ולחץ דם. הם משמשים בהפרעות קצב מהירות (Tachyarrhythmias), ב-VT וב-SVT, וכן בהקשרים של PVC, Torsade de Pointes, ACS ויתר לחץ דם.',
    sections: [
      {
        kind: 'mechanism', title: 'מנגנון פעולה',
        items: [
          { t: 'Class II – חוסמי קולטנים (קולטני בטא) שמורידים מהירות הולכה.', src: ['ecg3-ventricular:p25'] },
          { t: 'דיכוי פעילות המערכת הסימפתטית גורם לירידה בדופק, במהירות ההעברה ב-AVN, בלחץ הדם ובכוח כיווץ שריר הלב.', src: ['cad6-coronary:p39'] },
          { t: 'התוצאה היא איזון בין צריכת חמצן של שריר הלב לאספקתו, ועיכוב תחילת כאבים בזמן פעילות פיזית.', src: ['cad6-coronary:p39'] },
          { t: 'חוסמי בטא מורידים את הדופק.', src: ['hemodynamics-tests:p12'] },
          { t: 'חוסמי בטא סלקטיביים פועלים רק על B1 ומעכבים את הקשר של אדרנלין ונוראדרנלין.', src: ['cad6-coronary:p39'] }
        ]
      },
      {
        kind: 'types', title: 'סוגים ודוגמאות',
        items: [
          { t: 'Propranolol.', src: ['ecg3-ventricular:p25'] },
          { t: 'Sotalol.', src: ['ecg3-ventricular:p25', 'ecg2-atrial:p19'] },
          { t: 'Metoprolol או Carvedilol מסומנים כסלקטיביים.', src: ['cad6-coronary:p39'] },
          { t: 'שמות מסחריים: Inderal (Propranolol), Tenormin (Atenolol), Lopressor (Metoprolol).', src: ['cad6-coronary:p39'] },
          { t: 'שמות הגנריים של הקבוצה מסתיימים ב-"olol".', src: ['cad6-coronary:p39'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי משתמשים',
        items: [
          { t: 'Tachyarrhythmias, VT, SVT.', src: ['ecg3-ventricular:p25'] },
          { t: 'טיפול בטכיקרדיה לפי הגורם ותלוי בחומרת הסימפטומים: חוסמי בטא וחוסמי קלציום (אם QRS צר).', src: ['ecg2-atrial:p8'] },
          { t: 'ל-PVC שנמשך יותר מ-24 שעות בשכיחות גבוהה נותנים Beta-blockers.', src: ['ecg3-ventricular:p12'] },
          { t: 'ב-Torsade de Pointes ניתנים גם IV Beta blockers, בין הטיפולים הנוספים.', src: ['ecg3-ventricular:p20'] },
          { t: 'בטיפול בהפרעות קצב עלייתיות חוסמי בטא נמנים בין הטיפולים התרופתיים.', src: ['ecg2-atrial:p31'] },
          { t: 'ברשימת התרופות האנטיאריתמיות מופיעים Beta-blockers (Sotalol).', src: ['ecg2-atrial:p19'] },
          { t: 'ב-ACS נותנים חוסמי בטא תוך 24 שעות וממשיכים לאחר השחרור.', src: ['cad6-coronary:p34'] },
          { t: 'ביתר לחץ דם נמנים חוסמי קולטנים מסוג בטא ומסוג אלפא בין תרופות הטיפול.', src: ['cad6-coronary:p18'] },
          { t: 'למטופלים שמקבלים חוסמי בטא, Glucagon יכול לעזור להעלות דופק.', src: ['ecg2-atrial:p11'] }
        ]
      },
      {
        kind: 'side-effects', title: 'השפעות ותופעות לוואי',
        items: [
          { t: 'תופעות לוואי: ירידת לחץ דם, Bradycardia, AV-block, אי ספיקת לב חדה, דיכאון, עייפות, סחרחורת, ירידה בליבידו.', src: ['cad6-coronary:p39'] },
          { t: 'חוסמי בטא נמנים בין התרופות המדכאות קצב (הגורמים לברדיקרדיה).', src: ['ecg2-atrial:p10'] },
          { t: 'חוסמי בטא נמנים בין הגורמים לחסם AV.', src: ['ecg4-pacemakers-blocks:p3'] }
        ]
      },
      {
        kind: 'contraindications', title: 'זהירות והתוויות נגד',
        items: [
          { t: 'במחלות ריאה נותנים רק חוסמי בטא סלקטיביים.', src: ['cad6-coronary:p39'] }
        ]
      },
      {
        kind: 'nursing', title: 'סיעוד והדרכה',
        items: [
          { t: 'הדרכה למטופל: לא להפסיק חוסמי בטא מיד.', src: ['cad6-coronary:p39'] },
          { t: 'למטופלים סוכרתיים בודקים רמות סוכר.', src: ['cad6-coronary:p39'] },
          { t: 'לפני מבחן מאמץ לא נוטלים חוסמי בטא באותו יום.', src: ['hemodynamics-tests:p26'] },
          { t: 'בבדיקת CT לפעמים מוסיפים חוסמי בטא.', src: ['hemodynamics-tests:p37'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: את טבלת הסיווג של התרופות להפרעות קצב לומדים בעל פה.', src: ['ecg3-ventricular:p25'] },
      { t: 'לזכור: חוסמי בטא וחוסמי קלציום הם כרונוטרופים שליליים.', src: ['ecg2-atrial:p8'] }
    ],
    related: {
      conditions: ['svt', 'afib', 'pvc', 'vt', 'torsades', 'aflutter', 'hypertension', 'acs', 'bradycardia', 'av-block', 'diabetes', 'sinus-tachy', 'sinus-brady', 'tachyarrhythmia', 'angina', 'stemi', 'nstemi', 'mi', 'ischemia', 'cad', 'hypertensive-crisis', 'hypotension'],
      treatments: ['vagal-maneuvers', 'cardioversion', 'acs-immediate-care', 'lifestyle-modification', 'electrolyte-correction'],
      medications: ['calcium-channel-blockers', 'sotalol', 'amiodarone', 'digoxin', 'glucagon', 'atropine', 'isoproterenol', 'antiarrhythmic-classes', 'class-i-antiarrhythmics', 'class-iii-antiarrhythmics', 'ace-inhibitors', 'diuretics', 'iodinated-contrast', 'adenosine', 'magnesium', 'theophylline', 'catecholamines', 'epinephrine'],
      tests: ['exercise-stress-test', 'cardiac-ct', 'chronotropic-effect', 'beta-adrenergic-receptors', 'fasting-glucose', 'oxygen-supply-demand']
    },
    quiz: [
      {
        q: 'מה הפעולה של חוסמי קולטני בטא (Class II)?',
        options: ['מייצבים את קרומי התאים ומורידים automaticity', 'מאריכים רה-פולריזציה ומסייעים לכיווץ תאים איסכמיים', 'חוסמים קולטני בטא ומורידים מהירות הולכה', 'חוסמי תעלות סידן המאריכים זמן המתנה ב-AVN'],
        answer: 2,
        explain: 'Class II – חוסמי קולטני בטא, שמורידים מהירות הולכה.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'איזו תרופה נותנים ל-PVC שנמשך יותר מ-24 שעות בשכיחות גבוהה?',
        options: ['גירוי עצב Vagus', 'Calcium channel blockers', 'Cardioversion', 'Beta-blockers'],
        answer: 3,
        explain: 'ל-PVC שנמשך מעל 24 שעות בשכיחות גבוהה נותנים Beta-blockers.',
        src: ['ecg3-ventricular:p12']
      },
      {
        q: 'מה יש לעשות במטופל סוכרתי הנוטל חוסמי בטא?',
        options: ['להפסיק את התרופה מיד', 'לבדוק רמות סוכר', 'להכפיל את המינון', 'לא לבדוק רמות סוכר'],
        answer: 1,
        explain: 'למטופל סוכרתי הנוטל חוסמי בטא בודקים רמות סוכר. לא מפסיקים את התרופה מיד.',
        src: ['cad6-coronary:p39']
      },
      {
        q: 'במטופל עם מחלת ריאה, איזה סוג של חוסמי בטא נותנים?',
        options: ['רק לא-סלקטיביים', 'Class IV בלבד', 'לא נותנים חוסמי בטא בכלל', 'רק סלקטיביים'],
        answer: 3,
        explain: 'במחלות ריאה נותנים רק חוסמי בטא סלקטיביים.',
        src: ['cad6-coronary:p39']
      }
    ]
  },
  {
    id: 'calcium-channel-blockers',
    nameHe: 'חוסמי תעלות סידן (Class IV)',
    nameEn: 'Calcium channel blockers (Class IV)',
    aka: ['Calcium channel blockers', 'CCB', 'Ca-blockers', 'Ca blockers', 'חוסמי סידן', 'חוסמי קלציום', 'Class IV'],
    category: 'rate-control',
    drugClass: 'Class IV',
    summary: 'חוסמי סידן (Class IV) מורידים automaticity בצומת ה-AV ובצומת הסינוס, ומאריכים את זמן ההמתנה בצומת ה-AV. הם משמשים ב-SVT ו-AF, ובטיפול בטכיקרדיה עם QRS צר.',
    sections: [
      {
        kind: 'mechanism', title: 'מנגנון פעולה',
        items: [
          { t: 'Class IV – חוסמי סידן. מורידים automaticity ב-AVN וב-SAN, ומאריכים זמן המתנה ב-AVN.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'types', title: 'סוגים ודוגמאות',
        items: [
          { t: 'Verapamil.', src: ['ecg3-ventricular:p25', 'ecg2-atrial:p19'] },
          { t: 'Diltiazem.', src: ['ecg3-ventricular:p25'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי משתמשים',
        items: [
          { t: 'Class IV מיועדת למניעה של SVT ו-AF.', src: ['ecg3-ventricular:p25'] },
          { t: 'טיפול בטכיקרדיה לפי הגורם ותלוי בחומרת הסימפטומים: חוסמי קלציום (אם QRS צר) וחוסמי בטא.', src: ['ecg2-atrial:p8'] },
          { t: 'בטיפול בהפרעות קצב עלייתיות, Ca Channel blockers (Verapamil) נמנים ברשימת התרופות האנטיאריתמיות.', src: ['ecg2-atrial:p19'] },
          { t: 'בטיפול בהתקף SVT: אם הדברים הקודמים אינם יעילים נותנים Adenosine.', src: ['ecg2-atrial:p23'] },
          { t: 'Adenosine ניתנת ביחד עם Ca-blockers.', src: ['ecg2-atrial:p23'] },
          { t: 'בטיפול בהפרעות קצב עלייתיות נמנים חוסמי סידן יחד עם חוסמי בטא, Digoxin ו-Amiodarone.', src: ['ecg2-atrial:p31'] },
          { t: 'ביתר לחץ דם תעלות סידן נמנות בין תרופות הטיפול.', src: ['cad6-coronary:p18'] }
        ]
      },
      {
        kind: 'side-effects', title: 'השפעות ותופעות לוואי',
        items: [
          { t: 'חוסמי קלציום נמנים בין התרופות המדכאות קצב (הגורמים לברדיקרדיה).', src: ['ecg2-atrial:p10'] },
          { t: 'חוסמי תעלות סידן נמנים בין התרופות הגורמות לחסם AV.', src: ['ecg4-pacemakers-blocks:p3'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: את טבלת הסיווג של התרופות להפרעות קצב לומדים בעל פה.', src: ['ecg3-ventricular:p25'] },
      { t: 'שאלת מבחן: יהיה שאלה על הטיפול ב-SVT.', src: ['ecg2-atrial:p23'] }
    ],
    related: {
      conditions: ['svt', 'afib', 'aflutter', 'bradycardia', 'av-block', 'hypertension', 'sinus-tachy', 'sinus-brady', 'tachyarrhythmia', 'hypertensive-crisis'],
      treatments: ['vagal-maneuvers', 'cardioversion', 'lifestyle-modification', 'treat-underlying-cause'],
      medications: ['adenosine', 'beta-blockers', 'digoxin', 'amiodarone', 'antiarrhythmic-classes', 'class-iii-antiarrhythmics', 'ace-inhibitors', 'diuretics'],
      tests: ['ecg']
    },
    quiz: [
      {
        q: 'מה חוסמי סידן (Class IV) עושים במערכת ההולכה?',
        options: ['מורידים את QT ומעלים automaticity', 'מייצבים את קרומי התאים בלבד', 'מורידים automaticity ב-AVN וב-SAN ומאריכים זמן המתנה ב-AVN', 'מאריכים רה-פולריזציה ומגדילים תדר הסינוס'],
        answer: 2,
        explain: 'חוסמי סידן (Class IV) מורידים automaticity ב-AVN וב-SAN, ומאריכים את זמן ההמתנה ב-AVN.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'באילו הפרעות קצב משתמשים בחוסמי סידן (Class IV) למניעה?',
        options: ['VF ו-VT', 'SVT ו-AF', 'Asystole בלבד', 'Torsade de Pointes בלבד'],
        answer: 1,
        explain: 'חוסמי סידן (Class IV) משמשים למניעה של SVT ו-AF.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'איזו תרופה היא דוגמה ל-Class IV?',
        options: ['Propranolol', 'Amiodarone', 'Lidocaine', 'Verapamil'],
        answer: 3,
        explain: 'Verapamil ו-diltiazem הן דוגמאות ל-Class IV. Propranolol הוא Class II, Amiodarone הוא Class III, ו-Lidocaine היא Class IB.',
        src: ['ecg3-ventricular:p25']
      },
      {
        q: 'בטיפול בהתקף הפרעת קצב, איזה טיפול נותנים יחד עם Adenosine?',
        options: ['Digoxin', 'Amiodarone', 'Ca-blockers (חוסמי סידן)', 'Sotalol'],
        answer: 2,
        explain: 'Adenosine ניתנת ביחד עם Ca-blockers. Digoxin לא נותנים בהתקף, כי הוא מתחיל להשפיע מאוחר.',
        src: ['ecg2-atrial:p23']
      }
    ]
  },
  {
    id: 'catecholamines',
    nameHe: 'קטכולאמינים',
    nameEn: 'Catecholamines',
    aka: ['Catecholamines', 'קטכולאמין', 'קטכולאמינים'],
    category: 'vasoactive',
    drugClass: 'קטכולאמינים',
    summary: 'קטכולאמינים מופיעים בשני הקשרים: כתרופה שעלולה לגרום לטכיקרדיה, וכחלק מהטיפול בסימפטומים של ברדיקרדיה לצד אטרופין לוריד וקיצוב חיצוני.',
    sections: [
      {
        kind: 'side-effects', title: 'כגורם לטכיקרדיה',
        items: [
          { t: 'קטכולאמינים, אמינופילין ואטרופין נמנים בין הגורמים לטכיקרדיה.', src: ['ecg2-atrial:p7'] }
        ]
      },
      {
        kind: 'indications', title: 'שימוש',
        items: [
          { t: 'בטיפול בסימפטומים של ברדיקרדיה נמנים אטרופין לוריד, קיצוב חיצוני וקטכולאמינים.', src: ['ecg2-atrial:p11'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'שם הקבוצה: קטכולאמינים (Catecholamines).', src: ['ecg2-atrial:p7', 'ecg2-atrial:p11'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['sinus-tachy', 'bradycardia', 'sinus-brady', 'asystole', 'vf', 'pea', 'cardiac-arrest', 'tachyarrhythmia', 'hypotension'],
      treatments: ['transcutaneous-pacing', 'temporary-pacemaker'],
      medications: ['atropine', 'epinephrine', 'isoproterenol', 'dobutamine', 'theophylline', 'glucagon', 'beta-blockers', 'vasopressin'],
      tests: ['chronotropic-effect', 'vital-signs']
    },
    quiz: [
      {
        q: 'איזו מהתרופות הבאות עלולה לגרום לטכיקרדיה?',
        options: ['חוסמי קלציום', 'חוסמי בטא', 'קטכולאמינים', 'אמיודרון'],
        answer: 2,
        explain: 'קטכולאמינים, אמינופילין ואטרופין נמנים בין הגורמים לטכיקרדיה. חוסמי קלציום, חוסמי בטא ואמיודרון נמנים בין התרופות המדכאות קצב.',
        src: ['ecg2-atrial:p7', 'ecg2-atrial:p10']
      },
      {
        q: 'בטיפול בסימפטומים הדורשים טיפול בברדיקרדיה, איזו תרופה נמנית?',
        options: ['חוסמי בטא', 'קטכולאמינים', 'חוסמי קלציום', 'אמיודרון'],
        answer: 1,
        explain: 'בטיפול בסימפטומים של ברדיקרדיה נמנים אטרופין לוריד, קיצוב חיצוני וקטכולאמינים. חוסמי בטא, חוסמי קלציום ואמיודרון נמנים בין התרופות המדכאות קצב.',
        src: ['ecg2-atrial:p11', 'ecg2-atrial:p10']
      }
    ]
  },
  {
    id: 'isoproterenol',
    nameHe: 'איזופרוטרנול IV',
    nameEn: 'Isoproterenol (IV)',
    aka: ['Isoproterenol', 'IV Isoproterenol', 'איזופרוטרנול'],
    category: 'vasoactive',
    summary: 'איזופרוטרנול (Isoproterenol) ניתן IV כחלק מהטיפול ב-Torsade de Pointes, ולא במקרים שיש איסכמיה או יתר לחץ דם (HTN).',
    sections: [
      {
        kind: 'indications', title: 'מתי משתמשים',
        items: [
          { t: 'הטיפול ב-Torsade de Pointes כולל: IV Magnesium, IV Isoproterenol, IV Beta blockers וקוצב.', src: ['ecg3-ventricular:p20'] }
        ]
      },
      {
        kind: 'contraindications', title: 'לא נותנים / זהירות',
        items: [
          { t: 'לא נותנים במקרים שיש איסכמיה או HTN (יתר לחץ דם).', src: ['ecg3-ventricular:p20'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['torsades', 'vt', 'ischemia', 'hypertension', 'long-qt'],
      treatments: ['pacemaker-assessment', 'temporary-pacemaker'],
      medications: ['magnesium', 'beta-blockers', 'catecholamines', 'epinephrine', 'vasopressin'],
      tests: ['ecg', 'cardiac-monitor']
    },
    quiz: [
      {
        q: 'איזו תרופה מהבאות ניתנת IV בטיפול ב-Torsade de Pointes?',
        options: ['Digoxin', 'Vagal maneuvers', 'Isoproterenol', 'Adenosine'],
        answer: 2,
        explain: 'בטיפול ב-Torsade de Pointes ניתנים IV Magnesium, IV Isoproterenol (לא במקרים שיש איסכמיה או HTN), IV Beta blockers וקוצב.',
        src: ['ecg3-ventricular:p20']
      },
      {
        q: 'באילו מצבים לא נותנים Isoproterenol IV בטיפול ב-Torsade de Pointes?',
        options: ['במקרים של Bradycardia בלבד', 'במקרים של PVC בלבד', 'אין מגבלה כלשהי', 'במקרים של איסכמיה או HTN'],
        answer: 3,
        explain: 'Isoproterenol IV לא נותנים במקרים של איסכמיה או HTN.',
        src: ['ecg3-ventricular:p20']
      },
      {
        q: 'איזו תרופה נמנית בטיפול ב-Torsade de Pointes יחד עם Isoproterenol?',
        options: ['IV Epinephrine', 'Amiodarone בלבד', 'IV Magnesium', 'Atropine'],
        answer: 2,
        explain: 'בטיפול ב-Torsade de Pointes נמנים IV Magnesium, IV Isoproterenol, IV Beta blockers וקוצב. Epinephrine ו-Atropine נמנים בטיפול באסיסטולה.',
        src: ['ecg3-ventricular:p20', 'ecg3-ventricular:p26']
      }
    ]
  },
  {
    id: 'epinephrine',
    nameHe: 'אפינפרין (אדרנלין)',
    nameEn: 'Epinephrine (adrenaline)',
    aka: ['Epinephrine', 'Adrenaline', 'אדרנלין', 'אפינפרין'],
    category: 'vasoactive',
    summary: 'אפינפרין (אדרנלין) ניתן IV בעצירת לב מסוג Asystole, ומזריקים אותו גם בין מכות הדפיברילציה. לאדרנלין השפעה כרונוטרופית חיובית, והוא מעלה דופק.',
    sections: [
      {
        kind: 'mechanism', title: 'השפעה על הלב',
        items: [
          { t: 'לאדרנלין השפעה כרונוטרופית חיובית – הוא מעלה דופק.', src: ['hemodynamics-tests:p12'] }
        ]
      },
      {
        kind: 'indications', title: 'מתי משתמשים',
        items: [
          { t: 'באסיסטולה: CPR והנשמה, ו-IV epinephrine לצד atropine ו-vasopressor medications.', src: ['ecg3-ventricular:p26'] },
          { t: 'בדפיברילציה: בין מכות מזריקים Epinephrine או vasopressin, ו-CPR במידת הצורך.', src: ['ecg3-ventricular:p34'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: Epinephrine הוא אפינפרין (אדרנלין).', src: ['ecg3-ventricular:p26'] }
    ],
    related: {
      conditions: ['asystole', 'vf', 'pea', 'cardiac-arrest', 'sinus-brady'],
      treatments: ['cpr', 'defibrillation'],
      medications: ['atropine', 'vasopressin', 'catecholamines', 'isoproterenol', 'beta-blockers'],
      tests: ['chronotropic-effect', 'cardiac-monitor', 'beta-adrenergic-receptors']
    },
    quiz: [
      {
        q: 'איזו תרופה ניתנת IV בעצירת לב מסוג Asystole?',
        options: ['Adenosine', 'Epinephrine (אפינפרין)', 'Digoxin', 'Isoproterenol בלבד'],
        answer: 1,
        explain: 'באסיסטולה נותנים CPR והנשמה, IV epinephrine, atropine ותרופות vasopressor.',
        src: ['ecg3-ventricular:p26']
      },
      {
        q: 'בטיפול בדפיברילציה, מה מזריקים בין המכות?',
        options: ['Digoxin בלבד', 'Magnesium בלבד', 'Epinephrine or vasopressin', 'Adenosine'],
        answer: 2,
        explain: 'בין מכות הדפיברילציה מזריקים Epinephrine או Vasopressin, ו-CPR במידת הצורך.',
        src: ['ecg3-ventricular:p34']
      },
      {
        q: 'מהי ההשפעה הכרונוטרופית של אדרנלין?',
        options: ['חיובית – מעלה דופק', 'שלילית – מורידה דופק', 'אינוטרופית שלילית בלבד', 'אין השפעה על הדופק'],
        answer: 0,
        explain: 'לאדרנלין השפעה כרונוטרופית חיובית, כלומר הוא מעלה את הדופק. כרונוטרופי פירושו שינוי במהירות התכווצות הלב.',
        src: ['hemodynamics-tests:p12']
      }
    ]
  },
  {
    id: 'vasopressin',
    nameHe: 'וזופרסין (תרופות וזופרסוריות)',
    nameEn: 'Vasopressin / vasopressor medications',
    aka: ['Vasopressin', 'vasopressor', 'וזופרסין', 'תרופות וזופרסוריות'],
    category: 'vasoactive',
    summary: 'וזופרסין (vasopressin) ותרופות וזופרסוריות (vasopressor medications) מופיעות בטיפול בעצירת הלב (Asystole) ובדפיברילציה.',
    sections: [
      {
        kind: 'indications', title: 'מתי משתמשים',
        items: [
          { t: 'באסיסטולה: CPR והנשמה, ו-IV epinephrine, atropine ו-vasopressor medications.', src: ['ecg3-ventricular:p26'] },
          { t: 'בדפיברילציה: בין מכות מזריקים Epinephrine או vasopressin, ו-CPR במידת הצורך.', src: ['ecg3-ventricular:p34'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'באסיסטולה מופיעה הקבוצה הכללית vasopressor medications ללא שמות תרופות נוספים, ובדפיברילציה מופיעה וזופרסין (vasopressin) בשמה.', src: ['ecg3-ventricular:p26', 'ecg3-ventricular:p34'] }
        ]
      }
    ],
    teacherNotes: [],
    related: {
      conditions: ['asystole', 'vf', 'pea', 'cardiac-arrest'],
      treatments: ['cpr', 'defibrillation'],
      medications: ['epinephrine', 'atropine', 'catecholamines', 'isoproterenol'],
      tests: ['cardiac-monitor']
    },
    quiz: [
      {
        q: 'איזו מהתרופות הבאות מזריקים בין מכות הדפיברילציה, כחלופה לאפינפרין?',
        options: ['Magnesium', 'Isoproterenol', 'Digoxin', 'Vasopressin'],
        answer: 3,
        explain: 'בין מכות הדפיברילציה מזריקים Epinephrine או Vasopressin.',
        src: ['ecg3-ventricular:p34']
      },
      {
        q: 'איזו קבוצת תרופות ניתנת IV באסיסטולה לצד Epinephrine ו-Atropine?',
        options: ['Class I antiarrhythmics', 'Vasopressor medications', 'חוסמי בטא', 'חוסמי קלציום'],
        answer: 1,
        explain: 'באסיסטולה נותנים IV epinephrine, atropine ותרופות vasopressor, לצד CPR והנשמה.',
        src: ['ecg3-ventricular:p26']
      }
    ]
  }
);
