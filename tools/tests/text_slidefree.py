#!/usr/bin/env python3
"""Flag study text (summary, sections, teacherNotes, criteria, basics blocks, glossary) that talks ABOUT the slides
(handwriting, markings, positions, 'the slide says') instead of teaching the subject.
usage: python3 -I tools/tests/text_slidefree.py [data/content-x.js ...]   (default: all content files)
Prints every flagged string; exit code 1 when anything is flagged. Keyword check only - style still needs a human eye.
Page references are NOT text: they live in the src arrays and open the slide viewer."""
import glob
import json
import os
import re
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
files = [os.path.abspath(a) for a in sys.argv[1:]] or sorted(glob.glob(os.path.join(ROOT, 'ecg-site', 'data', 'content-*.js')))
js = 'var window=this;' + ''.join("load('%s');" % f for f in files) + 'print(JSON.stringify(CONTENT));'
tmp = '/tmp/_text_slidefree.js'
open(tmp, 'w').write(js)
out = subprocess.run([JSC, tmp], capture_output=True, text=True).stdout.strip().splitlines()
data = json.loads(out[-1])

BAD = re.compile(r'שקף|(?<!מ)שקפ|מצגת|מצגות|מודפס|הודפס|מסומן|סומן|מוקף|מודגש|הודגש|בעיגול|(?<!ל)חץ|(?<!ל)חצים|כתב יד|כתב-יד|בכתב|ממוסגר|מסגרת|בקופסה|בתיבה|מרצה|מהשיעור|בשיעור|בתרשים|בציור|בתמונה|בטבלה|בגרף|רצועת הדוגמה|כתוב|נכתב|נכתבה|קריאה חלקית|לא ודא|\[\?\]|בצבע|באדום|בכחול|בצהוב|בירוק|בוורוד|בכתום|בסגול|בשחור')
rows = []


def chk(where, field, text):
    if not isinstance(text, str):
        return
    m = BAD.findall(text)
    if m:
        rows.append((where, field, sorted(set(m)), text[:110]))


def walk(where, node, path):
    if isinstance(node, str):
        chk(where, path, node)
    elif isinstance(node, list):
        for i, x in enumerate(node):
            walk(where, x, path + '[%d]' % i)
    elif isinstance(node, dict):
        for k, v in node.items():
            if k in ('quiz', 'src', 'criteriaSrc', 'related', 'id', 'kind', 'type', 'widget', 'ecg', 'category', 'owner'):
                continue
            walk(where, v, path + '.' + k)


for c in ('conditions', 'treatments', 'medications', 'tests'):
    for e in data.get(c, []):
        walk(c + '/' + e['id'], {k: v for k, v in e.items() if k not in ('quiz',)}, '')
for l in data.get('basics', []):
    walk('basics/' + l['id'], {k: v for k, v in l.items() if k != 'quiz'}, '')
for i, g in enumerate(data.get('glossary', [])):
    walk('glossary/' + g.get('he', str(i)), g, '')

for r in rows:
    print('%s %s %s | %s' % r)
print('%d flagged strings' % len(rows))
sys.exit(1 if rows else 0)
