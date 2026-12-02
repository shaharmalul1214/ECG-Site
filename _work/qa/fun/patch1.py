import sys
p = '/Users/smalul/Desktop/LeeOr/ecg-site/js/fun/clicker.js'
s = open(p, encoding='utf-8').read()
reps = [
("    { id: 'choc', icon: '🍫', name: 'שוקולד ממשפחה של מטופל', base: 130000,",
 "    { id: 'choc', icon: '🍫', name: 'שוקולד תודה מהמחלקה', base: 130000,"),
("    { id: 'pacer', icon: '⚡', name: 'קוצב לב', base: 1400000, cps: 1400, line: 'בלי הפסקת קפה ובלי תלונות. מעורר קנאה.',\n      buy: ['הקוצב הגיע. הוא לא מבקש הפסקת קפה.', 'עוד אחד! המחלקה כולה מתרגשת בשקט.', 'קוצב נוסף בלוח. הוא כבר יודע את הקצב בלי לשאול.'] },",
 "    // src: ecg4-pacemakers-blocks:p017 (a pacemaker keeps the rate going in severe bradycardia)\n    { id: 'pacer', icon: '⚡', name: 'קוצב לב', base: 1400000, cps: 1400, line: 'בלי הפסקת קפה ובלי תלונות. מעורר קנאה.',\n      buy: ['הקוצב הגיע. הוא לא מבקש הפסקת קפה.', 'עוד אחד! המחלקה כולה מתרגשת בשקט.', 'קוצב נוסף בלוח. הוא שומר על הקצב, והלב מודה לו.'] },"),
("    // src: hemodynamics-tests:p061 (normal rate 60-100 per minute; at about 70 per minute, a million beats is about 10 days)\n    { id: 'b1m', icon: '❤️', name: 'מיליון פעימות', line: 'מיליון פעימות – בערך 10 ימים של לב אמיתי ❤️',",
 "    // src: hemodynamics-tests:p061 (normal rate 60-100 per minute; at 60-100 per minute a million beats is about 7-12 days)\n    { id: 'b1m', icon: '❤️', name: 'מיליון פעימות', line: 'מיליון פעימות – בערך שבוע עד שבועיים של לב אמיתי ❤️',"),
("    // src: ecg2-atrial:p009 (sinus bradycardia is a rate under 60 per minute)\n    // src: ecg2-atrial:p002 (normal sinus rhythm), hemodynamics-tests:p061 (60-100 per minute)\n    // src: ecg2-atrial:p006 (sinus tachycardia is a rate above 100 per minute)\n",
 "    // src: ecg2-atrial:p009 (sinus bradycardia is a rate under 60 per minute)\n    // src: ecg2-atrial:p002 (normal sinus rhythm), hemodynamics-tests:p061 (60-100 per minute)\n    // src: ecg2-atrial:p006 (sinus tachycardia is a rate above 100 per minute)\n"),
("      slow: ['ברדיקרדיה, אבל חמודה. כאילו הלב בהפסקת צהריים מוקדמת 😴',",
 "      slow: ['איטי, אבל בהפסקת צהריים מוקדמת 😴',"),
("      ok: ['קצב סינוס. מכובד.', 'בדיוק בטווח שבספר. מותר להתגאות קצת 📚',",
 "      ok: ['קצב סינוס. מכובד.', 'בדיוק בטווח שבספר (60-100 לדקה). מותר להתגאות קצת 📚',"),
("      fast: ['טכיקרדיה חמודה. כאילו מישהי נזכרה שיש מבחן מחר 🏃',",
 "      fast: ['מעל 100 – טכיקרדיה. כאילו מישהי נזכרה שיש מבחן מחר 🏃',"),
("      festival: ['הלב הפך לפסטיבל 🎪', 'הקצב כבר במצב מסיבת שכונה.', 'הסטטוסקופ הוא לא מיקרופון, רק מזכירה 🎤'],",
 "      festival: ['הלב הפך לפסטיבל 🎪', 'הקצב כבר במצב מסיבת שכונה.', 'הסטטוסקופ הוא לא מיקרופון. בינתיים 🎤'],"),
("'אף אחד לא נפל מהכיסא. מכובד מאוד 🪑'", "'אף אחד לא נרדם על הכיסא. מכובד מאוד 🪑'"),
]
for a, b in reps:
    n = s.count(a)
    if n != 1:
        print('MISS', n, a[:70]); sys.exit(1)
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s)
print('ok', len(reps))
