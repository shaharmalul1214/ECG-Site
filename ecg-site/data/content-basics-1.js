window.CONTENT = window.CONTENT || {};
(CONTENT.basics = CONTENT.basics || []).push(
  {
    id: 'heart-anatomy',
    order: 0,
    title: 'אנטומיה ופיזיולוגיה בסיסית של הלב',
    intro: 'מיקום הלב, דפנותיו, החללים והמסתמים שבו, זרימת הדם בתוכו והעורקים הכליליים.',
    src: ['hemodynamics-tests:p2', 'hemodynamics-tests:p3', 'hemodynamics-tests:p4', 'hemodynamics-tests:p7', 'hemodynamics-tests:p9', 'hemodynamics-tests:p10', 'cad6-coronary:p2'],
    blocks: [
      { type: 'text', title: 'מיקום הלב וצורתו', items: [
        { t: 'בסיס הלב נמצא בחלק העליון, וחוד הלב (**Apex**) נמצא בחלק התחתון.', src: ['hemodynamics-tests:p2'] }
      ] },
      { type: 'text', title: 'דפנות הלב והפריקרדיום', items: [
        { t: 'דופן הלב בנויה משלוש שכבות: **Endocardium**, **Myocardium** ו-**Epicardium**.', src: ['hemodynamics-tests:p3'] },
        { t: 'שכבות הקרום (פריקרדיום): **Pericardial space**, **Visceral pericardium** ו-**Parietal pericardium**.', src: ['hemodynamics-tests:p3'] }
      ] },
      { type: 'text', title: 'חללים, מסתמים ומחיצות', items: [
        { t: 'שני הפרוזדורים הם **Right atrium** ו-**Left atrium**; שני החדרים הם **Right ventricle** ו-**Left ventricle**.', src: ['hemodynamics-tests:p3'] },
        { t: 'בצד ימין של הלב נמצאים המסתמים **Tricuspid valve** ו-**Pulmonic valve**; בצד שמאל נמצאים **Mitral valve** ו-**Aortic valve**.', src: ['hemodynamics-tests:p3'] },
        { t: 'המחיצות הן **Interatrial septum** (בין הפרוזדורים) ו-**Interventricular septum** (בין החדרים).', src: ['hemodynamics-tests:p3'] },
        { t: 'המבנים **Papillary muscle** ו-**Chordae tendineae** עוזרים למסתמי ה-AV להישאר סגורים בזמן Ventricular Systole.', src: ['hemodynamics-tests:p3', 'hemodynamics-tests:p7'] }
      ] },
      { type: 'text', title: 'זרימת הדם בלב', items: [
        { t: 'דם לא מחומצן נקרא **Unoxygenated blood**, ודם מחומצן נקרא **Oxygenated blood**.', src: ['hemodynamics-tests:p3'] },
        { t: 'כלי הדם בלב ובסביבתו: **Superior vena cava**, **Inferior vena cava**, **Pulmonary veins**, **Right / Left pulmonary artery**, **Aortic arch** ו-**Descending aorta**.', src: ['hemodynamics-tests:p3'] }
      ] },
      { type: 'text', title: 'מחזור הלב והלחץ הממוצע', items: [
        { t: '**Diastole** – הרפיית החדרים; **Systole** – כיווץ החדרים.', src: ['hemodynamics-tests:p4'] },
        { t: '**MAP** (Mean Arterial Pressure) = (2xDBP+SBP)/3.', src: ['hemodynamics-tests:p4'] },
        { t: 'הספקת דם לאברים חשובים: מוח וכליות.', src: ['hemodynamics-tests:p4'] }
      ] },
      { type: 'text', title: 'העורקים והורידים הכליליים', items: [
        { t: 'העורקים הכליליים: **Left Main Coronary**, **Right Coronary**, **Circumflex** ו-**Left Anterior Descending**.', src: ['hemodynamics-tests:p9'] },
        { t: 'ענפי העורקים: **Anterior descending branch of left coronary artery** ו-**Circumflex branch of left coronary artery**; בתצוגה האחורית מופיע גם **Posterior descending branch of right coronary artery**.', src: ['hemodynamics-tests:p10'] },
        { t: 'הורידים הכליליים: **Coronary sinus**.', src: ['hemodynamics-tests:p10'] },
        { t: 'מוצא העורקים הכליליים נמצא ליד **Aortic valve**.', src: ['hemodynamics-tests:p10'] }
      ] },
      { type: 'text', title: 'שכבות דופן העורק', items: [
        { t: '**Tunica intima** (**Endothelium**; **Subendothelial layer**; **Internal elastic membrane**).', src: ['cad6-coronary:p2'] },
        { t: '**Tunica media** (**smooth muscle and elastic fibers**); **External elastic membrane**.', src: ['cad6-coronary:p2'] },
        { t: '**Tunica externa** (**collagen fibers**); כמו כן מופיעים **Vasa vasorum** ו-**Lumen**.', src: ['cad6-coronary:p2'] },
        { t: 'ה-Intima מפרישה **PGE** (פרוסטגלנדינים), שמונעים הדבקות טסיות.', src: ['cad6-coronary:p2'] },
        { t: '**NO** (Nitric Oxide) גורם להרפיה של שריר החלק ב-Media.', src: ['cad6-coronary:p2'] },
        { t: '**Desmosomes** הם חלבונים שאחראים על הדבקה של תאי אפיתל אחד לשני.', src: ['cad6-coronary:p2'] },
        { t: 'על פני השכבה נמצאים מולקולות **Selectins**, שיוצרות קשר חלש ורגעי עם תאי דלקת.', src: ['cad6-coronary:p2'] }
      ] },
      { type: 'note', t: 'לזכור: שלושת העורקים הבאים: **Right coronary artery**, **Circumflex branch of left coronary artery** ו-**Anterior descending branch of left coronary artery**, ומוצאם ליד מסתם האבי (**Aortic valve**).', src: ['hemodynamics-tests:p10'] }
    ],
    quiz: [
      { q: 'היכן נמצא חוד הלב (Apex) ביחס לבסיס הלב?', options: ['למעלה, ליד בסיס הלב', 'למטה', 'בצד ימין בלבד', 'בין שני הפרוזדורים'], answer: 1, explain: 'בסיס הלב נמצא למעלה, וחוד הלב (Apex) נמצא למטה.', src: ['hemodynamics-tests:p2'] },
      { q: 'מה קורה בזמן Systole של החדרים?', options: ['הרפיית החדרים', 'הרפיית הפרוזדורים בלבד', 'מילוי החדרים בדם בלבד', 'כיווץ החדרים'], answer: 3, explain: 'Systole – כיווץ החדרים. Diastole – הרפיית החדרים.', src: ['hemodynamics-tests:p4'] },
      { q: 'מהו Unoxygenated blood?', options: ['מסתם מיטרלי', 'דם מחומצן', 'דם לא מחומצן', 'מחיצה בין הפרוזדורים'], answer: 2, explain: 'Unoxygenated blood = דם לא מחומצן; Oxygenated blood = דם מחומצן.', src: ['hemodynamics-tests:p3'] },
      { q: 'איזו נוסחה משמשת לחישוב MAP (Mean Arterial Pressure)?', options: ['(2xDBP+SBP)/3', '(SBP+DBP)/2', '(2xSBP+DBP)/3', 'SBP-DBP'], answer: 0, explain: 'MAP = (2xDBP+SBP)/3.', src: ['hemodynamics-tests:p4'] }
    ]
  },
  {
    id: 'cardiac-cells',
    order: 1,
    title: 'תאי הלב ופוטנציאל פעולה',
    intro: 'שני סוגי תאי הלב, שלוש התכונות החשמליות של תאי השריר, ופוטנציאל הפעולה בתאי הלב.',
    src: ['hemodynamics-tests:p11', 'hemodynamics-tests:p59', 'hemodynamics-tests:p60'],
    blocks: [
      { type: 'text', title: 'שני סוגי תאי לב', items: [
        { t: '**Myocardial cells** (תאי שריר הלב) הם תאים **מכניים**: ניתן לגרות אותם חשמלית, אך הם **Cannot generate electricity** (אינם יכולים ליצור חשמל).', src: ['hemodynamics-tests:p59'] },
        { t: '**Pacemaker cells** (תאי קוצב) הם תאים **חשמליים**: הם **Spontaneously generate electrical impulses** (מייצרים דחפים חשמליים באופן ספונטני) ו-**Conduct electrical impulses** (מעבירים דחפים חשמליים).', src: ['hemodynamics-tests:p59'] }
      ] },
      { type: 'text', title: 'שלוש התכונות החשמליות של תאי השריר', items: [
        { t: '**Automaticity** (אוטומטיות) – יכולת תאי שריר הלב ליצור גירוי חשמלי.', src: ['hemodynamics-tests:p11'] },
        { t: '**Excitability** (אקסיטביליטי) – יכולת תאי שריר הלב להגיב לגירוי חשמלי.', src: ['hemodynamics-tests:p11'] },
        { t: '**Conductivity** (קונדוקטיביות) – יכולת תאי שריר הלב להעביר את הגירוי החשמלי.', src: ['hemodynamics-tests:p11'] }
      ] },
      { type: 'text', title: 'פוטנציאל הפעולה', items: [
        { t: 'פוטנציאל הפעולה של תאי הלב מתואר בנפרד עבור **myocardial cells / Purkinje fibers** ועבור **Sinus and AV nodal cells**.', src: ['hemodynamics-tests:p59'] },
        { t: 'מחוץ לתא ה-Na+ גבוה; בתוך התא ה-K+ גבוה.', src: ['hemodynamics-tests:p60'] },
        { t: 'כשתעלות נתרן מהירות נפתחות, המתח עולה.', src: ['hemodynamics-tests:p60'] }
      ] },
      { type: 'note', t: 'לזכור: תאי קוצב = חשמל; מיוקרדיום = עיקר התאים.', src: ['hemodynamics-tests:p59'] }
    ],
    quiz: [
      { q: 'איזו תכונה של תאי שריר הלב מתארת את היכולת ליצור גירוי חשמלי?', options: ['Excitability (אקסיטביליטי)', 'Conductivity (קונדוקטיביות)', 'Automaticity (אוטומטיות)', 'Mechanical (מכניות)'], answer: 2, explain: 'Automaticity = יכולת ליצור גירוי חשמלי; Excitability = להגיב לגירוי; Conductivity = להעביר את הגירוי.', src: ['hemodynamics-tests:p11'] },
      { q: 'איזה משפט נכון לגבי תאי שריר הלב (Myocardial cells)?', options: ['הם מייצרים דחפים חשמליים באופן ספונטני', 'ניתן לגרות אותם חשמלית, אך אינם יכולים ליצור חשמל', 'הם תאים חשמליים בעיקרם', 'הם מעבירים דחפים בלבד ואינם מתכווצים'], answer: 1, explain: 'תאי שריר הלב הם מכניים: ניתן לגרות אותם חשמלית, אך אינם יכולים ליצור חשמל.', src: ['hemodynamics-tests:p59'] },
      { q: 'איזה תיאור של תאי קוצב (Pacemaker cells) נכון?', options: ['תאים מכניים בלבד', 'אינם מעבירים דחפים חשמליים', 'אינם יכולים ליצור חשמל', 'מייצרים דחפים חשמליים באופן ספונטני'], answer: 3, explain: 'תאי קוצב הם תאים חשמליים: מייצרים דחפים חשמליים באופן ספונטני ומעבירים דחפים חשמליים.', src: ['hemodynamics-tests:p59'] }
    ]
  },
  {
    id: 'conduction',
    order: 2,
    title: 'מערכת ההולכה בלב',
    intro: 'מסלול הגירוי החשמלי מה-SA node עד סיבי Purkinje, והקצב של כל מרכיב במערכת ההולכה.',
    src: ['ecg1-basics:p2', 'ecg1-basics:p4', 'ecg1-basics:p12', 'hemodynamics-tests:p61', 'hemodynamics-tests:p62', 'hemodynamics-tests:p63', 'hemodynamics-tests:p64', 'hemodynamics-tests:p65', 'hemodynamics-tests:p67', 'ecg2-atrial:p21', 'ecg2-atrial:p30', 'ecg2-atrial:p32', 'cad6-coronary:p27'],
    blocks: [
      { type: 'text', title: 'סדר ההולכה', items: [
        { t: '**SA node** (קוצב ראשי) → **AV node** → **Bundle of His** → **Bundle Branches** (ענף ימני ושמאלי) → **Purkinje fibers**.', src: ['ecg1-basics:p2', 'hemodynamics-tests:p65'] },
        { t: 'הגירוי יוצא מה-Sinus node אל ה-AV node, משם אל ה-Bundle of His, מתפצל לשני הענפים, ועובר לאורך דפנות החדרים עד סיבי Purkinje.', src: ['ecg1-basics:p2'] },
        { t: 'מערכת ההולכה מסומנת בלב עם: **Sinoatrial node**, **Atrioventricular node**, **His bundle**, **Left posterior bundle**, **Right bundle**, **Purkinje fibres** (וכן **Bachmann\'s bundle**).', src: ['ecg1-basics:p4'] }
      ] },
      { type: 'table', title: 'מרכיבי מערכת ההולכה', head: ['מרכיב', 'מיקום', 'קצב', 'תפקיד'], rows: [
        ['SA node (קוצב ראשי)', 'חלק העליון של העליה הימנית, ליד פתח ה-Vena Cava', '60-100 פעימות לדקה', 'מקור לקיצוב הלב באופן תקין; קובע את קצב הלב'],
        ['AV node (קוצב משני)', 'עלייה ימנית, בחלק התחתון של המחיצה (Septum)', '40-60 פעימות לדקה', 'מעביר את הגירוי; עיכוב רצוי בהעברת הגירוי בין העליות לחדרים'],
        ['Bundle of His', 'מתפצל לסיב ימני ושמאלי (Right ו-Left Bundle Branch)', '30-40 פעימות לדקה', 'באופן תקין לא פועל כקוצב; משמש להעברת גירויים חשמליים בלבד'],
        ['Purkinje fibers', 'שריר החדרים', '30-40 פעימות לדקה', 'מעבירים את הגירוי החשמלי דרך הקיר העבה של החדרים; הגירוי גורם להתכווצות המכנית של החדר (סיסטולה)']
      ], src: ['hemodynamics-tests:p61', 'hemodynamics-tests:p62', 'hemodynamics-tests:p63', 'hemodynamics-tests:p64'] },
      { type: 'text', title: 'מסלולי ההולכה מה-SA node', items: [
        { t: 'מסלולי ההולכה הבין-צומתיים (Internodal Tract) הם Anterior, Middle ו-Posterior, והם מוליכים מהקוצב הראשי אל ה-AV node. לצידם מופיע גם Bachmann\'s Bundle.', src: ['hemodynamics-tests:p61'] }
      ] },
      { type: 'text', title: 'AV node – התפקיד והעיכוב', items: [
        { t: 'עיכוב רצוי בהעברת הגירוי בין העליות לחדרים.', src: ['hemodynamics-tests:p62'] },
        { t: '**Atrial kick** – "פוש כוח" בסוף התכווצות העליות ומילוי החדרים (בסוף דיאסטולה חדרית).', src: ['hemodynamics-tests:p62', 'hemodynamics-tests:p67'] }
      ] },
      { type: 'text', title: 'מערכת ההולכה בהפרעות העלייתיות', items: [
        { t: 'בהפרעות העלייתיות נזכרים המבנים **SA node**, **AV node** ו-**His Bundle**.', src: ['ecg2-atrial:p21'] },
        { t: 'ב-Atrial Flutter נזכר ה-**Sinus (SA) node**.', src: ['ecg2-atrial:p30'] },
        { t: 'ב-Atrial Fibrillation נזכרים **SA node**, **AV node**, **RV** ו-**LV**.', src: ['ecg2-atrial:p32'] }
      ] },
      { type: 'text', title: 'אוטם והעורקים הכליליים', items: [
        { t: '**Right Coronary Artery** – MI ימני, תחתון, עם פגיעה ב-SAN וב-AVN.', src: ['cad6-coronary:p27'] },
        { t: '**Circumflex Artery** – יכול להיות MI צדדי או אחורי, עם או בלי מעורבות של פגיעה ב-SAN וב-AVN.', src: ['cad6-coronary:p27'] },
        { t: '**Rt. Posterior Descending Artery** – MI אחורי, תחתון; יכולה להיות פגיעה ב-SAN וב-AVN.', src: ['cad6-coronary:p27'] }
      ] },
      { type: 'widget', widget: 'conduction' },
      { type: 'text', title: 'ההולכה והמחזור החשמלי באק"ג', items: [
        { t: 'מסלול ההולכה מוצג על המחזור הסכמטי: הקשת מעל גל P מייצגת את העליות ואת המעבר דרך ה-AV node, ומשם הגירוי ממשיך לאורך שני דפנות החדרים עד Purkinje.', src: ['ecg1-basics:p12'] }
      ] },
      { type: 'note', t: 'לזכור: QRS + T = חדרים.', src: ['ecg1-basics:p12'] },
      { type: 'exercise', q: 'מה הסדר הנכון של מסלול ההולכה בלב?', answer: 'SA node → AV node → Bundle of His → Bundle Branches → Purkinje fibers', explain: 'הגירוי יוצא מה-SA node, עובר ל-AV node, משם ל-Bundle of His, לענפי הצרור ולבסוף לסיבי Purkinje.', src: ['ecg1-basics:p2', 'hemodynamics-tests:p65'] }
    ],
    quiz: [
      { q: 'איפה נמצא ה-SA node (הקוצב הראשי)?', options: ['בחדר השמאלי, ליד מסתם האבי', 'בחלק התחתון של מחיצת הפרוזדורים', 'בחלק העליון של העליה הימנית, ליד פתח ה-Vena Cava', 'בענפי ה-Purkinje'], answer: 2, explain: 'ה-SA node נמצא בחלק העליון של העליה הימנית, ליד פתח ה-Vena Cava.', src: ['hemodynamics-tests:p61'] },
      { q: 'מהו קצב הפעולה הטבעי של ה-AV node (הקוצב המשני)?', options: ['60-100 פעימות לדקה', '40-60 פעימות לדקה', '30-40 פעימות לדקה', '120-150 פעימות לדקה'], answer: 1, explain: 'ה-AV node פועל בקצב של 40-60 פעימות לדקה. ה-SA node בקצב של 60-100 פעימות לדקה.', src: ['hemodynamics-tests:p62'] },
      { q: 'מה התפקיד של ה-AV node בהולכה?', options: ['קביעת קצב הלב כקוצב ראשי', 'העברת גירוי מהירה ללא עיכוב', 'העברת גירוי אל העליות בלבד', 'עיכוב רצוי בהעברת הגירוי בין העליות לחדרים'], answer: 3, explain: 'ה-AV node מעכב את העברת הגירוי בין העליות לחדרים, וזה עיכוב רצוי.', src: ['hemodynamics-tests:p62'] },
      { q: 'מה המשמעות של Atrial kick?', options: ['כיווץ החדרים בזמן הרפיית העליות', '"פוש כוח" בסוף התכווצות העליות ומילוי החדרים', 'האטה של הגירוי בתוך סיבי Purkinje', 'הגירוי של ענפי הצרור בלבד'], answer: 1, explain: 'Atrial kick – "פוש כוח" בסוף התכווצות העליות ומילוי החדרים.', src: ['hemodynamics-tests:p62'] }
    ]
  },
  {
    id: 'paper',
    order: 3,
    title: 'נייר האק"ג',
    intro: 'יחידות הזמן והמתח על נייר האק"ג: הקוביות הקטנות והגדולות ומה כל אחת מייצגת.',
    src: ['ecg1-basics:p5', 'ecg1-basics:p6', 'ecg1-basics:p21', 'ecg1-basics:p31'],
    blocks: [
      { type: 'table', title: 'יחידות הנייר', head: ['כיוון', 'קובייה קטנה', 'קובייה גדולה'], rows: [
        ['אופקי – זמן (Horizontally)', '0.04 שניות', '0.20 שניות'],
        ['אנכי – גובה / מתח (Vertically)', '1 מילימטר', '5 מילימטר (או 1/2 mV)']
      ], src: ['ecg1-basics:p5'] },
      { type: 'text', title: 'יחידות הזמן והמתח', items: [
        { t: 'אופקית (זמן): קובייה קטנה = 0.04 שניות; קובייה גדולה = 0.20 שניות.', src: ['ecg1-basics:p5'] },
        { t: 'אנכית (גובה): קובייה קטנה = 1 מילימטר; קובייה גדולה = 5 מילימטר (או 1/2 mV).', src: ['ecg1-basics:p5'] },
        { t: 'קובייה אחת = 0.04 sec / 0.1 mV.', src: ['ecg1-basics:p21'] },
        { t: 'הגדרות הרישום מופיעות כך: Speed 25 mm/sec; Limb 10 mm/mV; Chest 10 mm/mV.', src: ['ecg1-basics:p31'] }
      ] },
      { type: 'note', t: 'לזכור: כ-5 קוביות גדולות = 1 שנייה, ו-300 קוביות גדולות בדקה.', src: ['ecg1-basics:p5'] },
      { type: 'widget', widget: 'paper' },
      { type: 'exercise', q: 'כמה שניות מייצגות שלוש קוביות קטנות לאורך הציר האופקי, וכמה מילימטרים מייצגת קובייה גדולה אחת לאורך הציר האנכי?', answer: '3 × 0.04 = 0.12 שניות; קובייה גדולה אנכית = 5 מילימטר (1/2 mV).', explain: 'קובייה קטנה אופקית = 0.04 שניות, ולכן שלוש קוביות = 0.12 שניות. אנכית, קובייה קטנה = 1 מילימטר וקובייה גדולה = 5 מילימטר.', src: ['ecg1-basics:p5'] }
    ],
    quiz: [
      { q: 'כמה שניות מייצגת קובייה גדולה (אופקית) בנייר האק"ג?', options: ['0.04 שניות', '0.20 שניות', '0.12 שניות', '0.40 שניות'], answer: 1, explain: 'קובייה גדולה = 0.20 שניות; קובייה קטנה = 0.04 שניות.', src: ['ecg1-basics:p5'] },
      { q: 'כמה מילימטר מייצגת קובייה קטנה (אנכית)?', options: ['5 מילימטר', '10 מילימטר', '1 מילימטר', '0.5 מילימטר'], answer: 2, explain: 'קובייה קטנה = 1 מילימטר; קובייה גדולה = 5 מילימטר.', src: ['ecg1-basics:p5'] },
      { q: 'כמה קוביות גדולות עוברות בדקה אחת ברישום הסטנדרטי?', options: ['150', '60', '600', '300'], answer: 3, explain: 'ברישום הסטנדרטי עוברות 5 קוביות גדולות בשנייה, כלומר 300 בדקה.', src: ['ecg1-basics:p5'] },
      { q: 'מה מייצגת קובייה גדולה אנכית?', options: ['1 מילימטר או 0.1 mV', '5 מילימטר או 1/2 mV', '0.2 מילימטר', '10 מילימטר או 1 mV'], answer: 1, explain: 'קובייה גדולה אנכית = 5 מילימטר, או 1/2 mV.', src: ['ecg1-basics:p5'] }
    ]
  },
  {
    id: 'leads',
    order: 4,
    title: 'הלידים והאלקטרודות',
    intro: 'הלידים של האק"ג: שישה לידי גפיים ושישה לידי חזה, וסידור 12 הלידים ברצועה.',
    src: ['ecg1-basics:p7', 'ecg1-basics:p8', 'ecg1-basics:p9', 'ecg1-basics:p10', 'ecg1-basics:p24', 'ecg1-basics:p25', 'ecg2-atrial:p40', 'ecg2-atrial:p41', 'cad6-coronary:p28', 'cad6-coronary:p29', 'cad6-coronary:p64', 'cad6-coronary:p65', 'cad6-coronary:p66'],
    blocks: [
      { type: 'text', title: 'כמה לידים', items: [
        { t: 'באק"ג שלם מחברים **12 לידים**; המכשיר "מצלם" את הלב מ-12 זוויות שונות.', src: ['ecg1-basics:p7'] },
        { t: '**לידי גפיים (6):** מארבע אלקטרודות בגפיים נוצרים **L1, L2, L3, aVR, aVL, aVF**.', src: ['ecg1-basics:p8'] },
        { t: '**לידי חזה (6):** **V1–V6**.', src: ['ecg1-basics:p7'] }
      ] },
      { type: 'note', t: 'לזכור: 4 אלקטרודות בגפיים; 6 = 3×2 זוויות; ו-6 לידי החזה.', src: ['ecg1-basics:p7'] },
      { type: 'text', title: 'האלקטרודות והסימון שלהן', items: [
        { t: 'בחיבור הגפיים והחזה משתמשים באלקטרודות **RA**, **LA**, **RL**, **LL** ו-**V1–V6** (סה"כ 10 אלקטרודות).', src: ['ecg1-basics:p9'] },
        { t: '**RL** הוא אלקטרודת רגל ימין.', src: ['ecg1-basics:p9'] },
        { t: 'לידי חזה ימניים: **V1R–V6R**.', src: ['ecg1-basics:p9'] },
        { t: 'ציוד הרישום כולל כבל אלקטרודות רב-חוטי, קליפסים לגפיים ושש אלקטרודות חזה.', src: ['ecg1-basics:p10'] }
      ] },
      { type: 'note', t: 'לזכור: **V4R** הוא אחד מלידי החזה הימניים.', src: ['ecg1-basics:p9'] },
      { type: 'table', title: 'מיקום הלידים במעגל', head: ['ליד', 'מיקום במעגל'], rows: [
        ['AVR', 'שמאל-עליון'],
        ['I', 'ימין-עליון'],
        ['AVL', 'ימין (באמצע)'],
        ['II', 'ימין-תחתון'],
        ['AVF', 'תחתון'],
        ['III', 'שמאל-תחתון']
      ], src: ['ecg1-basics:p25'] },
      { type: 'table', title: '12 הלידים ברצועה', head: ['שורה', 'עמודה 1', 'עמודה 2', 'עמודה 3', 'עמודה 4'], rows: [
        ['שורה 1', 'I', 'aVR', 'V1', 'V4'],
        ['שורה 2', 'II', 'aVL', 'V2', 'V5'],
        ['שורה 3', 'III', 'aVF', 'V3', 'V6']
      ], src: ['ecg1-basics:p24'] },
      { type: 'text', title: 'קבוצות הלידים ברצועה', items: [
        { t: 'קבוצה 1: I, II, III', src: ['ecg1-basics:p24'] },
        { t: 'קבוצה 2: aVR, aVL, aVF', src: ['ecg1-basics:p24'] },
        { t: 'קבוצה 3: V1, V2, V3', src: ['ecg1-basics:p24'] },
        { t: 'קבוצה 4: V4, V5, V6', src: ['ecg1-basics:p24'] }
      ] },
      { type: 'text', title: 'פריסות נוספות של 12 הלידים', items: [
        { t: 'פריסה נוספת: שורות I, aVR, V1, V4 / II, aVL, V2, V5 / III, aVF, V3, V6, ומתחתיהן שלוש רצועות קצב מכותרות V1, II ו-V5.', src: ['ecg2-atrial:p40'] },
        { t: 'בפריסה אחרת: עמודה שמאלית – I, II, III, aVR, aVL, aVF; עמודה ימנית – V1–V6.', src: ['ecg2-atrial:p41'] },
        { t: 'בחומר על מחלות לב כליליות רצועות 12 הלידים מכותרות **Inferior**, **Anterior-Lateral** ו-**Lateral**.', src: ['cad6-coronary:p64', 'cad6-coronary:p65', 'cad6-coronary:p66'] }
      ] },
      { type: 'text', title: 'אזורי הלב לפי הלידים', items: [
        { t: '**אחורי – Posterior**: ב-V1–V3 מופיע גל R גבוה וצניחת מקטע ST.', src: ['cad6-coronary:p28'] },
        { t: 'האזורים לפי הלידים: **septal**, **Anterior – קידמי**, **קידמי רחב**, **Lateral – צדי** ו-**Inferior – תחתון**.', src: ['cad6-coronary:p28'] }
      ] },
      { type: 'text', title: 'דוגמאות: ST elevation ו-Reciprocal change', items: [
        { t: 'יש רצועות המכותרות **ST elevation in III** ו-**Reciprocal change in aVL**.', src: ['cad6-coronary:p29'] }
      ] },
      { type: 'widget', widget: 'leads' }
    ],
    quiz: [
      { q: 'כמה לידים כוללת רישום אק"ג סטנדרטי?', options: ['4', '6', '10', '12'], answer: 3, explain: 'לאק"ג שלם מחברים 12 לידים: 6 לידי גפיים ו-6 לידי חזה.', src: ['ecg1-basics:p7'] },
      { q: 'אילו לידים נוצרים משילוב ארבע אלקטרודות הגפיים?', options: ['V1, V2, V3, V4, V5, V6', 'I, V1, V4, aVF', 'I, II, III, aVR, aVL, aVF', 'aVR, aVL, V1, V2'], answer: 2, explain: 'מארבע אלקטרודות בגפיים נוצרים הלידים I, II, III, aVR, aVL, aVF.', src: ['ecg1-basics:p8'] },
      { q: 'אילו לידים הם לידי החזה?', options: ['I, II, III', 'V1–V6', 'aVR, aVL, aVF', 'RA, LA, RL, LL'], answer: 1, explain: 'לידי החזה הם V1–V6. I, II, III ו-aVR, aVL, aVF הם לידי גפיים, ו-RA, LA, RL, LL הם אלקטרודות גפיים ולא לידים.', src: ['ecg1-basics:p7'] },
      { q: 'איך נקראים לידי החזה הימניים?', options: ['V1R–V6R', 'V1–V6', 'aVR', 'RL'], answer: 0, explain: 'לידי החזה הימניים נקראים V1R–V6R.', src: ['ecg1-basics:p9'] }
    ]
  },
  {
    id: 'recording',
    order: 5,
    title: 'עקרונות רישום האק"ג',
    intro: 'איך זרם חשמלי שמתקרב או מתרחק מאלקטרודה נרשם על הנייר, ומה קובע את צורת הגל.',
    src: ['ecg1-basics:p11', 'ecg1-basics:p12'],
    blocks: [
      { type: 'text', title: 'כיוון הזרם ביחס לאלקטרודה', items: [
        { t: 'זרם **מתקרב** לאלקטרודה נרשם כחיובי – כלפי מעלה.', src: ['ecg1-basics:p11'] },
        { t: 'זרם **מתרחק** מהאלקטרודה נרשם כשלילי – כלפי מטה.', src: ['ecg1-basics:p11'] }
      ] },
      { type: 'text', title: 'מהירות הזרם', items: [
        { t: 'זרם המגיע **מהר** נרשם כזיז חד.', src: ['ecg1-basics:p11'] },
        { t: 'זרם המגיע **באיטיות** נרשם כגל רחב.', src: ['ecg1-basics:p11'] }
      ] },
      { type: 'text', title: 'עוצמת הזרם', items: [
        { t: 'עוצמת הזרם קשורה למסת השריר המתכווץ.', src: ['ecg1-basics:p11'] },
        { t: 'עוצמה חזקה תירשם כגבוהה; עוצמה נמוכה תירשם שטוחה יותר.', src: ['ecg1-basics:p11'] }
      ] },
      { type: 'widget', widget: 'waves' },
      { type: 'text', title: 'סדר ההולכה ורכיבי הגל', items: [
        { t: 'סדר ההולכה: SA node → AV node → Bundle of His → Bundle Branches → Purkinje fibers.', src: ['ecg1-basics:p12'] },
        { t: 'במחזור ה-אק"ג נזכרים הגלים P, PR, Q, R, S, T ומקטעי QRS + T.', src: ['ecg1-basics:p12'] }
      ] },
      { type: 'note', t: 'לזכור: דה-פולריזציה של החדרים = כיווץ של החדרים.', src: ['ecg1-basics:p12'] }
    ],
    quiz: [
      { q: 'איך נרשם על האק"ג זרם שמתקרב לאלקטרודה?', options: ['כלפי מטה (שלילי)', 'אינו נרשם', 'כלפי מעלה (חיובי)', 'קו ישר'], answer: 2, explain: 'זרם מתקרב נרשם כחיובי (כלפי מעלה); זרם מתרחק נרשם כשלילי (כלפי מטה).', src: ['ecg1-basics:p11'] },
      { q: 'איזה זרם נרשם כגל רחב (ולא כזיז חד)?', options: ['זרם שמגיע מהר', 'זרם שמגיע באיטיות', 'זרם מתרחק מהאלקטרודה בלבד', 'זרם חלש'], answer: 1, explain: 'זרם המגיע באיטיות נרשם כגל רחב; זרם המגיע מהר נרשם כזיז חד.', src: ['ecg1-basics:p11'] },
      { q: 'איך נרשמת על האק"ג עוצמה חזקה של זרם?', options: ['גבוהה', 'שטוחה', 'רחבה', 'חדה'], answer: 0, explain: 'עוצמה חזקה נרשמת כגבוהה; עוצמה נמוכה נרשמת שטוחה יותר.', src: ['ecg1-basics:p11'] }
    ]
  },
  {
    id: 'waves',
    order: 6,
    title: 'הגלים: P, QRS, T, U, Q, R, S, J',
    intro: 'הגלים באק"ג, מה כל אחד מייצג, ואיך בודקים אותם בשלבי הפענוח.',
    src: ['ecg1-basics:p12', 'ecg1-basics:p13', 'ecg1-basics:p14', 'ecg1-basics:p15', 'ecg1-basics:p16', 'ecg1-basics:p17', 'ecg1-basics:p34', 'ecg1-basics:p36', 'ecg1-basics:p37', 'ecg2-atrial:p16', 'ecg2-atrial:p22', 'ecg2-atrial:p26', 'ecg2-atrial:p27', 'ecg2-atrial:p33'],
    blocks: [
      { type: 'text', title: 'גל P', items: [
        { t: 'גל P מייצג את ההולכה החשמלית, שמתחילה ב-S.A Node ומתפשטת בתוך העליה.', src: ['ecg1-basics:p13'] },
        { t: 'הוא מייצג דה-פולריזציה (ובעקבותיה התכווצות) של שריר העליות.', src: ['ecg1-basics:p13'] },
        { t: 'אורך גל P הוא עד 0.11 שניות, והגובה שלו עד 2.5 מ"מ.', src: ['ecg1-basics:p13'] }
      ] },
      { type: 'text', title: 'קומפלקס QRS', items: [
        { t: 'הקומפלקס מייצג דה-פולריזציה (ובעקבותיה התכווצות) של שריר החדר.', src: ['ecg1-basics:p14'] },
        { t: '**Q** – הגל השלילי הראשון. תקין כשהוא פחות מ-0.04 שניות (בחומר הקורס היחידה מצוינת כ"מ"מ", ככל הנראה בטעות), ופחות מ-25% מהאמפליטודה (גובה) של גל R.', src: ['ecg1-basics:p14'] },
        { t: '**R** – הגל החיובי הראשון לאחר גל P.', src: ['ecg1-basics:p14'] },
        { t: '**S** – הגל השלילי הראשון לאחר גל R.', src: ['ecg1-basics:p14'] },
        { t: 'אורך QRS: פחות מ-0.10 שניות (2.5 קוביות קטנות).', src: ['ecg1-basics:p14', 'ecg1-basics:p15'] },
        { t: 'כל הגלים מתחילים ומסתיימים בקו האיזואלקטרי, וגם קומפלקס ה-QRS מסתיים בקו הזה.', src: ['ecg1-basics:p15'] },
        { t: 'נקודת הסיום של ה-QRS נקראת **J point**.', src: ['ecg1-basics:p15'] }
      ] },
      { type: 'note', t: 'שימי לב: בחומר הקורס מופיעים שני ערכים לרוחב QRS: מתחת ל-0.10 שניות (2.5 קוביות קטנות) ו-0.04 עד 0.12 שניות (1–3 קוביות קטנות).', src: ['ecg1-basics:p14', 'ecg1-basics:p15', 'ecg1-basics:p36'] },
      { type: 'text', title: 'גל T', items: [
        { t: 'גל T מייצג רה-פולריזציה (ובעקבותיה הרפיה) של החדר, והוא בא אחרי קומפלקס QRS.', src: ['ecg1-basics:p16'] }
      ] },
      { type: 'text', title: 'גל U', items: [
        { t: 'גל U מייצג רה-פולריזציה מאוחרת של סיבי Purkinje של החדר, ובא אחרי גל T.', src: ['ecg1-basics:p17'] },
        { t: 'גל U בדרך כלל קטן יותר מ-P. גל U תקין הוא 1/2 תא (בליד V2).', src: ['ecg1-basics:p17'] },
        { t: 'הקשרים שמוזכרים לגל U: **Hypokalemia** (אשלגן = פוטסיום), HTN ומחלות לב אחרות.', src: ['ecg1-basics:p17'] }
      ] },
      { type: 'text', title: 'הגלים בהפרעות קצב עלייתיות', items: [
        { t: 'ב-PAC מופיע גל P בודד ושונה.', src: ['ecg2-atrial:p16'] },
        { t: 'ב-SVT גל P עשוי להיות לא נראה (כשהוא מופיע יחד עם ה-QRS) או להופיע אחרי QRS. אם הוא נראה, הוא יהיה שלילי, כי הכיוון מגיע מאזור ה-AV.', src: ['ecg2-atrial:p22'] },
        { t: 'ב-Atrial Flutter גלי P נראים כ-"שיני מסור", והגלים האלה נקראים **גלי F**.', src: ['ecg2-atrial:p26'] },
        { t: 'ב-Atrial Flutter גל QRS יכול להיות נורמלי, לשנות את צורתו או להיעדר.', src: ['ecg2-atrial:p27'] },
        { t: 'ב-Atrial Fibrillation גלי P לא מזוהים ואינם סדירים, והקו מתואר כ"דשא" או כ"רעד בבסיס".', src: ['ecg2-atrial:p33'] }
      ] },
      { type: 'text', title: 'בדיקת הגלים בשלבי הפענוח', items: [
        { t: 'גלי P: בודקים האם הם מופיעים, האם לכל גל P מבנה דומה וקבוע, והאם כל גל P מופיע לפני כל QRS.', src: ['ecg1-basics:p34'] },
        { t: 'הגלים צריכים להיות אחידים ודומים, ויש לבדוק שהגירוי החשמלי הבסיסי ממשיך לחדרים.', src: ['ecg1-basics:p34'] },
        { t: 'QRS: בודקים האם הוא מופיע אחרי כל גל P, והאם צורתו קבועה וזהה. רוחב/משך: 0.04–0.12 שניות (1–3 קוביות קטנות).', src: ['ecg1-basics:p36'] },
        { t: 'ST וגל T: בודקים האם ה-QRS מסתיים (J point) בקו האיזואלקטרי, האם גל T חיובי או שלילי בהתאם לגל P, ומה צורתו וגובהו.', src: ['ecg1-basics:p37'] }
      ] },
      { type: 'widget', widget: 'waves' },
      { type: 'exercise', q: 'באיזה קו מסתיים קומפלקס QRS, ומה שמה של נקודת הסיום שלו?', answer: 'בקו האיזואלקטרי. נקודת הסיום נקראת J point.', explain: 'קומפלקס QRS מסתיים בקו האיזואלקטרי, ונקודת הסיום שלו נקראת J point.', src: ['ecg1-basics:p15'] }
    ],
    quiz: [
      { q: 'מה מייצג גל P באק"ג?', options: ['דה-פולריזציה והתכווצות של שריר החדרים', 'דה-פולריזציה והתכווצות של שריר העליות', 'רה-פולריזציה של החדרים', 'רה-פולריזציה של סיבי Purkinje'], answer: 1, explain: 'גל P: דה-פולריזציה (ובעקבותיה התכווצות) של שריר העליות.', src: ['ecg1-basics:p13'] },
      { q: 'מה מייצג גל T באק"ג?', options: ['דה-פולריזציה של העליות', 'התכווצות הפרוזדורים', 'רה-פולריזציה (ובעקבותיה הרפיה) של החדר', 'ההולכה ב-AV node'], answer: 2, explain: 'גל T: רה-פולריזציה (ובעקבותיה הרפיה) של החדר; בא אחרי QRS.', src: ['ecg1-basics:p16'] },
      { q: 'איזה גל מייצג רה-פולריזציה מאוחרת של סיבי Purkinje?', options: ['P', 'Q', 'T', 'U'], answer: 3, explain: 'גל U: רה-פולריזציה מאוחרת של סיבי Purkinje של החדר.', src: ['ecg1-basics:p17'] },
      { q: 'מה נחשב תקין לגובה גל Q בהשוואה לגל R?', options: ['פחות מ-25% מגובה R', 'יותר מ-50% מגובה R', 'שווה לגובה R', 'הוא תמיד גבוה מ-R'], answer: 0, explain: 'גל Q תקין כשהוא פחות מ-25% מהאמפליטודה של גל R.', src: ['ecg1-basics:p14'] }
    ]
  }
);
