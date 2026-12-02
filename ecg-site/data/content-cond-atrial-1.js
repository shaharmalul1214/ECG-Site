window.CONTENT = window.CONTENT || {};
(CONTENT.conditions = CONTENT.conditions || []).push(
  {
    id: 'pac',
    nameHe: 'פעימה עלייתית מוקדמת (PAC)',
    nameEn: 'Premature Atrial Complex (PAC / APB)',
    aka: ['PAC', 'APB', 'Premature Atrial Contraction', 'Premature atrial complexes', 'פעימה עלייתית מוקדמת'],
    category: 'atrial',
    summary: 'PAC הוא קומפלקס שנוצר מגירוי חשמלי שמתחיל בעליה, לפני שהגירוי התקין הבא נוצר ב-SA Node. באק"ג הגל P המוקדם שונה בצורתו, וה-QRS בא בעקבותיו.',
    ecg: { gen: 'pac', variants: [], real: ['PAC'] },
    criteria: {
      rhythm: 'לא סדיר בשל הקומפלקס המוקדם; הקומפלקסים הבסיסיים סדירים',
      rate: 'תקין או סינוס טכיקרדיה',
      p: 'גל P בודד ושונה בצורתו (המוקדם); לפני שאר ה-QRS יש גל P; יחס P:QRS 1:1',
      pr: 'בטווח 0.12–0.20 שניות; הגל P המוקדם יוצר מרווח PR קצר יותר מהתקין, עדיין בגבול',
      qrs: 'בד"כ תקין (צר); בא בעקבות גל P',
      other: 'R-R לפני הקומפלקס המוקדם קצר (shorter); אחריו הפסקה מפצה ארוכה (Longer – compensatory pause)'
    },
    criteriaSrc: ['ecg2-atrial:p16', 'ecg2-atrial:p18'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'PAC – קומפלקס שנוצר מגירוי חשמלי שמתחיל בעליה, לפני שהגירוי החשמלי התקין הבא נוצר ב-SA Node.', src: ['ecg2-atrial:p14'] },
          { t: 'הגל P המוקדם שונה מגל ה-P שנוצר על ידי ה-SA Node, וה-QRS בא בעקבותיו.', src: ['ecg2-atrial:p14'] }
        ]
      },
      {
        kind: 'mechanism', title: 'מקור הגירוי',
        items: [
          { t: 'הגירוי מגיע ממוקד חריג בעליה (Abnormal Focus).', src: ['ecg2-atrial:p15', 'ecg5-electrolytes:p14'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'באוכלוסייה בריאה הגורמים הם קפאין, ניקוטין ואלכוהול.', src: ['ecg2-atrial:p17'] },
          { t: 'מתיחה של המיוקרד בעליות – היפרוולמיה.', src: ['ecg2-atrial:p17'] },
          { t: 'חרדה, היפוקלמיה, מצב היפרמטבולי וחום.', src: ['ecg2-atrial:p17'] },
          { t: 'איסכמיה או אוטם בעליות.', src: ['ecg2-atrial:p17'] },
          { t: 'סינוס טכיקרדיה ו-Cor Pulmonale.', src: ['ecg2-atrial:p17'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימנים',
        items: [
          { t: 'Pulse Deficit – המטופל מרגיש שפעימה חסרה לו.', src: ['ecg2-atrial:p17'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'הקצב לא סדיר בגלל הקומפלקס המוקדם, והקומפלקסים הבסיסיים סדירים.', src: ['ecg2-atrial:p16', 'ecg2-atrial:p18'] },
          { t: 'הפעימה המוקדמת יוצרת מרווח P-P קצר מקודמיו.', src: ['ecg2-atrial:p16'] },
          { t: 'הגל P המוקדם בודד ושונה בצורתו (קטן); בשאר הקומפלקסים יש גל P לפני ה-QRS (יחס P:QRS 1:1).', src: ['ecg2-atrial:p14', 'ecg2-atrial:p16'] },
          { t: 'מרווח PR בטווח 0.12–0.20 שניות; הגל P המוקדם יוצר מרווח PR קצר יותר מהתקין, עדיין בגבול.', src: ['ecg2-atrial:p16'] },
          { t: 'ה-QRS צר ודומה לקומפלקסים הרגילים.', src: ['ecg2-atrial:p15', 'ecg2-atrial:p16', 'ecg2-atrial:p17'] },
          { t: 'הרווח שלפני הקומפלקס המוקדם קצר (shorter), ואחריו הפסקה מפצה (Longer – compensatory pause); בין שאר הקומפלקסים הרווח נורמלי (normal).', src: ['ecg2-atrial:p18'] },
          { t: 'מרווחי R-R לא שווים (קצרים ובינוניים לסירוגין), עם גל P לפני כל QRS צר.', src: ['ecg5-electrolytes:p16'] },
          { t: 'בקצב לא לגמרי סדיר נראה גל P מוקדם לפני חלק מהקומפלקסים הצרים.', src: ['ecg5-electrolytes:p14'] },
          { t: 'דוגמה במוניטור ב-Lead II עם קצב של 65 לדקה.', src: ['ecg2-atrial:p15'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'קודם כל – לטפל בסיבה.', src: ['ecg2-atrial:p19'] },
          { t: 'אם נדרש טיפול תרופתי: תרופות אנטיאריתמיות – Na-blockers (Lidocaine, Propaphenon…), Beta-blockers (Sotalol), Potassium Channel blockers (Amiodarone), Ca Channel blockers (Verapamil) ותרופות נוספות (Digoxin).', src: ['ecg2-atrial:p19'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: התרופות בטיפול ב-PAC הן Na-blockers, Beta-blockers ו-Digoxin.', src: ['ecg2-atrial:p19'] }
    ],
    related: {
      conditions: ['afib', 'svt', 'pvc', 'sinus-tachy', 'aflutter', 'dysrhythmia'],
      treatments: ['treat-underlying-cause'],
      medications: ['antiarrhythmic-classes'],
      tests: ['ecg', 'cardiac-monitor', 'pulse-deficit']
    },
    quiz: [
      { q: 'מה מאפיין את הגל P בפעימה עלייתית מוקדמת (PAC)?', options: ['גל P זהה לגל P של קצב סינוס תקין', 'גל P מוקדם השונה בצורתו מגל ה-P של ה-SA Node', 'אין גל P לפני הקומפלקס המוקדם', 'גל P מופיע רק אחרי ה-QRS'], answer: 1, explain: 'הגל P המוקדם שונה בצורתו מגל ה-P שנוצר על ידי ה-SA Node, וה-QRS בא בעקבותיו.', src: ['ecg2-atrial:p14'] },
      { q: 'מה קורה לאחר הקומפלקס המוקדם בפעימה עלייתית מוקדמת?', options: ['קיצוב מהיר של 300 לדקה', 'הפסקה קצרה יותר מהרגילה', 'אין שינוי במרווח R-R', 'הפסקה מפצה ארוכה (compensatory pause)'], answer: 3, explain: 'אחרי הקומפלקס המוקדם יש הפסקה מפצה ארוכה (Longer – compensatory pause), ואילו הרווח שלפניו קצר (shorter).', src: ['ecg2-atrial:p18'] },
      { q: 'מה מאפיין את מרווח ה-PR בפעימה עלייתית מוקדמת?', options: ['קצר יותר מהתקין, ועדיין בטווח הגבול', 'ארוך מ-0.20 שניות', 'תמיד שווה ל-0.20 שניות', 'לא ניתן להגדירו כלל'], answer: 0, explain: 'מרווח PR תקין הוא בטווח 0.12–0.20 שניות. הגל P המוקדם יוצר מרווח PR קצר יותר מהתקין, עדיין בגבול.', src: ['ecg2-atrial:p16'] },
      { q: 'אילו גורמים נמצאים באוכלוסייה בריאה לפעימות עלייתיות מוקדמות?', options: ['חוסמי בטא ואמיודרון', 'מורפין ודיגוקסין', 'קפאין, ניקוטין, אלכוהול', 'לחץ תוך גולגולתי גבוה'], answer: 2, explain: 'באוכלוסייה בריאה הגורמים הם קפאין, ניקוטין ואלכוהול. חוסמי בטא ואמיודרון הם תרופות שמדכאות קצב, והם גורמים לברדיקרדיה ולא ל-PAC.', src: ['ecg2-atrial:p17', 'ecg2-atrial:p10'] }
    ]
  },
  {
    id: 'svt',
    nameHe: 'טכיקרדיה על-חדרית (SVT / AVNRT)',
    nameEn: 'Supraventricular Tachycardia (SVT / AVNRT)',
    aka: ['SVT', 'AVNRT', 'Supra Ventricular Tachycardia', 'Atrioventricular nodal reentry tachycardia', 'טכיקרדיה על חדרית'],
    category: 'junctional',
    summary: 'SVT (טכיקרדיה על-חדרית) – טכיקרדיה שמקורה מעל החדרים, שמופיעה כ-AVNRT: מעגל חוזר (re-entry) סביב צומת ה-AV. ההתקפות הן פרוקסיזמליות (Paroxysmal) ומופיעות בצורה ספונטנית.',
    ecg: { gen: 'svt', variants: ['onset'], real: ['PSVT'] },
    criteria: {
      rhythm: 'סדיר',
      rate: 'מהיר: 100–280 לדקה; בדוגמה Vent Rate 185',
      p: 'לא רואים גל P, או שהוא שלילי, או נמצא אחרי ה-QRS; אם אי אפשר לזהות גלי P – ראו אבחנה',
      pr: 'מאוד קצר / לא ניתן לזיהוי; בדוגמה PR 118 msec',
      qrs: 'בד"כ תקין (צר)',
      other: 'יחס P:QRS 1:1'
    },
    criteriaSrc: ['ecg2-atrial:p22', 'ecg5-electrolytes:p24'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'AVNRT (Atrioventricular nodal reentry tachycardia), או SVT (Supra Ventricular Tachycardia) – טכיקרדיה שמקורה מעל החדרים.', src: ['ecg2-atrial:p20'] },
          { t: 'SVT/AVNRT מסווג לאזור ה-AV-Node.', src: ['ecg5-electrolytes:p8'] },
          { t: 'ההתקפות הן פרוקסיזמליות (Paroxysmal) ומופיעות בצורה ספונטנית.', src: ['ecg2-atrial:p20', 'ecg2-atrial:p21'] }
        ]
      },
      {
        kind: 'mechanism', title: 'מנגנון',
        items: [
          { t: 'מעגל חוזר (AV node Reentry Circuit) סביב צומת ה-AV.', src: ['ecg2-atrial:p20'] },
          { t: 'המעגל כולל שני מסלולים: איטי (slow) ומהיר (fast).', src: ['ecg2-atrial:p20'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים וטריגרים',
        items: [
          { t: 'הרעלת Digitalis (דיגיטליס).', src: ['ecg2-atrial:p20'] },
          { t: 'Hypokalemia (היפוקלמיה).', src: ['ecg2-atrial:p20'] },
          { t: 'איסכמיה של שריר הלב.', src: ['ecg2-atrial:p20'] },
          { t: 'COPD.', src: ['ecg2-atrial:p20'] },
          { t: 'קפאין, ניקוטין, סטרס, Hypoxia.', src: ['ecg2-atrial:p20'] },
          { t: 'Cardiomyopathy.', src: ['ecg2-atrial:p20'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימנים',
        items: [
          { t: 'שכיח יותר אצל נשים.', src: ['ecg2-atrial:p21'] },
          { t: 'אי-שקט, כאבים בחזה, קוצר נשימה, חיוורון, לחץ דם נמוך ואיבוד הכרה.', src: ['ecg2-atrial:p21'] },
          { t: 'יכול לגרום לשוק קרדיוגני (Cardiogenic shock).', src: ['ecg2-atrial:p21'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'הקצב סדיר ומהיר (מעל 100); בדוגמה אחת הקצב 300.', src: ['ecg2-atrial:p20', 'ecg2-atrial:p22', 'ecg2-atrial:p25'] },
          { t: 'הקצב סדיר, בטווח 100–280 לדקה; ה-QRS בד"כ תקין (צר); גל P לא נראה, שלילי או אחרי ה-QRS; מרווח PR מאוד קצר או לא ניתן לזיהוי; יחס P:QRS 1:1.', src: ['ecg2-atrial:p22'] },
          { t: 'גל P שלילי (אם נראה) מציין כיוון מאזור ה-AV.', src: ['ecg2-atrial:p22'] },
          { t: 'ברוב הרישומים של SVT גלי P לא ברורים, וה-QRS צר.', src: ['ecg2-atrial:p20', 'ecg2-atrial:p24', 'ecg5-electrolytes:p19', 'ecg5-electrolytes:p21'] },
          { t: 'נתוני המכשיר בדוגמת 12 לידים של SVT: Vent Rate (BPM) 185, RR 324 msec, PR 118 msec, QRS dur 58 msec, QT / QTC 186 / 328 msec.', src: ['ecg5-electrolytes:p24'] },
          { t: 'בדוגמת 12 לידים הקצב נראה מהיר ובקירוב סדיר, עם QRS צרים.', src: ['ecg5-electrolytes:p21'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'אבחנה',
        items: [
          { t: 'אם אי אפשר לזהות גלי P, ה-SVT יכול להיות מכל מקום בעליות.', src: ['ecg2-atrial:p25'] },
          { t: 'לזיהוי מקור ההתקפה עושים EPS (בדיקה אלקטרופיזיולוגית).', src: ['ecg2-atrial:p25'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'מטרה עיקרית: הקלת סימפטומים.', src: ['ecg2-atrial:p23'] },
          { t: 'Ablation – צריבה מסביב ל-AV.', src: ['ecg2-atrial:p23'] },
          { t: 'תמרוני גירוי עצב הוואגוס (Vagus): עיסוי Carotids, עצירת נשימה, שטיפת פנים במים קרים ותנועה דמוית הקאה.', src: ['ecg2-atrial:p23'] },
          { t: 'בעיסוי Carotids יש סיכוי לשליחת Emboli, והוא מוריד את הדופק.', src: ['ecg2-atrial:p23'] },
          { t: 'אם תמרוני הגירוי לא עוזרים – Adenosine; הקורס מציין את יעילותו כ-100%. הוא עלול לגרום לברדיקרדיה, בחילות והקאות.', src: ['ecg2-atrial:p23'] },
          { t: 'בגלל ה-T1/2 הקצר של Adenosine ייתכן שיהיה צורך במספר בולוסים.', src: ['ecg2-atrial:p23'] },
          { t: 'Adenosine נותנים ביחד עם Ca-blockers (חוסמי סידן).', src: ['ecg2-atrial:p23'] },
          { t: 'לא נותנים Digoxin, כי הוא מתחיל להשפיע מאוחר.', src: ['ecg2-atrial:p23'] },
          { t: 'אם המטופל לא מגיב לתרופות – אפשר לבצע Cardioversion.', src: ['ecg2-atrial:p23', 'ecg2-atrial:p24'] },
          { t: 'תרופות אנטיאריתמיות יכולות למנוע את ההתקף.', src: ['ecg2-atrial:p23'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים שני ערכים לרוחב PR ב-SVT: מאוד קצר / לא ניתן לזיהוי, ו-118 msec בנתוני הדוגמה.', src: ['ecg2-atrial:p22', 'ecg5-electrolytes:p24'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'שאלת מבחן: הטיפול ב-SVT.', src: ['ecg2-atrial:p23'] },
      { t: 'לזכור בעל פה: SVT מופיע בקבוצות Class I, Class II ו-Class IV של תרופות להפרעות קצב.', src: ['ecg3-ventricular:p25'] }
    ],
    related: {
      conditions: ['aflutter', 'afib', 'pvc', 'sinus-tachy', 'digitalis-toxicity', 'hypok', 'ischemia', 'cardiomyopathy', 'cardiogenic-shock', 'accessory-pathways', 'pac', 'tachyarrhythmia', 'dysrhythmia', 'smoking', 'hypotension'],
      treatments: ['vagal-maneuvers', 'ablation', 'cardioversion'],
      medications: ['adenosine', 'calcium-channel-blockers', 'digoxin', 'beta-blockers', 'class-i-antiarrhythmics', 'antiarrhythmic-classes', 'procainamide'],
      tests: ['ecg', 'eps', 'pulse-deficit']
    },
    quiz: [
      { q: 'מדוע לא נותנים Digoxin בהתקף SVT?', options: ['כי הוא מעלה את הדופק מיד', 'כי הוא פועל רק על ה-SA Node', 'כי הוא גורם לשוק קרדיוגני בכל מקרה', 'כי הוא מתחיל להשפיע מאוחר'], answer: 3, explain: 'לא נותנים Digoxin ב-SVT, כי הוא מתחיל להשפיע מאוחר.', src: ['ecg2-atrial:p23'] },
      { q: 'אם תמרוני הגירוי אינם יעילים בהתקף SVT, איזו תרופה ניתנת?', options: ['Digoxin', 'Lidocaine', 'Adenosine', 'Morphine'], answer: 2, explain: 'אם תמרוני הגירוי אינם יעילים נותנים Adenosine, ביחד עם Ca-blockers.', src: ['ecg2-atrial:p23'] },
      { q: 'מהו הסיכון בעיסוי Carotids כתמרון גירוי בהתקף SVT?', options: ['צריבה של שריר הלב', 'שליחת Emboli', 'חסם AV מלא', 'אובדן לכידה'], answer: 1, explain: 'בעיסוי Carotids יש סיכוי לשליחת Emboli.', src: ['ecg2-atrial:p23'] },
      { q: 'מהו המנגנון של AVNRT?', options: ['מעגל חוזר סביב צומת ה-AV עם מסלול איטי ומסלול מהיר', 'מוקד אוטופי יחיד בחדר', 'הולכה דרך מסלולים עוקפים בלבד', 'קיצוב סינוסי מוגבר'], answer: 0, explain: 'ב-AVNRT יש מעגל חוזר (AV node Reentry Circuit) סביב צומת ה-AV, עם מסלול איטי (slow) ומסלול מהיר (fast).', src: ['ecg2-atrial:p20'] }
    ]
  },
  {
    id: 'aflutter',
    nameHe: 'רפרוף עליות (Atrial Flutter)',
    nameEn: 'Atrial Flutter (AFL)',
    aka: ['AFL', 'Atrial Flutter', 'רפרוף עליות', 'גלי F', 'שיני מסור'],
    category: 'atrial',
    summary: 'גירויים חשמליים בעליה בקצב 250–400 לדקה, שמתבטאים באק"ג כגלי F ("שיני מסור") במקום גלי P. החדרים מגיבים בדרך כלל ב-75–150 לדקה, לפי יחס ההולכה (2:1, 3:1 או 4:1).',
    ecg: { gen: 'aflutter', variants: ['2:1', '3:1', '4:1'], real: ['AFLT'] },
    criteria: {
      rhythm: 'סדיר בעליות; החדרים סדירים בדרך כלל, אך עשויים להיות לא סדירים בגלל שינוי בהולכה ב-AVN',
      rate: 'עליות 250–400 לדקה; חדרים בדרך כלל 75–150',
      p: 'גלי F ("שיני מסור") במקום גלי P',
      pr: 'אין גל P (גל F מחליף אותו) – קשה למדוד את מרווח ה-PR',
      qrs: 'יכול להיות נורמלי, לשנות את צורתו או להיעדר',
      other: 'יחס QRS:P – 2:1, 3:1 או 4:1 (רק חלק מהגירויים בעליות עוברים להולכה לחדרים)'
    },
    criteriaSrc: ['ecg2-atrial:p26', 'ecg2-atrial:p27'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'גירויים חשמליים שנוצרים בעליה בקצב 250–400 פעימות בדקה.', src: ['ecg2-atrial:p26'] },
          { t: 'בדרך כלל החדרים מגיבים ב-75–150 לדקה: כל גל שני, שלישי או רביעי יוצר אחריו גל QRS.', src: ['ecg2-atrial:p26'] }
        ]
      },
      {
        kind: 'mechanism', title: 'מנגנון ותרשים',
        items: [
          { t: 'המנגנון הוא מסלול מעגלי סביב מסתם הטריקוספיד ובפרוזדור הימני.', src: ['ecg2-atrial:p30'] },
          { t: 'בפרוזדור הימני וב-Sinus (SA) node מופיעים Natural scar ו-Surgical scar.', src: ['ecg2-atrial:p30'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים',
        items: [
          { t: 'מחלות ריאה חסימתיות כרוניות.', src: ['ecg2-atrial:p30'] },
          { t: 'מחלות מסתמים.', src: ['ecg2-atrial:p30'] },
          { t: 'יתר לחץ דם ריאתי.', src: ['ecg2-atrial:p30'] },
          { t: 'Thyrotoxicosis – פעילות יתר של בלוטת התריס.', src: ['ecg2-atrial:p30'] },
          { t: 'ניתוח לב פתוח.', src: ['ecg2-atrial:p30'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימנים',
        items: [
          { t: 'כאבים בחזה, קוצר נשימה ולחץ דם נמוך.', src: ['ecg2-atrial:p30'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'גלי F נראים כ"שיני מסור" ורציפים לאורך הרצף; הם נקראים גלי F.', src: ['ecg2-atrial:p26', 'ecg2-atrial:p28'] },
          { t: 'ברפרוף עליות עם חסם AV מתקדם (Atrial Flutter with advanced AV block) מזהים את גלי ה-flutter, ומרווחי R-R סדירים.', src: ['ecg2-atrial:p28'] },
          { t: 'קומפלקס בודד הוא ככל הנראה פעימה שלא עברה הולכה ו-junctional escape ("This beat is likely non-conducted and a junctional escape").', src: ['ecg2-atrial:p28'] },
          { t: 'ברפרוף עליות עם הולכה 2:1 מופיעים גלי flutter, ו-Rate = 150.', src: ['ecg2-atrial:p29'] },
          { t: 'בהשוואה: ב-Normal sinus rhythm יש גלי P לפני ה-QRS, ואילו ברפרוף עליות נראים QRS צרים עם תנודות קטנות בין הקומפלקסים.', src: ['ecg2-atrial:p30'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'גירוי עצב הוואגוס (Vagus).', src: ['ecg2-atrial:p31'] },
          { t: 'Adenosine.', src: ['ecg2-atrial:p31'] },
          { t: 'תרופות: חוסמי בטא, חוסמי סידן, Digoxin ו-Amiodarone.', src: ['ecg2-atrial:p31'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: Amiodarone נכלל בטיפול התרופתי ברפרוף עליות.', src: ['ecg2-atrial:p31'] }
    ],
    related: {
      conditions: ['afib', 'svt', 'pac', 'valvular-disease', 'hypotension', 'heart-failure'],
      treatments: ['vagal-maneuvers', 'maze', 'cardioversion'],
      medications: ['adenosine', 'beta-blockers', 'calcium-channel-blockers', 'digoxin', 'amiodarone', 'antiarrhythmic-classes'],
      tests: ['ecg', 'inr', 'atrial-kick']
    },
    quiz: [
      { q: 'מה נראה באק"ג של רפרוף עליות במקום גל ה-P?', options: ['גל T הפוך', 'גל U בולט', 'גל F ("שיני מסור")', 'אין שום גל בין ה-QRS'], answer: 2, explain: 'ברפרוף עליות הגלים שנראים במקום גל P נקראים גלי F, והם נראים כ"שיני מסור".', src: ['ecg2-atrial:p26'] },
      { q: 'מהו טווח הקצב של העליות ברפרוף עליות?', options: ['250–400 לדקה', '75–150 לדקה', '350–600 לדקה', '100–280 לדקה'], answer: 0, explain: 'הגירויים בעליות מתרחשים בקצב של 250–400 פעימות בדקה; החדרים מגיבים בדרך כלל ב-75–150.', src: ['ecg2-atrial:p26'] },
      { q: 'אילו יחסי הולכה QRS:P מתוארים ברפרוף עליות?', options: ['1:1 בלבד', '2:1, 3:1, 4:1', '5:1 ו-6:1', '0:1 בלבד'], answer: 1, explain: 'יחס QRS:P הוא 2:1, 3:1 או 4:1, כלומר רק חלק מהגירויים בעליות עובר להולכה לחדרים.', src: ['ecg2-atrial:p27'] },
      { q: 'איזה טיפול לא תרופתי משמש ברפרוף עליות?', options: ['Amiodarone', 'Adenosine', 'Digoxin', 'גירוי עצב הוואגוס (Vagus)'], answer: 3, explain: 'גירוי עצב הוואגוס (Vagus) הוא טיפול לא תרופתי. Adenosine, Amiodarone ו-Digoxin הם תרופות.', src: ['ecg2-atrial:p31'] }
    ]
  },
  {
    id: 'paf',
    nameHe: 'פרפור עליות פרוקסיזמלי (PAF)',
    nameEn: 'Paroxysmal atrial fibrillation (PAF)',
    aka: ['PAF', 'Paroxysmal AF', 'Paroxysmal', 'פרוקסיזמלי'],
    category: 'atrial',
    summary: 'סוג של פרפור עליות (AF) שנמשך עד 7 ימים ו"הולך ובא" בצורה ספונטנית.',
    sections: [
      {
        kind: 'types', title: 'סוג הפרפור',
        items: [
          { t: 'PAF (Paroxysmal) – נמשך עד 7 ימים, והוא הולך ובא בצורה ספונטנית.', src: ['ecg2-atrial:p36'] },
          { t: 'פרפור שנמשך מעל 48 שעות הוא מאוד מסוכן, כי קרישי הדם שנוצרים משתחררים לזרם הדם.', src: ['ecg2-atrial:p36'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור: PAF הוא אחד משלושה סוגי פרפור העליות בחומר (PAF, CAF ו-RAF).', src: ['ecg2-atrial:p36'] }
    ],
    related: {
      conditions: ['afib', 'caf', 'raf', 'stroke'],
      treatments: [],
      medications: [],
      tests: ['ecg', 'atrial-kick']
    },
    quiz: [
      { q: 'כמה זמן נמשך פרפור עליות מסוג PAF (Paroxysmal)?', options: ['עד שעה אחת', 'עד 7 ימים', 'עד 24 שעות בלבד', 'תמיד יותר מחודש'], answer: 1, explain: 'PAF (Paroxysmal) נמשך עד 7 ימים, והוא חוזר ונעלם בצורה ספונטנית.', src: ['ecg2-atrial:p36'] },
      { q: 'מה חשוב לדעת על פרפור עליות שנמשך מעל 48 שעות?', options: ['לא מסוכן כלל', 'הטיפול הוא הפסקת Digoxin בלבד', 'מחייב החלפת הלב', 'מסוכן מאוד, כי קרישי דם משתחררים לזרם הדם'], answer: 3, explain: 'פרפור עליות שנמשך מעל 48 שעות מסוכן מאוד, כי קרישי דם עלולים להשתחרר לזרם הדם.', src: ['ecg2-atrial:p36'] }
    ]
  },
  {
    id: 'caf',
    nameHe: 'פרפור עליות כרוני / קבוע (CAF)',
    nameEn: 'Chronic / permanent atrial fibrillation (CAF)',
    aka: ['CAF', 'Chronic AF', 'Permanent AF', 'פרפור עליות קבוע'],
    category: 'atrial',
    summary: 'פרפור עליות שאינו חוזר לקצב סינוס, גם לאחר מתן תרופות או לאחר התערבות כירורגית.',
    ecg: { gen: 'afib' },
    criteria: {
      rhythm: 'לא סדיר: מרווחי R-R משתנים (בלידים V1 ו-II)',
      p: 'אין גל P מוגדר'
    },
    criteriaSrc: ['ecg2-atrial:p40'],
    sections: [
      {
        kind: 'types', title: 'סוג הפרפור',
        items: [
          { t: 'CAF (Chronic/Permanent) – לא חוזר לסינוס, גם לאחר מתן תרופות או לאחר התערבות כירורגית.', src: ['ecg2-atrial:p36'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'מרווחי R-R משתנים (קצב לא סדיר) בלידים V1 ו-II; לא מסומנים גלי P מוגדרים.', src: ['ecg2-atrial:p40'] }
        ]
      }
    ],
    related: {
      conditions: ['afib', 'paf', 'raf', 'stroke'],
      treatments: [],
      medications: [],
      tests: ['ecg', 'atrial-kick']
    },
    quiz: [
      { q: 'מה מאפיין פרפור עליות כרוני / קבוע (CAF)?', options: ['מופיע ונעלם תוך 7 ימים', 'חוזר לקצב סינוס מיד לאחר תרופות', 'נוצר רק לאחר רפרוף עליות', 'לא חוזר לקצב סינוס, גם לאחר תרופות או ניתוח'], answer: 3, explain: 'CAF (Chronic / Permanent) הוא פרפור עליות שלא חוזר לקצב סינוס, גם לאחר מתן תרופות או התערבות כירורגית.', src: ['ecg2-atrial:p36'] },
      { q: 'איזה קיצור מתאר פרפור עליות כרוני וקבוע?', options: ['PAF', 'RAF', 'PAC', 'CAF'], answer: 3, explain: 'CAF הוא פרפור עליות כרוני (Chronic / Permanent). PAF הוא ספונטני וקצר, ו-RAF הוא מהיר (Rapid).', src: ['ecg2-atrial:p36'] }
    ]
  },
  {
    id: 'raf',
    nameHe: 'פרפור עליות מהיר (RAF)',
    nameEn: 'Rapid atrial fibrillation (RAF)',
    aka: ['RAF', 'Rapid AF', 'Rapid atrial fibrillation', 'פרפור עליות מהיר'],
    category: 'atrial',
    summary: 'התקף של פרפור עליות אצל מטופל ללא טיפול. באק"ג הקצב מהיר ולא סדיר, ואין גל P ברור.',
    ecg: { gen: 'afib', variants: ['rvr'] },
    criteria: {
      rhythm: 'לא סדיר',
      rate: 'מהיר',
      p: 'אין גל P ברור'
    },
    criteriaSrc: ['ecg2-atrial:p41'],
    sections: [
      {
        kind: 'types', title: 'סוג הפרפור',
        items: [
          { t: 'RAF (Rapid) – התקף של פרפור עליות אצל מטופל ללא טיפול.', src: ['ecg2-atrial:p36'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'הקצב מהיר ולא סדיר, ללא גלי P ברורים.', src: ['ecg2-atrial:p41'] }
        ]
      }
    ],
    related: {
      conditions: ['afib', 'paf', 'caf', 'stroke'],
      treatments: [],
      medications: [],
      tests: ['ecg', 'atrial-kick']
    },
    quiz: [
      { q: 'מה מתאר RAF (Rapid) בפרפור עליות?', options: ['התקף של פרפור עליות אצל מטופל ללא טיפול', 'פרפור עליות כרוני שאינו חוזר לסינוס', 'פרפור עליות שנמשך עד 7 ימים', 'רפרוף עליות עם יחס הולכה 2:1'], answer: 0, explain: 'RAF (Rapid) הוא התקף של פרפור עליות אצל מטופל ללא טיפול.', src: ['ecg2-atrial:p36'] },
      { q: 'איזה קיצור מתאים לפרפור עליות מהיר (Rapid)?', options: ['PAF', 'CAF', 'RAF', 'SVT'], answer: 2, explain: 'RAF הוא קיצור של Rapid (מהיר). PAF הוא פרפור עליות ספונטני, ו-CAF הוא פרפור עליות כרוני.', src: ['ecg2-atrial:p41'] }
    ]
  },
  {
    id: 'afib',
    nameHe: 'פרפור עליות',
    nameEn: 'Atrial Fibrillation (AF)',
    aka: ['AF', 'AFib', 'Atrial Fibrillation', 'פרפור'],
    category: 'atrial',
    summary: 'מוקדים אוטופיים רבים בעליות מייצרים חשמל ללא כיוון אחד אלא רצף, ואין סינכרוניזציה בין העליות לחדרים. באק"ג הקצב לא סדיר, אין גלי P ברורים, ויש גלי F רבים.',
    ecg: { gen: 'afib', variants: ['rvr'], real: ['AFIB'] },
    criteria: {
      rhythm: 'לא סדיר (מרווחי R-R משתנים)',
      rate: 'עליות 350–600; חדרים 120–200',
      p: 'לא מזוהים; אינם סדירים ("דשא", "רעד בבסיס")',
      pr: 'לא ניתן למדוד',
      qrs: 'בד"כ תקין (צר)',
      other: 'יחס P:QRS 1 : גלי F רבים'
    },
    criteriaSrc: ['ecg2-atrial:p33', 'ecg2-atrial:p32'],
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'מוקדים אוטופיים רבים מייצרים חשמל ללא כיוון אחד, אלא רצף.', src: ['ecg2-atrial:p32'] },
          { t: 'בשני הפרוזדורים יש גלים מסתובבים מרובים (wavelets).', src: ['ecg2-atrial:p32'] },
          { t: 'הפרפור עלול להיות כרוני.', src: ['ecg2-atrial:p33'] },
          { t: 'Atrial Fibrillation (וגם RAF, CAF ו-PAF) מסווג לאזור ה-Atrium, יחד עם PAC.', src: ['ecg5-electrolytes:p8'] }
        ]
      },
      {
        kind: 'types', title: 'סוגי הפרפור',
        items: [
          { t: 'PAF (Paroxysmal) – נמשך עד 7 ימים והולך ובא בצורה ספונטנית (ראו פרפור עליות פרוקסיזמלי).', src: ['ecg2-atrial:p36'] },
          { t: 'CAF (Chronic/Permanent) – לא חוזר לסינוס, גם לאחר מתן תרופות או לאחר התערבות כירורגית (ראו פרפור עליות כרוני).', src: ['ecg2-atrial:p36'] },
          { t: 'RAF (Rapid) – התקף אצל מטופל ללא טיפול (ראו פרפור עליות מהיר).', src: ['ecg2-atrial:p36'] }
        ]
      },
      {
        kind: 'mechanism', title: 'השפעה המודינמית',
        items: [
          { t: 'אין סינכרוניזציה (תיאום) בין התכווצות העליות להתכווצות החדרים.', src: ['ecg2-atrial:p35'] },
          { t: 'התגובה החדרית המהירה גורמת לירידה בזמן מילוי החדר וב-Stroke Volume.', src: ['ecg2-atrial:p35'] },
          { t: 'אובדן ה-Atrial Kick, שכולל 25%–30% מה-Cardiac Output.', src: ['ecg2-atrial:p35'] },
          { t: 'בפרפור עליות נמצאים מרקרים: Endothelin 1, CRP (C Reactive protein) ו-Interleukin 6.', src: ['ecg2-atrial:p35'] }
        ]
      },
      {
        kind: 'causes', title: 'גורמים וגורמי סיכון',
        items: [
          { t: 'גיל.', src: ['ecg2-atrial:p34'] },
          { t: 'גברים.', src: ['ecg2-atrial:p34'] },
          { t: 'השמנה ושימוש באלכוהול.', src: ['ecg2-atrial:p34'] },
          { t: 'HTN, סוכרת ו-CVA.', src: ['ecg2-atrial:p34'] },
          { t: 'מחלות כליות.', src: ['ecg2-atrial:p34'] },
          { t: 'פעילות יתר של בלוטת התריס.', src: ['ecg2-atrial:p34', 'ecg2-atrial:p30'] },
          { t: 'אי ספיקת לב ובעיות במסתם המיטרלי.', src: ['ecg2-atrial:p34'] },
          { t: 'מומי לב או גנטיקה.', src: ['ecg2-atrial:p34'] },
          { t: 'ניתוחים לב ומחלות לב רבות.', src: ['ecg2-atrial:p34'] }
        ]
      },
      {
        kind: 'symptoms', title: 'סימנים',
        items: [
          { t: 'אי ספיקת לב, קוצר נשימה, עייפות וחולשה, חוסר סבילות לפעילות גופנית ופלפיטציות.', src: ['ecg2-atrial:p35'] },
          { t: 'תת לחץ דם, כאבים במפרקים ובצקת ריאות.', src: ['ecg2-atrial:p35'] },
          { t: 'ירידה במצב ההכרה.', src: ['ecg2-atrial:p35'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים',
        items: [
          { t: 'עלול לגרום לשבץ מוחי, מוות, דמנציה וכישלון לבבי.', src: ['ecg2-atrial:p36'] },
          { t: 'סיכון ל-Stroke, Dementia ו-pulmonary emboly.', src: ['ecg2-atrial:p36'] },
          { t: 'אם נוצר קריש בלב הימני: אי ספיקת לב ומוות.', src: ['ecg2-atrial:p36'] }
        ]
      },
      {
        kind: 'ecg', title: 'באק"ג',
        items: [
          { t: 'קיצוב לא סדיר; קצב העליות 350–600 וקצב החדרים 120–200; QRS בד"כ תקין; גלי P לא מזוהים ולא סדירים ("דשא", "רעד בבסיס"); מרווח PR לא ניתן למדוד; יחס P:QRS 1 : גלי F רבים.', src: ['ecg2-atrial:p33'] },
          { t: 'מרווחי R-R לא שווים, QRS צרים, וגלי P לא מסומנים.', src: ['ecg2-atrial:p32'] },
          { t: 'בליד I: הקצב לא סדיר, לא מזוהים גלי P, יש רעד בבסיס ו-QRS צרים.', src: ['ecg2-atrial:p34'] },
          { t: 'QRS צרים ולא סדירים (מרווחי R-R משתנים), קו בסיס עם גלים לא מוגדרים, ללא גלי P ברורים.', src: ['ecg5-electrolytes:p18'] },
          { t: 'קצב לא סדיר, גלי P לא ברורים, קו בסיס לא ברור ב-II, III ו-aVF; QRS צרים.', src: ['ecg5-electrolytes:p25'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'Cardioversion (היפוך חשמלי): לעיתים קרובות מצליח להפוך את הקצב לקצב סינוס. לא עושים במצבים של הרעלת Digoxin או Hypokalemia.', src: ['ecg2-atrial:p37'] },
          { t: 'Ablation (צריבה) – אחרי EPS.', src: ['ecg2-atrial:p37'] },
          { t: 'אם עברו יותר מ-48 שעות יש לבצע אקו לב (TEE), כדי לוודא שאין קרישי דם בעלייה השמאלית של הלב.', src: ['ecg2-atrial:p37'] },
          { t: 'ניתן לבצע את הפרוצדורות לאחר אנטיקואגולציה (Warfarin) במשך 3 שבועות, עם INR ~3.', src: ['ecg2-atrial:p37'] },
          { t: 'לפני Cardioversion אלקטיבית מפסיקים את מתן Digoxin 48 שעות קודם.', src: ['ecg2-atrial:p37'] },
          { t: 'Coumadin (Warfarin) עם INR בין 2 ל-3; מתחילים עם Clexane ו-Heparin.', src: ['ecg2-atrial:p39'] },
          { t: 'אצל חולים עם נטייה רבה לדימום ניתן להחליף את Coumadin ב-Aspirin.', src: ['ecg2-atrial:p39'] },
          { t: 'תרופות חדשות: Eliquis, Xarelto ו-Pradaxa, הנקראות N.O.A.C. או D.O.A.C. (Direct/New oral anticoagulants); הן פועלות ישירות על גורמי קרישה.', src: ['ecg2-atrial:p39'] },
          { t: 'חולים שעברו השתלת Stent בעורקים כליליים צריכים לקבל בנוסף Clopidogrel (Plavix).', src: ['ecg2-atrial:p39'] },
          { t: 'יש ללמד מטופלים שמקבלים נוגדי קרישה לדווח על דימומים, גם בזמן צחצוח שיניים.', src: ['ecg2-atrial:p39'] },
          { t: 'תרופות להפרעות קצב: Sotalol או Amiodarone, Flecainide, Ibutilide ו-Propafenone.', src: ['ecg2-atrial:p39'] },
          { t: 'טיפול Watchman לסגירת כיס בעלייה שמאלית (Left atrial appendage) – לצעירים ולמי שלא יכולים לקבל נוגדי קרישה לטווח ארוך.', src: ['ecg2-atrial:p39'] },
          { t: 'טיפול כירורגי (MAZE procedure): במהלך ניתוח לב פתוח מניחים "טפרים" במקומות מסוימים בלב, שמונעים העברת גירוי לא תקין; הם דומים לצלקות של צריבה.', src: ['ecg2-atrial:p39'] },
          { t: 'ב-ICD ברשימה "למטופלים" מופיע Atrial Fibrillation.', src: ['ecg4-pacemakers-blocks:p30'] },
          { t: 'בטיפול ב-VT: אם פעילות החדרים לא סדירה, בד"כ קיים AF, וצריך לטפל בו.', src: ['ecg3-ventricular:p18'] }
        ]
      },
      {
        kind: 'diagnosis', title: 'בדיקות',
        items: [
          { t: 'TEE – Transesophageal Echo (אקו לב דרך הוושט), שמציג את LA, LV ו-LAA.', src: ['ecg2-atrial:p38'] }
        ]
      },
      {
        kind: 'notes', title: 'הערות',
        items: [
          { t: 'שימי לב: בחומר הקורס מופיעים ערכי INR שונים בהקשר של הפרוצדורות: INR ~3 ו-2–3. בנוגדי הקרישה (Coumadin) מופיע INR בין 2 ל-3.', src: ['ecg2-atrial:p37', 'ecg2-atrial:p39'] }
        ]
      }
    ],
    teacherNotes: [
      { t: 'לזכור בעל פה: Class IV (Verapamil, Diltiazem) מופיע בקבוצה של SVT ושל AF בתרופות להפרעות קצב.', src: ['ecg3-ventricular:p25'] }
    ],
    related: {
      conditions: ['aflutter', 'paf', 'caf', 'raf', 'pac', 'svt', 'heart-failure', 'stroke', 'pulmonary-embolism', 'hypertension', 'valvular-disease', 'digitalis-toxicity', 'hypok', 'tachyarrhythmia', 'dysrhythmia', 'acs', 'mi', 'diabetes', 'hypotension', 'pulmonary-edema', 'cardiomyopathy', 'vt'],
      treatments: ['cardioversion', 'ablation', 'maze', 'icd', 'treat-underlying-cause'],
      medications: ['amiodarone', 'sotalol', 'class-i-antiarrhythmics', 'beta-blockers', 'calcium-channel-blockers', 'digoxin', 'warfarin', 'doac', 'heparin', 'aspirin', 'clopidogrel', 'anticoagulants', 'antiarrhythmic-classes', 'adenosine'],
      tests: ['tee', 'eps', 'inr', 'crp', 'atrial-kick', 'ecg', 'holter-monitor', 'vital-signs', 'cardiac-output', 'stroke-volume']
    },
    quiz: [
      { q: 'מה קורה בפרפור עליות?', options: ['מוקד יחיד בצומת ה-SA מאיץ את הקצב', 'מוקדים אוטופיים רבים יוצרים חשמל, והחשמל אינו יוצר כיוון אחד אלא רצף', 'מסלול חוזר סביב מסתם הטריקוספיד', 'חסם הולכה ב-AV מדרגה שלישית'], answer: 1, explain: 'בפרפור עליות מוקדים אוטופיים רבים מייצרים חשמל, והחשמל אינו יוצר כיוון אחד אלא רצף.', src: ['ecg2-atrial:p32'] },
      { q: 'מהו טווח הקצב של העליות בפרפור עליות?', options: ['75–150', '350–600', '250–400', '100–280'], answer: 1, explain: 'בפרפור עליות קצב העליות הוא 350–600 פעימות בדקה, וקצב החדרים הוא 120–200.', src: ['ecg2-atrial:p33'] },
      { q: 'אם עברו יותר מ-48 שעות לפני Cardioversion או Ablation בפרפור עליות, מה חייבים לעשות?', options: ['בדיקת INR בלבד', 'בדיקת הולטר של 24 שעות', 'בדיקת EPS בלבד', 'אקו לב דרך הוושט (TEE) לוודא חוסר קרישי דם בעלייה השמאלית'], answer: 3, explain: 'אם עברו יותר מ-48 שעות לפני Cardioversion או Ablation, חייבים לבצע TEE כדי לוודא חוסר קרישי דם בעלייה השמאלית.', src: ['ecg2-atrial:p37'] },
      { q: 'אילו תרופות מתחילים לצד Coumadin (INR בין 2 ל-3) בטיפול נוגד קרישה בפרפור עליות?', options: ['Sotalol או Amiodarone', 'Clopidogrel (Plavix)', 'Clexane, Heparin', 'Digoxin'], answer: 2, explain: 'לצד Coumadin (INR בין 2 ל-3) מתחילים ב-Clexane ו-Heparin. לחולים עם נטייה רבה לדימום קיימת החלפה ל-Aspirin.', src: ['ecg2-atrial:p39'] }
    ]
  },
  {
    id: 'accessory-pathways',
    nameHe: 'מסלולים עוקפים',
    nameEn: 'Accessory pathways',
    aka: ['Accessory pathways', 'מסלול עוקף', 'מסלולים עוקפים'],
    category: 'junctional',
    summary: 'מסלולים עוקפים הם מסלולים שעוברים לא דרך צומת ה-AV (AVN). הטיפול בהם הוא צריבה (Ablation), וסיבוכי הצריבה כוללים התנקבות שריר הלב ו-Tamponada.',
    sections: [
      {
        kind: 'definition', title: 'מהו?',
        items: [
          { t: 'מסלולים עוקפים – מסלולים שעוברים לא דרך ה-AVN.', src: ['ecg3-ventricular:p38'] }
        ]
      },
      {
        kind: 'treatment', title: 'טיפול',
        items: [
          { t: 'טיפול נוסף: Ablation – צריבת תאים במסלולים העוקפים.', src: ['ecg3-ventricular:p38'] }
        ]
      },
      {
        kind: 'complications', title: 'סיבוכים של הצריבה',
        items: [
          { t: 'התנקבות שריר הלב ו-Tamponada.', src: ['ecg3-ventricular:p38'] }
        ]
      }
    ],
    related: {
      conditions: ['svt', 'cardiac-tamponade'],
      treatments: ['ablation'],
      medications: [],
      tests: ['eps']
    },
    quiz: [
      { q: 'מה מושמד בטיפול Ablation במסלולים עוקפים?', options: ['שסתום המיטרל כולו', 'צומת ה-SA (SA Node) כולו', 'חדר שמאל בלבד', 'תאים במסלולים עוקפים שעוברים לא דרך ה-AVN'], answer: 3, explain: 'בטיפול Ablation צורבים את התאים במסלולים העוקפים שעוברים לא דרך ה-AVN.', src: ['ecg3-ventricular:p38'] },
      { q: 'איזה סיבוך עלול להיגרם מ-Ablation?', options: ['הרעלת Digoxin', 'חסם AV מלא', 'התנקבות שריר הלב ו-Tamponada', 'אובדן לכידה'], answer: 2, explain: 'הסיבוכים של Ablation כוללים התנקבות שריר הלב ו-Tamponada.', src: ['ecg3-ventricular:p38'] }
    ]
  }
);
