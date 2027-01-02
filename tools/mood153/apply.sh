#!/bin/sh
# game/index.html 에 분위기 시험판(mood153)을 넣어요 (이미 있으면 바꿔요)
# 1) 소리(SND)에 배경음 먹먹 필터와 임팩트 소리 2개를 더하고  2) 맨 끝에 mood153.js 블록을 붙여요
cd "$(dirname "$0")/../.." || exit 1
python3 - <<'PY'
p='game/index.html';h=open(p,encoding='utf8').read()
js=open('tools/mood153/mood153.js',encoding='utf8').read()
js=js.replace('/*T153*/',open('tools/mood153/t153.js',encoding='utf8').read())
mark='<script>\n/* ===================== 분위기 시험판(mood153)'
i=h.find(mark)
if i>=0:
    j=h.find('</script>\n',i)+len('</script>\n')
    h=h[:i]+h[j:]
if '/*m153snd*/' not in h:
    R=[("let ac=null,sfxG=null,bgmG=null,","let ac=null,sfxG=null,bgmG=null,bgmF=null,"),
       ("sfxG.connect(ac.destination);bgmG.connect(ac.destination);vol();}",
        "sfxG.connect(ac.destination);/*m153snd*/bgmF=ac.createBiquadFilter();bgmF.type='lowpass';bgmF.frequency.value=20000;bgmF.Q.value=.7;bgmG.connect(bgmF);bgmF.connect(ac.destination);vol();}"),
       ("  ui:t=>{tone(hz(88),.035,'square',.04,t);}\n };",
        "  ui:t=>{tone(hz(88),.035,'square',.04,t);},\n  boom153:(t,v)=>{v=v||1;tone(72,.5,'sine',.95*v,t,28);tone(150,.14,'square',.14*v,t,55);noise(.42,.55*v,t,0,520);noise(.08,.3*v,t,2600);},\n  thud153:(t,v)=>{v=v||1;tone(115,.24,'sine',.7*v,t,42);noise(.16,.32*v,t,0,760);}\n };"),
       ("function play(k){if(!ok()||OPT.sfx<=0||!FX[k])return;const now=ac.currentTime;if(last[k]&&now-last[k]<(GAP[k]||.02))return;last[k]=now;try{FX[k](now+.005);}catch(e){}}",
        "function play(k,v){if(!ok()||OPT.sfx<=0||!FX[k])return;const now=ac.currentTime;if(last[k]&&now-last[k]<(GAP[k]||.02))return;last[k]=now;try{FX[k](now+.005,v);}catch(e){}}"),
       ("return {unlock,play,music,vol,",
        "function muffle(on){if(!ac||!bgmF)return;const t=ac.currentTime;bgmF.frequency.cancelScheduledValues(t);bgmF.frequency.setTargetAtTime(on?600:20000,t,on?.08:.18);bgmG.gain.setTargetAtTime(OPT.bgm/100*.22*(on?.75:1),t,.12);}\n return {unlock,play,music,vol,muffle,")]
    for a,b in R:
        assert h.count(a)==1,a[:50]
        h=h.replace(a,b)
open(p,'w',encoding='utf8').write(h.rstrip('\n')+'\n<script>\n'+js+'</script>\n')
PY
