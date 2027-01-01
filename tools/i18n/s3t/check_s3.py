# 시즌 3(16~20장) 번역 점검:  python3 tools/i18n/s3t/check_s3.py <lang>
import json,re,sys,os
H=os.path.dirname(os.path.abspath(__file__));I=os.path.dirname(H);L=sys.argv[1];bad=0;miss=0;long_=[]
CJK=L in('ja','zh-TW','zh-HK')
jobs=[(os.path.join(I,'src','c%d.json'%i),os.path.join(I,'out',L,'c%d.json'%i)) for i in (15,16,17)]+[(os.path.join(H,'src.json'),os.path.join(H,'out',L+'.json'))]
for sf,of in jobs:
    n=os.path.basename(of);src=json.load(open(sf,encoding='utf8'))
    if not os.path.exists(of):print('MISSING FILE',of);miss+=len(src);continue
    try:o=json.load(open(of,encoding='utf8'))
    except Exception as e:print('BAD JSON',of,e);bad+=1;continue
    for k in o:
        if k not in {x['id'] for x in src}:print('UNKNOWN ID',n,k);bad+=1
    for x in src:
        t=o.get(x['id']);e=x['en']
        if not isinstance(t,str) or not t.strip():print('MISSING',n,x['id'],e[:60]);miss+=1;continue
        for pat in (r'\{\d\}',r'\$\d',r'<[^>]+>'):
            if sorted(re.findall(pat,e))!=sorted(re.findall(pat,t)):print('PLACEHOLDER',n,x['id'],repr(e[:70]),'=>',repr(t[:70]));bad+=1;break
        if sorted(re.findall(r'\d+',x['ko']))!=sorted(re.findall(r'\d+',t)) and x['id'][0]=='D':print('NUMBERS? (warning: digits differ from the Korean - fix unless intended)',n,x['id'],repr(e[:60]),'=>',repr(t[:60]))
        if re.search('[가-힣]',t):print('KOREAN LEFT',n,x['id'],t[:60]);bad+=1
        if e.count('\n')!=t.count('\n'):print('NEWLINES',n,x['id']);bad+=1
        if (e[:1]==' ')!=(t[:1]==' ') or (e[-1:]==' ')!=(t[-1:]==' '):print('EDGE SPACE',n,x['id'],repr(e[-12:]),'=>',repr(t[-12:]));bad+=1
        w=len(t)*(1.8 if CJK else 1)
        if len(e)<=24 and w>max(len(e)*1.5,len(e)+6):long_.append((x['id'],e,t))
print('lang',L,'missing',miss,'bad',bad,'long',len(long_))
for i,e,t in long_[:60]:print('  LONG',i,repr(e),'=>',repr(t))
