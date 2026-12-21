// ----- 지피티 보스 그림 (gen_boss_art3.py가 만듦, 손으로 고치지 않기) -----
// 줄: 0 위 · 1 왼쪽 · 2 아래 · 3 오른쪽 · 4~ 공격(정면). 시즌 2 s2b_* 와 같은 형식이라 그리는 코드는 그대로 써요.
const BART3={"s3mic": {"k": "s3b_mic", "W": 256, "H": 200, "bl": 8, "hw": 150, "na": 1, "hs": 100}, "s3beld": {"k": "s3b_beld", "W": 256, "H": 200, "bl": 8, "hw": 150, "na": 1, "hs": 104}, "s3varg": {"k": "s3b_varg", "W": 256, "H": 200, "bl": 8, "hw": 150, "na": 1, "hs": 108}};
for(const id in BART3){const b=BART3[id];if(!MOB[id])continue;IMG[b.k]=new Image();IMG[b.k].src='m/'+b.k+'.png';SMETA[b.k]={g2:1,W:b.W,H:b.H,bl:b.bl,hw:b.hw,hs:b.hs,na:b.na,a:'slash',n:8,c:64,nosh:0};MOB[id].spr=b.k;MOB[id].sc=0;MOB[id].oy=b.hs-44;}
