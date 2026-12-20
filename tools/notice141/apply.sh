#!/bin/sh
# game/index.html 맨 끝에 notice141.js 블록을 넣어요 (이미 있으면 바꿔요)
cd "$(dirname "$0")/../.." || exit 1
python3 - <<'PY'
p='game/index.html';h=open(p,encoding='utf8').read()
js=open('tools/notice141/notice141.js',encoding='utf8').read()
mark='<script>\n/* ===================== 업데이트 소식 · 별점 (사용자 2026-12-06)'
i=h.find(mark)
if i>=0:h=h[:i]
open(p,'w',encoding='utf8').write(h+'<script>\n'+js+'</script>\n')
PY
