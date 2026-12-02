import sys,glob,re,os
base='/Users/smalul/Desktop/LeeOr/_work/transcripts'
lec=sys.argv[1]; wanted=set(int(x) for x in sys.argv[2].split(','))
for f in sorted(glob.glob(f'{base}/{lec}/*.md')):
    txt=open(f,encoding='utf-8').read()
    parts=re.split(r'(?m)^(?=## p\d{3})',txt)
    for p in parts:
        m=re.match(r'## p(\d{3})',p)
        if m and int(m.group(1)) in wanted:
            print(p.strip()); print('-----')
