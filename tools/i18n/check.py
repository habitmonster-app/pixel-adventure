# 사용: python3 check.py <lang>   — 번역 결과 점검
import json,glob,re,sys,os
L=sys.argv[1];bad=0;miss=0;long_=[]
CJK=L in('ja','zh-TW','zh-CN')
for f in sorted(glob.glob('src/c*.json')):
  n=os.path.basename(f);src=json.load(open(f))
  of='out/%s/%s'%(L,n)
  if not os.path.exists(of):print('MISSING FILE',of);miss+=len(src);continue
  try:o=json.load(open(of))
  except Exception as e:print('BAD JSON',of,e);bad+=1;continue
  for x in src:
    t=o.get(x['id'])
    if not isinstance(t,str) or not t.strip():
      if x['en'].strip():print('MISSING',n,x['id'],x['en'][:60]);miss+=1
      continue
    e=x['en']
    for pat in (r'\{\d\}',r'\$\d',r'<[^>]+>'):
      if sorted(re.findall(pat,e))!=sorted(re.findall(pat,t)):print('PLACEHOLDER',n,x['id'],repr(e[:60]),'=>',repr(t[:60]));bad+=1;break
    if sorted(re.findall(r'\d+',e))!=sorted(re.findall(r'\d+',t)) and x['id'][0] in 'DE' and not CJK:
      pass
    if re.search('[가-힣]',t):print('KOREAN LEFT',n,x['id'],t[:60]);bad+=1
    if e.count('\n')!=t.count('\n'):print('NEWLINES',n,x['id']);bad+=1
    w=len(t)*(1.8 if CJK else 1)
    if len(e)<=24 and w>max(len(e)*1.5,len(e)+6):long_.append((x['id'],e,t))
print('lang',L,'missing',miss,'bad',bad,'long',len(long_))
for i,e,t in long_[:40]:print('  LONG',i,repr(e),'=>',repr(t))
