#!/bin/sh
# game/index.html 맨 끝에 fest144.js 블록(겨울 축제)을 넣어요 (이미 있으면 빼고 맨 끝에 다시 넣어요)
cd "$(dirname "$0")/../.." || exit 1
python3 - <<'PY'
p='game/index.html';h=open(p,encoding='utf8').read()
js=open('tools/fest144/fest144.js',encoding='utf8').read()
mark='<script>\n/* ===================== 겨울 축제 (사용자 2026-12-13'
i=h.find(mark)
if i>=0:
    j=h.find('</script>\n',i)+len('</script>\n')
    h=h[:i]+h[j:]
open(p,'w',encoding='utf8').write(h.rstrip('\n')+'\n<script>\n'+js+'</script>\n')
PY
