import json,re
SP='/tmp/claude-0/-home-user/44b3476e-8564-5fe7-ac5a-f94eee00b9b6/scratchpad'
it=json.load(open(SP+'/items.json'))
keep=[]
for x in it:
  if x['id'][0]=='E' and not re.search(r'[A-Z]|[a-z] [a-z]',x['en']): continue
  keep.append(x)
st=json.load(open('/home/user/i18n_work/store_en.json'))
store=[{'id':k,'en':v,'note':st.get(k+'_note') or (st['C_note'] if k[0]=='C' else '')} for k,v in st.items() if not k.endswith('_note')]
json.dump(keep,open('/home/user/i18n_work/items_all.json','w'),ensure_ascii=False)
ch=[];cur=[];n=0
for x in keep:
  cur.append(x);n+=len(x['en'])
  if n>14000: ch.append(cur);cur=[];n=0
if cur: ch.append(cur)
ch.insert(0,store)
for i,c in enumerate(ch):
  json.dump(c,open('/home/user/i18n_work/src/c%02d.json'%i,'w'),ensure_ascii=False,indent=0)
print(len(keep),len(ch),[len(c) for c in ch])
