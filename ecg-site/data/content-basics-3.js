window.CONTENT = window.CONTENT || {};
(CONTENT.basics = CONTENT.basics || []).push(
  {
    id: 'mi-ecg-changes',
    order: 14,
    title: 'שינויי ECG באוטם שריר הלב ותחומי הכלילים',
    intro: 'שלושה שינויים עיקריים באק"ג באוטם שריר הלב – היפוך T, עליית ST וגל Q – לפי אזור השריר שנפגע, יחד עם נקודת J, ירידת ST, ציר הזמן של האוטם, והלידים לפי תחומי הכלילים. מרווחי PR, ST ו-QT מוסברים בנושא "מרווחים ומקטעים", והלידים בנושא "הלידים והאלקטרודות".',
    src: ['cad6-coronary:p21', 'cad6-coronary:p22', 'cad6-coronary:p24', 'cad6-coronary:p25', 'cad6-coronary:p26', 'cad6-coronary:p27', 'cad6-coronary:p28', 'cad6-coronary:p29', 'cad6-coronary:p58', 'cad6-coronary:p59', 'cad6-coronary:p60', 'cad6-coronary:p61', 'cad6-coronary:p62', 'cad6-coronary:p63', 'cad6-coronary:p64', 'cad6-coronary:p65', 'cad6-coronary:p66'],
    blocks: [
      {
        type: 'text',
        title: 'ACS ואוטם שריר הלב',
        items: [
          { t: '**ACS** – תסמונת המאופיינת בהתקף חד של כאבים חזקים או לחץ בחזה, שללא התערבות מידית מביאה למוות תאי שריר הלב. אוטם שריר הלב = **MI**.', src: ['cad6-coronary:p21'] },
          { t: 'הסיבה לכך היא חסימה כמעט מלאה או מלאה של עורק כלילי.', src: ['cad6-coronary:p21'] },
          { t: '**רישום ראשון תוך 10 דקות** מהגעת המטופל, ואחריו רישומים חוזרים למעקב.', src: ['cad6-coronary:p25'] },
          { t: 'סימנים וסימפטומים של AP וחרדה: עור חיוור, קר ולח, Tachypnea ו-Tachycardia.', src: ['cad6-coronary:p22'] },
          { t: 'האבחון כולל **אק"ג 12 חיבורים**, בדיקות דם לביומרקרים ואקו לב.', src: ['cad6-coronary:p22'] },
          { t: 'ביומרקרים: Troponin, Creatine Kinase (CK) MB, Myoglobin.', src: ['cad6-coronary:p22'] }
        ]
      },
      {
        type: 'table',
        title: 'שלושת השינויים באק"ג לפי אזור השריר',
        head: ['אזור בשריר הלב', 'שינוי ב-ECG'],
        rows: [
          ['Zone of ischemia', 'היפוך T (T-wave inversion)'],
          ['Zone of injury', 'עליית מקטע ST (ST elevation)'],
          ['Zone of necrosis', 'גל Q חריג (Abnormal Q)']
        ],
        src: ['cad6-coronary:p25']
      },
      {
        type: 'text',
        title: 'נקודת J (J point)',
        items: [
          { t: 'נקודת J היא הנקודה שבה מסתיים קומפלקס QRS.', src: ['cad6-coronary:p25'] },
          { t: 'לגבי נקודת ה-J מופיעים הערכים: **חיבורי גפיים – 1 mm** ו-**חיבורי חזה – 2 mm**.', src: ['cad6-coronary:p25'] },
          { t: 'נקודת ה-J נמשכת **0.06–0.08 שנייה**.', src: ['cad6-coronary:p25'] },
          { t: 'דוגמה: 3 mm ST elevation (עליית ST של 3 mm) יחד עם נקודת ה-J.', src: ['cad6-coronary:p25'] }
        ]
      },
      {
        type: 'note',
        t: 'לזכור: צריכים 2 חיבורים צמודים, כלומר 2 לידים האחראים על אותו מקום.',
        src: ['cad6-coronary:p25']
      },
      {
        type: 'text',
        title: 'STEMI ו-NSTEMI',
        items: [
          { t: '**STEMI** – אוטם עם עליית ST.', src: ['cad6-coronary:p21'] },
          { t: '**NSTEMI** – אוטם ללא עליית ST.', src: ['cad6-coronary:p21'] },
          { t: 'Unstable Angina ו-Chronic Stable Angina מופיעים כחלק מסיווג זה.', src: ['cad6-coronary:p21'] },
          { t: 'סיווג האוטם כולל: **STEMI / NSTEMI**; מיקום בלב: inferior, posterior, lateral, anterior; זמן: old, acute, evolving.', src: ['cad6-coronary:p24'] }
        ]
      },
      {
        type: 'table',
        title: 'שינויים פיזיים בלב לאורך זמן',
        head: ['זמן מתחילת האירוע', 'מה קורה בשריר הלב'],
        rows: [
          ['אחרי 6 שעות', 'נמק (necrosis); אזור כחול ובצקתי'],
          ['אחרי 48 שעות', 'אזור אפור עם פעילות נויטרופילים'],
          ['8–10 ימים', 'צלקת ראשונית'],
          ['2–3 חודשים', 'צלקת נוקשה: פוגעת בתפקוד שריר הלב, לא מתכווצת ולא מעבירה גירוי חשמלי']
        ],
        src: ['cad6-coronary:p24']
      },
      {
        type: 'text',
        title: 'התערבות מוקדמת',
        items: [
          { t: 'חשוב להתערב ב-4–6 השעות הראשונות.', src: ['cad6-coronary:p24'] },
          { t: 'השינויים הפיזיים בלב (הנמק) מתחילים אחרי 6 שעות מתחילת האירוע. כשאין הספקת דם לשריר, נשארת צלקת.', src: ['cad6-coronary:p24'] }
        ]
      },
      {
        type: 'note',
        t: 'לזכור: זמן מוקדם = יותר טוב.',
        src: ['cad6-coronary:p24']
      },
      {
        type: 'note',
        t: 'שימי לב: בחומר הקורס מופיע שהשינויים הפיזיים בלב מתחילים אחרי 6 שעות, ואילו בשינויי ה-ECG מופיע שינוי ב-ST כבר בדקות אחרי ההתקף. ההבדל בין השניים אינו מוסבר בחומר.',
        src: ['cad6-coronary:p24', 'cad6-coronary:p26']
      },
      {
        type: 'table',
        title: 'שינויי ECG לאורך זמן',
        head: ['מצב', 'שינוי ב-ECG'],
        rows: [
          ['תקין', 'מקטע ST בקו הבסיס'],
          ['דקות אחרי ההתקף', 'ST מורם בצורת כיפה (dome)'],
          ['שעות אחרי ההתקף', 'ST מורם, מתחבר חלקית ל-T'],
          ['שעות אחרי ההתקף', 'ST הפוך (ST מדוכא) וגל T שלילי עמוק'],
          ['שבועות', 'ST חזר לקו הבסיס; גל Q עמוק']
        ],
        src: ['cad6-coronary:p26']
      },
      {
        type: 'text',
        title: 'גל Q לפני ואחרי האירוע',
        items: [
          { t: 'לאחר האירוע מופיע **גל Q**, ובמקרה אחד הוא עמוק.', src: ['cad6-coronary:p26'] },
          { t: 'גלי Q מסמנים זמן ישן, כלומר אוטם ישן.', src: ['cad6-coronary:p26', 'cad6-coronary:p59'] }
        ]
      },
      {
        type: 'table',
        title: 'תחומי הכלילים ואזורי האוטם',
        head: ['עורק', 'אזור האוטם', 'סיכון / הפרעות קצב'],
        rows: [
          ['Left Anterior Descending Artery (LAD)', 'MI קידמי או ספטלי', 'תמותה גבוהה מאוד; סיכון לאי ספיקת לב שמאלית ולהפרעות קצב מסכנות חיים: VT, VF, AV block III, BBB'],
          ['Circumflex Artery', 'MI צדדי או אחורי, עם או בלי מעורבות של פגיעה ב-SAN וב-AVN', 'בדרך כלל הפרעות קצב עלייתיות'],
          ['Rt. Posterior Descending Artery (RPDA)', 'MI אחורי, תחתון; יכולה להיות פגיעה ב-SAN ו-AVN', 'הפרעות קצב עלייתיות בעיקר; לחץ דם נמוך, ברדיקרדיה'],
          ['Right Coronary Artery (RCA)', 'MI ימני, תחתון; פגיעה ב-SAN ו-AVN; בעיקר בחלקים הימניים של הלב', 'הפרעות קצב אופייניות: AV-block II, bradycardia']
        ],
        src: ['cad6-coronary:p27']
      },
      {
        type: 'note',
        t: 'לזכור: LAD הוא "הכי מסוכן", ו-RPDA מתואר כ"אירוע אחורי".',
        src: ['cad6-coronary:p27']
      },
      {
        type: 'table',
        title: 'לידים שבהם מתבטא שינוי לפי סוג האוטם',
        head: ['סוג האוטם', 'הלידים'],
        rows: [
          ['אוטם קדמי (Anterior Wall MI)', 'V1 – V4'],
          ['אוטם תחתון (Inferior Wall MI)', 'II, III, aVF'],
          ['אוטם צדדי (Lateral Wall MI)', 'I, aVL, V5, V6'],
          ['אוטם קדמי-צדדי נרחב (Antero-Lateral Wall MI)', 'V1 – V4 + I, aVL, V5, V6']
        ],
        src: ['cad6-coronary:p60', 'cad6-coronary:p61', 'cad6-coronary:p62', 'cad6-coronary:p63']
      },
      {
        type: 'text',
        title: 'אוטם אחורי – Posterior',
        items: [
          { t: 'אוטם אחורי – Posterior: ב-V1 – V3 מופיע גל R גבוה וצניחת מקטע ST.', src: ['cad6-coronary:p28'] },
          { t: 'הלידים V1–V3 הם האזור Posterior.', src: ['cad6-coronary:p28'] },
          { t: 'שאלת מבחן: אוטם אחורי (בחומר הקורס מופיעה גם הערה חלקית על "מטופל עם עליית ST").', src: ['cad6-coronary:p28'] }
        ]
      },
      {
        type: 'text',
        title: 'ירידת ST (ST Depression)',
        items: [
          { t: 'ההשוואה כוללת: Normal, **ST Depression**, **ST elevation in III** ו-**Reciprocal change in aVL**.', src: ['cad6-coronary:p29'] },
          { t: 'ב-ST elevation in III מקטע ST מורם מעל קו הבסיס, ואחריו גל T.', src: ['cad6-coronary:p29'] },
          { t: 'ב-Reciprocal change in aVL מופיע ST הפוך (ירידה) ו-T שלילי.', src: ['cad6-coronary:p29'] }
        ]
      },
      {
        type: 'text',
        title: 'סיבות לירידת ST',
        items: [
          { t: '**איסכמיה** היא אחת הסיבות לירידת ST.', src: ['cad6-coronary:p29'] },
          { t: 'סיבות נוספות: Subendocardial infarction, Non Q-wave MI, **Reciprocal changes**, ת.ל. של Digoxin, Hypokalemia, Mitral Valve Prolapse ו-ventricular hypertrophy.', src: ['cad6-coronary:p29'] }
        ]
      },
      {
        type: 'text',
        title: 'רצועות לדוגמה לפי סוג האוטם',
        items: [
          { t: 'רצועה של 12 לידים עם הכותרת **Inferior**.', src: ['cad6-coronary:p64'] },
          { t: 'רצועה של 12 לידים עם הכותרת **Anterior-Lateral**.', src: ['cad6-coronary:p65'] },
          { t: 'רצועה של 12 לידים עם הכותרת **Lateral**, ובה גם שורת ריתם נוספת עם V1.', src: ['cad6-coronary:p66'] },
          { t: 'סידור הלידים בשלוש הרצועות: שורה עליונה I, aVR, V1, V4; שורה אמצעית II, aVL, V2, V5; שורה תחתונה III, aVF, V3, V6.', src: ['cad6-coronary:p64', 'cad6-coronary:p65', 'cad6-coronary:p66'] },
          { t: 'הכותרת מציינת את סוג האוטם; ממצאי ה-ST אינם מתוארים ברצועות אלה.', src: ['cad6-coronary:p64', 'cad6-coronary:p65', 'cad6-coronary:p66'] }
        ]
      },
      {
        type: 'note',
        t: 'לזכור: Troponin הוא הביומרקר הכי שכיח; טווח הזמן שלו הוא 6/8 שעות – שבועיים, וטרופונין מאוד גבוה מעיד על MI.',
        src: ['cad6-coronary:p22']
      },
      {
        type: 'exercise',
        q: 'באילו לידים מתבטא שינוי באוטם תחתון (Inferior Wall MI)?',
        answer: 'II, III, aVF.',
        explain: 'באוטם תחתון מתבטא שינוי ב-II, III ו-aVF.',
        src: ['cad6-coronary:p61']
      },
      {
        type: 'exercise',
        q: 'מה מאפיין את ה-ECG של אוטם שחלפו עליו שבועות?',
        answer: 'ST חזר לקו הבסיס, וקיים גל Q עמוק.',
        explain: 'שבועות לאחר האירוע: ST חזר לקו הבסיס, ונשאר גל Q עמוק.',
        src: ['cad6-coronary:p26']
      },
      { type: 'widget', widget: 'leads' }
    ],
    quiz: [
      {
        q: 'באוטם חד של שריר הלב (STEMI), איזה שינוי נראה ב-ECG?',
        options: ['ST איזואלקטרי', 'עליית ST', 'צניחת ST', 'גלי Q עמוקים'],
        answer: 1,
        explain: 'באוטם חד עם עליית ST מופיעה עליית מקטע ST. באופן תקין מקטע ST נמצא בקו איזואלקטרי.',
        src: ['cad6-coronary:p21']
      },
      {
        q: 'מה מאפיין אוטם ישן של שריר הלב ב-ECG?',
        options: ['היפוך T', 'עליית ST', 'גלי Q עמוקים', 'צניחת ST'],
        answer: 2,
        explain: 'באוטם ישן מופיעים גלי Q עמוקים.',
        src: ['cad6-coronary:p59']
      },
      {
        q: 'אילו לידים מתבטא בהם שינוי באוטם קדמי (Anterior Wall MI)?',
        options: ['II, III, aVF', 'V1 – V4', 'I, aVL, V5, V6', 'V1 – V4 + I, aVL, V5, V6'],
        answer: 1,
        explain: 'באוטם קדמי מתבטא שינוי ב-V1 – V4.',
        src: ['cad6-coronary:p60']
      },
      {
        q: 'מה מאפיין אוטם אחורי (Posterior) ב-ECG?',
        options: ['גל R גבוה וצניחת מקטע ST ב-V1 – V3', 'עליית ST ב-II, III, aVF', 'גלי Q עמוקים ב-V1 – V3', 'היפוך T ב-II, III, aVF'],
        answer: 0,
        explain: 'באוטם אחורי: גל R גבוה וצניחת מקטע ST ב-V1 – V3.',
        src: ['cad6-coronary:p28']
      },
      {
        q: 'באיזה עורק כלילי פגיעה קשורה לתמותה גבוהה מאוד ולסיכון להפרעות קצב מסכנות חיים?',
        options: ['Circumflex Artery', 'Right Coronary Artery (RCA)', 'Left Anterior Descending Artery (LAD)', 'Rt. Posterior Descending Artery (RPDA)'],
        answer: 2,
        explain: 'פגיעה ב-LAD (MI קדמי או ספטלי) קשורה לתמותה גבוהה מאוד ולסיכון להפרעות קצב כמו VT, VF, AV block III ו-BBB.',
        src: ['cad6-coronary:p27']
      }
    ]
  }
);
