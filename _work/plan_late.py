#!/usr/bin/env python3
"""Plan the late content owners from the merged registry: split big owners into parts of <= MAXN entries
(kept thematically contiguous: sorted by category, then first slide page) and print two balanced
workflow args objects as JSON: {"A": {...}, "B": {...}}.
usage: python3 -I _work/plan_late.py > _work/late-args.json"""
import json
import math
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REG = json.load(open(os.path.join(ROOT, '_work', 'registry.json'), encoding='utf-8'))
MAXN = 10
EARLY = {'basics-1', 'basics-2', 'cond-ventricular', 'cond-blocks', 'cond-electrolytes'}
COLL_HE = {'conditions': 'conditions', 'treatments': 'treatments', 'medications': 'medications', 'tests': 'tests'}


def first_page(e):
    for p in e.get('pages') or []:
        m = re.match(r'([a-z0-9-]+):p(\d+)', p)
        if m:
            return (m.group(1), int(m.group(2)))
    return ('zzz', 0)


groups = {}   # group key -> (collection, owner, [entries])
for coll in ('conditions', 'treatments', 'medications', 'tests'):
    for e in REG.get(coll, []):
        owner = e.get('owner')
        if not owner or owner in EARLY:
            continue
        g = owner
        if coll == 'tests':
            g = 'tests-hemo' if e.get('category') == 'hemodynamics' else 'tests-diag'
        groups.setdefault(g, (coll, owner, []))[2].append(e)

owners = []
for g, (coll, owner, es) in sorted(groups.items()):
    es.sort(key=lambda e: (e.get('category') or '', first_page(e), e['id']))
    n = len(es)
    parts = max(1, math.ceil(n / MAXN))
    size = math.ceil(n / parts)
    for i in range(parts):
        chunk = es[i * size:(i + 1) * size]
        if not chunk:
            continue
        key = g if parts == 1 else '%s-%d' % (g, i + 1)
        listing = '; '.join('%s (%s)' % (e['id'], e.get('nameHe', '')) for e in chunk)
        others = '' if parts == 1 else (' The other entries of owner "%s" are written in parallel by other agents in content-%s-*.js; you may link to them in related.' % (owner, g))
        scope = ('the registry "%s" entries listed here, and ONLY these (%d): %s. Also cover any "folded" registry items whose target is one of these ids.%s'
                 % (coll, len(chunk), listing, others))
        owners.append({'key': key, 'file': 'content-%s.js' % key, 'scope': scope, 'n': len(chunk)})

owners.append({'key': 'basics-3', 'file': 'content-basics-3.js', 'n': 6, 'scope': (
    'ONLY the registry "basics" lesson mi-ecg-changes (a NEW lesson, order 14 — the other 14 lessons already exist in content-basics-1.js / content-basics-2.js; do not repeat them, link to them where useful). '
    'Use the lesson shape from the schema (CONTENT.basics) and the pages listed in its registry entry (cad6-coronary ST elevation/depression, reciprocal change, T inversion, abnormal Q, J point, MI zones, coronary territories and lead groups, and the quiz / sample 12-lead pages). '
    'Include the lecturer\'s quiz slides as lesson quiz questions with the answers she marked, and ECG widgets/generator keys only where the course describes the pattern.')})
owners.append({'key': 'glossary', 'file': 'content-glossary.js', 'n': 8, 'scope': (
    'ONLY CONTENT.glossary (this file has no entities, so ignore the entity-specific instructions about sections, criteria, ecg and quiz). '
    'Collect the terms that the slides explicitly define or explain (e.g. in ecg1-basics, hemodynamics-tests and wherever the lecturer writes a definition): '
    '{ he, en (only if the slide gives the English term), def (short, exactly what the slides say), src }. Sort alphabetically by he. '
    'Skip disease/drug/treatment names that already have their own registry entry unless the slide defines them as a term. '
    'File shape: window.CONTENT = window.CONTENT || {}; (CONTENT.glossary = CONTENT.glossary || []).push({...}, ...);')})

# balance into two workflows by total entries (greedy, biggest first)
A, B, na, nb = [], [], 0, 0
for o in sorted(owners, key=lambda o: -o['n']):
    if na <= nb:
        A.append(o); na += o['n']
    else:
        B.append(o); nb += o['n']
strip = lambda L: [{k: o[k] for k in ('key', 'file', 'scope')} for o in L]
json.dump({'A': {'crossFile': False, 'owners': strip(A)}, 'B': {'crossFile': False, 'owners': strip(B)}}, sys.stdout, ensure_ascii=False, indent=1)
sys.stderr.write('A: %d owners / %d entries · B: %d owners / %d entries\n' % (len(A), na, len(B), nb))
for o in owners:
    sys.stderr.write('  %-22s %2d\n' % (o['key'], o['n']))
