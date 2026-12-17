#!/bin/sh
# game/index.html 맨 끝에 stat145.js 블록(플레이 통계)을 넣어요 (이미 있으면 바꿔요)
# 주의: 다른 apply.sh를 다시 돌리면 뒤 블록이 지워질 수 있으니, 그 뒤에 이것도 다시 돌려 주세요.
cd "$(dirname "$0")/../.." || exit 1
python3 - <<'PY'
p='game/index.html';h=open(p,encoding='utf8').read()
js=open('tools/stat145/stat145.js',encoding='utf8').read()
mark='<script>\n/* ===================== 플레이 통계'
i=h.find(mark)
if i>=0:
    j=h.find('</script>\n',i)+len('</script>\n')
    h=h[:i]+h[j:]
open(p,'w',encoding='utf8').write(h.rstrip('\n')+'\n<script>\n'+js+'</script>\n')
PY
