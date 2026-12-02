#!/usr/bin/env python3
"""Point ecg-site/index.html at every data/content-*.js file (between the CONTENT markers), in a stable order.
usage: python3 -I tools/update_index.py [--with-stub]"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'ecg-site')
ORDER = ['basics', 'cond-', 'treat-', 'meds-', 'tests']


def rank(name):
    core = name[len('content-'):-3]
    for i, p in enumerate(ORDER):
        if core.startswith(p):
            return (i, core)
    return (len(ORDER), core)


files = sorted((f for f in os.listdir(os.path.join(SITE, 'data')) if f.startswith('content-') and f.endswith('.js')
                and (f != 'content-stub.js' or '--with-stub' in sys.argv)), key=rank)
tags = '\n'.join('<script src="data/%s"></script>' % f for f in files)
p = os.path.join(SITE, 'index.html')
html = open(p, encoding='utf-8').read()
new, n = re.subn(r'(<!--CONTENT-START-->\n).*?(<!--CONTENT-END-->)', lambda m: m.group(1) + tags + '\n' + m.group(2), html, flags=re.S)
if n != 1:
    raise SystemExit('CONTENT markers not found')
open(p, 'w', encoding='utf-8').write(new)
print('\n'.join(files))
