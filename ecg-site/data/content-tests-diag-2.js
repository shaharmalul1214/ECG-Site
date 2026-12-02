window.CONTENT = window.CONTENT || {};
(CONTENT.tests = CONTENT.tests || []).push(
  {
    id: 'tee',
    nameHe: 'אקו לב דרך הוושט (TEE)',
    nameEn: 'Transesophageal echocardiography (TEE)',
    aka: ['TEE', 'Transesophageal Echo', 'אקו דרך הוושט'],
    category: 'imaging',
    summary: 'אקו לב דרך הוושט (Transesophageal Echo or TEE) היא בדיקת אקו לב שבה הבדיקה מוכנסת דרך הוושט. מאפשרת לבדוק כלי דם, הספקת הדם, מסתמים, קרישי דם, העליות והחדרים וקולות הלב.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'אקו לב שבה הבדיקה מוכנסת דרך הוושט (Transesophageal Echo or TEE).', src: ['hemodynamics-tests:p29', 'hemodynamics-tests:p31'] },
        { t: 'מאפשרת לבדוק: כלי הדם, הספקת הדם, המסתמים, קרישי דם, העליות והחדרים וקולות הלב.', src: ['hemodynamics-tests:p29'] },
        { t: 'בבדיקה מזוהים המבנים LA, LV, LAA ו-Th.', src: ['hemodynamics-tests:p29'] }
      ] },
      { kind: 'purpose', title: 'שימוש קליני', items: [
        { t: 'לפני cardioversion או ablation, אם עברו יותר מ-48 שעות, חייבים לעשות TEE כדי לוודא חוסר קרישי דם בעלייה השמאלית של הלב.', src: ['ecg2-atrial:p37'] },
        { t: 'ניתן לבצע את הפרוצדורות (cardioversion או ablation) לאחר מתן אנטיקואגולציה (Warfarin) במשך 3 שבועות, עם INR ~3.', src: ['ecg2-atrial:p37'] }
      ] },
      { kind: 'preparation', title: 'הכנה', items: [
        { t: 'צום של 6 שעות לפני הבדיקה.', src: ['hemodynamics-tests:p31'] },
        { t: 'לבדוק בהיסטוריה הקרנות בית החזה או Dysphagia.', src: ['hemodynamics-tests:p31'] },
        { t: 'להכניס VL או לוודא שהוא פעיל.', src: ['hemodynamics-tests:p31'] },
        { t: 'להוציא שיניים תותבות לפני הבדיקה.', src: ['hemodynamics-tests:p31'] }
      ] },
      { kind: 'procedure', title: 'במהלך הבדיקה', items: [
        { t: 'מתן תמיכה נפשית למטופל.', src: ['hemodynamics-tests:p31'] },
        { t: 'מעקב אחר הכרה, לחץ דם (ל.ד.), אק"ג וסטורציה.', src: ['hemodynamics-tests:p31'] }
      ] },
      { kind: 'nursing-after', title: 'אחרי הבדיקה', items: [
        { t: 'שכיבה ב-Fowler position (45°) עם מעקב אחר סימנים חיוניים.', src: ['hemodynamics-tests:p31'] },
        { t: 'שתייה לאחר הבדיקה – שעתיים אחריה, אם קיים GAG Reflex.', src: ['hemodynamics-tests:p31'] }
      ] },
      { kind: 'complications', title: 'סיבוכים', items: [
        { t: 'בזמן הבדיקה: דיכוי נשימתי, Dysphagia, גירוי ואגלי ו-Perforation.', src: ['hemodynamics-tests:p31'] },
        { t: 'כאבי גרון עד 24 שעות לאחר הבדיקה.', src: ['hemodynamics-tests:p31'] }
      ] },
      { kind: 'notes', title: 'הערות', items: [
        { t: 'שימי לב: בחומר הקורס מופיעים שני ערכים ל-INR: ~3 בהקשר של אנטיקואגולציה (Warfarin) לפני הפרוצדורה, ובין 2 ל-3 בהקשר של Coumadin.', src: ['ecg2-atrial:p37', 'ecg2-atrial:p39'] }
      ] }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: Dysphagia הוא אחד הסיבוכים בזמן הבדיקה.', src: ['hemodynamics-tests:p31'] },
      { t: 'שאלת מבחן: שתייה לאחר הבדיקה – שעתיים אחריה, אם קיים GAG Reflex.', src: ['hemodynamics-tests:p31'] }
    ],
    related: {
      conditions: ['afib', 'vasovagal-reaction'],
      treatments: ['cardioversion', 'ablation'],
      medications: ['warfarin', 'anticoagulants'],
      tests: ['tte', 'inr', 'eps', 'cardiac-monitor']
    },
    quiz: [
      { q: 'לפני בדיקת TEE, כמה שעות צום נדרשות?', options: ['2 שעות', '6 שעות', '4 שעות', '12 שעות'], answer: 1, explain: 'לפני בדיקת TEE נדרש צום של 6 שעות.', src: ['hemodynamics-tests:p31'] },
      { q: 'לאחר TEE, כאשר קיים GAG Reflex, מתי מותר לשתות?', options: ['מיד לאחר הבדיקה', '24 שעות לאחר הבדיקה', 'למחרת בבוקר', 'שעתיים לאחר הבדיקה'], answer: 3, explain: 'לאחר TEE, כאשר קיים GAG Reflex, שתייה מותרת שעתיים לאחר הבדיקה.', src: ['hemodynamics-tests:p31'] },
      { q: 'כמה זמן עלולים להימשך כאבי גרון לאחר בדיקת TEE?', options: ['עד שעה', 'עד 24 שעות', 'עד שבוע', 'עד חודש'], answer: 1, explain: 'כאבי גרון עלולים להימשך עד 24 שעות לאחר הבדיקה.', src: ['hemodynamics-tests:p31'] },
      { q: 'לפני cardioversion, כאשר עברו יותר מ-48 שעות, מה נדרש?', options: ['בדיקת מאמץ', 'TEE כדי לוודא שאין קרישי דם בעלייה השמאלית', 'צנתור ימני', 'שטיפת חדרים'], answer: 1, explain: 'לפני cardioversion, אם עברו יותר מ-48 שעות, חייבים לעשות TEE כדי לוודא שאין קרישי דם בעלייה השמאלית.', src: ['ecg2-atrial:p37'] }
    ]
  },
  {
    id: 'radionuclide-imaging',
    nameHe: 'הדמיה גרעינית (Nuclear cardiac imaging)',
    nameEn: 'Radionuclide imaging (nuclear cardiac imaging)',
    aka: ['Radionuclide Imaging', 'הדמיה גרעינית'],
    category: 'imaging',
    summary: 'שיטת הדמיה שמשתמשת ברדיואיזוטופים, שמשחררים אנרגיה בצורת קרני gamma הנקלטת במצלמה מיוחדת מעל גופו של המטופל. השיטה משמשת לזילוף הדם בעורקים הכליליים, לזיהוי מקומות איסכמיה ולהערכת פעילות החדר השמאלי.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'רדיואיזוטופים הם אטומים לא יציבים המשחררים אנרגיה בצורת קרני gamma, שנקלטת על ידי מצלמה מיוחדת מעל גופו של המטופל.', src: ['hemodynamics-tests:p32'] }
      ] },
      { kind: 'purpose', title: 'מטרות', items: [
        { t: 'ההדמיה משמשת לזילוף דם בעורקים כליליים.', src: ['hemodynamics-tests:p32'] },
        { t: 'ההדמיה משמשת לזיהוי מקומות איסכמיה.', src: ['hemodynamics-tests:p32'] },
        { t: 'ההדמיה משמשת להערכת פעילות החדר השמאלי.', src: ['hemodynamics-tests:p32'] }
      ] },
      { kind: 'types', title: 'סוגי הדמיה שמופיעים בהקשר של הדמיה גרעינית', items: [
        { t: 'Myocardial Perfusion Imaging (MPI) – הדמיית perfusion שריר הלב.', src: ['hemodynamics-tests:p33'] },
        { t: 'multiple-gated acquisition (MUGA) – סריקת החדרים המסונכרנת.', src: ['hemodynamics-tests:p33'] },
        { t: 'Computed Tomography – CT לב.', src: ['hemodynamics-tests:p33'] },
        { t: 'Positron Emission Tomography (PET) – PET לב.', src: ['hemodynamics-tests:p33'] },
        { t: 'Magnetic Resonance Angiography (MRA) – MRA לב.', src: ['hemodynamics-tests:p33'] }
      ] },
      { kind: 'notes', title: 'הערות', items: [
        { t: 'שימי לב: בחומר הקורס CT ו-MRA מופיעים תחת הדמיה גרעינית, ובמקומות אחרים הם מוצגים כשיטות הדמיה נפרדות (Computed Tomography ו-Magnetic Resonance Angiography).', src: ['hemodynamics-tests:p33', 'hemodynamics-tests:p36', 'hemodynamics-tests:p41'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: ['ischemia', 'mi', 'cad'],
      treatments: [],
      medications: ['radioisotopes'],
      tests: ['mpi', 'muga', 'cardiac-ct', 'pet', 'mra', 'ejection-fraction']
    },
    quiz: [
      { q: 'רדיואיזוטופים משחררים אנרגיה בצורת:', options: ['גלי קול', 'שדה מגנטי', 'קרני gamma', 'חום בלבד'], answer: 2, explain: 'רדיואיזוטופים משחררים אנרגיה בצורת קרני gamma, שנקלטת במצלמה מיוחדת מעל גופו של המטופל.', src: ['hemodynamics-tests:p32'] },
      { q: 'איזו מהמטרות הבאות מתאימה להדמיה גרעינית של הלב?', options: ['מדידת תדר הדופק בלבד', 'בדיקת ריכוז אשלגן בדם', 'הערכת שטח המסתמים בלבד', 'זילוף דם בעורקים כליליים'], answer: 3, explain: 'מטרות ההדמיה הגרעינית: זילוף דם בעורקים כליליים, זיהוי מקומות איסכמיה והערכת פעילות החדר השמאלי.', src: ['hemodynamics-tests:p32'] },
      { q: 'איזו מהבדיקות הבאות היא הדמיה גרעינית של שריר הלב?', options: ['TTE', 'Holter', 'MPI', 'Chest X-ray'], answer: 2, explain: 'MPI (Myocardial Perfusion Imaging) היא הדמיית זילוף שריר הלב, והיא סוג של הדמיה גרעינית.', src: ['hemodynamics-tests:p33'] }
    ]
  },
  {
    id: 'mpi',
    nameHe: 'הדמיית perfusion שריר הלב (MPI)',
    nameEn: 'Myocardial perfusion imaging (MPI)',
    aka: ['MPI', 'Myocardial Perfusion Imaging', 'perfusion'],
    category: 'imaging',
    summary: 'הדמיית זילוף שריר הלב (MPI), בדרך כלל בשילוב עם מבחן מאמץ. מעריכה את תפקוד הלב לאחר MI בזמן פעילות גופנית ומספקת מידע על רמת הפגיעה בשריר הלב לאחר MI.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Myocardial Perfusion Imaging (MPI) הוא סוג של הדמיה גרעינית (ראו הדמיה גרעינית), ובדרך כלל מבוצע בשילוב עם מבחן מאמץ.', src: ['hemodynamics-tests:p34', 'hemodynamics-tests:p32', 'hemodynamics-tests:p33'] }
      ] },
      { kind: 'purpose', title: 'מטרה', items: [
        { t: 'להעריך את תפקוד הלב לאחר MI בזמן פעילות גופנית.', src: ['hemodynamics-tests:p34'] },
        { t: 'לקבל מידע על רמת הפגיעה בשריר הלב לאחר MI.', src: ['hemodynamics-tests:p34'] }
      ] },
      { kind: 'findings', title: 'פירוש הממצאים', items: [
        { t: 'פגיעה לאחר MI מופיעה כ-fixed defect.', src: ['hemodynamics-tests:p34'] },
        { t: 'איסכמיה מופיעה כ-reversible defect.', src: ['hemodynamics-tests:p34'] },
        { t: 'ההדמיה כוללת ארבע תמונות סקינטיגרפיה במצבי Stress ו-Rest.', src: ['hemodynamics-tests:p34'] }
      ] },
      { kind: 'procedure', title: 'תיאור הבדיקה', items: [
        { t: 'המטופל שוכב על גבו מתחת למכשיר הגמא (Photon Camera).', src: ['hemodynamics-tests:p34'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: ['ischemia', 'mi', 'cad', 'old-mi'],
      treatments: [],
      medications: ['radioisotopes', 'dobutamine'],
      tests: ['exercise-stress-test', 'radionuclide-imaging', 'pharmacological-stress-test', 'cardiac-ct', 'pet']
    },
    quiz: [
      { q: 'בהדמיית MPI, פגם הפיך (reversible defect) מייצג:', options: ['פגיעה קבועה לאחר MI', 'גידול בשריר הלב', 'איסכמיה', 'מסתם לא תקין'], answer: 2, explain: 'איסכמיה נראית כפגם הפיך (reversible defect), ואילו פגיעה לאחר MI היא פגם קבוע (fixed defect).', src: ['hemodynamics-tests:p34'] },
      { q: 'בדרך כלל, הדמיית MPI מבוצעת בשילוב עם:', options: ['צנתור ימני', 'TEE', 'MRA', 'מבחן מאמץ'], answer: 3, explain: 'הדמיית MPI מבוצעת בדרך כלל בשילוב עם מבחן מאמץ.', src: ['hemodynamics-tests:p34'] }
    ]
  },
  {
    id: 'muga',
    nameHe: 'MUGA (סריקת חדרים מסונכרנת)',
    nameEn: 'MUGA scan (multiple-gated acquisition)',
    aka: ['MUGA', 'multiple-gated acquisition', 'ERNA', 'Equilibrium radionuclide angiocardiography'],
    category: 'imaging',
    summary: 'בדיקה גרעינית (multiple-gated acquisition), שנקראת גם Equilibrium radionuclide angiocardiography (ERNA). מטרתה לבדוק את פעילות החדרים, את תנועת קיר הלב ואת ה-EF (Ejection fraction).',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'multiple-gated acquisition (MUGA) נקראת גם Equilibrium radionuclide angiocardiography (ERNA).', src: ['hemodynamics-tests:p35'] }
      ] },
      { kind: 'purpose', title: 'מטרה', items: [
        { t: 'הבדיקה בודקת פעילות חדרים, תנועת קיר הלב ו-EF (Ejection fraction).', src: ['hemodynamics-tests:p35', 'hemodynamics-tests:p14'] }
      ] },
      { kind: 'procedure', title: 'במהלך הבדיקה', items: [
        { t: 'המטופל חייב לשכב ללא תזוזה.', src: ['hemodynamics-tests:p35'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: [],
      treatments: [],
      medications: ['radioisotopes'],
      tests: ['radionuclide-imaging', 'ejection-fraction', 'tte', 'pet', 'cardiac-ct']
    },
    quiz: [
      { q: 'מטרת בדיקת MUGA:', options: ['זילוף בעורקים כליליים בלבד', 'זיהוי קרישי דם בוושט', 'פעילות חדרים, תנועת קיר הלב ו-EF', 'אבחון מומי לב מולדים'], answer: 2, explain: 'מטרת בדיקת MUGA היא לבדוק את פעילות החדרים, תנועת קיר הלב ו-EF.', src: ['hemodynamics-tests:p35'] },
      { q: 'במהלך בדיקת MUGA, המטופל חייב:', options: ['לצום 6 שעות', 'לשתות קפה', 'לעמוד במשך הבדיקה', 'לשכב ללא תזוזה'], answer: 3, explain: 'במהלך הבדיקה המטופל חייב לשכב ללא תזוזה.', src: ['hemodynamics-tests:p35'] }
    ]
  },
  {
    id: 'cardiac-ct',
    nameHe: 'CT לב',
    nameEn: 'Cardiac CT (computed tomography)',
    aka: ['CT', 'Computed Tomography', 'CT לב'],
    category: 'imaging',
    summary: 'הדמיה אנטומית מדויקת של הלב, כולל מסתמים, עורקים, ורידים ו-pericardium. מאפשרת לראות מומים מולדים, עובי שריר הלב בחדרים וגידולים.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Computed Tomography נותנת תמונה אנטומית מדויקת של הלב.', src: ['hemodynamics-tests:p36'] }
      ] },
      { kind: 'purpose', title: 'מה ניתן לראות', items: [
        { t: 'מסתמים, עורקים, ורידים ו-pericardium.', src: ['hemodynamics-tests:p36'] },
        { t: 'מומים מולדים, עובי שריר הלב בחדרים וגידולים.', src: ['hemodynamics-tests:p36'] }
      ] },
      { kind: 'preparation', title: 'התוויות נגד והכנה', items: [
        { t: 'אסור לנשים הרות ולמטופלים עם אי ספיקת כליות.', src: ['hemodynamics-tests:p36'] },
        { t: 'במטופל עם רגישות לחומר הניגוד (אם קיימת) חייבים הכנה על ידי סטרואידים ואנטיהיסטמינים.', src: ['hemodynamics-tests:p37'] },
        { t: 'לפעמים מוסיפים גם חוסמי בטא.', src: ['hemodynamics-tests:p37'] }
      ] },
      { kind: 'procedure', title: 'הדרכה במהלך הזרקת חומר ניגוד', items: [
        { t: 'במהלך הזרקת חומר הניגוד יש להדריך את המטופל על תחושת טעם, גל חום, בחילות וירידה בדופק.', src: ['hemodynamics-tests:p37'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: ['renal-failure', 'congenital-heart-defects'],
      treatments: [],
      medications: ['iodinated-contrast', 'corticosteroids', 'antihistamines', 'beta-blockers', 'radioisotopes'],
      tests: ['tte', 'pet', 'mpi', 'mra', 'muga', 'radionuclide-imaging']
    },
    quiz: [
      { q: 'איך מכינים מטופל עם רגישות לחומר ניגוד לפני CT לב?', options: ['נוגדי קרישה', 'חוסמי תעלות סידן', 'סטרואידים ואנטיהיסטמינים', 'ניטרטים'], answer: 2, explain: 'מטופל עם רגישות לחומר הניגוד מקבל הכנה על ידי סטרואידים ואנטיהיסטמינים.', src: ['hemodynamics-tests:p37'] },
      { q: 'בזמן הזרקת חומר הניגוד ב-CT לב, המטופל עלול להרגיש:', options: ['כאב חד בחזה בלבד', 'גל חום, בחילות וירידה בדופק', 'ירידה בסטורציה בלבד', 'שיעול עם דם'], answer: 1, explain: 'בזמן הזרקת חומר הניגוד עלולים להופיע גל חום, בחילות וירידה בדופק.', src: ['hemodynamics-tests:p37'] },
      { q: 'מה ניתן לראות ב-CT לב?', options: ['זרימת דם בזמן אמת', 'מטבוליזם של גלוקוז', 'פעילות חשמלית של הלב', 'עובי שריר הלב בחדרים'], answer: 3, explain: 'ב-CT לב רואים מסתמים, עורקים, ורידים ו-pericardium, מומים מולדים, עובי שריר הלב בחדרים וגידולים.', src: ['hemodynamics-tests:p36'] }
    ]
  },
  {
    id: 'pet',
    nameHe: 'PET לב',
    nameEn: 'Positron emission tomography (PET)',
    aka: ['PET', 'Positron Emission Tomography'],
    category: 'imaging',
    summary: 'בדיקה שמעריכה את חומרת מחלת הכלילים (CAD) לפי זילוף הדם לשריר הלב. מעריכה גם את תפקוד החדר השמאלי ואת היקף הנזק שנגרם על ידי MI.',
    sections: [
      { kind: 'purpose', title: 'מטרות', items: [
        { t: 'הערכת חומרת מחלה כלילית (CAD) לפי זילוף הדם לשריר הלב.', src: ['hemodynamics-tests:p38'] },
        { t: 'הערכת תפקוד חדר שמאלי.', src: ['hemodynamics-tests:p38'] },
        { t: 'הערכת היקף הנזק שנגרם על ידי MI.', src: ['hemodynamics-tests:p38'] }
      ] },
      { kind: 'preparation', title: 'לפני הבדיקה', items: [
        { t: 'לוודא שאין למטופל קלאוסטרופוביה.', src: ['hemodynamics-tests:p39'] },
        { t: 'לוודא שהמטופל קיבל תרופות הרגעה.', src: ['hemodynamics-tests:p39'] },
        { t: 'לוודא שגובה ההקרנה בבדיקה נמצא בגבולות המאושרות.', src: ['hemodynamics-tests:p39'] }
      ] },
      { kind: 'nursing-before', title: 'הדרכה לפני הבדיקה', items: [
        { t: 'להימנע מקפאין ועישון 4 שעות לפני הבדיקה.', src: ['hemodynamics-tests:p40'] },
        { t: 'ממתינים שעה לאחר הזרקת האיזוטופים.', src: ['hemodynamics-tests:p40'] },
        { t: 'מחברים את המטופל למוניטור.', src: ['hemodynamics-tests:p40'] },
        { t: 'הבדיקה נמשכת 90 דקות, ובזמן זה המטופל צריך לשכב ללא תזוזה.', src: ['hemodynamics-tests:p40'] }
      ] },
      { kind: 'procedure', title: 'תיאור הבדיקה', items: [
        { t: 'מזלפים שתי תמיסות: האחת – איזוטופים, לבדיקת זילוף שריר הלב; והשנייה – גלוקוז, לבדיקת התפקוד המטבולי של הלב.', src: ['hemodynamics-tests:p39'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: ['cad', 'mi', 'ischemia', 'smoking'],
      treatments: [],
      medications: ['radioisotopes', 'sedatives'],
      tests: ['mpi', 'radionuclide-imaging', 'muga', 'ejection-fraction', 'cardiac-monitor', 'cardiac-ct']
    },
    quiz: [
      { q: 'בבדיקת PET לב מזליפים כמה תמיסות?', options: ['אחת', 'שלוש', 'שתיים', 'ארבע'], answer: 2, explain: 'בבדיקת PET לב מזליפים שתי תמיסות: איזוטופים לבדיקת זילוף, וגלוקוז לבדיקת תפקוד מטבולי.', src: ['hemodynamics-tests:p39'] },
      { q: 'לאחר הזרקת האיזוטופים ב-PET לב, כמה זמן ממתינים לפני הבדיקה?', options: ['שעה אחת', '30 דקות', '10 דקות', 'שעתיים'], answer: 0, explain: 'לאחר הזרקת האיזוטופים ממתינים שעה לפני הבדיקה.', src: ['hemodynamics-tests:p40'] },
      { q: 'ממה יש להימנע 4 שעות לפני PET לב?', options: ['הליכה על הליכון', 'שתיית מים', 'צום 6 שעות', 'קפאין ועישון'], answer: 3, explain: 'יש להימנע מקפאין ועישון 4 שעות לפני הבדיקה.', src: ['hemodynamics-tests:p40'] }
    ]
  },
  {
    id: 'mra',
    nameHe: 'MRA לב',
    nameEn: 'Magnetic resonance angiography (MRA)',
    aka: ['MRA', 'Magnetic Resonance Angiography'],
    category: 'imaging',
    summary: 'הדמיית תהודה מגנטית (MRA) להערכת האנטומיה והפיזיולוגיה של הלב. מאבחנת מחלות של אבי העורקים (aorta), מחלות של שריר הלב ושל הפריקרדיום (pericardium), ומומי לב מולדים.',
    sections: [
      { kind: 'purpose', title: 'מה מאבחנים', items: [
        { t: 'הערכת אנטומיה ופיזיולוגיה של הלב.', src: ['hemodynamics-tests:p41'] },
        { t: 'אבחון מחלות של אבי העורקים (aorta), מחלות של שריר הלב ומחלות של הפריקרדיום (pericardium).', src: ['hemodynamics-tests:p41'] },
        { t: 'אבחון מומי לב מולדים.', src: ['hemodynamics-tests:p41'] }
      ] },
      { kind: 'preparation', title: 'הכנה ובטיחות', items: [
        { t: 'לבדוק שאין למטופל חלקים או מכשירים מושתלים שעשויים מברזל.', src: ['hemodynamics-tests:p41'] },
        { t: 'על המטופל להוריד טבעות ושעון, וכן פלסטרים עם שכבת אלומיניום (מדבקות עם תרופות).', src: ['hemodynamics-tests:p41'] }
      ] },
      { kind: 'findings', title: 'מבנים שמזוהים ב-MRA של בית החזה והלב', items: [
        { t: 'בהדמיית MRA של בית החזה והלב מופיעים: Carotid arteries, Vertebral arteries, Subclavian artery, Aberrant subclavian artery ו-Descending thoracic aorta.', src: ['hemodynamics-tests:p41'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: ['congenital-heart-defects', 'pericarditis'],
      treatments: [],
      medications: ['radioisotopes'],
      tests: ['cardiac-ct', 'radionuclide-imaging', 'tte']
    },
    quiz: [
      { q: 'לפני בדיקת MRA לב, מה נדרש לבדוק?', options: ['שהמטופל צם 6 שעות', 'שיש למטופל צינור בוושט', 'שהמטופל מקבל הכנה בסטרואידים', 'שאין למטופל חלקים או מכשירים מושתלים שעשויים מברזל'], answer: 3, explain: 'לפני MRA לב יש לבדוק שאין למטופל חלקים או מכשירים מושתלים שעשויים מברזל.', src: ['hemodynamics-tests:p41'] },
      { q: 'מה המטופל צריך להוריד לפני בדיקת MRA?', options: ['צום של 6 שעות', 'שיניים תותבות', 'טבעות ושעון', 'מסכת חמצן'], answer: 2, explain: 'לפני בדיקת MRA המטופל מוריד טבעות ושעון, וכן פלסטרים עם שכבת אלומיניום.', src: ['hemodynamics-tests:p41'] }
    ]
  },
  {
    id: 'cardiac-catheterization',
    nameHe: 'צנתור לב',
    nameEn: 'Cardiac catheterization',
    aka: ['Cardiac Catheterization', 'צנתור', 'Cath'],
    category: 'invasive',
    summary: 'צנתור לב הוא פעולה פולשנית: תחת פלואורוסקופיה מכניסים צנתר ומתקדמים איתו לאורך כלי הדם, תוך הזרקת חומרי ניגוד. בודקים לחצים ורמות חמצון בעליות ובחדרי הלב, ומאבחנים את רוב מחלות הלב והמומים.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'פעולה פולשנית: תחת פלואורוסקופיה מכניסים צנתר ומתקדמים איתו לאורך כלי הדם, תוך הזרקת חומרי ניגוד.', src: ['hemodynamics-tests:p42'] },
        { t: 'בודקים לחצים ורמות חמצון בעליות ובחדרי הלב.', src: ['hemodynamics-tests:p42'] }
      ] },
      { kind: 'purpose', title: 'מטרות', items: [
        { t: 'אבחון רוב מחלות הלב והמומים.', src: ['hemodynamics-tests:p43'] },
        { t: 'הצנתור הוא חלק מאבחון יתר לחץ דם ומחלות מסתמים.', src: ['hemodynamics-tests:p43'] },
        { t: 'הערכת קוטר העורקים הכליליים ומידת טרשת העורקים.', src: ['hemodynamics-tests:p43'] },
        { t: 'החלטה על אפשרות פתיחת הסתימות (revascularization).', src: ['hemodynamics-tests:p43'] },
        { t: 'טיפול דרך הצנתר: PTCA / PCI – השתלת סטנט תוך כדי הצנתור.', src: ['cad6-coronary:p48', 'cad6-coronary:p49'] }
      ] },
      { kind: 'procedure', title: 'תהליך הבדיקה', items: [
        { t: 'אתרי ההכנסה: דרך המפשעה (Traditional catheter insertion site) או דרך הזרוע (Catheter insertion site).', src: ['hemodynamics-tests:p43', 'hemodynamics-tests:p44'] },
        { t: 'נתיב הכנסה חלופי (Alternate entry point for catheter) נמצא ליד האאורטה.', src: ['hemodynamics-tests:p43', 'hemodynamics-tests:p44'] },
        { t: 'מזלפים תרופות דרך מספר VL.', src: ['hemodynamics-tests:p44'] },
        { t: 'מעקב אחר סימנים חיוניים (ס.ח.), חיבור למוניטור ועגלת החייאה.', src: ['hemodynamics-tests:p44'] },
        { t: 'בצנתור ימני הצנתר נכנס לעלייה הימנית, משם לחדר הימני, לעורק הריאתי ולעורקיקים הריאתיים.', src: ['hemodynamics-tests:p48'] }
      ] },
      { kind: 'nursing-before', title: 'טיפול סיעודי לפני', items: [
        { t: 'אשפוז של 12-24 שעות לפני הפעולה.', src: ['hemodynamics-tests:p45'] },
        { t: 'הדרכה על הפעולה וזיהוי רמת החרדה של המטופל.', src: ['hemodynamics-tests:p45'] },
        { t: 'רגישות ליוד: הכנה על ידי סטרואידים ואנטיהיסטמינים.', src: ['hemodynamics-tests:p45'] },
        { t: 'מתן נוזלים וביצוע אק"ג.', src: ['hemodynamics-tests:p45'] },
        { t: 'בדיקות דם: תפקודי כליות (BUN + Creatinine), תפקודי קרישה (PTT, PT, INR), מספר טסיות, HB, HCT ורמות אלקטרוליטים.', src: ['hemodynamics-tests:p45'] },
        { t: 'הדרכה 8-12 שעות לפני הבדיקה: משך הבדיקה פחות משעתיים, והמטופל שוכב על אלונקה ומקבל טשטוש קל ותרופה להרגעה.', src: ['hemodynamics-tests:p51'] },
        { t: 'אם המטופל מרגיש דפיקות לב – ללמד אותו לקחת נשימה עמוקה או להשתעל.', src: ['hemodynamics-tests:p51'] },
        { t: 'חומר הניגוד גורם לגל חום בכל הגוף, וגם יכול לגרום לעליית דופק, אך רק לדקה או שתיים.', src: ['hemodynamics-tests:p51'] },
        { t: 'בבדיקה אלקטיבית יש להגיע עם מלווה.', src: ['hemodynamics-tests:p51'] }
      ] },
      { kind: 'nursing-after', title: 'טיפול סיעודי ומעקב אחרי', items: [
        { t: 'שוכבים במיטה 2-6 שעות; ניתן לקצר את השכיבה ל-2-3 שעות באמצעות יד או סוגרים ומדבקות מיוחדות, עד שעוברת השפעת תרופות ההרגעה. המטופל יכול להסתובב במיטה.', src: ['hemodynamics-tests:p46', 'hemodynamics-tests:p53'] },
        { t: 'סגירת מקום ההחדרה: חבישת לחץ (ל-24 שעות) בשילוב לחץ ידני של 4-15 דקות.', src: ['hemodynamics-tests:p46'] },
        { t: 'קיימות גם צורות סגירה אחרות: תפרים ופקקים. כיום שכיח יותר להיכנס דרך עורק רדיאלי.', src: ['hemodynamics-tests:p46'] },
        { t: 'הערכת מקום הכנסת הצנתר לדימום ולהמטומה.', src: ['hemodynamics-tests:p52'] },
        { t: 'בדיקת דפקים פריפריים, חום, צבע ומילוי קפילרי בגפיים שדרכן הוכנס הצנתר.', src: ['hemodynamics-tests:p52'] },
        { t: 'בדיקת דופק: בשעה הראשונה כל 15 דקות, בשעה השנייה כל 30 דקות, ואחר כך כל שעה במשך 4 שעות נוספות.', src: ['hemodynamics-tests:p52'] },
        { t: 'לשאול את המטופל אם יש נימול, כאב או חוסר תחושה בגפה שדרכה נעשה הצנתור.', src: ['hemodynamics-tests:p52'] },
        { t: 'חיבור למוניטור.', src: ['hemodynamics-tests:p53'] },
        { t: 'תגובה וזו-וגלית: Hypotension, Bradycardia ובחילות.', src: ['hemodynamics-tests:p53'] },
        { t: 'במקרה של כאב – נוגדי כאב.', src: ['hemodynamics-tests:p53'] },
        { t: 'לא לשכב על הגפה, לא להרים כבדות ולא למתוח אותה; רצוי גם לא להתכופף ב-24-48 השעות הראשונות.', src: ['hemodynamics-tests:p53'] },
        { t: 'להודיע מיד על כאב או אי נוחות בחזה, ועל דימום במקום הכנסת הצנתר.', src: ['hemodynamics-tests:p54'] },
        { t: 'מעקב אחר בדיקות דם לתפקודי כליות, מתן נוזלים ומאזן נוזלים מדויק.', src: ['hemodynamics-tests:p54'] },
        { t: 'לעזור למטופל לקום מהמיטה (בהשגחה), ולשים לב לדימום, סחרחורת וירידה בלחץ הדם התנוחתי.', src: ['hemodynamics-tests:p54'] },
        { t: 'במשך 48 שעות: לא הולכים לסאונה ולא עושים אמבטיות, רק מקלחת.', src: ['hemodynamics-tests:p55'] },
        { t: 'לחזור לעבודה רק באישור רופא.', src: ['hemodynamics-tests:p55'] },
        { t: 'אם יש דימום – ללחוץ על המקום ולהזמין אמבולנס.', src: ['hemodynamics-tests:p55'] },
        { t: 'ליצור קשר עם רופא בעליית חום, בצקת, סימנים כחולים חדשים או כאב במקום הכנסת הצנתר.', src: ['hemodynamics-tests:p55'] }
      ] },
      { kind: 'complications', title: 'סיבוכים', items: [
        { t: 'סיבוכים כלליים: דימום עורקי או קרע בעורקים; Thromboembolism; Cardiac Tamponada; בצקת ריאות; הפרעות קצב לב; המטומה במקום הכנסת הצנתר; תגובה לחומר הניגוד.', src: ['hemodynamics-tests:p47'] },
        { t: 'בצנתור שמאלי: Stroke ו-MI.', src: ['hemodynamics-tests:p47'] },
        { t: 'בצנתור ימני: PE וגירוי ואגלי.', src: ['hemodynamics-tests:p47'] },
        { t: 'בצנתור ימני: הפרעות קצב, כיווץ ורידים, זיהום במקום הכנסת הקטטר, התנקבות שריר הלב; ונדיר – דום לב.', src: ['hemodynamics-tests:p48'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: חשוב להשוות את התוצאות שהתקבלו בין שתי הגפיים.', src: ['hemodynamics-tests:p52'] },
      { t: 'לזכור: להיות מחובר למוניטור 24-48 שעות.', src: ['hemodynamics-tests:p53'] }
    ],
    related: {
      conditions: ['cad', 'valvular-disease', 'hypertension', 'stroke', 'pulmonary-edema', 'cardiac-tamponade', 'pulmonary-embolism', 'dysrhythmia', 'bleeding-hematoma', 'bradycardia', 'mi', 'anterior-mi', 'ischemia', 'chest-pain', 'atherosclerosis', 'vasovagal-reaction', 'congenital-heart-defects'],
      treatments: ['revascularization', 'pci', 'cabg', 'nursing-before-catheterization', 'nursing-after-catheterization', 'thrombolysis'],
      medications: ['iodinated-contrast', 'corticosteroids', 'antihistamines', 'heparin', 'gp-iib-iiia-inhibitors', 'sedatives', 'analgesics'],
      tests: ['left-heart-catheterization', 'right-heart-catheterization', 'fluoroscopy', 'ecg', 'renal-function', 'laboratory-tests', 'inr', 'cardiac-monitor', 'exercise-stress-test', 'chest-xray', 'tte', 'eps']
    },
    quiz: [
      { q: 'צנתור לב הוא פעולה מסוג:', options: ['בדיקה לא פולשנית בלבד', 'טיפול תרופתי בלבד', 'פעולה פולשנית שבה מכניסים צנתר לאורך כלי הדם', 'בדיקת דם לביומרקרים'], answer: 2, explain: 'צנתור לב הוא פעולה פולשנית: מכניסים צנתר ומתקדמים איתו לאורך כלי הדם, תוך הזרקת חומרי ניגוד.', src: ['hemodynamics-tests:p42'] },
      { q: 'למטופל עם רגישות ליוד לפני צנתור ניתנות:', options: ['נוגדי קרישה', 'חוסמי בטא בלבד', 'נוגדי כאב', 'סטרואידים ואנטיהיסטמינים'], answer: 3, explain: 'מטופל עם רגישות ליוד מקבל הכנה על ידי סטרואידים ואנטיהיסטמינים.', src: ['hemodynamics-tests:p45'] },
      { q: 'כמה שעות שוכבים במיטה לאחר צנתור לב?', options: ['30 דקות', '2-6 שעות', '48 שעות', '12-24 שעות'], answer: 1, explain: 'לאחר צנתור שוכבים במיטה 2–6 שעות.', src: ['hemodynamics-tests:p46'] },
      { q: 'לאחר צנתור, בבדיקת הגפיים שדרכן הוכנס הצנתר, מה חשוב לעשות?', options: ['להרים משקולות כבדות', 'לא לבדוק דפקים', 'להשוות את התוצאות בין שתי הגפיים', 'לשכב על הגפה שדרכה הוכנס הצנתר'], answer: 2, explain: 'חשוב להשוות את התוצאות שמתקבלות בין שתי הגפיים.', src: ['hemodynamics-tests:p52'] }
    ]
  },
  {
    id: 'left-heart-catheterization',
    nameHe: 'צנתור שמאלי',
    nameEn: 'Left heart catheterization',
    aka: ['Lt. Cardiac Catheterization', 'צנתור שמאלי'],
    category: 'invasive',
    summary: 'צנתור של הלב השמאלי: הצנתר מוכנס דרך עורק פמורלי או רדיאלי, ואז דרך האאורטה ללב השמאלי. מאפשר להעריך את האאורטה וכלי הדם היוצאים ממנה, תפקוד החדר השמאלי והמסתמים המיטרלי והאאורטלי.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'הצנתר מוכנס דרך עורק פמורלי או רדיאלי, ואחר כך דרך האאורטה ללב השמאלי.', src: ['hemodynamics-tests:p50'] },
        { t: 'בזמן הצנתור מזריקים חומר ניגוד לעורקים או לחדרי הלב, ומאפשר לראות את חומרת טרשת העורקים ואת מבנה ותפקוד הלב.', src: ['hemodynamics-tests:p50'] }
      ] },
      { kind: 'purpose', title: 'מטרות', items: [
        { t: 'אבחון: הערכת מצב האאורטה וכלי הדם היוצאים ממנה, ותפקוד החדר השמאלי.', src: ['hemodynamics-tests:p49'] },
        { t: 'אבחון: הערכת המסתם המיטרלי והאאורטלי.', src: ['hemodynamics-tests:p49'] },
        { t: 'טיפול (ללא פירוט נוסף).', src: ['hemodynamics-tests:p49'] }
      ] },
      { kind: 'procedure', title: 'אתרי הכנסה', items: [
        { t: 'הכנסה דרך המפשעה (Traditional catheter insertion site) או דרך הזרוע (Catheter insertion site).', src: ['hemodynamics-tests:p49', 'hemodynamics-tests:p50'] },
        { t: 'נתיב הכנסה חלופי (Alternate entry point for catheter) נמצא מעל האאורטה.', src: ['hemodynamics-tests:p49', 'hemodynamics-tests:p50'] }
      ] },
      { kind: 'complications', title: 'סיבוכים', items: [
        { t: 'בצנתור שמאלי: Stroke ו-MI.', src: ['hemodynamics-tests:p47'] },
        { t: 'סיבוכים כלליים של הצנתור: דימום עורקי או קרע בעורקים; Thromboembolism; Cardiac Tamponada; בצקת ריאות; הפרעות קצב לב; המטומה במקום ההכנסה; תגובה לחומר ניגוד.', src: ['hemodynamics-tests:p47'] }
      ] }
    ],
    teacherNotes: [],
    related: {
      conditions: ['cad', 'valvular-disease', 'stroke', 'mi', 'cardiac-tamponade', 'pulmonary-edema', 'bleeding-hematoma', 'dysrhythmia'],
      treatments: ['pci', 'cabg', 'revascularization', 'nursing-before-catheterization', 'nursing-after-catheterization'],
      medications: ['iodinated-contrast', 'corticosteroids', 'antihistamines'],
      tests: ['cardiac-catheterization', 'right-heart-catheterization', 'ejection-fraction', 'fluoroscopy', 'ecg', 'normal-chamber-pressures', 'hemodynamic-monitoring']
    },
    quiz: [
      { q: 'צנתור שמאלי מוכנס דרך:', options: ['ורידי הצוואר ואז לעורק הריאה', 'עורק פמורלי או רדיאלי, ואז דרך האאורטה ללב השמאלי', 'עורק הריאה בלבד', 'הוושט'], answer: 1, explain: 'צנתור שמאלי מוכנס דרך עורק פמורלי או רדיאלי, ואז דרך האאורטה ללב השמאלי.', src: ['hemodynamics-tests:p50'] },
      { q: 'איזה סיבוך שייך לצנתור שמאלי?', options: ['PE וגירוי ואגלי', 'כיווץ ורידים', 'התנקבות שריר הלב', 'Stroke ו-MI'], answer: 3, explain: 'הסיבוכים הייחודיים לצנתור שמאלי הם Stroke ו-MI. PE וגירוי ואגלי שייכים לצנתור ימני.', src: ['hemodynamics-tests:p47'] },
      { q: 'בצנתור שמאלי נבדקים:', options: ['ספירת טסיות בלבד', 'תפקוד חדר שמאלי, מסתם מיטרלי ואאורטלי', 'עורקיקים ראייתיים', 'העלייה הימנית בלבד'], answer: 1, explain: 'בצנתור שמאלי נבדקים תפקוד החדר השמאלי, המסתם המיטרלי והאאורטלי, והאאורטה וכלי הדם היוצאים ממנה.', src: ['hemodynamics-tests:p49'] }
    ]
  }
);
