#!/usr/bin/env python3
"""Bundle ecg-site/ into ONE self-contained HTML file (CSS, fonts, JS, data inlined) that works from file://.

usage: python3 -I tools/build_single_file.py [site_dir] [out.html]
defaults: ecg-site  dist/ECG-LeeOr.html   (also writes dist/ECG-LeeOr.zip next to it)
"""
import base64
import os
import re
import sys
import shutil
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(ROOT, 'ecg-site')
OUT = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else os.path.join(ROOT, 'dist', 'ECG-LeeOr', 'ECG-LeeOr.html')


def read(rel, base=SITE, mode='r'):
    p = os.path.normpath(os.path.join(base, rel))
    if not p.startswith(SITE + os.sep):
        raise SystemExit('refusing path outside site: ' + rel)
    if mode == 'rb':
        with open(p, 'rb') as f:
            return f.read()
    with open(p, encoding='utf-8') as f:
        return f.read()


def inline_css(href):
    css = read(href)
    css_dir = os.path.dirname(os.path.join(SITE, href))

    def font(m):
        rel = m.group(2)
        if rel.startswith('data:'):
            return m.group(0)
        p = os.path.normpath(os.path.join(css_dir, rel))
        ext = os.path.splitext(p)[1].lower()
        mime = {'.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml', '.png': 'image/png'}.get(ext)
        if not mime:
            raise SystemExit('unknown asset type in css: ' + rel)
        with open(p, 'rb') as f:
            b64 = base64.b64encode(f.read()).decode('ascii')
        return 'url(data:%s;base64,%s)' % (mime, b64)

    css = re.sub(r"url\((['\"]?)([^'\")]+)\1\)", font, css)
    return '<style>\n' + css.replace('</style', '<\\/style') + '\n</style>'


def inline_js(src):
    js = read(src)
    # a literal "</script" inside JS would close the tag early
    js = js.replace('</script', '<\\/script').replace('<!--', '<\\!--')
    return '<script>/* ' + src + ' */\n' + js + '\n</script>'


def main():
    html = read('index.html')
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: inline_css(m.group(1)), html)
    html = re.sub(r'<script src="([^"]+)"></script>', lambda m: inline_js(m.group(1)), html)
    html = re.sub(r'<!--CONTENT-(START|END)-->\n?', '', html)
    # sanity: nothing external may remain
    leftovers = re.findall(r'(?:src|href)="(?!#|data:|javascript:)([^"]+)"', html)
    if leftovers:
        raise SystemExit('external references left: %r' % leftovers)
    for bad in ('fetch(', 'XMLHttpRequest', 'type="module"', 'serviceWorker', 'content-stub.js'):
        if bad in html and not (bad == 'content-stub.js' and os.environ.get('ALLOW_STUB')):
            raise SystemExit('forbidden token in bundle: ' + bad)
    stamp = '<!-- הלב של לי אור · לומדים אק״ג — קובץ יחיד שעובד בלי אינטרנט. פשוט לחיצה כפולה לפתיחה בדפדפן (Edge / Chrome). -->\n'
    html = html.replace('<!doctype html>\n', '<!doctype html>\n' + stamp, 1)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(html)
    # the slide images (course slides, PNG) travel next to the html in slides/ - the html itself stays self-contained
    outdir = os.path.dirname(OUT)
    src_slides = os.path.join(SITE, 'slides')
    n_slides = 0
    if os.path.isdir(src_slides):
        dst = os.path.join(outdir, 'slides')
        if os.path.isdir(dst):
            shutil.rmtree(dst)
        shutil.copytree(src_slides, dst, ignore=shutil.ignore_patterns('.DS_Store'))
        n_slides = sum(len(fs) for _, _, fs in os.walk(dst))
    with open(os.path.join(outdir, 'קרא-אותי.txt'), 'w', encoding='utf-8', newline='\r\n') as f:
        f.write('הלב של לי אור - לומדים אק״ג\n\n'
                'לפתיחה: לחיצה כפולה על הקובץ ECG-LeeOr.html (בדפדפן Edge או Chrome). לא צריך אינטרנט ולא צריך להתקין כלום.\n'
                'את התיקייה slides (שקפי המצגות) חשוב להשאיר ליד הקובץ - בלעדיה האתר עובד, אבל לחיצה על מספר שקף לא תציג את התמונה.\n'
                'להעברה למחשב אחר: מעבירים את כל התיקייה (או את קובץ ה-ZIP) ולא את הקובץ לבדו.\n')
    zpath = os.path.join(os.path.dirname(outdir), os.path.basename(outdir) + '.zip')
    with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED) as z:
        for base, _, files in os.walk(outdir):
            for fn in sorted(files):
                if fn == '.DS_Store':
                    continue
                full = os.path.join(base, fn)
                z.write(full, os.path.join(os.path.basename(outdir), os.path.relpath(full, outdir)))
    print('wrote', OUT, os.path.getsize(OUT), 'bytes +', n_slides, 'slides;', zpath, os.path.getsize(zpath), 'bytes')

if __name__ == '__main__':
    main()
