#!/bin/sh
# game/index.html 맨 끝에 ret148.js 블록을 넣어요 (이미 있으면 바꿔요)
# 주의: daily140·notice141·onboard143 apply.sh 를 다시 돌리면 그 뒤 블록이 지워지니 이것도 다시 돌려요.
cd "$(dirname "$0")/../.." || exit 1
python3 - <<'PY'
p='game/index.html';h=open(p,encoding='utf8').read()
js=open('tools/ret148/ret148.js',encoding='utf8').read()
mark='<script>\n/* ===================== 유지율 올리기 (사용자 2026-12-17)'
i=h.find(mark)
if i>=0:
    j=h.find('</script>\n',i)+len('</script>\n')
    h=h[:i]+h[j:]
open(p,'w',encoding='utf8').write(h.rstrip('\n')+'\n<script>\n'+js+'</script>\n')
PY
