#!/bin/sh
# game/index.html 맨 끝에 arena142.js 블록을 넣어요 (이미 있으면 바꿔요)
cd "$(dirname "$0")/../.." || exit 1
python3 - <<'PY'
p='game/index.html';h=open(p,encoding='utf8').read()
js=open('tools/arena142/arena142.js',encoding='utf8').read()
mark='<script>\n/* ===================== 투기장 (비동기 대전)'
i=h.find(mark)
if i>=0:
    j=h.find('</script>\n',i)+len('</script>\n')
    h=h[:i]+h[j:]
open(p,'w',encoding='utf8').write(h.rstrip('\n')+'\n<script>\n'+js+'</script>\n')
PY
