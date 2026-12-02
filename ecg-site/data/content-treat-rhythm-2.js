window.CONTENT = window.CONTENT || {};
(CONTENT.treatments = CONTENT.treatments || []).push(
  {
    id: 'precordial-thump',
    nameHe: 'חבטת בית חזה',
    nameEn: 'Precordial thump',
    aka: ['Precordial thump', 'חבטה על בית החזה'],
    category: 'maneuver',
    summary: 'חבטת בית חזה (Precordial thump) היא טיפול ב-VT במצב "מונו/פולי, לא יציבים". מבצעים אותה פעם אחת בלבד, כשאין Defibrillator זמין במיידי.',
    sections: [
      { kind: 'indications', title: 'מתי מבצעים', items: [
        { t: 'מופיעה באלגוריתם הטיפול ב-VT במצב "מונו/פולי, לא יציבים", לצד Cardioversion ו-Defibrillation.', src: ['ecg3-ventricular:p16'] },
        { t: 'נעשית כשאין **Defibrillator** במיידי.', src: ['ecg3-ventricular:p16'] }
      ] },
      { kind: 'procedure', title: 'ביצוע', items: [
        { t: 'מבצעים חבטת בית חזה **פעם אחת** בלבד.', src: ['ecg3-ventricular:p16'] }
      ] }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: הטיפולים Amiodarone, Cardioversion ו-Defibrillator; חבטת בית חזה אינה נמנית ביניהם.', src: ['ecg3-ventricular:p17'] }
    ],
    related: { conditions: ['vt'], treatments: ['defibrillation', 'cardioversion', 'cpr'], medications: ['amiodarone', 'procainamide', 'sotalol'], tests: ['ecg'] },
    quiz: [
      { q: 'כמה פעמים מבצעים חבטת בית חזה במהלך טיפול ב-VT?', options: ['שלוש פעמים רצופות', 'כל 2 דקות עד להחזרת הקצב', 'פעם אחת בלבד', 'עד שהמטופל מגיב'], answer: 2, explain: 'חבטת בית חזה מבוצעת פעם אחת בלבד.', src: ['ecg3-ventricular:p16'] },
      { q: 'באיזה מצב קליני משתמשים בחבטת בית חזה?', options: ['VT מונו/פולי לא יציב, כשאין Defibrillator זמין במיידי', 'VT יציב ללא MI וללא HF', 'אסיסטולה ממושכת', 'PVC בודד ללא תסמינים'], answer: 0, explain: 'חבטת בית חזה משמשת בטיפול ב-VT מונו/פולי לא יציב, ורק כשאין Defibrillator במיידי.', src: ['ecg3-ventricular:p16'] }
    ]
  },
  {
    id: 'nursing-care-arrhythmia',
    nameHe: 'טיפול סיעודי במטופל עם הפרעות קצב',
    nameEn: 'Nursing care of the patient with arrhythmias',
    aka: ['טיפול סיעודי', 'סיעוד הפרעות קצב'],
    category: 'nursing',
    summary: 'הטיפול הסיעודי במטופל עם הפרעת קצב כולל מעקב אחר תפקוד הלב והסימנים החיוניים, בדיקה לגורם ההפרעה ובדיקות חוזרות, והדרכת המטופל והמשפחה.',
    sections: [
      { kind: 'definition', title: 'סימנים להפרעות קצב', items: [
        { t: '**Tachyarrhythmia** – פגיעה בהספקת הדם לשריר הלב (דיאסטולה קצרה) ובתפוקת הלב (SV נמוך). הסימנים כוללים אי שקט, כאבים בחזה, ירידת לחץ דם, קושי בנשימה והתעלפות.', src: ['ecg2-atrial:p4'] },
        { t: 'בצורה כרונית, הפרעות קצב טכיקרדיות יכולות לגרום לאי ספיקת לב.', src: ['ecg2-atrial:p4'] },
        { t: '**Bradyarrhythmia** – סחרחורות ו-SV עולה, עם או בלי פגיעה בתפוקת הלב.', src: ['ecg2-atrial:p4'] },
        { t: 'ב-Bradyarrhythmia עם סימפטומים (איבוד הכרה, חולשה קיצונית, לחץ דם נמוך מאוד, כאבים בחזה, זיעת יתר, בלבול ועוד) – בדרך כלל נדרש טיפול מיידי.', src: ['ecg2-atrial:p4'] }
      ] },
      { kind: 'indications', title: 'סימפטומים הדורשים טיפול', items: [
        { t: 'קוצר נשימה, שינויים המודינמיים, שינויים במצב מנטלי/הכרה, כאבים בחזה, ירידת לחץ דם, שינויים במקטע ST באק"ג ופעימות חדריות מוקדמות.', src: ['ecg2-atrial:p11'] }
      ] },
      { kind: 'nursing-during', title: 'מעקב והתערבות סיעודית', items: [
        { t: 'מעקב אחר תפוקת הלב (CO) ואחר הסימנים החיוניים (ס.ח.).', src: ['ecg3-ventricular:p29'] },
        { t: 'מעקב אחר סימנים כמו כאב, סחרחורת והתעלפות.', src: ['ecg3-ventricular:p29'] },
        { t: 'בדיקת תרופות (כולל תוספי מזון) ובדיקת רמות בדם.', src: ['ecg3-ventricular:p29'] },
        { t: 'ניסיון לקבוע מהי הסיבה להפרעה, כגון קפה, עישון או מצב נפשי.', src: ['ecg3-ventricular:p29'] },
        { t: 'בדיקה כל 4 שעות: אומדני בצקות, החזר קפילרי, כל הסימנים החיוניים, עור וחיבור למוניטור.', src: ['ecg2-atrial:p4'] },
        { t: 'מעקב לאחר בדיקות דם (אנזימים ואלקטרוליטים).', src: ['ecg2-atrial:p4'] },
        { t: 'תמיכה במשפחה.', src: ['ecg2-atrial:p4'] }
      ] },
      { kind: 'teaching', title: 'הדרכה', items: [
        { t: 'הדרכה למניעת אי-ידיעה וחוסר ידע על הבעיה.', src: ['ecg3-ventricular:p29'] },
        { t: 'הדרכה לטיפול עצמי הכוללת תרופות, סימנים חריגים, בדיקות דם וסיבות.', src: ['ecg3-ventricular:p29'] },
        { t: 'בני המשפחה צריכים להיות מסוגלים לבצע CPR במקרה הצורך.', src: ['ecg3-ventricular:p29'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: ב-Bradyarrhythmia הדיאסטולה ארוכה.', src: ['ecg2-atrial:p4'] }
    ],
    related: { conditions: ['tachyarrhythmia', 'bradycardia', 'vt', 'heart-failure', 'dysrhythmia', 'cardiac-arrest'], treatments: ['cpr', 'treat-underlying-cause', 'fluid-intake', 'pacemaker-assessment', 'pacemaker-patient-teaching'], medications: [], tests: ['cardiac-monitor', 'vital-signs', 'laboratory-tests', 'ecg'] },
    quiz: [
      { q: 'כל כמה שעות יש לבצע בדיקה למטופל עם הפרעת קצב, הכוללת אומדני בצקות, החזר קפילרי וסימנים חיוניים?', options: ['כל 8 שעות', 'כל שעה', 'כל 4 שעות', 'כל 24 שעות'], answer: 2, explain: 'הבדיקה מבוצעת כל 4 שעות.', src: ['ecg2-atrial:p4'] },
      { q: 'מה חשוב ללמד את בני המשפחה של מטופל עם הפרעת קצב?', options: ['החלפת סוללת הקוצב בבית', 'מדידת רמות סוכר בבית', 'שתיית קפה יומית', 'ביצוע CPR במקרה הצורך'], answer: 3, explain: 'בני המשפחה צריכים להיות מסוגלים לבצע CPR במקרה הצורך.', src: ['ecg3-ventricular:p29'] },
      { q: 'מתי ברדיקרדיה מצריכה טיפול מיידי?', options: ['כשיש איבוד הכרה או חולשה קיצונית', 'כשיש עייפות קלה לאורך היום בלבד', 'כשיש שיעול יבש', 'כשיש עור חם ויבש'], answer: 0, explain: 'סימפטומים כמו איבוד הכרה, חולשה קיצונית, כאבים בחזה או בלבול בדרך כלל דורשים טיפול מיידי.', src: ['ecg2-atrial:p4'] }
    ]
  },
  {
    id: 'pacemaker-assessment',
    nameHe: 'אומדן סיעודי של מטופל עם קוצב',
    nameEn: 'Nursing assessment of the pacemaker patient',
    aka: ['אומדן קוצב', 'AV delay'],
    category: 'nursing',
    summary: 'האומדן הסיעודי של מטופל עם קוצב כולל איסוף נתוני הקוצב והערכת תפקודו (קיצוב וחישה) בעזרת מוניטור ואק"ג, מעקב אחר הסימנים החיוניים והשגחה על אתר ההשתלה.',
    sections: [
      { kind: 'nursing-before', title: 'נתונים הנדרשים לאומדן פעילות הקוצב', items: [
        { t: 'מודל וסוג המכשיר, ותאריך ההכנסה.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'גבולות Pacing ו-Sensing.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'תכנון זמן ההמתנה ב-AV.', src: ['ecg4-pacemakers-blocks:p32'] }
      ] },
      { kind: 'nursing-during', title: 'אומדן סיעודי', items: [
        { t: 'מעקב במוניטור ובאק"ג לזיהוי תפקוד הקוצב והפרעות קצב.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'זיהוי non sensing ו-non pacing.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'מעקב אחר סימנים חיוניים.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'השגחה על מקום ההשתלה / ההחדרה.', src: ['ecg4-pacemakers-blocks:p32'] }
      ] },
      { kind: 'nursing-after', title: 'אשפוז', items: [
        { t: 'לאחר השתלת קוצב קבוע נדרש אשפוז של 24 שעות לפחות.', src: ['ecg4-pacemakers-blocks:p32'] }
      ] }
    ],
    related: { conditions: ['undersensing', 'oversensing', 'loss-of-capture', 'loss-of-pacing', 'pacemaker-complications'], treatments: ['permanent-pacemaker', 'pacing-sensing', 'pacemaker-patient-teaching', 'nursing-care-arrhythmia'], medications: ['isoproterenol'], tests: ['cardiac-monitor', 'ecg', 'vital-signs'] },
    quiz: [
      { q: 'אילו נתונים נדרשים לאומדן פעילות קוצב לב?', options: ['רמת הכולסטרול והסוכר בדם בלבד', 'מודל וסוג המכשיר, תאריך ההכנסה, גבולות Pacing ו-Sensing ותכנון זמן ההמתנה ב-AV', 'גיל המטופל וקוטר הוורידים', 'תוצאות בדיקת שמיעה'], answer: 1, explain: 'לאומדן פעילות הקוצב נדרשים מודל וסוג המכשיר, תאריך ההכנסה, גבולות Pacing ו-Sensing ותכנון זמן ההמתנה ב-AV.', src: ['ecg4-pacemakers-blocks:p32'] },
      { q: 'כמה שעות לפחות נדרש אשפוז לאחר השתלת קוצב קבוע?', options: ['12 שעות', '48 שעות', '24 שעות', '72 שעות'], answer: 2, explain: 'לאחר השתלת קוצב קבוע נדרש אשפוז של 24 שעות לפחות.', src: ['ecg4-pacemakers-blocks:p32'] },
      { q: 'מה נבדק באמצעות מוניטור ואק"ג בהערכת הקוצב?', options: ['רמת הסוכר בדם', 'גודל הלב בצילום חזה', 'מידת הכאב באתר ההשתלה', 'תפקוד הקוצב והפרעות קצב'], answer: 3, explain: 'מעקב במוניטור ובאק"ג מאפשר לזהות את תפקוד הקוצב והפרעות קצב.', src: ['ecg4-pacemakers-blocks:p32'] }
    ]
  },
  {
    id: 'pacemaker-patient-teaching',
    nameHe: 'הדרכת מטופל ומשפחה (קוצב)',
    nameEn: 'Nursing interventions and patient and family teaching (pacemaker)',
    aka: ['הדרכת קוצב', 'הדרכת מטופל עם קוצב'],
    category: 'nursing',
    summary: 'אחרי השתלת קוצב מבצעים התערבויות סיעודיות, כגון הגבלת תנועה למניעת תזוזת האלקטרודה, ומדריכים את המטופל והמשפחה על הקוצב, על שדות מגנטיים ועל המעקב.',
    sections: [
      { kind: 'nursing-during', title: 'התערבות סיעודית', items: [
        { t: 'מניעת תזוזה של האלקטרודה על ידי הגבלת תנועה.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'טיפול במקום ההשתלה / ההחדרה כמקובל.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'טיפול בחרדה.', src: ['ecg4-pacemakers-blocks:p37'] }
      ] },
      { kind: 'teaching', title: 'הדרכת המטופל והמשפחה', items: [
        { t: 'הסבר על הקוצב: מטרתו, מבנהו ופעילותו.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'זיהוי בעיות בפעילות הקוצב: על מה לדווח, מתי ולמי.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'שדות מגנטיים: בבית, בעבודה, בשדה התעופה, בבדיקת MRI ובמערכות הזעקה ברכב.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'יש לשאת תמיד כרטיס קוצב.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'יש למנוע לחץ על גוף הקוצב.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'מלמדים את המטופל למדוד דופק פעם ביום, תמיד באותה שעה, וכן כשהוא מרגיש משהו לא תקין.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'פנייה לרופא כשיש קושי בנשימה, סחרחורת, התעלפות, כאבים בחזה ושיהוקים הנמשכים זמן ממושך.', src: ['ecg4-pacemakers-blocks:p32'] }
      ] },
      { kind: 'nursing-after', title: 'החלמה ומעקב', items: [
        { t: 'מעקב אחר החלמת פצע הניתוח.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'מעקב אחר ההענות לטיפול: הוצאת תפרים, ביקורות רופא ונטילת תרופות.', src: ['ecg4-pacemakers-blocks:p37'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: אם יש המטומה בפצע – יש לפנות.', src: ['ecg4-pacemakers-blocks:p37'] },
      { t: 'לזכור: כשמשהו לא תקין – פונים ישר לרופא.', src: ['ecg4-pacemakers-blocks:p37'] },
      { t: 'לזכור: יש למנוע הרמה של דברים כבדים.', src: ['ecg4-pacemakers-blocks:p37'] },
      { t: 'לזכור: אחרי השתלה, בהתחלה – מעקב קרדיולוג.', src: ['ecg4-pacemakers-blocks:p37'] }
    ],
    related: { conditions: ['pacemaker-complications', 'lead-displacement', 'twiddler-syndrome', 'phrenic-stimulation'], treatments: ['permanent-pacemaker', 'pacemaker-assessment', 'pacing-sensing', 'nursing-care-arrhythmia', 'temporary-pacemaker'], medications: [], tests: ['ecg', 'cardiac-monitor'] },
    quiz: [
      { q: 'מה ללמד את המטופל לגבי מדידת הדופק בבית?', options: ['למדוד פעם ביום, תמיד באותה שעה, או כשמרגישים משהו לא תקין', 'למדוד פעם בשבוע בבית החולים', 'למדוד כל 4 שעות', 'למדוד רק לפני ביקור אצל הרופא'], answer: 0, explain: 'המטופל צריך למדוד דופק פעם ביום, תמיד באותה שעה, וגם כשהוא מרגיש משהו לא תקין.', src: ['ecg4-pacemakers-blocks:p37'] },
      { q: 'מדוע מגבילים את תנועת המטופל לאחר השתלת קוצב?', options: ['כדי להקל על כאב הפצע', 'כדי למנוע תזוזה של האלקטרודה', 'כדי להגביר את קצב הלב', 'כדי למנוע זיהום בפצע'], answer: 1, explain: 'הגבלת התנועה נועדה למנוע תזוזה של האלקטרודה.', src: ['ecg4-pacemakers-blocks:p37'] },
      { q: 'מתי יש לפנות לרופא אחרי השתלת קוצב?', options: ['עייפות קלה בלבד', 'שיעול יבש', 'צורך לשאת את כרטיס הקוצב', 'קושי בנשימה או סחרחורת'], answer: 3, explain: 'יש לפנות לרופא כשיש קושי בנשימה, סחרחורת, התעלפות, כאבים בחזה או שיהוקים הנמשכים זמן ממושך.', src: ['ecg4-pacemakers-blocks:p32'] }
    ]
  },
  {
    id: 'transcutaneous-pacing',
    nameHe: 'קיצוב חיצוני (Transcutaneous pacing)',
    nameEn: 'Transcutaneous (external) pacing',
    aka: ['קוצב עורי', 'קיצוב חיצוני', 'Transcutaneous'],
    category: 'pacing',
    summary: 'קיצוב חיצוני (Transcutaneous) הוא קיצוב זמני במצבי חרום, שמופעל דרך שתי אלקטרודות חיצוניות על העור, לשמירה על הקצב במקרים של ברדיקרדיה קיצונית.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'קיצוב עורי (Transcutaneous) הוא זמני בלבד, ומשמש במצבי חרום.', src: ['ecg4-pacemakers-blocks:p17', 'ecg3-ventricular:p35'] },
        { t: 'שתי אלקטרודות חיצוניות (כפות) מעבירות גירוי חשמלי דרך עור המטופל, בדרך כלל מד"א.', src: ['ecg4-pacemakers-blocks:p17'] }
      ] },
      { kind: 'indications', title: 'מתי משתמשים', items: [
        { t: 'שמירה על קצב במקרים של ברדיקרדיה קיצונית.', src: ['ecg4-pacemakers-blocks:p17'] },
        { t: 'בטיפול בברדיקרדיה מופיע קיצוב חיצוני לצד אטרופין בוריד ו-Catecholamines.', src: ['ecg2-atrial:p11'] }
      ] },
      { kind: 'procedure', title: 'ביצוע', items: [
        { t: 'מדביקים שתי מדבקות עם אלקטרודות: אחת על החזה ואחת על הגב.', src: ['ecg3-ventricular:p35'] },
        { t: 'האלקטרודות מחוברות למכשיר הדפיברילטור, שמסוגל גם לקצב.', src: ['ecg3-ventricular:p35'] },
        { t: 'לוח המכשיר כולל: PACER, PACER OUTPUT mA ו-PACER RATE (ppm).', src: ['ecg4-pacemakers-blocks:p17'] }
      ] },
      { kind: 'notes', title: 'הערות לגבי הטיפול', items: [
        { t: 'הקיצוב החיצוני יכול להיות כואב.', src: ['ecg4-pacemakers-blocks:p17'] }
      ] }
    ],
    related: { conditions: ['bradycardia', 'av-block', 'sinus-brady'], treatments: ['defibrillation', 'temporary-pacemaker', 'permanent-pacemaker'], medications: ['atropine', 'catecholamines'], tests: ['ecg'] },
    quiz: [
      { q: 'כמה אלקטרודות חיצוניות (כפות) משמשות בקיצוב חיצוני?', options: ['אחת', 'שלוש', 'ארבע', 'שתיים'], answer: 3, explain: 'בקיצוב חיצוני משתמשים בשתי אלקטרודות חיצוניות (כפות) המעבירות גירוי חשמלי דרך עור המטופל.', src: ['ecg4-pacemakers-blocks:p17'] },
      { q: 'למה מיועד הקיצוב החיצוני?', options: ['טיפול ב-PVC בודד', 'שמירה על קצב במקרה של ברדיקרדיה קיצונית', 'הכנסת קוצב קבוע', 'טיפול בפרפור עליות יציב'], answer: 1, explain: 'קיצוב חיצוני שומר על קצב במקרים של ברדיקרדיה קיצונית.', src: ['ecg4-pacemakers-blocks:p17'] },
      { q: 'באיזה מכשיר משתמשים לקיצוב חיצוני במצבי חרום?', options: ['דפיברילטור המסוגל גם לקצב', 'מכשיר לבדיקת שמיעה בלבד', 'מכשיר הזרקה אוטומטי', 'מכשיר לבדיקת סוכר'], answer: 0, explain: 'האלקטרודות של הקיצוב החיצוני מחוברות לדפיברילטור המסוגל גם לקצב.', src: ['ecg3-ventricular:p35'] }
    ]
  },
  {
    id: 'pacing-sensing',
    nameHe: 'קיצוב (pacing) וחישה (sensing)',
    nameEn: 'Pacing and sensing (pacemaker functions)',
    aka: ['pacing', 'sensing', 'קיצוב', 'חישה', 'קליטה'],
    category: 'pacing',
    summary: 'לאלקטרודת הקוצב שתי פעולות: קיצוב (pacing – העברת גירוי חשמלי) וחישה (sensing – קליטת גירוי). הקיצוב נמדד ב-mA והחישה ב-mV.',
    sections: [
      { kind: 'definition', title: 'מהן הפעולות', items: [
        { t: 'האלקטרודה יכולה להעביר גירוי (pacing) ולקלוט גירוי (sensing): pacing – חוזק הגירוי החשמלי, ו-sensing – קליטת גירוי.', src: ['ecg4-pacemakers-blocks:p19'] }
      ] },
      { kind: 'procedure', title: 'מדידה ובקרה על המכשיר', items: [
        { t: 'חוזק הגירוי (pacing) נמדד ב-**mA**, והחישה (sensing) נמדדת ב-**mV**.', src: ['ecg4-pacemakers-blocks:p19'] },
        { t: 'על מחולל הדופק מופיעים: Output/mA, Sensitivity/mV, Rate, OFF/ON ו-Async / Sync.', src: ['ecg4-pacemakers-blocks:p19'] }
      ] },
      { kind: 'nursing-during', title: 'בהערכה הסיעודית', items: [
        { t: 'גבולות Pacing ו-Sensing הם חלק מהנתונים הנדרשים לאומדן פעילות הקוצב.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'בודקים את תפקוד הקוצב במוניטור ובאק"ג כדי לזהות non sensing ו-non pacing.', src: ['ecg4-pacemakers-blocks:p32'] }
      ] }
    ],
    related: { conditions: ['undersensing', 'oversensing', 'loss-of-capture', 'loss-of-pacing'], treatments: ['temporary-pacemaker', 'permanent-pacemaker', 'pacemaker-assessment', 'pacemaker-patient-teaching', 'ventricular-pacing'], medications: [], tests: ['ecg'] },
    quiz: [
      { q: 'באיזו יחידה נמדד חוזק הקיצוב (pacing)?', options: ['mV', 'ppm', 'mA', 'mmHg'], answer: 2, explain: 'חוזק הגירוי החשמלי של הקיצוב (pacing) נמדד ב-mA.', src: ['ecg4-pacemakers-blocks:p19'] },
      { q: 'באיזו יחידה נמדדת חישה (sensing)?', options: ['mA', 'bpm', 'ms', 'mV'], answer: 3, explain: 'חישה (sensing) נמדדת ב-mV.', src: ['ecg4-pacemakers-blocks:p19'] },
      { q: 'מה ההבדל בין pacing ל-sensing?', options: ['pacing – קליטת גירוי, sensing – העברת גירוי', 'pacing – העברת גירוי חשמלי, sensing – קליטת גירוי', 'שתי הפעולות מודדות טמפרטורה', 'שתי הפעולות מבוצעות רק בעלייה'], answer: 1, explain: 'pacing היא העברת גירוי חשמלי, ו-sensing היא קליטת גירוי.', src: ['ecg4-pacemakers-blocks:p19'] }
    ]
  },
  {
    id: 'temporary-pacemaker',
    nameHe: 'קוצב זמני (transvenous)',
    nameEn: 'Temporary transvenous pacemaker',
    aka: ['קוצב זמני', 'Temporary pacemaker', 'Transvenous'],
    category: 'pacing',
    summary: 'קוצב זמני שמוכנס דרך וריד לעלייה או לחדר, במצבי חרום או במצבים הפיכים, כגשר עד להשתלת קוצב קבוע.',
    sections: [
      { kind: 'indications', title: 'מתי משתמשים', items: [
        { t: 'במצבי חרום אצל מטופלים שלא מגיבים ל-Atropine, ובמצבים הפיכים.', src: ['ecg4-pacemakers-blocks:p16'] },
        { t: 'כטיפול מגשר עד להשתלת קוצב קבוע.', src: ['ecg4-pacemakers-blocks:p16'] }
      ] },
      { kind: 'procedure', title: 'הכנסת האלקטרודה', items: [
        { t: 'מכניסים דרך וריד לעלייה, לחדר או לשניהם.', src: ['ecg4-pacemakers-blocks:p16'] },
        { t: 'האלקטרודה מוכנסת לחדר ימין.', src: ['ecg4-pacemakers-blocks:p16'] },
        { t: 'מיקום האלקטרודה מתואר כ-endocardial and epicardial.', src: ['ecg4-pacemakers-blocks:p16'] }
      ] },
      { kind: 'procedure', title: 'מבנה המחולל ומדידה', items: [
        { t: 'מחולל הדופק כולל: Bridging cable, Proximal tail, Distal tail ו-+/-.', src: ['ecg4-pacemakers-blocks:p16'] },
        { t: 'על המחולל מופיעים: SENSE, BATTERY TEST, PACE, Output (mA), Rate, Sensitivity (mV), OFF/ON, Async / Sync ו-Battery.', src: ['ecg4-pacemakers-blocks:p16'] }
      ] },
      { kind: 'types', title: 'מצבי פעולה', items: [
        { t: 'מצב סינכרוני – הקוצב "מקשיב" לפעילות הלב של המטופל.', src: ['ecg4-pacemakers-blocks:p16'] },
        { t: 'מצב לא סינכרוני (Asynchronous pacing).', src: ['ecg4-pacemakers-blocks:p16', 'ecg4-pacemakers-blocks:p18'] }
      ] },
      { kind: 'types', title: 'דוגמאות למכשירים', items: [
        { t: 'Medtronic 5388 – Dual Chamber Temporary Pacemaker.', src: ['ecg4-pacemakers-blocks:p18'] },
        { t: 'Medtronic 5348 – Single Chamber Temporary Pacemaker.', src: ['ecg4-pacemakers-blocks:p18'] },
        { t: 'PACE 101 (Cardiotronic) – מופיעים בו mV, p/min, VVI ו-Sleep Mode.', src: ['ecg4-pacemakers-blocks:p18'] }
      ] },
      { kind: 'complications', title: 'סיבוכים של קוצב קבוע וזמני', items: [
        { t: 'תזוזה של האלקטרודה, זיהומים, דימומים והמטומות.', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'Hemathorax, Pneumothorax ו-Tamponada.', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'הפרעות קצב, שיהוקים והתכווצויות של שריר החזה (Phrenic nerve) ואי ספיקת לב.', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'תסמונת קוצב.', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'תסמונת Twiddler – המטופל מזיז את הקוצב וגורם לשבירת אלקטרודות.', src: ['ecg4-pacemakers-blocks:p31'] }
      ] }
    ],
    related: { conditions: ['av-block', 'pacemaker-complications', 'twiddler-syndrome', 'phrenic-stimulation', 'sinus-brady', 'bradycardia', 'hypotension', 'cardiac-tamponade', 'pneumothorax'], treatments: ['permanent-pacemaker', 'transcutaneous-pacing', 'pacing-sensing', 'av-sequential-pacing', 'pacemaker-patient-teaching', 'ventricular-pacing', 'atrial-pacing'], medications: ['atropine', 'magnesium', 'glucagon', 'catecholamines', 'isoproterenol'], tests: ['ecg', 'chest-xray'] },
    quiz: [
      { q: 'מתי משתמשים בקוצב זמני?', options: ['כקוצב קבוע לכל החיים', 'לפני כל בדיקת מאמץ', 'במצבי חרום אצל מטופל שאינו מגיב ל-Atropine', 'לטיפול ב-PVC בודד'], answer: 2, explain: 'קוצב זמני משמש במצבי חרום אצל מטופלים שאינם מגיבים ל-Atropine, במצבים הפיכים, וכטיפול מגשר עד להשתלת קוצב קבוע.', src: ['ecg4-pacemakers-blocks:p16'] },
      { q: 'איזה מצב פעולה של הקוצב הזמני "מקשיב" לפעילות הלב של המטופל?', options: ['Single chamber', 'Asynchronous pacing', 'Dual chamber', 'Synchronous pacing'], answer: 3, explain: 'במצב סינכרוני (Synchronous pacing) הקוצב "מקשיב" לפעילות הלב של המטופל, ואילו במצב לא סינכרוני (Asynchronous pacing) הוא אינו מקשיב לה.', src: ['ecg4-pacemakers-blocks:p16', 'ecg4-pacemakers-blocks:p18'] },
      { q: 'דרך מה מכניסים קוצב זמני ללב?', options: ['דרך עורק בלבד, לחדר שמאל', 'דרך וריד, לעלייה או לחדר (או לשניהם)', 'דרך הפה לוושט', 'דרך עור החזה בלבד, ללא הכנסה לגוף'], answer: 1, explain: 'מכניסים את הקוצב הזמני דרך וריד, לעלייה או לחדר (או לשניהם).', src: ['ecg4-pacemakers-blocks:p16'] }
    ]
  },
  {
    id: 'av-sequential-pacing',
    nameHe: 'קיצוב עלייתי-חדרי (A-V Sequential)',
    nameEn: 'A-V Sequential Pacing',
    aka: ['A-V Sequential', 'קיצוב עלייתי חדרי'],
    category: 'pacing',
    summary: 'קיצוב עלייתי-חדרי (A-V Sequential Pacing) הוא קיצוב שבו חוטי הקיצוב מוכנסים גם לעלייה וגם לחדר, ומגרים במרווחים קבועים.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'חוטי הקיצוב מוכנסים גם לעלייה וגם לחדר ומגרים במרווחים קבועים (set intervals).', src: ['ecg4-pacemakers-blocks:p26'] }
      ] },
      { kind: 'types', title: 'השוואה בין סוגי הקיצוב', items: [
        { t: 'Atrial Pacing – חוט הקיצוב מוכנס לעלייה וגורם לדה-פולריזציה שלה (atrial depolarization).', src: ['ecg4-pacemakers-blocks:p26'] },
        { t: 'Ventricular Pacing – חוט הקיצוב מוכנס לחדר וגורם לדה-פולריזציה שלו (ventricular depolarization).', src: ['ecg4-pacemakers-blocks:p26'] },
        { t: 'A-V Sequential Pacing – חוטי הקיצוב מוכנסים גם לעלייה וגם לחדר.', src: ['ecg4-pacemakers-blocks:p26'] }
      ] }
    ],
    related: { conditions: ['av-block', 'avb3'], treatments: ['atrial-pacing', 'ventricular-pacing', 'temporary-pacemaker', 'permanent-pacemaker'], medications: [], tests: ['ecg'] },
    quiz: [
      { q: 'היכן מוכנסים חוטי הקיצוב ב-A-V Sequential Pacing?', options: ['רק לעלייה', 'רק לחדר', 'לשריר החזה', 'גם לעלייה וגם לחדר'], answer: 3, explain: 'ב-A-V Sequential Pacing חוטי הקיצוב מוכנסים גם לעלייה וגם לחדר, ומגרים במרווחים קבועים.', src: ['ecg4-pacemakers-blocks:p26'] },
      { q: 'מה ההבדל בין Atrial Pacing ל-Ventricular Pacing?', options: ['סוג התרופה הניתנת', 'מיקום חוט הקיצוב: בעלייה או בחדר', 'קצב הלב בלבד', 'סוג האלקטרודות החיצוניות'], answer: 1, explain: 'ב-Atrial Pacing החוט מוכנס לעלייה וגורם לדה-פולריזציה שלה; ב-Ventricular Pacing החוט מוכנס לחדר וגורם לדה-פולריזציה שלו.', src: ['ecg4-pacemakers-blocks:p26'] }
    ]
  }
);
