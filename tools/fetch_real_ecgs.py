#!/usr/bin/env python3
"""Download a curated set of open-license ECG recordings from PhysioNet and bundle them for the offline site.

Sources (credited on the site's About page):
  * PTB-XL v1.0.3 - CC BY 4.0      https://physionet.org/content/ptb-xl/1.0.3/
  * MIT-BIH Malignant Ventricular Ectopy Database (vfdb) - ODC-BY 1.0   https://physionet.org/content/vfdb/1.0.0/

Standard library only. Downloads go to <workdir> (cached).
usage: python3 -I tools/fetch_real_ecgs.py <workdir> <out.js> [--exclude id1,id2,...]
"""
import ast
import base64
import csv
import io
import json
import os
import sys
import urllib.request
from array import array

WORK, OUT = sys.argv[1], sys.argv[2]
EXCLUDE = set()
if '--exclude' in sys.argv:
    EXCLUDE = set(sys.argv[sys.argv.index('--exclude') + 1].split(','))
ROUND2 = '--round2' in sys.argv          # second pass: purer candidates ranked by signal quality, no vfdb
ROUND3 = '--round3' in sys.argv          # third pass: only 1AVB / CRBBB, larger quality-ranked pools
SKIP_IDS = set()                         # ecg_ids already tried earlier (--skip-from a.js[,b.js])
if '--skip-from' in sys.argv:
    for _f in sys.argv[sys.argv.index('--skip-from') + 1].split(','):
        _t = open(_f, encoding='utf-8').read()
        SKIP_IDS |= {r['id'][3:] for r in json.loads(_t[_t.index('['):_t.rstrip().rindex(']') + 1]) if r['id'].startswith('ptb')}
PTB = 'https://physionet.org/files/ptb-xl/1.0.3/'
VFDB = 'https://physionet.org/files/vfdb/1.0.0/'
SCALE = 0.005  # mV per stored unit
os.makedirs(WORK, exist_ok=True)

LABEL_HE = {
    'NORM': 'קצב סינוס תקין', 'STACH': 'טכיקרדיה סינוסית', 'SBRAD': 'ברדיקרדיה סינוסית', 'SARRH': 'סינוס ארריתמיה',
    'PAC': 'פעימות עלייתיות מוקדמות (PAC)', 'PSVT': 'PSVT', 'AFIB': 'פרפור עליות (AF)', 'AFLT': 'רפרוף עליות (Flutter)',
    'PVC': 'פעימות חדריות מוקדמות (PVC)', 'BIGU': 'ביגמיניה', '1AVB': 'חסם AV דרגה 1', '2AVB': 'חסם AV דרגה 2', '3AVB': 'חסם AV מלא (דרגה 3)',
    'CLBBB': 'LBBB', 'CRBBB': 'RBBB', 'PACE': 'קצב קוצב', 'LNGQT': 'QT מוארך',
    'INJIN': 'פגיעה (עליית ST) – תחתון', 'INJIL': 'פגיעה (עליית ST) – תחתון-צדי', 'INJAS': 'פגיעה (עליית ST) – קדמי-מחיצתי',
    'INJAL': 'פגיעה (עליית ST) – קדמי-צדי', 'INJLA': 'פגיעה (עליית ST) – צדי', 'IMI': 'אוטם תחתון', 'ASMI': 'אוטם קדמי-מחיצתי',
    'STEMI-INF': 'אוטם תחתון חריף (עליית ST)', 'STEMI-AS': 'אוטם קדמי-מחיצתי חריף (עליית ST)', 'STEMI-AL': 'אוטם קדמי-צדי חריף (עליית ST)',
    'STEMI-ANT': 'אוטם קדמי חריף (עליית ST)', 'STEMI-LAT': 'אוטם צדי חריף (עליית ST)', 'OLDMI-INF': 'אוטם תחתון ישן (גלי Q)', 'OLDMI-AS': 'אוטם קדמי-מחיצתי ישן (גלי Q)',
    'VT': 'טכיקרדיה חדרית (VT)', 'VF': 'פרפור חדרים (VF)', 'VFL': 'רפרוף חדרים', 'ASYS': 'אסיסטולה', 'NOD': 'קצב צמתי', 'VER': 'קצב מילוט חדרי',
}


def fetch(url, path):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        with open(path, 'rb') as f:
            return f.read()
    with urllib.request.urlopen(url, timeout=180) as r:
        data = r.read()
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'wb') as f:
        f.write(data)
    return data


def moving_avg(x, w):
    n = len(x)
    if n == 0:
        return []
    c = [0.0]
    for v in x:
        c.append(c[-1] + v)
    h = w // 2
    out = []
    for i in range(n):
        a, b = max(0, i - h), min(n, i + h + 1)
        out.append((c[b] - c[a]) / (b - a))
    return out


def clean_signal(x, fs):
    """Remove baseline wander (two cascaded moving averages, ~1 s) and centre the trace."""
    base = moving_avg(moving_avg(x, int(fs * 0.9)), int(fs * 0.9))
    y = [a - b for a, b in zip(x, base)]
    srt = sorted(y)
    med = srt[len(srt) // 2]
    return [v - med for v in y]


def encode(y):
    a = array('h', [max(-32767, min(32767, int(round(v / SCALE)))) for v in y])
    if sys.byteorder != 'little':
        a.byteswap()
    return base64.b64encode(a.tobytes()).decode('ascii')


def half(x):  # 500 Hz -> 250 Hz with pairwise averaging
    return [(x[i] + x[i + 1]) / 2 for i in range(0, len(x) - 1, 2)]


# ---------------- PTB-XL ----------------
BAD = {'PACE', 'AFIB', 'AFLT', 'CLBBB', 'CRBBB', 'PVC', 'BIGU', 'TRIGU', 'WPW', '3AVB', '2AVB'}
SEL = [
    ('NORM', 3, lambda c: c.get('NORM', 0) >= 100 and 'SR' in c and len(c) <= 2, False),
    ('STACH', 3, lambda c: 'STACH' in c and c.get('NORM', 0) >= 50 and not set(c) & BAD, False),
    ('SBRAD', 3, lambda c: 'SBRAD' in c and c.get('NORM', 0) >= 50 and not set(c) & BAD, False),
    ('SARRH', 3, lambda c: 'SARRH' in c and c.get('NORM', 0) >= 50 and not set(c) & BAD, False),
    ('PAC', 3, lambda c: c.get('PAC', 0) >= 50 and 'SR' in c and not set(c) & BAD, False),
    ('PSVT', 3, lambda c: 'PSVT' in c and not set(c) & (BAD - {'PSVT'}), False),
    ('AFIB', 4, lambda c: 'AFIB' in c and not set(c) & (BAD - {'AFIB'}), False),
    ('AFLT', 4, lambda c: 'AFLT' in c and not set(c) & (BAD - {'AFLT'}), False),
    ('PVC', 3, lambda c: c.get('PVC', 0) >= 100 and 'SR' in c and not set(c) & (BAD - {'PVC'}), False),
    ('BIGU', 3, lambda c: 'BIGU' in c and not set(c) & {'PACE', 'AFIB', 'AFLT'}, False),
    ('1AVB', 3, lambda c: c.get('1AVB', 0) >= 100 and 'SR' in c and not set(c) & BAD, False),
    ('2AVB', 3, lambda c: '2AVB' in c and not set(c) & {'PACE', 'AFIB', 'AFLT'}, False),
    ('3AVB', 3, lambda c: '3AVB' in c and not set(c) & {'PACE'}, False),
    ('CLBBB', 2, lambda c: c.get('CLBBB', 0) >= 100 and 'SR' in c and not set(c) & {'PACE', 'AFIB', 'AFLT'}, True),
    ('CRBBB', 2, lambda c: c.get('CRBBB', 0) >= 100 and 'SR' in c and not set(c) & {'PACE', 'AFIB', 'AFLT'}, True),
    ('PACE', 3, lambda c: 'PACE' in c, False),
    ('LNGQT', 2, lambda c: 'LNGQT' in c and 'SR' in c and not set(c) & BAD, False),
    ('INJIN', 2, lambda c: c.get('INJIN', 0) >= 50 and not set(c) & BAD, True),
    ('INJIL', 1, lambda c: c.get('INJIL', 0) >= 50 and not set(c) & BAD, True),
    ('INJAS', 2, lambda c: c.get('INJAS', 0) >= 100 and not set(c) & BAD, True),
    ('INJAL', 1, lambda c: c.get('INJAL', 0) >= 100 and not set(c) & BAD, True),
    ('INJLA', 1, lambda c: c.get('INJLA', 0) >= 50 and not set(c) & BAD, True),
    ('IMI', 1, lambda c: c.get('IMI', 0) >= 100 and 'SR' in c and len(c) <= 3 and not set(c) & BAD, True),
    ('ASMI', 1, lambda c: c.get('ASMI', 0) >= 100 and 'SR' in c and len(c) <= 3 and not set(c) & BAD, True),
]
SPARE = 2  # extra candidates per label (pruned later by visual QA)
LEADS12 = ['I', 'II', 'III', 'aVR', 'aVL', 'aVF', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6']


def ptb_records():
    raw = fetch(PTB + 'ptbxl_database.csv', os.path.join(WORK, 'ptbxl_database.csv')).decode('utf-8')
    rows = list(csv.DictReader(io.StringIO(raw)))
    out, used = [], set()
    for label, n, pred, twelve in SEL:
        cands = []
        for r in rows:
            if r.get('validated_by_human') != 'True':
                continue
            if any((r.get(k) or '').strip() for k in ('baseline_drift', 'static_noise', 'burst_noise', 'electrodes_problems')):
                continue
            c = ast.literal_eval(r['scp_codes'])
            if pred(c) and r['ecg_id'] not in used:
                cands.append((r, c))
        cands.sort(key=lambda rc: int(rc[0]['ecg_id']))
        # spread picks over the candidate list for variety
        k = n + SPARE
        step = max(1, len(cands) // k) if cands else 1
        picks = [cands[i] for i in range(0, len(cands), step)][:k]
        for r, c in picks:
            used.add(r['ecg_id'])
            out.append((label, r, c, twelve))
        print(f'PTB-XL {label}: {len(cands)} candidates -> {len(picks)}', flush=True)
    return out


# pass 2: (label, keep, predicate(codes, row), twelve, focus leads, require human validation)
def _only(c, allowed):
    return set(c) <= set(allowed)


def _stage(r, *st):
    return r.get('infarction_stadium1') in st


SEL2 = [
    ('NORM', 3, lambda c, r: c.get('NORM', 0) >= 100 and _only(c, ['NORM', 'SR']), False, ['II'], True),
    ('SBRAD', 4, lambda c, r: 'SBRAD' in c and _only(c, ['SBRAD', 'NORM', 'SR']), False, ['II'], True),
    ('SARRH', 4, lambda c, r: 'SARRH' in c and _only(c, ['SARRH', 'NORM', 'SR']), False, ['II'], True),
    ('PAC', 5, lambda c, r: c.get('PAC', 0) >= 50 and not set(c) & BAD, False, ['II'], False),
    ('BIGU', 4, lambda c, r: 'BIGU' in c and not set(c) & {'PACE', 'AFIB', 'AFLT', 'CLBBB', 'CRBBB'}, False, ['II'], False),
    ('1AVB', 6, lambda c, r: c.get('1AVB', 0) >= 100 and _only(c, ['1AVB', 'SR', 'NORM']), False, ['II'], True),
    ('2AVB', 6, lambda c, r: '2AVB' in c and 'PACE' not in c, False, ['II'], False),
    ('3AVB', 5, lambda c, r: '3AVB' in c and 'PACE' not in c, False, ['II'], False),
    ('CLBBB', 3, lambda c, r: c.get('CLBBB', 0) >= 100 and _only(c, ['CLBBB', 'SR', 'NORM', 'LVH', 'ABQRS']), True, ['V1', 'V6'], True),
    ('CRBBB', 4, lambda c, r: c.get('CRBBB', 0) >= 100 and _only(c, ['CRBBB', 'SR', 'NORM', 'ABQRS']), True, ['V1', 'II'], True),
    ('LNGQT', 4, lambda c, r: 'LNGQT' in c and 'SR' in c and not set(c) & BAD, False, ['II'], True),
    ('STEMI-INF', 4, lambda c, r: (c.get('IMI', 0) >= 50 or c.get('ILMI', 0) >= 50) and _stage(r, 'Stadium I', 'Stadium I-II') and not set(c) & BAD, True, ['II', 'III', 'aVF'], False),
    ('STEMI-AS', 4, lambda c, r: c.get('ASMI', 0) >= 50 and _stage(r, 'Stadium I', 'Stadium I-II') and not set(c) & BAD, True, ['V1', 'V2', 'V3'], False),
    ('STEMI-AL', 3, lambda c, r: c.get('ALMI', 0) >= 50 and _stage(r, 'Stadium I') and not set(c) & BAD, True, ['V4', 'V5', 'I'], False),
    ('STEMI-ANT', 3, lambda c, r: c.get('AMI', 0) >= 50 and _stage(r, 'Stadium I') and not set(c) & BAD, True, ['V2', 'V3', 'V4'], False),
    ('STEMI-LAT', 2, lambda c, r: c.get('LMI', 0) >= 50 and _stage(r, 'Stadium I') and not set(c) & BAD, True, ['I', 'aVL', 'V6'], False),
    ('OLDMI-INF', 3, lambda c, r: c.get('IMI', 0) >= 100 and _stage(r, 'Stadium III') and len(c) <= 3 and not set(c) & BAD, True, ['II', 'III', 'aVF'], True),
    ('OLDMI-AS', 3, lambda c, r: c.get('ASMI', 0) >= 100 and _stage(r, 'Stadium III') and len(c) <= 3 and not set(c) & BAD, True, ['V1', 'V2', 'V3'], True),
]


SEL3 = [
    ('1AVB', 8, lambda c, r: c.get('1AVB', 0) >= 100 and 'SR' in c and len(c) <= 4 and not set(c) & BAD, False, ['II'], False),
    ('CRBBB', 6, lambda c, r: c.get('CRBBB', 0) >= 100 and 'SR' in c and len(c) <= 4 and not set(c) & {'PACE', 'AFIB', 'AFLT', 'CLBBB', 'PVC', 'BIGU'}, True, ['V1', 'II'], False),
]


def _pct(v, q):
    v = sorted(v)
    return v[min(len(v) - 1, int(q * len(v)))]


def quality(sig, fs, leads):
    """Crude signal-quality score: QRS amplitude over high-frequency noise, penalised by baseline wander."""
    out = []
    for L in leads:
        x = sig[L]
        base = moving_avg(moving_avg(x, int(fs * 0.9)), int(fs * 0.9))
        y = [a - b for a, b in zip(x, base)]
        hf = [abs(y[i] - (y[i - 2] + y[i - 1] + y[i] + y[i + 1] + y[i + 2]) / 5) for i in range(2, len(y) - 2)]
        noise = _pct(hf, 0.5) * 1.4826
        amp = _pct([abs(v) for v in y], 0.995)
        mb = sum(base) / len(base)
        wander = (sum((b - mb) ** 2 for b in base) / len(base)) ** 0.5
        out.append(amp / (noise + 0.01) / (1 + wander / 0.3))
    return sum(out) / len(out)


def ptb_records2():
    raw = fetch(PTB + 'ptbxl_database.csv', os.path.join(WORK, 'ptbxl_database.csv')).decode('utf-8')
    rows = list(csv.DictReader(io.StringIO(raw)))
    out, used = [], set(SKIP_IDS)
    for label, k, pred, twelve, focus, validated in (SEL3 if ROUND3 else SEL2):
        cands = []
        for r in rows:
            if r['ecg_id'] in used:
                continue
            if validated and r.get('validated_by_human') != 'True':
                continue
            if label not in ('2AVB', '3AVB') and any((r.get(f) or '').strip() for f in ('baseline_drift', 'static_noise', 'burst_noise', 'electrodes_problems')):
                continue
            c = ast.literal_eval(r['scp_codes'])
            if pred(c, r):
                cands.append((len(c), int(r['ecg_id']), r, c))
        cands.sort(key=lambda t: (t[0], t[1]))
        pool = cands[:max(4 * k, 24) if ROUND3 else max(3 * k, 12)]
        scored = []
        for _, _, r, c in pool:
            try:
                sig, fs = read_ptb(r)
            except Exception as e:
                print('skip', r['ecg_id'], e, flush=True)
                continue
            scored.append((quality(sig, fs, focus), r, c))
        scored.sort(key=lambda t: -t[0])
        for q, r, c in scored[:k]:
            used.add(r['ecg_id'])
            out.append((label, r, c, twelve))
        print(f'PTB-XL pass2 {label}: {len(cands)} candidates, scored {len(scored)} -> {min(k, len(scored))} ' + ' '.join('%s:%.0f' % (r['ecg_id'], q) for q, r, c in scored[:k]), flush=True)
    return out


def read_ptb(r):
    base = r['filename_hr']  # e.g. records500/00000/00001_hr
    hea = fetch(PTB + base + '.hea', os.path.join(WORK, 'ptb', base + '.hea')).decode()
    dat = fetch(PTB + base + '.dat', os.path.join(WORK, 'ptb', base + '.dat'))
    lines = [l for l in hea.splitlines() if l.strip() and not l.startswith('#')]
    nsig, fs = int(lines[0].split()[1]), float(lines[0].split()[2])
    gains, zeros, names = [], [], []
    for l in lines[1:1 + nsig]:
        p = l.split()
        g = p[2]
        gain = float(g.split('(')[0].split('/')[0])
        zero = int(g.split('(')[1].split(')')[0]) if '(' in g else 0
        gains.append(gain); zeros.append(zero); names.append(p[-1])
    a = array('h')
    a.frombytes(dat)
    if sys.byteorder != 'little':
        a.byteswap()
    sig = {}
    for ch in range(nsig):
        x = [(a[i] - zeros[ch]) / gains[ch] for i in range(ch, len(a), nsig)]
        sig[LEADS12[ch] if ch < 12 else names[ch]] = x
    return sig, fs


# ---------------- vfdb ----------------
VF_TARGET = {'(VT': ('VT', 5), '(VF': ('VF', 2), '(VFIB': ('VF', 2), '(VFL': ('VFL', 2), '(ASYS': ('ASYS', 2), '(NOD': ('NOD', 2), '(VER': ('VER', 1)}


def parse_atr(b):
    i, t, notes = 0, 0, []
    while i + 1 < len(b):
        w = b[i] | (b[i + 1] << 8)
        i += 2
        A, I = w >> 10, w & 0x3FF
        if A == 0 and I == 0:
            break
        if A == 59:
            hi = b[i] | (b[i + 1] << 8); lo = b[i + 2] | (b[i + 3] << 8); i += 4
            t += (hi << 16) | lo
            continue
        if A == 63:
            s = b[i:i + I].decode('latin1').strip('\x00')
            i += I + (I & 1)
            notes.append((t, s))
            continue
        if A in (60, 61, 62):
            continue
        t += I
    return notes


def read_212(dat, nsig, start, count, ch):
    # 2 samples per 3 bytes, interleaved channels (nsig=2)
    out = []
    for s in range(start, start + count):
        frame = s  # one frame = nsig samples
        idx = frame * nsig + ch
        pair, odd = divmod(idx, 2)
        o = pair * 3
        if o + 2 >= len(dat):
            break
        if not odd:
            v = dat[o] | ((dat[o + 1] & 0x0F) << 8)
        else:
            v = dat[o + 2] | ((dat[o + 1] & 0xF0) << 4)
        if v & 0x800:
            v -= 0x1000
        out.append(v)
    return out


def vfdb_records():
    recs = fetch(VFDB + 'RECORDS', os.path.join(WORK, 'vfdb', 'RECORDS')).decode().split()
    got, out = {}, []
    for rec in recs:
        notes = parse_atr(fetch(VFDB + rec + '.atr', os.path.join(WORK, 'vfdb', rec + '.atr')))
        for k, (t, s) in enumerate(notes):
            if s not in VF_TARGET:
                continue
            label, quota = VF_TARGET[s]
            if got.get(label, 0) >= quota + 1:
                continue
            end = notes[k + 1][0] if k + 1 < len(notes) else t + 250 * 60
            if (end - t) / 250.0 < 8.5:
                continue
            if any(o['record'] == 'vfdb ' + rec and o['labels'][0] == label for o in out):
                continue
            hea = fetch(VFDB + rec + '.hea', os.path.join(WORK, 'vfdb', rec + '.hea')).decode()
            lines = [l for l in hea.splitlines() if l.strip() and not l.startswith('#')]
            nsig, fs = int(lines[0].split()[1]), float(lines[0].split()[2])
            g = lines[1].split()[2]
            gain = float(g.split('(')[0].split('/')[0])
            zero = int(g.split('(')[1].split(')')[0]) if '(' in g else 0
            dat = fetch(VFDB + rec + '.dat', os.path.join(WORK, 'vfdb', rec + '.dat'))
            st = t + int(fs * 0.5)
            raw = read_212(dat, nsig, st, int(fs * 8), 0)
            x = [(v - zero) / gain for v in raw]
            out.append({'labels': [label], 'record': 'vfdb ' + rec, 'source': 'MIT-BIH Malignant Ventricular Ectopy Database (PhysioNet)', 'license': 'ODC-BY 1.0', 'fs': fs, 'x': x, 'ann': s, 'at': round(t / fs, 1)})
            got[label] = got.get(label, 0) + 1
            print(f'vfdb {rec} {label} at {t / fs:.0f}s', flush=True)
    return out


def main():
    records = []
    for label, r, c, twelve in (ptb_records2() if (ROUND2 or ROUND3) else ptb_records()):
        rid = 'ptb' + r['ecg_id']
        if rid in EXCLUDE:
            continue
        try:
            sig, fs = read_ptb(r)
        except Exception as e:  # network or parse problem: skip record
            print('skip', rid, e, flush=True)
            continue
        leads = LEADS12 if twelve else ['II']
        enc = {}
        for L in leads:
            y = clean_signal(half(sig[L]), fs / 2)
            enc[L] = encode(y)
        records.append({'id': rid, 'labels': [label], 'title': LABEL_HE.get(label, label), 'codes': {k: v for k, v in c.items()},
                        'source': 'PTB-XL (PhysioNet)', 'license': 'CC BY 4.0', 'record': 'PTB-XL #' + r['ecg_id'],
                        'fs': fs / 2, 'duration': 10, 'mainLead': 'II', 'scale': SCALE, 'leads': enc})
    for v in ([] if (ROUND2 or ROUND3) else vfdb_records()):
        rid = 'vf' + v['record'].split()[1] + '-' + str(int(v['at']))
        if rid in EXCLUDE:
            continue
        y = clean_signal(v['x'], v['fs'])
        records.append({'id': rid, 'labels': v['labels'], 'title': LABEL_HE.get(v['labels'][0], v['labels'][0]), 'source': v['source'],
                        'license': v['license'], 'record': v['record'] + ' @' + str(v['at']) + 's', 'fs': v['fs'], 'duration': 8,
                        'mainLead': 'ECG', 'scale': SCALE, 'leads': {'ECG': encode(y)}})
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write('/* Real ECG recordings from PhysioNet open databases: PTB-XL (CC BY 4.0) and MIT-BIH vfdb (ODC-BY 1.0). Generated by tools/fetch_real_ecgs.py */\n')
        f.write('window.REAL_ECGS = ' + json.dumps(records, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('records:', len(records), 'bytes:', os.path.getsize(OUT))


if __name__ == '__main__':
    main()
