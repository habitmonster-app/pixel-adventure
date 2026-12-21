#!/usr/bin/env python3
"""지피티가 틀(가로 8칸 × 세로 N줄, 분홍 배경)에 채워 준 그림 → 게임 시트 game/m/s3b_<id>.png
원본 줄: 0 정면(아래) 걷기 · 1 뒷모습(위) 걷기 · 2 왼쪽 걷기 · 3~ 공격(정면)
게임 줄: 0 위 · 1 왼쪽 · 2 아래 · 3 오른쪽(왼쪽 뒤집기) · 4~ 공격.  칸 256×200, 발끝 기준선 H-BL (시즌 2 s2b_* 와 같은 형식)
사용: python3 gen_boss_art3.py  → art_src/<이름>.png 를 읽어 game/m 에 쓰고 boss_art3.json 을 고침"""
import json,os
import numpy as np
from PIL import Image
from scipy import ndimage
H0=os.path.dirname(os.path.abspath(__file__));SRC=os.path.join(H0,'art_src');OUT=os.path.join(H0,'..','..','game','m')
W,H,BL,HW=256,200,8,150
# id: [원본 파일, 줄 수, 화면에서의 키(hs)]
SETS={'s3mic':['mic',4,100],'s3krag':['krag',4,104],'s3beld':['beld',4,104],'s3varg':['varg',4,108],'morga':['morga',6,98],'s3zark':['zark',3,84]}
PURPLE={'zark'}  # 몸이 보라·분홍인 캐릭터: 가장자리 분홍 깎기를 약하게
SPILL=3
def cut(a):
    """분홍 배경 지우기: 칸 가장자리에서 이어진 분홍만 지움(캐릭터 안쪽 분홍·보라는 남김)"""
    r,g,b=[a[...,i].astype(int) for i in range(3)]
    grn=a[6,6,1]>a[6,6,0]*1.5 and a[6,6,1]>a[6,6,2]*1.5  # 초록 틀(보라색 캐릭터용)
    bg=(g>np.maximum(r,b)*1.35)&(g>90) if grn else (g<np.minimum(r,b)*.45)&(abs(r-b)<70)&(r>120)&(b>120)
    hot=(not grn) and abs(int(a[6,6,0])-int(a[6,6,2]))>40  # 진분홍 틀(빨강 쪽으로 치우친 분홍): 그 색과 가까운 점은 어디 있든 지움
    if hot:bg=((r-int(a[6,6,0]))**2+(g-int(a[6,6,1]))**2+(b-int(a[6,6,2]))**2)<70**2
    col=bg.copy();bg|=(r>215)&(g>215)&(b>215)  # 흰 칸 줄
    lab,n=ndimage.label(bg);edge=np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]))
    # 초록 틀: 초록은 어디 있든 지우고, 흰색은 칸 가장자리에서 이어진 것(칸 줄)만 지움 — 흰 머리·얼굴은 남김
    out=np.dstack([a[...,:3],np.where((col|np.isin(lab,edge[edge>0])) if (grn or hot) else (np.isin(lab,edge[edge>0])|((g<45)&(r>205)&(b>205))),0,255).astype(np.uint8)])
    # 가장자리에 남은 배경색 번짐 깎기: 바깥에서부터 SPILL겹까지, 배경색 기운이 도는 점만
    for _ in range(SPILL):
        al=out[...,3]>0;rim=al&~ndimage.binary_erosion(al)
        sp=(g>np.maximum(r,b)*1.25)&(g>110) if grn else (np.minimum(r,b)>g*1.35)&(r>85)&(b>85)&(abs(r-b)<90)
        if not (rim&sp).any():break
        out[...,3]=np.where(rim&sp,0,out[...,3])
    if SPILL>1:  # 안쪽에 갇힌 배경색 점은 가장 가까운 제 색으로 덮기 (몸에 그 색이 없는 캐릭터만)
        sp=((g>np.maximum(r,b)*1.25)&(g>110) if grn else (np.minimum(r,b)>g*1.3)&(r>80)&(b>80)&(abs(r-b)<100))&(out[...,3]>0)
        ok=(out[...,3]>0)&~sp
        if sp.any() and ok.any():
            idx=ndimage.distance_transform_edt(~ok,return_distances=False,return_indices=True)
            out[...,:3]=np.where(sp[...,None],out[...,:3][idx[0],idx[1]],out[...,:3])
    return out
def cells(im,rows):
    a=np.array(im.convert('RGB'));h,w=a.shape[:2];R=[]
    for r in range(rows):
        row=[]
        for c in range(8):
            x0,x1,y0,y1=round(w*c/8)+3,round(w*(c+1)/8)-3,round(h*r/rows)+3,round(h*(r+1)/rows)-3
            k=cut(a[y0:y1,x0:x1]);al=k[...,3]>0
            lab,n=ndimage.label(al)
            if n>=1:  # 작은 부스러기·칸 줄 조각 지우기
                sz=ndimage.sum(al,lab,range(1,n+1));ob=ndimage.find_objects(lab);k[...,3]=np.where(np.isin(lab,[i+1 for i,s in enumerate(sz) if s>=40 and ob[i][0].stop-ob[i][0].start>=5 and ob[i][1].stop-ob[i][1].start>=5]),255,0)
            ys=np.where((k[...,3]>0).any(1))[0];xs=np.where((k[...,3]>0).any(0))[0]
            row.append(dict(img=k,cx=k.shape[1]/2,y0=ys[0],y1=ys[-1]+1) if len(ys) else None)
        R.append(row)
    return R
meta={}
for mid,(nm,rows,hs) in SETS.items():
    p=os.path.join(SRC,nm+'.png')
    if not os.path.exists(p):continue
    SPILL=1 if nm in PURPLE else 14;R=cells(Image.open(p),rows);walk=R[:3];A=R[3:]
    hmax=max(f['y1']-f['y0'] for r in walk for f in r if f);s=HW/hmax
    nrow=4+len(A);sheet=Image.new('RGBA',(W*8,H*nrow),(0,0,0,0))
    def put(fr,row,flip=False):
        feet=float(np.median([f['y1'] for f in fr if f]))
        for i,f in enumerate(fr):
            if not f:continue
            im=Image.fromarray(f['img'])
            if flip:im=im.transpose(Image.FLIP_LEFT_RIGHT)
            im=im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS)
            a=np.array(im);a[...,3]=np.where(a[...,3]>=128,255,0).astype(np.uint8);im=Image.fromarray(a)
            cell=Image.new('RGBA',(W,H),(0,0,0,0));cell.paste(im,(round(W/2-f['cx']*s),round(H-BL-feet*s)));sheet.alpha_composite(cell,(i*W,row*H))
    put(walk[1],0);put(walk[2],1);put(walk[0],2);put(walk[2],3,flip=True)
    for k,fr in enumerate(A):put(fr,4+k)
    key='s3b_'+nm;sheet.quantize(256,method=Image.Quantize.FASTOCTREE).save(os.path.join(OUT,key+'.png'))
    meta[mid]=dict(k=key,W=W,H=H,bl=BL,hw=HW,na=len(A),hs=hs);print(mid,key,'scale %.3f'%s,sheet.size)
json.dump(meta,open(os.path.join(H0,'boss_art3.json'),'w'))
# 게임이 읽는 목록 (js/i_art.js): 그림이 있는 보스만 새 그림으로 바뀌고, 없는 보스는 임시 그림 그대로
open(os.path.join(H0,'js','i_art.js'),'w',encoding='utf8').write('''// ----- 지피티 보스 그림 (gen_boss_art3.py가 만듦, 손으로 고치지 않기) -----
// 줄: 0 위 · 1 왼쪽 · 2 아래 · 3 오른쪽 · 4~ 공격(정면). 시즌 2 s2b_* 와 같은 형식이라 그리는 코드는 그대로 써요.
const BART3='''+json.dumps(meta)+''';
for(const id in BART3){const b=BART3[id];if(!MOB[id])continue;IMG[b.k]=new Image();IMG[b.k].src='m/'+b.k+'.png';SMETA[b.k]={g2:1,W:b.W,H:b.H,bl:b.bl,hw:b.hw,hs:b.hs,na:b.na,a:'slash',n:8,c:64,nosh:0};MOB[id].spr=b.k;MOB[id].sc=0;MOB[id].oy=b.hs-44;}
// 모르가 공격 그림 3줄: 0 독구슬 쏘기 · 1 큰 폭발 · 2 뿌리 보호막 (다른 보스는 공격 줄이 하나라 그대로)
{const _ga=gaSet2,R3A={orb:0,spit:0,roots:0,spore:1,nova:1,big:1,gate:1,shield:2};gaSet2=function(e,k){const m=e&&SMETA[e.k];if(m&&m.g2&&m.na===3&&e.k==='s3b_morga'&&k in R3A){e.ga2={r:R3A[k],t0:performance.now(),d:(k==='big'||k==='shield'||k==='nova'||k==='gate')?1.3:.9};return;}return _ga(e,k);};}
''')
