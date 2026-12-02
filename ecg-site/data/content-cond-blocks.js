window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'av-block',
    nameHe: 'חסם AV – הפרעות הולכה ב-AV Node',
    nameEn: 'AV block',
    aka: ['AV block', 'AV Block', 'הפרעת הולכה ב-AV'],
    category: 'blocks',
    summary: 'חסם AV הוא הפרעת הולכה שבה הגירוי החשמלי מהעליות דרך ה-AV Node מופחת או מופסק (חסום). יש שלושה סוגים: דרגה ראשונה, דרגה שנייה (Type I ו-Type II) ודרגה שלישית.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'הפרעת הולכה שבה הולכת הגירוי החשמלי מהעליות דרך ה-A.V Node מופחתת או מופסקת (חסומה).', src: ['ecg4-pacemakers-blocks:p3'] }
      ] },
      { kind: 'causes', title: 'גורמים לדוגמה', items: [
        { t: 'תרופות – digitalis, חוסמי תעלות סידן, חוסמי ביתא', src: ['ecg4-pacemakers-blocks:p3'] },
        { t: 'איסכמיה או אוטם של שריר הלב', src: ['ecg4-pacemakers-blocks:p3'] },
        { t: 'מחלת מסתמים', src: ['ecg4-pacemakers-blocks:p3'] },
        { t: 'מיוקרדיטיס (Myocarditis)', src: ['ecg4-pacemakers-blocks:p3'] }
      ] },
      { kind: 'types', title: 'סוגי החסם', items: [
        { t: '**AV-Block I** – PR ארוך', src: ['ecg4-pacemakers-blocks:p4', 'ecg4-pacemakers-blocks:p12'] },
        { t: '**AV-Block II, Mobitz 1 (Wenckebach)** – PR מתארך עד נשירה', src: ['ecg4-pacemakers-blocks:p4', 'ecg4-pacemakers-blocks:p12'] },
        { t: '**AV-Block II, Mobitz 2** – PR קבוע, נשירה פתאומית', src: ['ecg4-pacemakers-blocks:p4', 'ecg4-pacemakers-blocks:p12'] },
        { t: '**AV-Block III (Complete AV Block)** – P לא גורם ל-QRS', src: ['ecg4-pacemakers-blocks:p4', 'ecg4-pacemakers-blocks:p12'] },
        { t: 'בסיכום הפרעות הקצב מופיעים תחת AV-Node: SVT/AVNRT, AV-Block I, II (Mobitz 1, 2) ו-III (complete).', src: ['ecg5-electrolytes:p8'] }
      ] },
      { kind: 'notes', title: 'הערות', items: [
        { t: 'שימי לב: בחומר הקורס מופיעים שני תיאורים שונים ל-AV-Block II: "QRS ללא P קיים" ו"קיים P ללא QRS". בהמשך מתואר P שאחריו אין QRS (נשירה).', src: ['ecg4-pacemakers-blocks:p4', 'ecg4-pacemakers-blocks:p12', 'ecg4-pacemakers-blocks:p7'] }
      ] }
    ],
    related: {
      conditions: ['avb1', 'avb2-mobitz1', 'avb2-mobitz2', 'avb3', 'ischemia', 'mi', 'valvular-disease', 'anterior-mi', 'bradycardia', 'dysrhythmia', 'inferior-mi', 'lbbb', 'rbbb', 'sinus-brady'],
      treatments: ['permanent-pacemaker', 'av-sequential-pacing', 'temporary-pacemaker', 'transcutaneous-pacing'],
      medications: ['digoxin', 'beta-blockers', 'calcium-channel-blockers'],
      tests: ['ecg', 'cardiac-monitor']
    },
    quiz: [
      { q: 'מה מתרחש בהפרעת הולכה ב-AV?', options: ['קצב הלב מואץ מעל 100 פעימות לדקה', 'הגירוי החשמלי מתחיל בחדרים ולא בצומת הסינוס', 'חסימה בענפי צרור ההולכה בלבד', 'הולכת הגירוי מהעליות דרך ה-AV Node מופחתת או מופסקת'], answer: 3, explain: 'הפרעת הולכה ב-AV (AV Block) היא מצב שבו הולכת הגירוי מהעליות דרך ה-A.V Node מופחתת או מופסקת.', src: ['ecg4-pacemakers-blocks:p3'] },
      { q: 'איזה גורם הוא דוגמה לגרימת חסם AV?', options: ['Digitalis', 'Atropine', 'Vasopressin', 'Epinephrine'], answer: 0, explain: 'גורמים לדוגמה לחסם AV: digitalis, חוסמי תעלות סידן, חוסמי בטא, איסכמיה או אוטם, מחלת מסתמים ומיוקרדיטיס.', src: ['ecg4-pacemakers-blocks:p3'] }
    ],
  },
  {
    id: 'avb1',
    nameHe: 'חסם AV דרגה ראשונה',
    nameEn: 'First-degree AV block (AV Block I)',
    aka: ['AV Block I', '1st Degree AV Block', 'PR מאורך'],
    category: 'blocks',
    ecg: { gen: 'avb1', variants: [], real: [] },
    summary: 'כל גירוי מהעליות עובר לחדרים, אך ההולכה איטית: מרווח PR מאורך (מעל 0.20 שניות) וכל P מלווה QRS.',
    criteria: {
      p: 'בא לפני כל QRS ומבנהו תקין',
      pr: 'מעל 0.20 שניות (מאורך)',
      qrs: 'מבנה ומשך בד"כ תקין',
      other: 'יחס QRS:P 1:1'
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p5'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'הפרעת הולכה שבה כל גירוי חשמלי שנוצר בעליה עובר דרך ה-A.V Node אל החדרים, אך בקצב איטי מהתקין.', src: ['ecg4-pacemakers-blocks:p5'] }
      ] },
      { kind: 'ecg', title: 'אק"ג', items: [
        { t: 'גל P בא לפני כל QRS ומבנהו תקין', src: ['ecg4-pacemakers-blocks:p5'] },
        { t: 'מרווח PR מעל 0.20 שניות, הנמדד מתחילת P עד QRS.', src: ['ecg4-pacemakers-blocks:p5'] },
        { t: 'יחס QRS:P 1:1', src: ['ecg4-pacemakers-blocks:p5'] }
      ] },
      { kind: 'notes', title: 'הערות', items: [
        { t: 'שימי לב: בחומר הקורס מופיעים שני ערכים למרווח PR: מעל 0.20 שניות, וטווח של 0.12 – 0.2.', src: ['ecg4-pacemakers-blocks:p5', 'ecg5-electrolytes:p17'] }
      ] }
    ],
    related: {
      conditions: ['av-block', 'avb2-mobitz1', 'avb2-mobitz2', 'avb3'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מה מאפיין חסם AV דרגה ראשונה (AV Block I)?', options: ['PR מתארך עד נשירת QRS', 'אין קשר בין P ל-QRS', 'מרווח PR מעל 0.20 שניות, וכל P מלווה QRS', 'QRS רחב ולא תקין בכל הפעימות'], answer: 2, explain: 'ב-AV Block I מרווח PR מעל 0.20 שניות, וכל P מלווה QRS.', src: ['ecg4-pacemakers-blocks:p5'] },
      { q: 'מה יחס QRS:P ב-AV Block I?', options: ['1:1', '2:1', '3:2', 'אין QRS כלל'], answer: 0, explain: 'ב-1st Degree AV Block יחס QRS:P הוא 1:1.', src: ['ecg4-pacemakers-blocks:p5'] }
    ],
  },
  {
    id: 'avb2-mobitz1',
    nameHe: 'חסם AV דרגה שנייה סוג 1 (Mobitz 1 / Wenckebach)',
    nameEn: 'Second-degree AV block, Mobitz type I (Wenckebach)',
    aka: ['Mobitz 1', 'Mobitz I', 'Wenckebach', 'Wenkenbach'],
    category: 'blocks',
    ecg: { gen: 'avb2-mobitz1', variants: [], real: [] },
    summary: 'ה-PR מתארך מפעימה לפעימה, עד שגירוי אחד אינו מועבר לחדרים ואחריו אין QRS (נשירה).',
    criteria: {
      p: 'מופיע לפני כל QRS ולבד',
      pr: 'מתארך בכל פעימה עד שיופיע P שאחריו אין QRS',
      qrs: 'מבנה ומשך בד"כ תקין',
      other: 'יחס P:QRS 3:2, 4:3, 5:4 וכו\''
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p7'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'הפרעת הולכה שבה כל גירוי חשמלי שנוצר בעליה עובר דרך ה-A.V Node אל החדר, חוץ מגירוי אחד.', src: ['ecg4-pacemakers-blocks:p6'] },
        { t: 'נקראת גם חסימה מסוג **Mobitz 1** או **Wenckebach**.', src: ['ecg4-pacemakers-blocks:p6'] }
      ] },
      { kind: 'mechanism', title: 'מנגנון', items: [
        { t: 'משך מעבר ההולכה מהעלייה לחדר (מקטע PR) גדל בין פעימה לפעימה, עד לחסימה מוחלטת (היעדר QRS).', src: ['ecg4-pacemakers-blocks:p6'] }
      ] },
      { kind: 'ecg', title: 'אק"ג', items: [
        { t: 'ה-PR מתארך בהדרגה מפעימה לפעימה.', src: ['ecg4-pacemakers-blocks:p6', 'ecg4-pacemakers-blocks:p7'] },
        { t: 'נשירה: גל P שאחריו אין QRS.', src: ['ecg4-pacemakers-blocks:p6', 'ecg4-pacemakers-blocks:p7'] }
      ] },
      { kind: 'causes', title: 'קשר לאוטם', items: [
        { t: 'אוטם בעורק Right Coronary Artery (MI ימני, תחתון): הפרעות קצב אופייניות – AV-block II (סוגו אינו מוגדר).', src: ['cad6-coronary:p27'] }
      ] }
    ],
    related: {
      conditions: ['av-block', 'avb1', 'avb2-mobitz2', 'avb3'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מה קורה למרווח PR ב-Mobitz 1 (Wenckebach)?', options: ['PR קבוע בכל הפעימות', 'PR מתקצר בכל פעימה', 'אין גל P בכלל', 'PR מתארך בכל פעימה עד נשירת QRS'], answer: 3, explain: 'ב-Mobitz 1 ה-PR מתארך בכל פעימה, עד שמגיע P שאחריו אין QRS.', src: ['ecg4-pacemakers-blocks:p6', 'ecg4-pacemakers-blocks:p7'] },
      { q: 'מה יחס P:QRS ב-Mobitz 1?', options: ['3:1', "3:2, 4:3, 5:4 וכו'", '1:1', '2:1'], answer: 1, explain: "ב-Mobitz 1 יחס P:QRS הוא 3:2, 4:3, 5:4 וכו'.", src: ['ecg4-pacemakers-blocks:p7'] }
    ],
  },
  {
    id: 'avb2-mobitz2',
    nameHe: 'חסם AV דרגה שנייה סוג 2 (Mobitz 2)',
    nameEn: 'Second-degree AV block, Mobitz type II',
    aka: ['Mobitz 2', 'Mobitz II', 'AV Block II type 2'],
    category: 'blocks',
    ecg: { gen: 'avb2-mobitz2', variants: ['2:1', '3:1', '4:1'], real: [] },
    summary: 'חסימה פתאומית של הולכה חשמלית: ה-PR של הפעימות המועברות קבוע, ומדי פעם P אינו מלווה ב-QRS.',
    criteria: {
      p: 'מופיע לפני כל QRS או לבד',
      pr: 'קבוע בקרב P שאחריו מופיע QRS',
      qrs: 'מבנה ומשך בד"כ תקין',
      other: 'יחס P:QRS 2:1, 3:1, 4:1, 5:1 וכו\''
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p9'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'הפרעת הולכה המאופיינת בחסימה **פתאומית** של הולכה חשמלית.', src: ['ecg4-pacemakers-blocks:p8'] },
        { t: 'ה-PR של הגירויים המועברים קבוע (בשונה מ-Mobitz type I).', src: ['ecg4-pacemakers-blocks:p8'] },
        { t: 'מדי מספר פעימות ההולכה נחסמת, ולכן לא מתקבל QRS לאחר גל ה-P.', src: ['ecg4-pacemakers-blocks:p8'] }
      ] },
      { kind: 'ecg', title: 'אק"ג', items: [
        { t: 'נשירה: גל P בודד ללא QRS לאחריו', src: ['ecg4-pacemakers-blocks:p8'] },
        { t: 'PR קבוע בין הפעימות המועברות', src: ['ecg4-pacemakers-blocks:p8', 'ecg4-pacemakers-blocks:p9'] }
      ] },
      { kind: 'causes', title: 'קשר לאוטם', items: [
        { t: 'אוטם בעורק Right Coronary Artery (MI ימני, תחתון): הפרעות קצב אופייניות – AV-block II (סוגו אינו מוגדר).', src: ['cad6-coronary:p27'] }
      ] },
      { kind: 'treatment', title: 'טיפול', items: [
        { t: 'הפרעת הולכה מסכנת חיים – מחייבת השתלת קוצב', src: ['ecg4-pacemakers-blocks:p8'] }
      ] }
    ],
    related: {
      conditions: ['av-block', 'avb2-mobitz1', 'avb3', 'avb1'],
      treatments: ['permanent-pacemaker'],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מה מאפיין את Mobitz 2?', options: ['PR מתארך בכל פעימה עד נשירה', 'כל P מלווה QRS ו-PR ארוך', 'הפרעה שאינה מחייבת טיפול', 'ההולכה נחסמת פתאומית'], answer: 3, explain: 'ב-Mobitz 2 ההולכה נחסמת פתאומית, וההפרעה מסכנת חיים ומחייבת השתלת קוצב.', src: ['ecg4-pacemakers-blocks:p8'] },
      { q: 'מהו יחס P:QRS ב-Mobitz 2?', options: ['3:2, 4:3, 5:4', '1:1 בלבד', '2:1, 3:1, 4:1, 5:1', 'QRS ללא P'], answer: 2, explain: 'ב-Mobitz 2 יחס P:QRS הוא 2:1, 3:1, 4:1, 5:1 וכו\'. היחס 3:2 שייך ל-Mobitz 1.', src: ['ecg4-pacemakers-blocks:p9', 'ecg4-pacemakers-blocks:p7'] }
    ],
  },
  {
    id: 'avb3',
    nameHe: 'חסם AV דרגה שלישית (Complete AV Block)',
    nameEn: 'Third-degree (complete) AV block',
    aka: ['Complete AV Block', 'AV Block III', '3rd Degree AV Block'],
    category: 'blocks',
    ecg: { gen: 'avb3', variants: [], real: ['3AVB'] },
    summary: 'אף גירוי מהעליות אינו עובר לחדרים דרך ה-AV Node, ולכן אין קשר בין גלי P לגלי QRS. זוהי סכנת חיים המחייבת הכנסת קוצב.',
    criteria: {
      rhythm: 'אין קשר בין גלי P לגלי R',
      p: 'תלוי באזור המקצב',
      pr: 'אינו סדיר',
      qrs: 'לא תקין, רחב',
      other: 'יותר גלי P מקומפלקסים QRS'
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p11', 'ecg4-pacemakers-blocks:p10'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'הפרעת הולכה שבה אף גירוי חשמלי מהעליה אינו עובר בהולכה דרך ה-AV Node לחדרים.', src: ['ecg4-pacemakers-blocks:p10'] },
        { t: 'חסם מלא בין העליות לחדרים – Complete AV Block.', src: ['ecg4-pacemakers-blocks:p10'] }
      ] },
      { kind: 'ecg', title: 'אק"ג', items: [
        { t: 'גלי P ו-QRS בלתי תלויים זה בזה – אין קשר ביניהם.', src: ['ecg4-pacemakers-blocks:p10', 'ecg4-pacemakers-blocks:p11'] },
        { t: 'יש יותר גלי P מקומפלקסים QRS.', src: ['ecg4-pacemakers-blocks:p10', 'ecg4-pacemakers-blocks:p11'] },
        { t: 'QRS לא תקין ורחב.', src: ['ecg4-pacemakers-blocks:p10', 'ecg4-pacemakers-blocks:p11'] }
      ] },
      { kind: 'causes', title: 'קשר לאוטם', items: [
        { t: 'אוטם בעורק Left Anterior Descending (LAD; קידמי או ספטלי) – סיכון להפרעות קצב מסכנות חיים, ביניהן AV block III', src: ['cad6-coronary:p27'] }
      ] },
      { kind: 'treatment', title: 'טיפול', items: [
        { t: 'סכנת חיים – מחייב הכנסת קוצב', src: ['ecg4-pacemakers-blocks:p10'] }
      ] }
    ],
    related: {
      conditions: ['av-block', 'avb1', 'avb2-mobitz2', 'rbbb', 'lbbb', 'avb2-mobitz1'],
      treatments: ['permanent-pacemaker', 'av-sequential-pacing'],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מה קורה בחסם AV דרגה שלישית (Complete)?', options: ['כל גירוי עובר אך PR מתארך', 'נשירה מחזורית של QRS', 'אף גירוי מהעליות אינו עובר לחדרים', 'QRS צר ותקין בכל הפעימות'], answer: 2, explain: 'ב-Complete AV Block אף גירוי מהעליות אינו עובר לחדרים דרך ה-AV Node, ולכן אין קשר בין P ל-QRS.', src: ['ecg4-pacemakers-blocks:p10', 'ecg4-pacemakers-blocks:p11'] },
      { q: 'מה נכון לגבי הטיפול בחסם AV מלא?', options: ['מחייב הכנסת קוצב (סכנת חיים)', 'אין צורך בטיפול אם הקצב סדיר', 'מחייב ניתוח לב פתוח', 'מספיק מעקב בלבד'], answer: 0, explain: 'חסם AV מלא הוא סכנת חיים ומחייב הכנסת קוצב.', src: ['ecg4-pacemakers-blocks:p10'] }
    ],
  },
  {
    id: 'rbbb',
    nameHe: 'חסם ענף ימני (RBBB)',
    nameEn: 'Right bundle branch block (RBBB)',
    aka: ['RBBB', 'BBB', 'Bundle Branch Block', 'חסם בענף ימין'],
    category: 'blocks',
    ecg: { gen: 'rbbb', variants: [], real: [] },
    summary: 'חסם בענף הימני של צרור ההולכה (Block in right bundle branch).',
    criteria: {
      other: 'V1: צורה של M (שתי גבעות); V6: ספייק קטן ואחריו ירידה קטנה'
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p14'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'BBB – Bundle Branch Block (חסם בצרור ההולכה). RBBB הוא חסם בענף הימני (Block in right bundle branch).', src: ['ecg4-pacemakers-blocks:p13'] }
      ] },
      { kind: 'ecg', title: 'אק"ג', items: [
        { t: 'ב-RBBB: V1 בצורת M (שתי גבעות), ו-V6 עם ספייק קטן וירידה קטנה לאחריו.', src: ['ecg4-pacemakers-blocks:p14'] }
      ] },
      { kind: 'causes', title: 'קשר לאוטם', items: [
        { t: 'אוטם בעורק Left Anterior Descending (LAD; קידמי או ספטלי) – סיכון להפרעות קצב מסכנות חיים, ביניהן BBB (ללא פירוט RBBB או LBBB).', src: ['cad6-coronary:p27'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: הסימן של RBBB נמצא ב-V1 ו-V2.', src: ['ecg4-pacemakers-blocks:p14'] }
    ],
    related: {
      conditions: ['lbbb', 'av-block', 'avb3'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'באיזה לידים בודקים בדרך כלל את הסימן של RBBB?', options: ['V1, V2', 'V5, V6', 'II, III, aVF', 'I, aVL'], answer: 0, explain: 'הסימן של RBBB נבדק בלידים V1, V2.', src: ['ecg4-pacemakers-blocks:p14'] },
      { q: 'מה משמעות הקיצור RBBB?', options: ['Block in left bundle branch', 'Mobitz 2', 'Block in right bundle branch', 'AV Block III'], answer: 2, explain: 'RBBB הוא Block in right bundle branch, כלומר חסם בענף הימני של צרור ההולכה.', src: ['ecg4-pacemakers-blocks:p13'] }
    ],
  },
  {
    id: 'lbbb',
    nameHe: 'חסם ענף שמאלי (LBBB)',
    nameEn: 'Left bundle branch block (LBBB)',
    aka: ['LBBB', 'BBB', 'Bundle Branch Block', 'חסם בענף שמאל'],
    category: 'blocks',
    ecg: { gen: 'lbbb', variants: [], real: ['CLBBB'] },
    summary: 'חסם מסוג BBB (Bundle Branch Block) בענף השמאלי של צרור ההולכה.',
    criteria: {
      other: 'V1: צורה של rS',
      st: 'V6: גל R גבוה ואחריו ירידת ST/T (גל שלילי רחב)'
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p14'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'BBB – Bundle Branch Block (חסם בצרור ההולכה); LBBB הוא חסם בענף השמאלי.', src: ['ecg4-pacemakers-blocks:p13', 'ecg4-pacemakers-blocks:p14'] }
      ] },
      { kind: 'ecg', title: 'אק"ג', items: [
        { t: 'ב-LBBB: V1 בצורת rS, ו-V6 עם R גבוה ואחריו ירידת ST/T.', src: ['ecg4-pacemakers-blocks:p14'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: הסימן של LBBB נמצא ב-V5 ו-V6, בשונה מ-RBBB (שהסימן שלו ב-V1 ו-V2).', src: ['ecg4-pacemakers-blocks:p14'] }
    ],
    related: {
      conditions: ['rbbb', 'av-block', 'avb3'],
      treatments: [],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מה מאפיין את V6 בחסם ענף שמאל (LBBB)?', options: ['ספייק קטן ואחריו ירידה קטנה', 'R גבוה ואחריו ירידת ST/T (גל שלילי רחב)', 'אין גלים לאחר QRS', 'צורת M בשני גבעות'], answer: 1, explain: 'ב-LBBB ב-V6 נראה גל R גבוה, ואחריו ירידת ST/T (גל שלילי רחב).', src: ['ecg4-pacemakers-blocks:p14'] },
      { q: 'באיזה לידים בודקים בדרך כלל את הסימן של LBBB?', options: ['V1, V2', 'II, III, aVF', 'aVR', 'V5, V6'], answer: 3, explain: 'הסימן של LBBB נבדק בלידים V5, V6.', src: ['ecg4-pacemakers-blocks:p14'] }
    ],
  },
  {
    id: 'loss-of-capture',
    nameHe: 'אובדן לכידה (גירוי חלש)',
    nameEn: 'Loss of capture (failure to capture)',
    aka: ['Loss of Capture', 'Failure to capture', 'גירוי חלש'],
    category: 'pacemaker',
    ecg: { gen: 'pace-fail-capture', variants: [], real: [] },
    summary: 'גירוי הקוצב חלש ואין לכידה: ספייק הקוצב אינו מלווה ב-QRS אחריו.',
    criteria: {
      other: 'ספייקים של הקוצב, שאחרי חלקם מופיע QRS ואחרי חלקם אין QRS.'
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p33'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'אובדן לכידה (גירוי חלש) – Loss of Capture.', src: ['ecg4-pacemakers-blocks:p33'] }
      ] },
      { kind: 'causes', title: 'גורמים', items: [
        { t: 'עוצמה חלשה של הגירוי', src: ['ecg4-pacemakers-blocks:p33'] },
        { t: 'תזוזה של ליד (אלקטרודה)', src: ['ecg4-pacemakers-blocks:p33'] },
        { t: 'סוללה לא תקינה', src: ['ecg4-pacemakers-blocks:p33'] },
        { t: 'איסכמיה', src: ['ecg4-pacemakers-blocks:p33'] }
      ] },
      { kind: 'ecg', title: 'אק"ג', items: [
        { t: 'ספייקים של הקוצב במרווחים שווים בערך (ב-Lead II).', src: ['ecg4-pacemakers-blocks:p33'] },
        { t: 'אחרי חלק מהספייקים מופיע QRS רחב שלילי, ואחרי חלקם אין QRS – ספייק ללא QRS הוא אובדן הלכידה.', src: ['ecg4-pacemakers-blocks:p33'] }
      ] }
    ],
    related: {
      conditions: ['lead-displacement', 'pacemaker-complications', 'ischemia', 'undersensing', 'loss-of-pacing'],
      treatments: ['pacing-sensing', 'atrial-pacing', 'pacemaker-assessment', 'ventricular-pacing'],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מה הסימן באק"ג לאובדן לכידה (Loss of Capture)?', options: ['PR מתארך עד נשירה', 'ספייק של הקוצב ללא QRS אחריו', 'אין ספייקים כלל', 'QRS ללא P לפניו'], answer: 1, explain: 'באובדן לכידה יש ספייק של הקוצב שאחריו אין QRS.', src: ['ecg4-pacemakers-blocks:p33'] },
      { q: 'איזה מהבאים הוא גורם לאובדן לכידה?', options: ['היפרקלמיה', 'PR ארוך', 'חסם ענף ימני', 'עוצמה חלשה של הגירוי'], answer: 3, explain: 'גורמים לאובדן לכידה: עוצמה חלשה של הגירוי, תזוזה של ליד, סוללה לא תקינה ואיסכמיה.', src: ['ecg4-pacemakers-blocks:p33'] }
    ],
  },
  {
    id: 'undersensing',
    nameHe: 'Undersensing – אובדן חישה',
    nameEn: 'Undersensing (loss of sensing)',
    aka: ['Undersensing', 'loss of sensing', 'Failure to sense'],
    category: 'pacemaker',
    ecg: { gen: 'pace-fail-sense', variants: [], real: [] },
    summary: 'הקוצב אינו רגיש (אינו חש) לכיווץ של הלב. באק"ג ניכרת הפסקה אחרי ספייק של הקוצב.',
    criteria: {
      other: 'הקוצב אינו רגיש לכיווץ של הלב; יש הפסקה אחרי ה-spike'
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p34'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Undersensing – loss of sensing בקוצב: הקוצב אינו רגיש לכיווץ של הלב.', src: ['ecg4-pacemakers-blocks:p34'] }
      ] },
      { kind: 'ecg', title: 'אק"ג', items: [
        { t: 'אחרי הספייק מופיעה הפסקה (בדוגמה: אחרי הספייק השלישי).', src: ['ecg4-pacemakers-blocks:p34'] }
      ] },
      { kind: 'nursing', title: 'מעקב', items: [
        { t: 'מעקב מוניטור ואק"ג לזיהוי תפקוד הקוצב והפרעות קצב: non sensing, non pacing', src: ['ecg4-pacemakers-blocks:p32'] }
      ] }
    ],
    related: {
      conditions: ['oversensing', 'loss-of-pacing', 'loss-of-capture', 'pacemaker-complications'],
      treatments: ['pacing-sensing', 'pacemaker-assessment', 'ventricular-pacing'],
      medications: [],
      tests: ['ecg', 'cardiac-monitor']
    },
    quiz: [
      { q: 'מה מאפיין Undersensing בקוצב?', options: ['הקוצב אינו רגיש לכיווץ של הלב', 'הקוצב רגיש מדי לכל ארטיפקט', 'הקוצב אינו שולח ספייק כשצריך', 'הגירוי חלש ואין לכידה'], answer: 0, explain: 'ב-Undersensing הקוצב אינו רגיש לכיווץ של הלב (loss of sensing).', src: ['ecg4-pacemakers-blocks:p34'] },
      { q: 'מה ההבדל בין Undersensing ל-Oversensing?', options: ['שניהם אותו דבר', 'Undersensing – רגישות יתר; Oversensing – לא רגיש', 'Undersensing – אין ספייק; Oversensing – גירוי חלש', 'Undersensing – לא רגיש לכיווץ הלב; Oversensing – רגישות יתר לכל פעילות של הלב ולכל ארטיפקט'], answer: 3, explain: 'Undersensing: הקוצב אינו רגיש לכיווץ הלב. Oversensing: הקוצב רגיש יתר לכל פעילות של הלב ולכל ארטיפקט.', src: ['ecg4-pacemakers-blocks:p34', 'ecg4-pacemakers-blocks:p35'] }
    ],
  },
  {
    id: 'oversensing',
    nameHe: 'Oversensing – רגישות יתר',
    nameEn: 'Oversensing',
    aka: ['Oversensing', 'רגישות יתר'],
    category: 'pacemaker',
    summary: 'הקוצב רגיש יתר: הוא מגיב לכל פעילות של הלב ולכל ארטיפקט.',
    criteria: {
      other: 'רגישות יתר לכל פעילות של הלב ולכל ארטיפקט'
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p35'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'Oversensing – loss of sensing בקוצב: רגישות יתר לכל פעילות של הלב ולכל ארטיפקט.', src: ['ecg4-pacemakers-blocks:p35'] }
      ] }
    ],
    related: {
      conditions: ['undersensing', 'loss-of-pacing', 'pacemaker-complications'],
      treatments: ['pacing-sensing', 'pacemaker-assessment'],
      medications: [],
      tests: ['ecg', 'cardiac-monitor']
    },
    quiz: [
      { q: 'מה מאפיין Oversensing בקוצב?', options: ['רגישות יתר לכל פעילות של הלב ולכל ארטיפקט', 'אין ספייק כשנדרש', 'נשירה של QRS לאחר P', 'הקוצב אינו רגיש לכיווץ הלב'], answer: 0, explain: 'ב-Oversensing הקוצב רגיש יתר לכל פעילות של הלב ולכל ארטיפקט.', src: ['ecg4-pacemakers-blocks:p35'] },
      { q: 'איזה זוג מונחים הוא שני סוגי אובדן החישה (loss of sensing)?', options: ['Undersensing / Failure to Output', 'Undersensing / Oversensing', 'Oversensing / Loss of Capture', 'Loss of Capture / Asystole'], answer: 1, explain: 'שני סוגי אובדן החישה הם Undersensing ו-Oversensing.', src: ['ecg4-pacemakers-blocks:p34', 'ecg4-pacemakers-blocks:p35'] }
    ],
  },
  {
    id: 'loss-of-pacing',
    nameHe: 'אין קיצוב (Loss of Pacing / Failure to Output)',
    nameEn: 'Loss of pacing (failure to output)',
    aka: ['Loss of Pacing', 'Failure to Output', 'אין קיצוב'],
    category: 'pacemaker',
    ecg: { gen: 'pace-fail-pace', variants: [], real: [] },
    summary: 'הקוצב אינו מייצר ספייק (גירוי) כשהוא נדרש.',
    criteria: {
      other: 'קו שטוח ללא ספייקים של הקוצב כשהגירוי נדרש'
    },
    criteriaSrc: ['ecg4-pacemakers-blocks:p36'],
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'אין קיצוב – Loss of Pacing (Failure to Output).', src: ['ecg4-pacemakers-blocks:p36'] },
        { t: 'הקוצב אינו מייצר ספייק (גירוי) כשהוא נדרש, כלומר הגירוי אינו נשלח.', src: ['ecg4-pacemakers-blocks:p36'] }
      ] },
      { kind: 'ecg', title: 'אק"ג', items: [
        { t: 'קו שטוח ללא ספייקים של הקוצב במשך חלק ניכר מהזמן.', src: ['ecg4-pacemakers-blocks:p36'] }
      ] }
    ],
    related: {
      conditions: ['undersensing', 'loss-of-capture', 'oversensing', 'pacemaker-complications'],
      treatments: ['pacing-sensing', 'pacemaker-assessment', 'ventricular-pacing'],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'מה קורה ב-Loss of Pacing?', options: ['הקוצב אינו רגיש לכיווץ הלב', 'הקוצב מייצר ספייק גם ללא צורך', 'הגירוי חלש ואין לכידה', 'הקוצב אינו מייצר ספייק כשצריך'], answer: 3, explain: 'ב-Loss of Pacing הקוצב אינו מייצר ספייק כשהוא נדרש, והגירוי אינו נשלח.', src: ['ecg4-pacemakers-blocks:p36'] },
      { q: 'איזה מונח באנגלית נוסף ל-Loss of Pacing?', options: ['Undersensing', 'Failure to Output', 'Oversensing', 'Asystole'], answer: 1, explain: 'Loss of Pacing נקרא גם Failure to Output (אין קיצוב).', src: ['ecg4-pacemakers-blocks:p36'] }
    ],
  },
  {
    id: 'pacemaker-complications',
    nameHe: 'סיבוכים של קוצב קבוע וזמני',
    nameEn: 'Pacemaker complications (permanent and temporary)',
    aka: ['סיבוכי קוצב', 'Pacemaker complications', 'תסמונת קוצב', 'זיהום בקוצב'],
    category: 'pacemaker',
    summary: 'סיבוכים אפשריים של קוצב קבוע וזמני: תזוזת האלקטרודה, זיהומים, דימומים והמטומות, Hemathorax/Pneumothorax/Tamponada, הפרעות קצב, שיהוקים והתכווצויות של שריר החזה, אי ספיקת לב, תסמונת קוצב ותסמונת Twiddler.',
    sections: [
      { kind: 'complications', title: 'סיבוכים', items: [
        { t: 'תזוזה של האלקטרודה', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'זיהומים', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'דימומים והמטומות', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'Hemathorax / Pneumothorax / Tamponada', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'הפרעות קצב', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'שיהוקים, התכווצויות של שריר החזה (Phrenic nerve)', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'אי ספיקת לב', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'תסמונת קוצב', src: ['ecg4-pacemakers-blocks:p31'] },
        { t: 'תסמונת Twiddler: המטופל מזיז את הקוצב וגורם לשבירת אלקטרודות', src: ['ecg4-pacemakers-blocks:p31'] }
      ] },
      { kind: 'nursing', title: 'מעקב והערכה', items: [
        { t: 'לאומדן פעילות הקוצב נדרשים: מודל וסוג המכשיר, תאריך הכנסה, גבולות Pacing ו-Sensing ותכנון זמן ההמתנה ב-AV.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'מעקב מוניטור ואק"ג לזיהוי תפקוד הקוצב והפרעות קצב: non sensing, non pacing.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'מעקב אחר סימנים חיוניים.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'השגחה על מקום ההשתלה / ההחדרה.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'לאחר השתלת קוצב קבוע יש לאשפז את המטופל לפחות 24 שעות.', src: ['ecg4-pacemakers-blocks:p32'] }
      ] },
      { kind: 'nursing', title: 'הדרכת המטופל', items: [
        { t: 'יש ללמד את המטופל לפנות לרופא אם מרגיש קושי בנשימה, סחרחורת, התעלפות, כאבים בחזה ושיהוקים זמן ממושך.', src: ['ecg4-pacemakers-blocks:p32'] },
        { t: 'מניעת תזוזה של האלקטרודה על ידי הגבלת תנועה.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'טיפול במקום ההשתלה / ההחדרה כמקובל.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'החלמת פצע הניתוח; אם מופיעה המטומה – יש לפנות לרופא.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'הדרכת המטופל ומשפחתו על הקוצב: מטרתו, מבנהו ופעילותו.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'זיהוי בעיות בפעילות הקוצב: על מה לדווח, מתי ולמי.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'יש ללמד את המטופל על שדות מגנטיים בבית, בעבודה, בשדה התעופה, בבדיקת MRI ובמערכות הזעקה ברכב.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'מעקב והענות לטיפול: הוצאת תפרים, ביקורות אצל הרופא ונטילת תרופות.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'תמיד לשאת כרטיס קוצב.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'ללמד את המטופל למדוד דופק פעם ביום, תמיד באותה שעה, או כשהוא מרגיש משהו.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'למנוע לחץ על גוף הקוצב.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'מניעת הרמה של דברים כבדים.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'טיפול בחרדה.', src: ['ecg4-pacemakers-blocks:p37'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: כשמשהו אינו תקין – יש לפנות לרופא ישירות.', src: ['ecg4-pacemakers-blocks:p37'] }
    ],
    related: {
      conditions: ['lead-displacement', 'phrenic-stimulation', 'twiddler-syndrome', 'loss-of-capture', 'loss-of-pacing', 'undersensing', 'oversensing', 'pneumothorax', 'cardiac-tamponade', 'bleeding-hematoma', 'heart-failure'],
      treatments: ['pacemaker-patient-teaching', 'pacemaker-assessment', 'permanent-pacemaker', 'temporary-pacemaker', 'ventricular-pacing'],
      medications: [],
      tests: ['ecg', 'cardiac-monitor']
    },
    quiz: [
      { q: 'איזה מהבאים הוא סיבוך של קוצב?', options: ['אוטם שריר הלב', 'תסמונת Twiddler', 'Digoxin', 'אנמיה'], answer: 1, explain: 'בין הסיבוכים של קוצב: תזוזה של האלקטרודה, זיהומים, דימומים, הפרעות קצב, שיהוקים, אי ספיקת לב, תסמונת קוצב ותסמונת Twiddler.', src: ['ecg4-pacemakers-blocks:p31'] },
      { q: 'לאחר השתלת קוצב קבוע, כמה שעות לפחות יש לאשפז את המטופל?', options: ['6 שעות', '12 שעות', '24 שעות', '48 שעות'], answer: 2, explain: 'לאחר השתלת קוצב קבוע מאשפזים את המטופל לפחות 24 שעות.', src: ['ecg4-pacemakers-blocks:p32'] },
      { q: 'מתי יש לפנות לרופא לאחר השתלת קוצב?', options: ['רק כשהדופק מעל 100', 'כשיש קושי בנשימה, סחרחורת, התעלפות, כאבים בחזה או שיהוקים זמן ממושך', 'רק אחרי שנה מההשתלה', 'רק כשיש זיהום בשקע'], answer: 1, explain: 'יש לפנות לרופא בקושי בנשימה, סחרחורת, התעלפות, כאבים בחזה ושיהוקים שנמשכים זמן ממושך.', src: ['ecg4-pacemakers-blocks:p32'] }
    ],
  },
  {
    id: 'lead-displacement',
    nameHe: 'תזוזת האלקטרודה',
    nameEn: 'Lead (electrode) displacement',
    aka: ['תזוזה של האלקטרודה', 'תזוזה של ליד', 'Lead displacement'],
    category: 'pacemaker',
    summary: 'תזוזה של אלקטרודת הקוצב היא סיבוך של קוצב קבוע וזמני, וגם גורם לאובדן לכידה.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'תזוזה של האלקטרודה – אחד הסיבוכים של קוצב קבוע וזמני.', src: ['ecg4-pacemakers-blocks:p31'] }
      ] },
      { kind: 'causes', title: 'גורמים', items: [
        { t: 'תזוזה של הליד היא אחד הגורמים לאובדן לכידה (Loss of Capture).', src: ['ecg4-pacemakers-blocks:p33'] }
      ] },
      { kind: 'nursing', title: 'מניעה וטיפול סיעודי', items: [
        { t: 'מניעת תזוזה של האלקטרודה על ידי הגבלת תנועה.', src: ['ecg4-pacemakers-blocks:p37'] },
        { t: 'למנוע לחץ על גוף הקוצב.', src: ['ecg4-pacemakers-blocks:p37'] }
      ] }
    ],
    related: {
      conditions: ['loss-of-capture', 'pacemaker-complications', 'twiddler-syndrome', 'phrenic-stimulation'],
      treatments: ['pacemaker-patient-teaching', 'ventricular-pacing'],
      medications: [],
      tests: ['ecg']
    },
    quiz: [
      { q: 'איך מונעים תזוזה של אלקטרודה?', options: ['הגבלת תנועה', 'טיפול בחרדה בלבד', 'מדידת דופק פעם בשנה', 'הגדלת מתח הקוצב'], answer: 0, explain: 'תזוזה של האלקטרודה נמנעת על ידי הגבלת תנועה.', src: ['ecg4-pacemakers-blocks:p37'] },
      { q: 'איזה גורם לאובדן לכידה קשור לאלקטרודה (הליד)?', options: ['היפרקלמיה', 'PR ארוך', 'תזוזה של הליד', 'חסם ענף ימני'], answer: 2, explain: 'תזוזה של הליד היא גורם לאובדן לכידה.', src: ['ecg4-pacemakers-blocks:p33'] }
    ],
  },
  {
    id: 'phrenic-stimulation',
    nameHe: 'גירוי העצב הפרני (שיהוקים והתכווצות שריר החזה)',
    nameEn: 'Phrenic nerve stimulation',
    aka: ['Phrenic nerve', 'שיהוקים', 'Phrenic stimulation'],
    category: 'pacemaker',
    summary: 'אחד מסיבוכי הקוצב הקבוע והזמני: שיהוקים והתכווצויות של שריר החזה (Phrenic nerve).',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'שיהוקים והתכווצויות של שריר החזה (Phrenic nerve) הם סיבוך של קוצב קבוע וזמני.', src: ['ecg4-pacemakers-blocks:p31'] }
      ] },
      { kind: 'nursing', title: 'הדרכה', items: [
        { t: 'יש לפנות לרופא אם השיהוקים נמשכים זמן ממושך.', src: ['ecg4-pacemakers-blocks:p32'] }
      ] }
    ],
    teacherNotes: [
      { t: 'לזכור: העצב הפרני מגיע לסרעפת, ומכווץ ביחד עם הלב.', src: ['ecg4-pacemakers-blocks:p31'] }
    ],
    related: {
      conditions: ['pacemaker-complications', 'lead-displacement'],
      treatments: ['pacemaker-patient-teaching', 'temporary-pacemaker'],
      medications: [],
      tests: []
    },
    quiz: [
      { q: 'איזה סיבוך של קוצב נקרא גירוי העצב הפרני (Phrenic)?', options: ['חסם AV מלא', 'תזוזה של האלקטרודה', 'שיהוקים והתכווצויות של שריר החזה', 'אובדן לכידה'], answer: 2, explain: 'גירוי העצב הפרני גורם לשיהוקים והתכווצויות של שריר החזה.', src: ['ecg4-pacemakers-blocks:p31'] },
      { q: 'מתי יש לפנות לרופא בגלל שיהוקים לאחר השתלת קוצב?', options: ['בכל שיהוק יחיד', 'לעולם לא', 'רק בלילה', 'כששיהוקים נמשכים זמן ממושך'], answer: 3, explain: 'יש לפנות לרופא כששיהוקים נמשכים זמן ממושך.', src: ['ecg4-pacemakers-blocks:p32'] }
    ],
  },
  {
    id: 'twiddler-syndrome',
    nameHe: 'תסמונת Twiddler',
    nameEn: 'Twiddler syndrome',
    aka: ['Twiddler', 'Twiddler syndrome'],
    category: 'pacemaker',
    summary: 'אחד מסיבוכי הקוצב: המטופל מזיז את הקוצב וגורם לשבירת אלקטרודות.',
    sections: [
      { kind: 'definition', title: 'מהו?', items: [
        { t: 'תסמונת Twiddler – המטופל מזיז את הקוצב וגורם לשבירת אלקטרודות.', src: ['ecg4-pacemakers-blocks:p31'] }
      ] }
    ],
    related: {
      conditions: ['lead-displacement', 'pacemaker-complications'],
      treatments: ['pacemaker-patient-teaching', 'permanent-pacemaker', 'temporary-pacemaker'],
      medications: [],
      tests: []
    },
    quiz: [
      { q: 'מהי תסמונת Twiddler?', options: ['מטופל מזיז את הקוצב וגורם לשבירת אלקטרודות', 'קוצב שאינו מייצר ספייק', 'כאב בזמן מדידת ה-PR', 'ספייקים לפני P בכל מחזור'], answer: 0, explain: 'בתסמונת Twiddler המטופל מזיז את הקוצב וגורם לשבירת אלקטרודות.', src: ['ecg4-pacemakers-blocks:p31'] },
      { q: 'איזה סיבוך נגרם כאשר המטופל מזיז את הקוצב?', options: ['חסם AV דרגה שלישית', 'שבירת אלקטרודות', 'Mobitz 1', 'איסכמיה'], answer: 1, explain: 'תסמונת Twiddler גורמת לשבירת אלקטרודות.', src: ['ecg4-pacemakers-blocks:p31'] }
    ],
  }
);
