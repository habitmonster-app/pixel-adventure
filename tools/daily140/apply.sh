#!/bin/sh
# game/index.html 맨 끝에 daily140.js 블록을 넣어요 (이미 있으면 바꿔요)
cd "$(dirname "$0")/../.." || exit 1
python3 - <<'PY'
import re
p='game/index.html';h=open(p,encoding='utf8').read()
js=open('tools/daily140/daily140.js',encoding='utf8').read()
mark='<script>\n/* ===================== 매일 할 거리 (사용자 2026-12-03)'
i=h.find(mark)
if i>=0:h=h[:i]
open(p,'w',encoding='utf8').write(h+'<script>\n'+js+'</script>\n')
PY
