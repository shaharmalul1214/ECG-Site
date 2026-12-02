#!/usr/bin/env python3
"""Flag quiz questions that depend on how things sit on the slides (wording check).
usage: python3 -I tools/tests/quiz_slidefree.py [data/content-x.js ...]   (default: all content files)
Checks q, options and explain of every quiz question (entities and basics lessons). Exit code 1 when anything is flagged.
Keyword check only: a question about order/position that avoids these words (e.g. 'what comes first in the list')
must still be rewritten by hand."""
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
tmp = '/tmp/_quiz_slidefree.js'
open(tmp, 'w').write(js)
out = subprocess.run([JSC, tmp], capture_output=True, text=True).stdout.strip().splitlines()
data = json.loads(out[-1])

BAD = re.compile(r'שקף|(?<!מ)שקפ|מצגת|מודפס|מסומן|סומן|מוקף|מודגש|הודגש|(?<!ל)חץ|(?<!ל)חצים|כתב יד|בכתב|ממוסגר|בקופסה|בתיבה|מרצה|בטבלה|בתרשים|בציור|בתמונה|ברשימה|בגרף|הרשימה|הטבלה|התרשים|הציור|מופיע ב|מופיעה ב|מופיעים ב|הוזכר|מוזכר|נכתב|כתוב')
rows = []


def check(where, i, q):
    for field in ('q', 'explain'):
        m = BAD.findall(q.get(field) or '')
        if m:
            rows.append((where, i, field, sorted(set(m)), (q.get(field) or '')[:90]))
    for o in q.get('options') or []:
        m = BAD.findall(o)
        if m:
            rows.append((where, i, 'option', sorted(set(m)), o[:90]))


for c in ('conditions', 'treatments', 'medications', 'tests'):
    for e in data.get(c, []):
        for i, q in enumerate(e.get('quiz', [])):
            check(c + '/' + e['id'], i, q)
for l in data.get('basics', []):
    for i, q in enumerate(l.get('quiz', [])):
        check('basics/' + l['id'], i, q)

for r in rows:
    print('%s #%d %s %s | %s' % r)
n_q = sum(len(e.get('quiz', [])) for c in ('conditions', 'treatments', 'medications', 'tests') for e in data.get(c, [])) + sum(len(l.get('quiz', [])) for l in data.get('basics', []))
print('%d questions checked, %d flags' % (n_q, len(rows)))
sys.exit(1 if rows else 0)
