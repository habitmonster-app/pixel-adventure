// ----- 지피티 보스 그림 (gen_boss_art3.py가 만듦, 손으로 고치지 않기) -----
// 줄: 0 위 · 1 왼쪽 · 2 아래 · 3 오른쪽 · 4~ 공격(정면). 시즌 2 s2b_* 와 같은 형식이라 그리는 코드는 그대로 써요.
const BART3={"s3mic": {"k": "s3b_mic", "W": 256, "H": 200, "bl": 8, "hw": 150, "na": 1, "hs": 100}, "s3beld": {"k": "s3b_beld", "W": 256, "H": 200, "bl": 8, "hw": 150, "na": 1, "hs": 104}, "s3varg": {"k": "s3b_varg", "W": 256, "H": 200, "bl": 8, "hw": 150, "na": 1, "hs": 108}, "morga": {"k": "s3b_morga", "W": 256, "H": 200, "bl": 8, "hw": 150, "na": 3, "hs": 98}};
for(const id in BART3){const b=BART3[id];if(!MOB[id])continue;IMG[b.k]=new Image();IMG[b.k].src='m/'+b.k+'.png';SMETA[b.k]={g2:1,W:b.W,H:b.H,bl:b.bl,hw:b.hw,hs:b.hs,na:b.na,a:'slash',n:8,c:64,nosh:0};MOB[id].spr=b.k;MOB[id].sc=0;MOB[id].oy=b.hs-44;}
// 모르가 공격 그림 3줄: 0 독구슬 쏘기 · 1 큰 폭발 · 2 뿌리 보호막 (다른 보스는 공격 줄이 하나라 그대로)
{const _ga=gaSet2,R3A={orb:0,spit:0,roots:0,spore:1,nova:1,big:1,gate:1,shield:2};gaSet2=function(e,k){const m=e&&SMETA[e.k];if(m&&m.g2&&m.na===3&&e.k==='s3b_morga'&&k in R3A){e.ga2={r:R3A[k],t0:performance.now(),d:(k==='big'||k==='shield'||k==='nova'||k==='gate')?1.3:.9};return;}return _ga(e,k);};}
