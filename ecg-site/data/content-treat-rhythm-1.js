window.CONTENT = window.CONTENT || {};
(CONTENT.treatments = CONTENT.treatments || []).push(
  {
    id: 'vagal-maneuvers',
    nameHe: 'תמרוני גירוי עצב הוואגוס',
    nameEn: 'Vagal maneuvers (vagus nerve stimulation)',
    aka: ['גירוי עצב Vagus', 'Vagus', 'Vagal maneuvers', 'גירוי ואגאלי'],
    category: 'maneuver',
    summary: 'תמרוני גירוי עצב הוואגוס משמשים בטיפול בטכיקרדיה (כולל SVT) ובפרפור עליות. מטרתם העיקרית היא הקלת סימפטומים. כאשר הם אינם יעילים, ממשיכים לטיפול תרופתי ב-Adenosine.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'גירוי עצב הוואגוס (Vagus) הוא תמרון לטיפול בהפרעות קצב מהירות.', src: ['ecg2-atrial:p8', 'ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'types',
        title: 'התמרונים',
        items: [
          { t: 'עיסוי כלי הצוואר (Carotids).', src: ['ecg2-atrial:p23'] },
          { t: 'לאצור נשימה.', src: ['ecg2-atrial:p23'] },
          { t: 'שטיפת פנים עם מים קרים.', src: ['ecg2-atrial:p23'] },
          { t: 'תנועה דמוי הקאה.', src: ['ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'indications',
        title: 'מתי משתמשים',
        items: [
          { t: 'מטרה עיקרית: הקלת סימפטומים ב-SVT.', src: ['ecg2-atrial:p23'] },
          { t: 'בטכיקרדיה סינוסית: גירוי עצב Vagus נכלל ברשימת הטיפול, בהתאם לגורם ולחומרת הסימפטומים.', src: ['ecg2-atrial:p8'] },
          { t: 'בפרפור עליות: גירוי עצב Vagus הוא הסעיף הראשון ברשימת הטיפול.', src: ['ecg2-atrial:p31'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'סדר הטיפול ב-SVT',
        items: [
          { t: 'מתחילים בתמרוני הגירוי.', src: ['ecg2-atrial:p23'] },
          { t: 'אם התמרונים אינם יעילים – נותנים Adenosine (לפי הקורס: "100% יעילות").', src: ['ecg2-atrial:p23'] },
          { t: 'Adenosine עלול לגרום לברדיקרדיה, בחילות והקאות; זמן המחצית שלו קצר, ולכן ייתכן שיידרשו כמה בולוסים.', src: ['ecg2-atrial:p23'] },
          { t: 'Adenosine נותנים יחד עם חוסמי סידן (Ca-blockers).', src: ['ecg2-atrial:p23'] },
          { t: 'לא נותנים Digoxin, כי הוא מתחיל להשפיע מאוחר.', src: ['ecg2-atrial:p23'] },
          { t: 'אם המטופל אינו מגיב לתרופות – אפשר לעשות Cardioversion.', src: ['ecg2-atrial:p23'] },
          { t: 'תרופות אנטיאריתמיות יכולות למנוע את ההתקף.', src: ['ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיכונים',
        items: [
          { t: 'עיסוי כלי הצוואר (Carotids) – יש סיכוי לשליחת Emboli.', src: ['ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'גירוי עצב Vagus נכלל גם ברשימת הגורמים לברדיקרדיה, לצד שינה, ספורטאים, היפוטירואידיזם ותרופות שמדכאות קצב.', src: ['ecg2-atrial:p10'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: תמרוני גירוי עצב הוואגוס הם נושא לשאלה במבחן.', src: ['ecg2-atrial:p23'] }
    ],
    related: { conditions: ['svt', 'sinus-tachy', 'aflutter', 'bradycardia', 'tachyarrhythmia', 'vasovagal-reaction'], treatments: ['ablation', 'cardioversion', 'treat-underlying-cause'], medications: ['adenosine', 'calcium-channel-blockers', 'digoxin', 'amiodarone', 'sotalol', 'procainamide', 'antiarrhythmic-classes', 'beta-blockers'], tests: ['ecg'] },
    quiz: [
      {
        q: 'מהי המטרה העיקרית של תמרוני גירוי עצב הוואגוס בטיפול ב-SVT?',
        options: [
          'מניעה ארוכת טווח של פרפור עליות',
          'החלפה ל-Digoxin',
          'הקלת סימפטומים',
          'הכנה לדפיברילציה'
        ],
        answer: 2,
        explain: 'המטרה העיקרית של תמרוני גירוי עצב הוואגוס ב-SVT היא הקלת סימפטומים.',
        src: ['ecg2-atrial:p23']
      },
      {
        q: 'איזה תמרון של גירוי עצב הוואגוס עלול לשלוח Emboli ולכן דורש זהירות?',
        options: [
          'לאצור נשימה',
          'שטיפת פנים במים קרים',
          'תנועה דמוי הקאה',
          'עיסוי כלי הצוואר (Carotids)'
        ],
        answer: 3,
        explain: 'עיסוי כלי הצוואר (Carotids) עלול לשלוח Emboli.',
        src: ['ecg2-atrial:p23']
      },
      {
        q: 'מדוע לא נותנים Digoxin בטיפול הראשוני ב-SVT?',
        options: [
          'כי הוא מגביר את הדופק מיידית',
          'כי הוא מונע גירוי עצב הוואגוס',
          'כי הוא עלול לגרום לשיהוקים',
          'כי הוא מתחיל להשפיע מאוחר'
        ],
        answer: 3,
        explain: 'Digoxin אינו ניתן בטיפול ב-SVT מפני שהוא מתחיל להשפיע מאוחר. אם התמרונים אינם יעילים, נותנים Adenosine.',
        src: ['ecg2-atrial:p23']
      }
    ]
  },
  {
    id: 'ablation',
    nameHe: 'אבלציה (צריבה)',
    nameEn: 'Catheter ablation',
    aka: ['Ablation', 'צריבה', 'צריבת מוקדים', 'צריבה (Ablation)'],
    category: 'ablation-surgical',
    summary: 'אבלציה (צריבה) היא טיפול שבו צורבים את מקור הפרעת הקצב: מוקדים אקטופיים או מסלולים עוקפים (Accessory pathways). היא נעשית לאחר בדיקת EPS, ומוזכרת גם במקרים שאינם מגיבים לטיפול.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'צריבת מוקדים אקטופיים (Ectopic foci).', src: ['ecg3-ventricular:p38'] },
          { t: 'צריבת תאים במסלולים עוקפים (Accessory pathways) – מסלולים שעוברים לא דרך ה-AVN.', src: ['ecg3-ventricular:p38'] }
        ]
      },
      {
        kind: 'indications',
        title: 'מתי משתמשים',
        items: [
          { t: 'טכיקרדיה סינוסית: במקרים שאינם מגיבים לטיפול ניתן לשקול Cardioversion מסונכרן או Ablation.', src: ['ecg2-atrial:p8'] },
          { t: 'SVT: Ablation נכלל ברשימת הטיפולים, והמטרה העיקרית היא הקלת סימפטומים.', src: ['ecg2-atrial:p23'] },
          { t: 'פרפור עליות: היפוך חשמלי (Cardioversion) וצריבה (Ablation), לאחר EPS.', src: ['ecg2-atrial:p37'] },
          { t: 'בטיפול ב-VT מופיע Ablation לצד הטיפול לפי ערך ה-EF.', src: ['ecg3-ventricular:p18'] },
          { t: 'EPS עוזר לבחור ולבצע טיפולים, כגון Ablation.', src: ['hemodynamics-tests:p56'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'הפרוצדורה',
        items: [
          { t: 'מבוצעת לאחר בדיקת EPS (Electrophysiological Study). EPS נעשה רק בחדר צנתורים, וסיבוכיו דומים לאלה של צנתור.', src: ['ecg2-atrial:p37', 'hemodynamics-tests:p56'] },
          { t: 'הפרוצדורה מבוצעת בעזרת קטטר עם לולאה עגולה ואלקטרודות.', src: ['ecg2-atrial:p37'] },
          { t: 'הצריבה נעשית "על ידי גלי קול", ללא פירוט נוסף.', src: ['ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'nursing-before',
        title: 'הכנה לפני הפרוצדורה',
        items: [
          { t: 'הפרוצדורה ניתנת לביצוע לאחר אנטיקואגולציה (Warfarin) במשך 3 שבועות, עם INR ~3.', src: ['ecg2-atrial:p37'] },
          { t: 'אם עברו יותר מ-48 שעות, חייבים לעשות אקו לב (TEE) כדי לוודא שאין קרישי דם בעלייה השמאלית.', src: ['ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוכים',
        items: [
          { t: 'התנקבות שריר הלב (Myocardial perforation) ו-Tamponada.', src: ['ecg3-ventricular:p38'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: לפני פרוצדורות הטיפול (Cardioversion ו-Ablation) מופיעה אנטיקואגולציה (Warfarin) במשך 3 שבועות עם INR ~3, ואילו בטיפול הבא מופיע Coumadin עם INR בין 2 ל-3.', src: ['ecg2-atrial:p37', 'ecg2-atrial:p39'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: טיפול ב-SVT, כולל Ablation, הוא נושא לשאלה במבחן.', src: ['ecg2-atrial:p23'] },
      { t: 'לזכור: בטיפול ב-SVT הצריבה נעשית מסביב ל-AV.', src: ['ecg2-atrial:p23'] }
    ],
    related: { conditions: ['svt', 'afib', 'vt', 'pvc', 'accessory-pathways', 'sinus-tachy', 'tachyarrhythmia', 'cardiac-tamponade', 'palpitations'], treatments: ['maze', 'cardioversion', 'vagal-maneuvers', 'icd'], medications: ['warfarin', 'anticoagulants', 'adenosine', 'amiodarone', 'antiarrhythmic-classes', 'doac'], tests: ['eps', 'tee', 'inr'] },
    quiz: [
      {
        q: 'אילו מקורות של הפרעות קצב נצרבים בפרוצדורת Ablation?',
        options: [
          'מסלול ה-SA בלבד',
          'ה-Sinus node בלבד',
          'מסלול גירוי קוצב קבוע',
          'מוקדים אקטופיים ומסלולים עוקפים (Accessory pathways)'
        ],
        answer: 3,
        explain: 'בצריבה (Ablation) נצרבים מוקדים אקטופיים, וכן תאים במסלולים עוקפים (Accessory pathways) שעוברים לא דרך ה-AVN.',
        src: ['ecg3-ventricular:p38']
      },
      {
        q: 'בפרפור עליות שנמשך יותר מ-48 שעות, מה חייבים לעשות לפני צריבה או היפוך חשמלי?',
        options: [
          'עיסוי כלי הצוואר',
          'מתן Digoxin 48 שעות לפני',
          'בדיקת TEE לחיפוש קרישי דם בעלייה השמאלית',
          'מתן Adenosine בבולוס'
        ],
        answer: 2,
        explain: 'אם עברו יותר מ-48 שעות, חייבים לבצע בדיקת TEE כדי לוודא שאין קרישי דם בעלייה השמאלית.',
        src: ['ecg2-atrial:p37']
      },
      {
        q: 'איזה סיבוך של צריבה (Ablation) נזכר בקורס?',
        options: [
          'Pneumothorax בלבד',
          'התנקבות שריר הלב וטמפונדה (Tamponada)',
          'הפרעת קצב איטית בלבד',
          'היפוקלמיה'
        ],
        answer: 1,
        explain: 'סיבוכי הצריבה כוללים התנקבות שריר הלב (Myocardial perforation) ו-Tamponada.',
        src: ['ecg3-ventricular:p38']
      }
    ]
  },
  {
    id: 'maze',
    nameHe: 'ניתוח מבוך (Maze)',
    nameEn: 'Maze procedure',
    aka: ['Maze', 'MAZE', 'ניתוח מבוך', 'Maze Procedure'],
    category: 'ablation-surgical',
    summary: 'ניתוח מבוך (Maze) הוא ניתוח לב פתוח שבו עושים חתכים בעליות. הרקמה הפיברוטית שנוצרת אינה מעבירה גירוי חשמלי. בטיפול הכירורגי בפרפור עליות מניחים "טפרים" במקומות מסוימים בלב, בדומה לצלקות של צריבה.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Maze Procedure הוא ניתוח לב פתוח, ובו עושים חתכים בעליות.', src: ['ecg3-ventricular:p37'] },
          { t: 'מחתכים בעליות נוצרת רקמה פיברוטית שאינה מעבירה גירוי חשמלי.', src: ['ecg3-ventricular:p37'] },
          { t: 'בטיפול הכירורגי בפרפור עליות מניחים "טפרים" במקומות מסוימים בלב, וזה מונע העברת גירוי לא תקין.', src: ['ecg2-atrial:p39'] },
          { t: 'הטיפול דומה לצלקות של צריבה (MAZE procedure).', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'indications',
        title: 'מופיע בהקשר של',
        items: [
          { t: 'מופיע בקבוצת "טיפולים נוספים" (אק"ג 3), לצד Ablation.', src: ['ecg3-ventricular:p37', 'ecg3-ventricular:p38'] },
          { t: 'טיפול כירורגי בפרפור עליות (אק"ג 2).', src: ['ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'הפרוצדורה',
        items: [
          { t: 'מבוצע כניתוח לב פתוח, עם חתכים בעליות.', src: ['ecg3-ventricular:p37', 'ecg2-atrial:p39'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'בחלק מהמקרים נדרש קוצב קבוע.', src: ['ecg3-ventricular:p37'] },
          { t: 'שימי לב: בחומר הקורס מתוארת רקמה פיברוטית שנוצרת מהחתכים בעליות (אק"ג 3), ובטיפול בפרפור עליות (אק"ג 2) מתואר הנחת "טפרים" במקומות מסוימים בלב. שני המקורות מזכירים את Maze בניסוחים שונים.', src: ['ecg3-ventricular:p37', 'ecg2-atrial:p39'] },
          { t: 'Natural scar ו-Surgical scar מופיעים בפרוזדור הימני, ואינם מקושרים במפורש לניתוח Maze.', src: ['ecg2-atrial:p30'] }
        ]
      }
    ],
    teacherNotes: [],
    related: { conditions: ['afib', 'aflutter', 'vt', 'vf'], treatments: ['ablation', 'permanent-pacemaker'], medications: ['antiarrhythmic-classes'], tests: [] },
    quiz: [
      {
        q: 'מה נוצר בעליות לאחר חתכים בניתוח Maze?',
        options: [
          'מסלול עוקף חדש',
          'קוצב זמני',
          'רקמה פיברוטית שאינה מעבירה גירוי חשמלי',
          'חסם AV מלא'
        ],
        answer: 2,
        explain: 'בניתוח Maze נעשים חתכים בעליות, ולאחר מכן נוצרת רקמה פיברוטית שאינה מעבירה גירוי חשמלי.',
        src: ['ecg3-ventricular:p37']
      },
      {
        q: 'מה עלול להידרש בחלק מהמקרים לאחר ניתוח Maze?',
        options: [
          'דפיברילטור חיצוני בלבד',
          'Digoxin לכל החיים',
          'דיאליזה',
          'קוצב קבוע'
        ],
        answer: 3,
        explain: 'בחלק מהמקרים לאחר ניתוח Maze נדרש קוצב קבוע.',
        src: ['ecg3-ventricular:p37']
      },
      {
        q: 'איזה טיפול כירורגי לפרפור עליות כולל ניתוח לב פתוח שבו נוצרות צלקות בעליות?',
        options: [
          'Cardioversion',
          'Ablation',
          'Maze',
          'CRT'
        ],
        answer: 2,
        explain: 'Maze הוא ניתוח לב פתוח לפרפור עליות. Ablation היא צריבה שמבוצעת לאחר בדיקת EPS ואינה ניתוח לב פתוח.',
        src: ['ecg2-atrial:p39', 'ecg3-ventricular:p37']
      }
    ]
  },
  {
    id: 'icd',
    nameHe: 'דפיברילטור מושתל (ICD)',
    nameEn: 'Implantable cardioverter defibrillator (ICD)',
    aka: ['ICD', 'Implantable cardioverter defibrillator', 'דפיבריליטור מושתל', 'דפיברילטור'],
    category: 'device',
    summary: 'דפיברילטור מושתל (ICD) הוא מכשיר שמושתל בגוף המטופל ומופעל אוטומטית או על ידי המטופל. הוא מיועד למטופלים עם הפרעות קצב מסכנות חיים, ולמטופלים לאחר MI עם ירידה ב-EF ל-35% או פחות.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'Implantable Cardioverter Defibrillator = ICD. הוא מופעל אוטומטית או על ידי המטופל.', src: ['ecg4-pacemakers-blocks:p29', 'ecg4-pacemakers-blocks:p30'] },
          { t: 'קוד המכשיר כמו בקוצב, ולפעמים הוא משולב עם קוצב רגיל.', src: ['ecg4-pacemakers-blocks:p29'] }
        ]
      },
      {
        kind: 'types',
        title: 'סוגים',
        items: [
          { t: 'דפיברילטור מושתל (ICD): מכשיר שמושתל בחזה העליון, עם חוט (lead) היורד אל הלב.', src: ['ecg4-pacemakers-blocks:p29'] },
          { t: 'אפוד דפיברילטור אוטומטי לביש (The wearable automatic cardioverter defibrillator vest).', src: ['ecg4-pacemakers-blocks:p30'] }
        ]
      },
      {
        kind: 'indications',
        title: 'למי מיועד',
        items: [
          { t: 'למטופלים עם הפרעות קצב מסכנות חיים.', src: ['ecg4-pacemakers-blocks:p30'] },
          { t: 'לאחר MI המלווה בירידה ב-EF ל-35% או פחות.', src: ['ecg4-pacemakers-blocks:p30'] },
          { t: 'Nonischemic dilated cardiomyopathy (קרדיומיופתיה מתרחבת שאינה איסכמית).', src: ['ecg4-pacemakers-blocks:p30'] },
          { t: 'Atrial Fibrillation.', src: ['ecg4-pacemakers-blocks:p30'] },
          { t: 'בטיפול ב-VT: EF מתחת ל-35% – ICD (לעומת EF מעל 35% – טיפול ב-Amiodarone).', src: ['ecg3-ventricular:p18'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שילוב ICD עם תרופות אנטיאריתמיות מקטין את שכיחות המכות.', src: ['ecg4-pacemakers-blocks:p29'] },
          { t: 'הסוללה של ה-ICD תקפה כ-9 שנים.', src: ['ecg4-pacemakers-blocks:p29'] }
        ]
      }
    ],
    teacherNotes: [],
    related: { conditions: ['vt', 'vf', 'mi', 'cardiomyopathy', 'afib'], treatments: ['permanent-pacemaker', 'defibrillation', 'crt', 'ablation'], medications: ['amiodarone', 'antiarrhythmic-classes', 'class-iii-antiarrhythmics'], tests: ['ejection-fraction'] },
    quiz: [
      {
        q: 'לפי הקורס, מתי מטפלים ב-VT באמצעות ICD?',
        options: [
          'כאשר EF מעל 35%',
          'תמיד לפני Amiodarone',
          'כאשר EF מתחת ל-35%',
          'כאשר אין הפרעות קצב'
        ],
        answer: 2,
        explain: 'בטיפול ב-VT, כאשר EF מתחת ל-35% מטפלים ב-ICD. כאשר EF מעל 35% מטפלים ב-Amiodarone.',
        src: ['ecg3-ventricular:p18']
      },
      {
        q: 'מהו דפיברילטור מושתל (ICD)?',
        options: [
          'מכשיר חיצוני שמתפקד כמו קוצב זמני',
          'מכשיר מושתל שמופעל אוטומטית או על ידי המטופל',
          'תחליף לתרופות אנטיאריתמיות',
          'מכשיר המיועד רק למטופלים לאחר שבץ'
        ],
        answer: 1,
        explain: 'ICD הוא דפיברילטור מושתל שמופעל אוטומטית או על ידי המטופל.',
        src: ['ecg4-pacemakers-blocks:p29']
      },
      {
        q: 'מה מקטין את שכיחות המכות (shocks) של ICD?',
        options: [
          'הפסקת הקוצב הרגיל',
          'צום לפני ההשתלה',
          'Digoxin בלבד',
          'טיפול משולב בתרופות אנטיאריתמיות'
        ],
        answer: 3,
        explain: 'מטפלים ב-ICD יחד עם תרופות אנטיאריתמיות, וזה מקטין את שכיחות המכות.',
        src: ['ecg4-pacemakers-blocks:p29']
      }
    ]
  },
  {
    id: 'permanent-pacemaker',
    nameHe: 'קוצב קבוע',
    nameEn: 'Permanent pacemaker',
    aka: ['קוצב לב', 'קוצב קבוע', 'Pacemaker', 'PPM'],
    category: 'device',
    summary: 'קוצב קבוע מושתל במצבים בלתי הפיכים שאין להם תגובה לתרופות. הוא כולל אלקטרודות וגוף קוצב, ששניהם מושתלים בגוף המטופל. בהמשך: ההשתלה, הסיבוכים, הערכת פעילות הקוצב, הטיפול הסיעודי והדרכת המטופל.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'קוצב קבוע כולל אלקטרודות וגוף קוצב, ששניהם מושתלים בגוף המטופל.', src: ['ecg4-pacemakers-blocks:p21'] },
          { t: 'הקוצב מבודד מלחות וחום של הגוף, ויש בו מסננים המגנים מפני השפעה של רוב המכשירים הביתיים.', src: ['ecg4-pacemakers-blocks:p21'] },
          { t: 'קוצב ישן (טרנזיסטור) לעומת מכשירים של היום: קוצב, Implantable Loop Recorder, קוצב קטן ודפיברילטור.', src: ['ecg4-pacemakers-blocks:p20'] }
        ]
      },
      {
        kind: 'types',
        title: 'סוגים וקודים',
        items: [
          { t: 'קוצב חדרי וקוצב עליתי-חדרי.', src: ['ecg4-pacemakers-blocks:p25'] },
          { t: 'קוד VVI מופיע על מכשיר הקוצב PACE 101 (בהקשר של הקוצב הזמני); לקוצב הקבוע לא מצוין קוד נפרד.', src: ['ecg4-pacemakers-blocks:p18'] }
        ]
      },
      {
        kind: 'indications',
        title: 'מתי מושתל',
        items: [
          { t: 'במצבים בלתי הפיכים שאין להם תגובה לתרופות.', src: ['ecg4-pacemakers-blocks:p21'] },
          { t: 'Type II AV block – הפרעת הולכה מסכנת חיים, המחייבת השתלת קוצב.', src: ['ecg4-pacemakers-blocks:p8'] },
          { t: 'AV block III (Complete AV block) – סכנת חיים, ומחייב הכנסת קוצב.', src: ['ecg4-pacemakers-blocks:p10'] },
          { t: 'בטיפול בסימפטומים הדורשים טיפול נכללים קוצב לב, אטרופין בוריד וקיצוב חיצוני.', src: ['ecg2-atrial:p11'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'ההשתלה והדמיה',
        items: [
          { t: 'השתלת קוצב לב נעשית בצוות, בחדר צנתורים או ניתוח, עם מכשיר צילום מעל המטופל.', src: ['ecg4-pacemakers-blocks:p22'] },
          { t: 'צילום רנטגן חזה (PA): מכשיר הקוצב מושתל באזור החזה העליון, עם חוטים היורדים אל הלב.', src: ['ecg4-pacemakers-blocks:p24'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'אחרי ההשתלה',
        items: [
          { t: 'אשפוז לאחר השתלת קוצב קבוע – 24 שעות לפחות.', src: ['ecg4-pacemakers-blocks:p32'] },
          { t: 'מעקב מוניטור ואק"ג לזיהוי תפקוד הקוצב והפרעות קצב.', src: ['ecg4-pacemakers-blocks:p32'] },
          { t: 'מעקב סימנים חיוניים (ס.ח.).', src: ['ecg4-pacemakers-blocks:p32'] },
          { t: 'השגחה על מקום ההשתלה / ההחדרה.', src: ['ecg4-pacemakers-blocks:p32'] },
          { t: 'הגבלת תנועה למניעת תזוזה של האלקטרודה.', src: ['ecg4-pacemakers-blocks:p37'] },
          { t: 'טיפול במקום ההשתלה / ההחדרה כמקובל.', src: ['ecg4-pacemakers-blocks:p37'] },
          { t: 'טיפול בחרדה.', src: ['ecg4-pacemakers-blocks:p37'] },
          { t: 'מניעת לחץ על גוף הקוצב.', src: ['ecg4-pacemakers-blocks:p37'] }
        ]
      },
      {
        kind: 'teaching',
        title: 'הדרכת המטופל ומשפחתו',
        items: [
          { t: 'הדרכה על הקוצב: מטרה, מבנה ופעילות.', src: ['ecg4-pacemakers-blocks:p37'] },
          { t: 'זיהוי בעיות בפעילות הקוצב: על מה לדווח, מתי ולמי.', src: ['ecg4-pacemakers-blocks:p37'] },
          { t: 'פנייה לרופא אם יש קושי בנשימה, סחרחורת, התעלפות, כאבים בחזה או שיהוקים שנמשכים זמן ממושך.', src: ['ecg4-pacemakers-blocks:p32'] },
          { t: 'הדרכה על החלמת פצע הניתוח והוצאת תפרים; אם מופיעה המטומה – יש לפנות (המשך ההנחיה אינו ברור).', src: ['ecg4-pacemakers-blocks:p37'] },
          { t: 'הדרכה על שדות מגנטיים: בבית, בעבודה, בשדה התעופה, בבדיקת MRI ובמערכות הזעקה ברכב.', src: ['ecg4-pacemakers-blocks:p37'] },
          { t: 'מעקב והענות לטיפול: ביקורות אצל הרופא ונטילת תרופות.', src: ['ecg4-pacemakers-blocks:p37'] },
          { t: 'תמיד לשאת כרטיס קוצב.', src: ['ecg4-pacemakers-blocks:p37'] },
          { t: 'ללמד את המטופל למדוד דופק פעם ביום, תמיד באותה שעה, או כאשר מרגישים משהו.', src: ['ecg4-pacemakers-blocks:p37'] }
        ]
      },
      {
        kind: 'complications',
        title: 'סיבוכים',
        items: [
          { t: 'תזוזה של האלקטרודה.', src: ['ecg4-pacemakers-blocks:p31'] },
          { t: 'זיהומים, דימומים והמטומות.', src: ['ecg4-pacemakers-blocks:p31'] },
          { t: 'Hemathorax / Pneumothorax / Tamponada.', src: ['ecg4-pacemakers-blocks:p31'] },
          { t: 'הפרעות קצב; אי ספיקת לב; תסמונת קוצב.', src: ['ecg4-pacemakers-blocks:p31'] },
          { t: 'שיהוקים והתכווצויות של שריר החזה (Phrenic nerve).', src: ['ecg4-pacemakers-blocks:p31'] },
          { t: 'תסמונת Twiddler: המטופל מזיז את הקוצב וגורם לשבירת אלקטרודות.', src: ['ecg4-pacemakers-blocks:p31'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'הסוללה של הקוצב הקבוע תקפה לכ-10 שנים.', src: ['ecg4-pacemakers-blocks:p21'] },
          { t: 'מעקב תקופתי מוגדר מראש – כל 6 חודשים.', src: ['ecg4-pacemakers-blocks:p21'] },
          { t: 'קוצב זמני משמש כטיפול מגשר עד ההשתלה של הקוצב הקבוע.', src: ['ecg4-pacemakers-blocks:p16'] },
          { t: 'בחלק מהמקרים של Maze נדרש קוצב קבוע לאחר הניתוח.', src: ['ecg3-ventricular:p37'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: כשהקוצב מתפקד לא תקין – פונים לרופא מיד.', src: ['ecg4-pacemakers-blocks:p37'] },
      { t: 'לזכור: מניעת הרמה של דברים כבדים.', src: ['ecg4-pacemakers-blocks:p37'] }
    ],
    related: { conditions: ['av-block', 'avb3', 'avb2-mobitz2', 'bradycardia', 'pacemaker-complications', 'twiddler-syndrome', 'sinus-brady', 'cardiac-tamponade', 'pneumothorax'], treatments: ['temporary-pacemaker', 'icd', 'crt', 'maze', 'pacemaker-assessment', 'pacemaker-patient-teaching', 'transcutaneous-pacing', 'pacing-sensing', 'av-sequential-pacing', 'ventricular-pacing', 'atrial-pacing'], medications: ['atropine', 'glucagon'], tests: ['chest-xray', 'cardiac-monitor'] },
    quiz: [
      {
        q: 'מתי מושתל קוצב קבוע?',
        options: [
          'בכל מטופל עם קצב מעל 100',
          'במצבים בלתי הפיכים שאין להם תגובה לתרופות',
          'לפני כל ניתוח לב',
          'במטופל עם סינוס תקין'
        ],
        answer: 1,
        explain: 'קוצב קבוע מושתל במצבים בלתי הפיכים שאין להם תגובה לתרופות.',
        src: ['ecg4-pacemakers-blocks:p21']
      },
      {
        q: 'כמה שנים מוערכת סוללת הקוצב הקבוע?',
        options: [
          'כ-6 חודשים',
          'כ-24 שעות',
          'כ-10 שנים',
          'כ-50 שנה'
        ],
        answer: 2,
        explain: 'הסוללה של הקוצב הקבוע מוערכת לכ-10 שנים.',
        src: ['ecg4-pacemakers-blocks:p21']
      },
      {
        q: 'כמה זמן לפחות מאשפזים מטופל לאחר השתלת קוצב קבוע?',
        options: [
          '24 שעות לפחות',
          'שעה אחת',
          '6 שעות',
          '48 שעות בדיוק'
        ],
        answer: 0,
        explain: 'לאחר השתלת קוצב קבוע מאשפזים את המטופל לפחות 24 שעות.',
        src: ['ecg4-pacemakers-blocks:p32']
      },
      {
        q: 'מהי תסמונת Twiddler בקוצב?',
        options: [
          'שיהוקים מתמשכים',
          'מטופל מזיז את הקוצב וגורם לשבירת אלקטרודות',
          'חסם AV מלא',
          'גירוי לסרעפת בלבד'
        ],
        answer: 1,
        explain: 'תסמונת Twiddler מתרחשת כאשר המטופל מזיז את הקוצב וגורם לשבירת אלקטרודות.',
        src: ['ecg4-pacemakers-blocks:p31']
      }
    ]
  },
  {
    id: 'crt',
    nameHe: 'סינכרון מחדש של התכווצות החדרים (CRT)',
    nameEn: 'Cardiac resynchronization therapy (CRT)',
    aka: ['CRT', 'cardiac resynchronization therapy', 'סינכרון חדרים'],
    category: 'device',
    summary: 'סינכרון מחדש של התכווצות החדרים (CRT) הוא טיפול בהתקן עם חוטי גירוי בעליה הימנית, בחדר הימני, וחוט דרך הסינוס הכלילי (Coronary sinus) אל החדר השמאלי, או אלקטרודה אפיקרדיאלית בחדר השמאלי.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'סינכרון מחדש של התכווצות החדרים (cardiac resynchronization therapy – CRT).', src: ['ecg4-pacemakers-blocks:p27'] }
        ]
      },
      {
        kind: 'types',
        title: 'מיקומי החוטים (אלקטרודות)',
        items: [
          { t: 'Pacing wire in right atrium – חוט בעליה הימנית.', src: ['ecg4-pacemakers-blocks:p28'] },
          { t: 'Pacing wire in right ventricle – חוט בחדר הימני.', src: ['ecg4-pacemakers-blocks:p28'] },
          { t: 'Pacing wire threaded through coronary sinus to capture left ventricle – חוט דרך הסינוס הכלילי (Coronary sinus) לחדר השמאלי.', src: ['ecg4-pacemakers-blocks:p28'] },
          { t: 'Epicardial Lead – אלקטרודה אפיקרדיאלית (חוט שמגיע מבחוץ אל שריר החדר השמאלי).', src: ['ecg4-pacemakers-blocks:p28'] }
        ]
      },
      {
        kind: 'definition',
        title: 'מבנה ההתקן',
        items: [
          { t: 'ההתקן כולל את המכשיר (גנרטור), חוט בעליה הימנית, חוט בחדר הימני וחוט לצד השמאלי של הלב.', src: ['ecg4-pacemakers-blocks:p27'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'לא מפורטים בחומר התוויות, הכנה או סיבוכים ספציפיים ל-CRT.', src: ['ecg4-pacemakers-blocks:p27', 'ecg4-pacemakers-blocks:p28'] }
        ]
      }
    ],
    teacherNotes: [],
    related: { conditions: [], treatments: ['permanent-pacemaker', 'icd'], medications: [], tests: [] },
    quiz: [
      {
        q: 'דרך איזה מבנה עובר חוט הקוצב שמגרה את החדר השמאלי בטיפול CRT?',
        options: [
          'עורק הריאה',
          'הסינוס הכלילי (Coronary sinus)',
          'אבי העורקים (Aorta)',
          'הווריד הנבוב העליון'
        ],
        answer: 1,
        explain: 'לגירוי החדר השמאלי מעבירים חוט קוצב דרך הסינוס הכלילי (Coronary sinus).',
        src: ['ecg4-pacemakers-blocks:p28']
      },
      {
        q: 'מהי המשמעות של CRT?',
        options: [
          'דפיברילטור שמושתל לחדר',
          'קוצב זמני חיצוני',
          'צריבה של מוקדים אקטופיים',
          'סינכרון מחדש של התכווצות החדרים'
        ],
        answer: 3,
        explain: 'CRT הוא סינכרון מחדש של התכווצות החדרים (cardiac resynchronization therapy).',
        src: ['ecg4-pacemakers-blocks:p27']
      }
    ]
  },
  {
    id: 'cardioversion',
    nameHe: 'קרדיוורסיה',
    nameEn: 'Cardioversion',
    aka: ['Cardioversion', 'היפוך חשמלי', 'Cardioversion מסונכרן', 'היפוך קצב חשמלי'],
    category: 'electrical',
    summary: 'קרדיוורסיה (היפוך חשמלי, Cardioversion) היא טיפול שמטרתו להפוך את הקצב. לפי הקורס, היא לעיתים קרובות מצליחה להפוך את הקצב לקצב סינוס. היא מופיעה בטיפול בפרפור עליות, בטכיקרדיה שאינה מגיבה לטיפול (כ-Cardioversion מסונכרן), ובטכיקרדיה חדרית (VT) לא יציבה עם QRS מונומורפי.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'היפוך חשמלי (Cardioversion) – לעיתים קרובות מצליח להפוך את הקצב לקצב סינוס.', src: ['ecg2-atrial:p37'] },
          { t: 'Cardioversion מסונכרן.', src: ['ecg2-atrial:p8'] }
        ]
      },
      {
        kind: 'indications',
        title: 'מתי משתמשים',
        items: [
          { t: 'טכיקרדיה: במקרים שאינם מגיבים לטיפול ניתן לשקול Cardioversion מסונכרן.', src: ['ecg2-atrial:p8'] },
          { t: 'SVT: אם המטופל אינו מגיב לתרופות – אפשר לעשות Cardioversion.', src: ['ecg2-atrial:p23'] },
          { t: 'פרפור עליות: היפוך חשמלי (Cardioversion) כחלק מהטיפול.', src: ['ecg2-atrial:p37'] },
          { t: 'VT מונומורפי לא יציב – בטיפול מופיע Cardioversion.', src: ['ecg3-ventricular:p16'] }
        ]
      },
      {
        kind: 'contraindications',
        title: 'מתי לא עושים',
        items: [
          { t: 'הרעלת Digoxin.', src: ['ecg2-atrial:p37'] },
          { t: 'Hypokalemia.', src: ['ecg2-atrial:p37'] }
        ]
      },
      {
        kind: 'nursing-before',
        title: 'הכנה לפני הטיפול',
        items: [
          { t: 'Dysrhythmia של יותר מ-48 שעות: נוגדי קרישה במשך שבועיים.', src: ['ecg3-ventricular:p33'] },
          { t: 'אנטיקואגולציה (Warfarin) במשך 3 שבועות לפני הפרוצדורות, עם INR ~3.', src: ['ecg2-atrial:p37'] },
          { t: 'אם עברו יותר מ-48 שעות, חייבים לעשות אקו לב (TEE) כדי לוודא שאין קרישי דם בעלייה השמאלית.', src: ['ecg2-atrial:p37'] },
          { t: 'הפסקת Digoxin 48 שעות לפני הטיפול (בהיפוך חשמלי אלקטיבי).', src: ['ecg3-ventricular:p33', 'ecg2-atrial:p37'] },
          { t: '4 שעות צום לפני הטיפול.', src: ['ecg3-ventricular:p33'] },
          { t: 'הרגעה ונוגדי כאב.', src: ['ecg3-ventricular:p33'] },
          { t: 'חמצן 100%, סקשן, עגלת החייאה וחיבור למוניטור.', src: ['ecg3-ventricular:p33'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'הפעולה',
        items: [
          { t: 'טווח האנרגיה: 50-360 J.', src: ['ecg3-ventricular:p33'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'אחרי הטיפול',
        items: [
          { t: 'מעקב ס.ח. (סימנים חיוניים) גם לאחר הפעולה, וחיבור למוניטור.', src: ['ecg3-ventricular:p33'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: משך נוגדי הקרישה לפני הטיפול מופיע בשני ערכים: שבועיים (כשההפרעה מעל 48 שעות, בהקשר של Cardioversion) ו-3 שבועות (אנטיקואגולציה בפרפור עליות).', src: ['ecg3-ventricular:p33', 'ecg2-atrial:p37'] },
          { t: 'שימי לב: ערך ה-INR לפני הפרוצדורות מופיע כ-~3 וגם כ-2-3, ובטיפול הבא מופיע Coumadin עם INR בין 2 ל-3.', src: ['ecg2-atrial:p37', 'ecg2-atrial:p39'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: VT על המוניטור – הטיפול הרלוונטי הוא Cardioversion.', src: ['ecg3-ventricular:p17'] }
    ],
    related: { conditions: ['afib', 'aflutter', 'svt', 'vt', 'sinus-tachy', 'tachyarrhythmia'], treatments: ['defibrillation', 'ablation', 'vagal-maneuvers', 'oxygen-therapy', 'precordial-thump'], medications: ['digoxin', 'warfarin', 'anticoagulants', 'sedatives', 'analgesics', 'amiodarone', 'sotalol', 'procainamide', 'antiarrhythmic-classes', 'adenosine', 'doac', 'beta-blockers', 'calcium-channel-blockers'], tests: ['tee', 'cardiac-monitor', 'inr', 'vital-signs'] },
    quiz: [
      {
        q: 'כמה שעות לפני היפוך חשמלי אלקטיבי מפסיקים מתן Digoxin?',
        options: [
          '4 שעות',
          '12 שעות',
          '48 שעות',
          '2 שבועות'
        ],
        answer: 2,
        explain: 'לפני היפוך חשמלי אלקטיבי מפסיקים את מתן ה-Digoxin 48 שעות לפני הטיפול.',
        src: ['ecg3-ventricular:p33', 'ecg2-atrial:p37']
      },
      {
        q: 'באיזה מצב לא עושים היפוך חשמלי (Cardioversion)?',
        options: [
          'מטופל שמקבל חמצן',
          'מטופל עם נוגדי קרישה',
          'מטופל במעקב אצל רופא משפחה',
          'הרעלת Digoxin או Hypokalemia'
        ],
        answer: 3,
        explain: 'לא עושים היפוך חשמלי במצבים של הרעלת Digoxin או Hypokalemia.',
        src: ['ecg2-atrial:p37']
      },
      {
        q: 'מה טווח האנרגיה של היפוך חשמלי (Cardioversion)?',
        options: [
          '150-200 J',
          '5-10 J',
          '50-360 J',
          '360 J בלבד'
        ],
        answer: 2,
        explain: 'טווח האנרגיה של היפוך חשמלי הוא 50-360 J.',
        src: ['ecg3-ventricular:p33']
      },
      {
        q: 'כמה שעות צום נדרשות לפני היפוך חשמלי?',
        options: [
          '12 שעות',
          '48 שעות',
          'אין צורך בצום',
          '4 שעות'
        ],
        answer: 3,
        explain: 'לפני היפוך חשמלי נדרשות 4 שעות צום.',
        src: ['ecg3-ventricular:p33']
      }
    ]
  },
  {
    id: 'defibrillation',
    nameHe: 'דפיברילציה / הפעלת דפיברילטור',
    nameEn: 'Defibrillation',
    aka: ['Defibrillation', 'דפיברילציה', 'הפעלת דפיברילטור', 'Defibrillator'],
    category: 'electrical',
    summary: 'דפיברילציה (הפעלת דפיברילטור) היא מתן מכה חשמלית ללב. היא מופיעה בפרפור חדרים (VF), בטכיקרדיה חדרית לא יציבה ללא הכרה (מונו או פולי), ובטיפול המיידי באירוע כלילי לפי הערכה המודינמית של המטופל. בנוסף מפורטות האנרגיות לפי סוג המכשיר, כללי בטיחות בזמן המכה והטיפול בין המכות.',
    sections: [
      {
        kind: 'definition',
        title: 'מהו?',
        items: [
          { t: 'הפעלת דפיברילטור – מתן מכה חשמלית (דפיברילציה).', src: ['ecg3-ventricular:p31'] }
        ]
      },
      {
        kind: 'types',
        title: 'סוגי מכשירים ואנרגיה',
        items: [
          { t: 'מונופאזי (Monophasic): 360 J, ונדרש יותר חשמל בכיוון אחד.', src: ['ecg3-ventricular:p34', 'ecg3-ventricular:p31'] },
          { t: 'ביפאזי (Biphasic): 150-200 J, ונדרש פחות חשמל.', src: ['ecg3-ventricular:p34', 'ecg3-ventricular:p31'] }
        ]
      },
      {
        kind: 'indications',
        title: 'מתי משתמשים',
        items: [
          { t: 'פרפור חדרים (VF): סכנת חיים מיידית, המחייב היפוך קצב חשמלי.', src: ['ecg3-ventricular:p21'] },
          { t: 'VF: CPR + Defibrillation.', src: ['ecg3-ventricular:p24'] },
          { t: 'VT לא יציבה (מונו/פולי) ללא הכרה: דפיברילציה.', src: ['ecg3-ventricular:p16'] },
          { t: 'טיפול מיידי באירוע כלילי: הערכה המודינמית של המטופל; אם יש צורך – דפיברילציה.', src: ['cad6-coronary:p33'] }
        ]
      },
      {
        kind: 'procedure',
        title: 'הטיפול בין המכות',
        items: [
          { t: 'בין המכות מזריקים Epinephrine או Vasopressin (ומבצעים CPR, אם צריך).', src: ['ecg3-ventricular:p34'] }
        ]
      },
      {
        kind: 'nursing-before',
        title: 'לפני המכה',
        items: [
          { t: 'לוודא מגע טוב של הכפות עם עור המטופל, באמצעות ג׳ל והצמדה היטב למטופל.', src: ['ecg3-ventricular:p32'] }
        ]
      },
      {
        kind: 'nursing-during',
        title: 'בזמן מתן המכה',
        items: [
          { t: 'למנוע נגיעה במטופל וסביבתו בזמן מתן המכה.', src: ['ecg3-ventricular:p32'] },
          { t: 'למנוע מגע של הכפות עם בגדים, תרופות או חבישות של המטופל.', src: ['ecg3-ventricular:p32'] }
        ]
      },
      {
        kind: 'nursing-after',
        title: 'אחרי המכה',
        items: [
          { t: 'לבדוק אם יש כוויות.', src: ['ecg3-ventricular:p32'] }
        ]
      },
      {
        kind: 'notes',
        title: 'הערות',
        items: [
          { t: 'שימי לב: לפרפור חדרים (VF) מופיעים שני ניסוחים: "רק דפיברילציה" (אק"ג 3, עמוד 21) ו-CPR + Defibrillation עם עיסוי (עמוד 24).', src: ['ecg3-ventricular:p21', 'ecg3-ventricular:p24'] },
          { t: 'נתון מהקורס: 1 דק׳ – 90%; 12 דק׳ – 2-5%.', src: ['ecg3-ventricular:p34'] },
          { t: 'נתון מהקורס: 5 דק׳ – שמירה על פעילות מערכת העצבים.', src: ['ecg3-ventricular:p34'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: VT על המוניטור – הטיפול הרלוונטי הוא Defibrillator.', src: ['ecg3-ventricular:p17'] }
    ],
    related: { conditions: ['vf', 'vt', 'cardiac-arrest', 'acs', 'mi', 'cardiomyopathy'], treatments: ['cpr', 'cardioversion', 'icd', 'precordial-thump', 'icu-care-after-vf', 'therapeutic-hypothermia', 'transcutaneous-pacing'], medications: ['epinephrine', 'vasopressin', 'amiodarone', 'antiarrhythmic-classes', 'class-iii-antiarrhythmics', 'procainamide'], tests: ['ecg', 'cardiac-monitor'] },
    quiz: [
      {
        q: 'מהי האנרגיה של דפיברילטור מונופאזי (Monophasic)?',
        options: [
          '150-200 J',
          '1-2 J',
          '360 J',
          '50-360 J'
        ],
        answer: 2,
        explain: 'בדפיברילטור מונופאזי משתמשים ב-360 J. בדפיברילטור ביפאזי (Biphasic) האנרגיה היא 150-200 J.',
        src: ['ecg3-ventricular:p34']
      },
      {
        q: 'מה נותנים בין מכות דפיברילציה?',
        options: [
          'Digoxin',
          'Epinephrine או Vasopressin',
          'Atropine',
          'Adenosine'
        ],
        answer: 1,
        explain: 'בין מכות הדפיברילציה נותנים Epinephrine או Vasopressin, ומבצעים CPR במידת הצורך.',
        src: ['ecg3-ventricular:p34']
      },
      {
        q: 'בזמן מתן מכת דפיברילציה, מה חשוב לעשות?',
        options: [
          'להניח את הכפות על חבישות',
          'לאפשר נגיעה במטופל בזמן המכה',
          'למנוע נגיעה במטופל ובסביבתו בזמן המכה',
          'להשאיר את הכפות יבשות ללא ג׳ל'
        ],
        answer: 2,
        explain: 'בזמן המכה יש למנוע נגיעה במטופל ובסביבתו, ולוודא מגע טוב של הכפות עם העור ומניעת מגע עם בגדים, תרופות או חבישות.',
        src: ['ecg3-ventricular:p32']
      },
      {
        q: 'בטיפול ב-VT, באיזה מצב מבצעים דפיברילציה?',
        options: [
          'VT יציבה עם QRS צר',
          'VT לא יציבה (מונו/פולי) ללא הכרה',
          'סינוס ברדיקרדי',
          'AV block דרגה ראשונה'
        ],
        answer: 1,
        explain: 'ב-VT לא יציבה (מונומורפית או פולימורפית) ללא הכרה מבצעים דפיברילציה.',
        src: ['ecg3-ventricular:p16']
      }
    ]
  }
);
