import re,sys,glob,os
base='/Users/smalul/Desktop/LeeOr/_work/transcripts/'
lec=sys.argv[1]; pages=[int(x) for x in sys.argv[2].split(',')]
for f in sorted(glob.glob(base+lec+'/*.md')):
    txt=open(f,encoding='utf-8').read()
    for p in re.split(r'(?=^## p\d{3})', txt, flags=re.M):
        m=re.match(r'## p(\d{3})', p)
        if m and int(m.group(1)) in pages:
            # strip the trailing separator
            print(p.split('\n---')[0].strip()); print('=====')
