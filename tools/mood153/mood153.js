/* ===================== 분위기 시험판(mood153): 보스 임팩트 · 높이 그림자 · 던전 빛 · 연기 · 먹먹한 음악 · 마을 사람 =====================
   시험판 전용이에요. 숫자·켜고 끄기는 아래 분위기153 한 곳에서 바꿔요(0=끔).
   저장(pxclassic2)에는 아무것도 새로 쓰지 않아요. 마을 사람 기억은 이미 저장된 퀘스트 진행으로만 읽어요. */
const 분위기153={
 임팩트:1,   // 보스 공격이 터지는 순간 소리·섬광·흔들림
 섬광:1,     // 섬광 세기(0~2)
 흔들:1,     // 흔들림 세기(0~2) — 설정에서 흔들림을 끄면 원래대로 안 흔들려요
 그림자:1,   // 떨어지는 공격: 가까워질수록 진해지는 그림자 + 떨어지는 덩어리
 빛:1,       // 고블린 던전(5장)·광산(6장)·왕성 지하(8장): 원래 있던 '둥근 빛 구멍' 대신 벽에 막히고 모퉁이로 번지는 색 있는 빛
 어둠:.12,   // 원래 그 지역 어둠에 더하는 만큼(0~.4)
 빛번짐:.16, // 빛이 닿은 바닥에 그 빛 색을 입히는 정도(0~.4)
 연기:1,     // 마을 굴뚝·요리대·야영지 모닥불 연기
 먹먹:1,     // 창(가방·상점·지도 등)을 열면 배경음이 먹먹해짐
 마을:1,     // 마을 사람 하루 일과 + 도와준 일 기억(말풍선)
 하루:480    // 마을의 하루 길이(초): 아침 → 낮 → 저녁 → 밤
};
(function(){
const F=분위기153,T0=performance.now();const nowS=()=>performance.now()/1000;
const EN=()=>!!window.LANG&&window.LANG!=='ko';
const M153=window.MOOD153={imp:0,shad:0,gi:{ms:0,n:0},smoke:0,vil:0,muf:0,log:[]};

/* ---------- 1. 보스 공격 임팩트 ---------- */
const IMP=[];let flashA=0,flashC='255,255,255',lastImp=0;
function shapeOf(e,src){const k=e.k;
 if(k==='c'||k==='circle'||k==='ring')return {k:'c',x:e.x,y:e.y,r:e.r1||e.r||40};
 if(k==='f'||k==='fan')return {k:'f',x:e.x,y:e.y,r:e.r||80,a:e.a||0,arc:e.arc||1};
 if(k==='l'||k==='line')return {k:'l',x:e.x,y:e.y,a:e.a||0,L:e.len||e.L||200,hw:src==='S2'?(e.w||20):(e.w||20)/2};
 return null;}
const bossOn=()=>mobs.some(m=>m.m&&m.m.boss&&m.st!=='dead'&&m.angry&&Math.hypot(m.x-hero.x,m.y-hero.y)<800);
function inShape(s,x,y,pad){const dx=x-s.x,dy=y-s.y;
 if(s.k==='c')return Math.hypot(dx,dy/.7)<s.r+pad;
 if(s.k==='f'){let g=Math.atan2(dy,dx)-s.a;g=Math.atan2(Math.sin(g),Math.cos(g));return Math.hypot(dx,dy)<s.r+pad&&Math.abs(g)<s.arc/2+.2;}
 const c=Math.cos(s.a),n=Math.sin(s.a),u=dx*c+dy*n,v=Math.abs(-dx*n+dy*c);return u>-pad&&u<s.L+pad&&v<s.hw+pad;}
function land(e,src){if(!F.임팩트||!P)return;const s=shapeOf(e,src);if(!s)return;
 const size=s.k==='l'?Math.min(1,(s.hw*2)/60)*.7+Math.min(1,s.L/500)*.3:Math.min(1,s.r/170);
 const boss=!!(e.boss||e.strong||e.big||bossOn());if(!boss&&size<.3)return;
 const k=(boss?1:.5)*(.45+.55*size);const near=inShape(s,hero.x,hero.y,60),d=Math.hypot(s.x-hero.x,s.y-hero.y),fall=near?1:Math.max(.25,1-d/700);
 const c=e.c||'255,200,140';IMP.push({s,t:0,T:.32,k,c});if(IMP.length>24)IMP.shift();M153.imp++;
 const t=nowS();if(t-lastImp<.09)return;lastImp=t;
 // 섬광: 화면 전체는 가까이 있을 때만 살짝
 if(F.섬광&&near){flashA=Math.max(flashA,Math.min(.42,.16+.26*k)*F.섬광);flashC=c;}
 // 흔들림: 가까울수록·클수록 세게
 if(F.흔들&&OPT.shake&&typeof shake!=='undefined')shake=Math.max(shake,(2+9*k)*fall*F.흔들);
 // 소리
 const snd=k>.62?'boom153':'thud153',vv=Math.min(1,k*fall+.15);try{SND.play(snd,vv);}catch(_){}M153.log.push([performance.now(),snd,vv]);if(M153.log.length>400)M153.log.shift();}
function wrapArr(a,src){if(!a||a.__m153)return;a.__m153=1;const push=a.push;
 a.push=function(){for(const e of arguments){if(!e||typeof e!=='object')continue;const on=e.on;e.on=function(){const r=on?on.apply(this,arguments):undefined;try{land(e,src);}catch(_){}return r;};}return push.apply(this,arguments);};}
function wrapAll(){try{wrapArr(F3T,'F3');}catch(_){}try{wrapArr(S5.F5T,'F5');}catch(_){}try{wrapArr(S9.tg,'S9');}catch(_){}try{wrapArr(S10.tg,'S10');}catch(_){}try{wrapArr(S2.tg,'S2');}catch(_){}}
wrapAll();
function drawImp(dt){if(!IMP.length&&flashA<=0)return;const cx=cam.x,cy=cam.y;X.save();X.globalCompositeOperation='lighter';
 for(let i=IMP.length-1;i>=0;i--){const o=IMP[i];o.t+=dt;const p=o.t/o.T;if(p>=1){IMP.splice(i,1);continue;}const s=o.s,sx=s.x-cx,sy=s.y-cy,a=(1-p)*(1-p)*o.k*(F.섬광||0);if(a<=0)continue;
  X.fillStyle=`rgba(255,255,240,${Math.min(.85,a*.9)})`;X.strokeStyle=`rgba(${o.c},${Math.min(1,a*1.2)})`;
  if(s.k==='c'){const rr=s.r*(p<.25?1:1+.35*(p-.25));X.beginPath();X.ellipse(sx,sy,s.r,s.r*.7,0,0,7);X.globalAlpha=p<.3?1:.5;X.fill();X.globalAlpha=1;X.lineWidth=3+6*(1-p);X.beginPath();X.ellipse(sx,sy,rr,rr*.7,0,0,7);X.stroke();}
  else if(s.k==='f'){X.beginPath();X.moveTo(sx,sy);X.ellipse(sx,sy,s.r,s.r*.72,0,s.a-s.arc/2,s.a+s.arc/2);X.closePath();X.globalAlpha=p<.3?1:.5;X.fill();X.globalAlpha=1;X.lineWidth=3;X.stroke();}
  else{X.save();X.translate(sx,sy);X.rotate(s.a);X.globalAlpha=p<.3?1:.5;X.fillRect(0,-s.hw,s.L,s.hw*2);X.globalAlpha=1;X.lineWidth=2+4*(1-p);X.strokeRect(0,-s.hw*(1+p*.4),s.L,s.hw*2*(1+p*.4));X.restore();}}
 X.restore();
 if(flashA>0){X.save();X.fillStyle=`rgba(${flashC},1)`;X.globalAlpha=flashA*.55;X.fillRect(0,0,VW,VH);X.fillStyle='#fff';X.globalAlpha=flashA*.45;X.fillRect(0,0,VW,VH);X.restore();flashA=Math.max(0,flashA-dt*3.2);}}

/* ---------- 2. 높이 그림자(떨어지는 공격) ---------- */
function fallList(){const L=[];const add=(a,src)=>{if(a)for(const e of a){const k=e.k;if(!(k==='c'||k==='circle'))continue;const r=e.r||0;if(r<18||r>72)continue;L.push([e,src]);}};
 try{add(F3T,'F3');}catch(_){}try{add(S9.tg,'S9');}catch(_){}try{add(S10.tg,'S10');}catch(_){}try{add(S2.tg,'S2');}catch(_){}return L;}
const isFall=e=>{if(e.__fall153!=null)return e.__fall153;// 보스 발밑 원(내려치기)은 떨어지는 게 아니에요
 let f=1;for(const m of mobs)if(m.m&&(m.m.boss||m.m.elite)&&m.st!=='dead'&&Math.hypot(m.x-e.x,m.y-e.y)<30){f=0;break;}return e.__fall153=f;};
const hasOwnRock=e=>{try{if(S6&&S6.rocks&&S6.rocks.some(r=>r.arc&&Math.hypot((r.x||0)-e.x,(r.y||0)-e.y)<6))return 1;}catch(_){}try{if(S5&&S5.bombs&&S5.bombs.some(b=>Math.hypot(b.x1-e.x,b.y1-e.y)<6))return 1;}catch(_){}return 0;};
function drawShadows(){if(!F.그림자||!P)return;const L=fallList();if(!L.length)return;const cx=cam.x,cy=cam.y;X.save();
 for(const [e] of L){if(!isFall(e))continue;const p=Math.max(0,Math.min(1,1-Math.max(0,e.t)/e.T)),sx=e.x-cx,sy=e.y-cy;if(sx<-90||sx>VW+90||sy<-90||sy>VH+90)continue;
  const r=e.r*(.3+.7*p),a=.1+.55*p*p;X.fillStyle=`rgba(0,0,0,${a})`;X.beginPath();X.ellipse(sx,sy,r,r*.55,0,0,7);X.fill();
  X.fillStyle=`rgba(0,0,0,${a*.8})`;X.beginPath();X.ellipse(sx,sy,r*.55,r*.3,0,0,7);X.fill();M153.shad++;}
 X.restore();}
function drawFallers(){if(!F.그림자||!P)return;const L=fallList();if(!L.length)return;const cx=cam.x,cy=cam.y;X.save();
 for(const [e] of L){if(!isFall(e)||hasOwnRock(e))continue;const p=Math.max(0,Math.min(1,1-Math.max(0,e.t)/e.T));if(p<.35)continue;const q=(p-.35)/.65,h=(1-q)*(1-q)*260,sx=e.x-cx,sy=e.y-cy-h;if(sx<-60||sx>VW+60||sy<-300||sy>VH+60)continue;
  const c=e.c||'255,200,140',sz=Math.max(5,Math.min(13,e.r*.24));
  X.strokeStyle=`rgba(${c},${.35*q})`;X.lineWidth=sz*.9;X.beginPath();X.moveTo(sx,sy-sz-30*(1-q)-8);X.lineTo(sx,sy-sz*.3);X.stroke();
  X.fillStyle='rgba(30,22,20,.95)';X.beginPath();X.arc(sx,sy,sz,0,7);X.fill();X.fillStyle=`rgba(${c},.95)`;X.beginPath();X.arc(sx-sz*.25,sy-sz*.25,sz*.62,0,7);X.fill();
  X.fillStyle='rgba(255,255,255,.7)';X.fillRect(Math.round(sx-sz*.45),Math.round(sy-sz*.5),2,2);}
 X.restore();}

/* ---------- 3. 던전 빛: 칸마다 빛이 흘러가요(벽에 막히고, 모퉁이로 번지고, 벽면은 비쳐요) ---------- */
const GI_REG=/^D5[2-5]$|^D6[1-5]$|^D8[1-4]$/;
const giOn=()=>F.빛&&P&&GI_REG.test(RGN.cur||'')&&typeof DARK5!=='undefined'&&DARK5[RGN.cur]>0;
const GI={id:'',x0:0,W:0,H:0,R:null,G:null,B:null,hero:null,cv:null,g:null,img:null,fr:0,dyn:[]};
const solidT=(tx,ty)=>tx<0||ty<0||tx>=MAP.tw||ty>=MAP.th||MAP.solid[ty][tx]==='1';
function flood(lx,ly,rad,col,str,add){// 칸 거리(대각 1.41)로 퍼지는 빛. 막힌 칸(벽·물·바위)은 빛을 받고, 지나갈 땐 3칸만큼 약해져요
 const R=Math.ceil(rad),sx=Math.floor(lx),sy=Math.floor(ly),S=R*2+1,dist=new Float32Array(S*S).fill(1e9),q=[];const id=(x,y)=>(y-sy+R)*S+(x-sx+R);
 dist[id(sx,sy)]=0;q.push(sx,sy);let qi=0;
 while(qi<q.length){const x=q[qi++],y=q[qi++],d0=dist[id(x,y)];if(d0>=rad*1.5)continue;const eu=Math.hypot(x+.5-lx,y+.5-ly),k=1-eu/rad;
  // 곧게 보이는 칸은 그대로, 돌아가야 닿는 칸은 돌아간 만큼 어둡게(벽 뒤 그늘·모퉁이 번짐)
  if(k>0){const vis=Math.min(1,(eu+1)/(d0+1));const v=k*k*str*vis*vis;add(x,y,col[0]*v,col[1]*v,col[2]*v);}const sc=solidT(x,y)&&d0>0?3:0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=x+dx,ny=y+dy;if(Math.abs(nx-sx)>R||Math.abs(ny-sy)>R)continue;const nd=d0+(dx&&dy?1.41:1)+sc;const j=id(nx,ny);if(nd<dist[j]){dist[j]=nd;q.push(nx,ny);}}}}
function giBuild(){const r=RG.r;GI.id=RGN.cur;GI.x0=r.x0;GI.W=r.x1-r.x0;GI.H=MAP.th;const N=GI.W*GI.H;GI.R=new Float32Array(N);GI.G=new Float32Array(N);GI.B=new Float32Array(N);
 const t=performance.now();const add=(x,y,a,b,c)=>{x-=GI.x0;if(x<0||y<0||x>=GI.W||y>=GI.H)return;const i=y*GI.W+x;GI.R[i]+=a;GI.G[i]+=b;GI.B[i]+=c;};
 const Ls=(typeof LIGHTS5!=='undefined'?LIGHTS5:[]);for(const l of Ls){const c=(l.c||'255,170,90').split(',').map(v=>+v/255);flood(l.x/TS,l.y/TS+.6,Math.max(4,l.r/TS*1.6),c,1.05,add);}
 // 한 번 흐리게 → 모퉁이 너머로 살짝 번지는 느낌(간단한 반사광)
 for(const A of [GI.R,GI.G,GI.B]){const o=A.slice();for(let y=1;y<GI.H-1;y++)for(let x=1;x<GI.W-1;x++){const i=y*GI.W+x;if(solidT(x+GI.x0,y))continue;A[i]=o[i]*.6+(o[i-1]+o[i+1]+o[i-GI.W]+o[i+GI.W])*.1;}}
 GI.ms=performance.now()-t;M153.gi.build=+GI.ms.toFixed(1);M153.gi.lights=Ls.length;}
function giDraw(dk){if(GI.id!==RGN.cur||!GI.R)giBuild();const t0=performance.now();
 const tx0=Math.floor(cam.x/TS)-1,ty0=Math.floor(cam.y/TS)-1,w=Math.ceil(VW/TS)+3,h=Math.ceil(VH/TS)+3;
 if(!GI.cv){GI.cv=document.createElement('canvas');GI.g=GI.cv.getContext('2d');}
 if(!GI.cv2){GI.cv2=document.createElement('canvas');GI.g2=GI.cv2.getContext('2d');}
 if(GI.cv.width!==w||GI.cv.height!==h){GI.cv.width=w;GI.cv.height=h;GI.cv2.width=w;GI.cv2.height=h;GI.img=GI.g.createImageData(w,h);GI.img2=GI.g2.createImageData(w,h);GI.dy=new Float32Array(w*h*3);}
 // 움직이는 빛(주인공 손등불·화난 몬스터 근처 없음)은 두 장에 한 번만 다시 계산해요
 if(++GI.fr%2===0||GI.lastX!==tx0||GI.lastY!==ty0){GI.lastX=tx0;GI.lastY=ty0;const D=GI.dy;D.fill(0);const add=(x,y,a,b,c)=>{x-=tx0;y-=ty0;if(x<0||y<0||x>=w||y>=h)return;const i=(y*w+x)*3;D[i]+=a;D[i+1]+=b;D[i+2]+=c;};
  flood(hero.x/TS,hero.y/TS-.3,7.5,[1,.9,.75],1,add);
  for(const m of mobs)if(m.m&&m.m.boss&&m.st!=='dead'&&Math.abs(m.x-hero.x)<VW)flood(m.x/TS,m.y/TS,5,[1,.45,.35],.55,add);}
 // 한 장으로 덮어요(원래 어둠과 같은 방식·같은 비용): 어두운 곳은 검게, 빛 닿은 곳은 그 빛 색을 살짝 입혀요
 const A=Math.min(.85,dk+F.어둠),D=GI.dy,px=GI.img.data,tk=F.빛번짐;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const gx=tx0+x-GI.x0,gy=ty0+y,j=(y*w+x)*3;let r=D[j],g=D[j+1],b=D[j+2];
  if(gx>=0&&gy>=0&&gx<GI.W&&gy<GI.H){const i=gy*GI.W+gx;r+=GI.R[i];g+=GI.G[i];b+=GI.B[i];}
  const L=Math.min(1,Math.max(r,g,b)),o=(y*w+x)*4,dark=A*(1-L),tint=tk*L,a=Math.min(1,dark+tint);
  if(a<=0.002){px[o+3]=0;continue;}const m=L>0?1/Math.max(.001,Math.max(r,g,b)):0,wt=tint/a;
  px[o]=(6*(1-wt)+255*r*m*wt)|0;px[o+1]=(4*(1-wt)+255*g*m*wt)|0;px[o+2]=(10*(1-wt)+255*b*m*wt)|0;px[o+3]=a*255|0;}
 GI.g.putImageData(GI.img,0,0);
 X.save();X.imageSmoothingEnabled=true;X.drawImage(GI.cv,0,0,w,h,tx0*TS-cam.x,ty0*TS-cam.y,w*TS,h*TS);
 // 불빛 자리엔 살짝 더해 주는 빛(원래 게임과 같은 덧칠)
 X.globalCompositeOperation='lighter';const t=performance.now()/1000;if(typeof glow5==='function')for(const l of (typeof LIGHTS5!=='undefined'?LIGHTS5:[])){const sx=l.x-cam.x,sy=l.y-cam.y;if(sx<-120||sy<-120||sx>VW+120||sy>VH+120)continue;const rr=l.r*.55*(1+Math.sin(t*8+(l.o||0))*.07);X.drawImage(glow5(l.c||'255,170,90'),sx-rr,sy-rr,rr*2,rr*2);}
 X.restore();X.imageSmoothingEnabled=false;const ms=performance.now()-t0;M153.gi.ms=M153.gi.ms*.95+ms*.05;M153.gi.n++;}

/* ---------- 4. 연기 ---------- */
const SMK=[];let smkSrc=[],smkId='',smkT=0;
const CHIM={house_inn:[.73,8],house_smith:[.73,8],house_item:[.73,8],house_weapon:[.73,8],house_h2:[.67,8],house_h3:[.67,8],house_h1:[.5,30],house_h4:[.5,30],cook:[.5,4]};
function smkBuild(){smkId=RGN.cur;smkSrc=[];const r=RG.r;
 for(const o of MAP.obj){const c=CHIM[o[0]]||(/fire|campfire|braz/.test(o[0])?[.5,'f']:null);if(!c)continue;if(o[1]<r.x0*TS-200||o[1]>r.x1*TS+200)continue;const R=MAP.rect[o[0]];if(!R)continue;
  if(c[1]==='f')smkSrc.push({x:o[1]+R[2]*.5,y:o[2]-R[3]*.55,k:'f',n:0});else smkSrc.push({x:o[1]+R[2]*c[0],y:o[2]-R[3]+c[1],k:o[0]==='cook'?'s':'c',n:0});}}
function smkTick(dt){if(!F.연기||!P){SMK.length=0;return;}if(smkId!==RGN.cur)smkBuild();
 for(const s of smkSrc){if(Math.abs(s.x-hero.x)>VW||Math.abs(s.y-hero.y)>VH+200)continue;s.n-=dt;if(s.n>0)continue;s.n=s.k==='f'?rnd(.16,.28):rnd(.35,.6);
  if(SMK.length<90)SMK.push({x:s.x+rnd(-3,3),y:s.y,vx:rnd(4,10),vy:-rnd(14,22),t:0,T:s.k==='f'?rnd(2.2,3):rnd(3.2,4.4),r:s.k==='f'?rnd(3,5):rnd(3.5,5.5),k:s.k});}
 for(let i=SMK.length-1;i>=0;i--){const p=SMK[i];p.t+=dt;if(p.t>=p.T){SMK.splice(i,1);continue;}p.x+=(p.vx+Math.sin(p.t*1.7+p.y*.03)*5)*dt;p.y+=p.vy*dt;p.vy*=1-dt*.15;}}
let PUFF=null;function puff(){if(PUFF)return PUFF;const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),gr=g.createRadialGradient(13,13,1,16,16,16);gr.addColorStop(0,'rgba(236,236,240,1)');gr.addColorStop(.55,'rgba(205,205,212,.75)');gr.addColorStop(1,'rgba(190,190,200,0)');g.fillStyle=gr;g.fillRect(0,0,32,32);return PUFF=c;}
function smkDraw(){if(!F.연기||!SMK.length)return;const cx=cam.x,cy=cam.y,im=puff();X.save();
 for(const p of SMK){const k=p.t/p.T,sx=p.x-cx,sy=p.y-cy;if(sx<-40||sx>VW+40||sy<-60||sy>VH+40)continue;const r=p.r*(1.3+k*3.2),a=(k<.12?k/.12:1-(k-.12)/.88)*(p.k==='f'?.4:.5);
  X.globalAlpha=a;X.drawImage(im,sx-r,sy-r,r*2,r*2);}
 X.restore();M153.smoke=SMK.length;}

/* ---------- 5. 창을 열면 먹먹한 음악 ---------- */
let mufT=0,mufOn=0;
function mufTick(dt){mufT-=dt;if(mufT>0)return;mufT=.2;let on=0;
 if(F.먹먹&&playing){try{for(const id of PANS){const el=$(id);if(el&&el.style.display&&el.style.display!=='none'){on=1;break;}}}catch(_){}
  if(!on&&document.querySelector('.m143'))on=1;}
 if(on!==mufOn){mufOn=on;try{SND.muffle(on);}catch(_){}M153.muf=on;}}

/* ---------- 6. 마을 사람: 하루 일과 + 도와준 일 기억 ---------- */
// 시간: 아침(우물가 물 긷기) → 낮(가게·훈련장 앞) → 저녁(분수 앞에 모여 이야기) → 밤(집에 들어가요)
const PH=[['아침','Morning'],['낮','Day'],['저녁','Evening'],['밤','Night']];
const phase=()=>{const d=F.하루||480,k=((Date.now()/1000)%d)/d;return k<.25?0:k<.55?1:k<.82?2:3;};
const TP=(dx,dy)=>[(MAP.cx+dx)*TS+16,(MAP.cy+dy)*TS+16];
const VDEF=[ // 그림(왕성 시민 그림을 빌려 써요), 집(문 앞), 아침·낮·저녁 자리
 {k:'n7cit0',home:TP(-11.5,-4.2),at:[TP(-2.6,1.6),TP(5.5,5.6),TP(-1.5,3.2)]},
 {k:'n7cit1',home:TP(-7.5,-4.2),at:[TP(1.6,1.8),TP(-11.5,5.8),TP(1.6,3.4)]},
 {k:'n7cit2',home:TP(11.5,-4.2),at:[TP(-1.2,2.6),TP(-11,8.6),TP(0,3.8)]},
 {k:'n7mer',home:TP(-7.5,5.2),at:[TP(2.6,1.2),TP(8.5,5.6),TP(-.6,3.6)]},
 {k:'n7cit3',home:TP(11,5.2),at:[TP(-1.8,1.2),TP(-9.5,8.4),TP(.8,3)]}];
const VIL=[];let vilPh=-1,vilMade=0;
function vilMake(){if(vilMade)return;vilMade=1;for(const d of VDEF){if(!IMG[d.k]||!SMETA[d.k])continue;const K='v153_'+d.k;IMG[K]=IMG[d.k];SMETA[K]=SMETA[d.k];const e=ent({k:K,x:d.home[0],y:d.home[1],hx:d.home[0],hy:d.home[1],wt:1e9,d:2});e.vil153=d;e.path=null;e.home=0;e.sayT=rnd(4,12);VIL.push(e);}}
function vilRoute(e,tx,ty){const p=findPath(e.x/TS|0,e.y/TS|0,tx/TS|0,ty/TS|0);e.path=p?p.map(([x,y])=>[x*TS+16,y*TS+16]):[[tx,ty]];e.pi=0;e.goal=[tx,ty];}
function vilTick(dt){const on=F.마을&&P&&RGN.cur==='R01';if(!on){for(const e of VIL){const i=npcs.indexOf(e);if(i>=0)npcs.splice(i,1);}return;}
 vilMake();const ph=phase();if(ph!==vilPh){vilPh=ph;VIL.forEach((e,i)=>{const d=e.vil153;e.delay=i*1.2;e.want=ph===3?d.home:d.at[ph];e.path=null;});}
 for(const e of VIL){const d=e.vil153;
  // 밤: 집 문 앞에 닿으면 들어가요(안 보임). 아침이 되면 문에서 나와요
  const inside=ph===3&&e.home;if(inside){const i=npcs.indexOf(e);if(i>=0)npcs.splice(i,1);continue;}
  if(!npcs.includes(e)){if(e.home&&ph!==3){e.home=0;e.x=d.home[0];e.y=d.home[1];}npcs.push(e);}
  if(e.delay>0){e.delay-=dt;continue;}
  if(!e.path&&e.want&&Math.hypot(e.want[0]-e.x,e.want[1]-e.y)>10)vilRoute(e,e.want[0],e.want[1]);
  if(e.path){const w=e.path[e.pi];if(!w){e.path=null;e.st='idle';}else{const dx=w[0]-e.x,dy=w[1]-e.y;if(Math.hypot(dx,dy)<5){e.pi++;if(e.pi>=e.path.length){e.path=null;e.st='idle';if(ph===3)e.home=1;e.d=ph===2?0:2;}}else{const l=Math.hypot(dx,dy),s=34;e.x+=dx/l*s*dt;e.y+=dy/l*s*dt;e.d=Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?0:2);e.st='walk';}}}
  else if(ph<3&&Math.random()<dt*.15)e.d=[0,1,2,3][Math.random()*4|0];
  // 혼잣말(일과) — 가끔
  e.sayT-=dt;if(e.sayT<=0&&!e.path){e.sayT=rnd(9,16);if(Math.hypot(e.x-hero.x,e.y-hero.y)<VW*.6&&ph<3)bubble(e,TL().v[VDEF.indexOf(d)][ph]);}}
 memTick(dt);}
// 도와준 일 기억: 1장 메인 퀘스트를 준 마을 사람이, 끝낸 일을 말풍선으로 떠올려요(저장된 진행만 읽어요)
/*T153*/
const TL=()=>T153[window.LANG]||T153[window.LANG&&window.LANG!=='ko'?'en':'ko'];
const MEMCD={};let RUMT=0; // 소문은 한 번에 한 사람만(여럿이 같은 말을 동시에 하지 않게)
function memLine(n){if(!P||!P.q)return null;const done=P.q.i|0;let best=-1;for(let i=0;i<done&&i<QUESTS.length&&i<10;i++)if(QUESTS[i].from===n.k)best=i;return best>=0?TL().q[best]:null;}
function rumor(){let r=-1;try{if(P.ch1)r=0;if(P.f2&&P.f2.seal15)r=1;if(P.g3&&P.g3.seal20)r=2;}catch(_){}return r>=0?TL().r[r]:null;}
function memTick(dt){if(!P||talk)return;const t=nowS();
 for(const n of npcs){if(!n.n&&!n.vil153)continue;const d=Math.hypot(n.x-hero.x,n.y-hero.y);if(d>70)continue;const key=n.vil153?VIL.indexOf(n)+'v':n.k;if(MEMCD[key]&&t<MEMCD[key])continue;
  const line=n.vil153?(t<RUMT?null:rumor()):memLine(n);MEMCD[key]=t+(line?28:8);if(!line)continue;if(Math.random()<.6){bubble(n,line,1);if(n.vil153)RUMT=t+20;}}}
const BUB=[];function bubble(e,txt,mem){const o=BUB.find(b=>b.e===e);if(o){o.t=0;o.txt=txt;o.mem=mem;o.lines=null;return;}BUB.push({e,txt,t:0,T:mem?4.2+Math.min(2,txt.length/40):3,mem});M153.vil++;}
// 말풍선: 글 길이에 맞춰 줄을 나누고(최대 3줄), 화면 밖으로 안 나가게, 서로 겹치면 위로 비켜요
const BF='700 9px system-ui',BLH=11,BPAD=6;
let SEG=null,SEGL='';
function segs(t){const L=window.LANG||'ko';try{if(typeof Intl!=='undefined'&&Intl.Segmenter){if(!SEG||SEGL!==L){SEG=new Intl.Segmenter(L,{granularity:'word'});SEGL=L;}return Array.from(SEG.segment(t),x=>x.segment);}}catch(_){}
 return t.split(/(\s+)/).filter(Boolean);}
function graph(t){try{if(Intl.Segmenter)return Array.from(new Intl.Segmenter(window.LANG||'ko',{granularity:'grapheme'}).segment(t),x=>x.segment);}catch(_){}return Array.from(t);}
function wrapT(t,maxW){const out=[];let cur='';const mw=s=>X.measureText(s).width;
 const push=()=>{const c=cur.trim();if(c)out.push(c);cur='';};
 for(let tok of segs(t)){if(!cur&&/^\s+$/.test(tok))continue;
  if(mw(cur+tok)<=maxW){cur+=tok;continue;}
  // 문장 부호는 앞줄에 붙여요(줄 맨 앞에 '!'·'、' 같은 게 오지 않게)
  if(/^[\s.,!?。、，！？…:;)\]」』]+$/.test(tok)&&cur){cur+=tok;continue;}
  push();if(/^\s+$/.test(tok))continue;
  if(mw(tok)<=maxW){cur=tok;continue;}
  for(const g of graph(tok)){if(mw(cur+g)>maxW&&cur)push();cur+=g;}}
 push();return out.length?out:[t];}
function bubLay(b,VWp){X.font=BF;const txt=b.mem?'💭 '+b.txt:b.txt,maxW=Math.max(60,Math.min(168,VWp-24));let ls=wrapT(txt,maxW);
 if(ls.length>3){ls=wrapT(txt,Math.min(VWp-24,maxW*1.35));}
 b.lines=ls;b.bw=Math.ceil(Math.max(...ls.map(l=>X.measureText(l).width)))+BPAD*2;b.bh=ls.length*BLH+6;b.lv=VWp;}
function bubDraw(dt){if(!BUB.length)return;const cx=cam.x,cy=cam.y,W=VW,H=typeof VH!=='undefined'?VH:9999;X.save();X.font=BF;X.textAlign='center';X.textBaseline='middle';X.lineWidth=1;
 const put=[];
 for(let i=BUB.length-1;i>=0;i--){const b=BUB[i];b.t+=dt;if(b.t>=b.T||(b.e.vil153&&!npcs.includes(b.e))){BUB.splice(i,1);continue;}}
 // 가까운(아래쪽) 것부터 놓고 겹치면 위로 올려요
 const ord=BUB.slice().sort((p,q)=>q.e.y-p.e.y);
 for(const b of ord){if(!b.lines||b.lv!==W)bubLay(b,W);
  const a=Math.min(1,b.t*5,(b.T-b.t)*3),ex=Math.round(b.e.x-cx),tipY=Math.round(b.e.y-cy-(b.e.n?86:62))+8,w=b.bw,h=b.bh;
  let bx=Math.max(4,Math.min(W-4-w,ex-w/2)),by=tipY-4-h;
  for(let k=0;k<6;k++){const o=put.find(r=>bx<r.x+r.w&&bx+w>r.x&&by<r.y+r.h&&by+h>r.y);if(!o)break;by=o.y-h-3;}
  if(by<2)by=2;put.push({x:bx,y:by,w,h});
  const tx=Math.max(bx+7,Math.min(bx+w-7,ex)),tail=by+h<tipY-1;
  X.globalAlpha=a;X.fillStyle=b.mem?'rgba(255,248,225,.96)':'rgba(255,255,255,.93)';X.strokeStyle=b.mem?'#d8a040':'#555';
  X.beginPath();X.roundRect?X.roundRect(bx+.5,by+.5,w,h,5):X.rect(bx+.5,by+.5,w,h);X.fill();X.stroke();
  if(tail){X.beginPath();X.moveTo(tx-3,by+h);X.lineTo(tx+3,by+h);X.lineTo(Math.max(tx-5,Math.min(tx+5,ex)),Math.min(tipY,by+h+5));X.closePath();X.fill();X.stroke();X.fillRect(tx-2.5,by+h-1,5,1.6);}
  X.fillStyle=b.mem?'#6a3a00':'#222';const mid=bx+w/2;b.lines.forEach((l,j)=>X.fillText(l,mid,by+3+BLH/2+j*BLH+.5));}
 X.restore();X.globalAlpha=1;}
// 마을 사람은 말을 걸 수 없어요(대화·퀘스트 표시·작은 지도 점에서 빼요)
{const _n=nearNpc;nearNpc=function(){const v=VIL.filter(e=>npcs.includes(e));if(!v.length)return _n.apply(this,arguments);for(const e of v)npcs.splice(npcs.indexOf(e),1);try{return _n.apply(this,arguments);}finally{for(const e of v)npcs.push(e);}};}
{const _m=drawMini;drawMini=function(){const v=VIL.filter(e=>npcs.includes(e));for(const e of v)npcs.splice(npcs.indexOf(e),1);try{return _m.apply(this,arguments);}finally{for(const e of v)npcs.push(e);}};}

/* ---------- 연결 ---------- */
let lastT=performance.now();
{const _u=update;update=function(dt){const r=_u.apply(this,arguments);try{wrapAll();smkTick(dt);vilTick(dt);}catch(e){console.warn('mood153',e);}return r;};}
setInterval(()=>{try{mufTick(.2);}catch(_){}},200);
{const _n=drawNodes;drawNodes=function(){_n.apply(this,arguments);try{drawShadows();}catch(e){}};}
{const _h=darkHook;darkHook=function(){const g=giOn(),id=RGN.cur,a=g?DARK5[id]:0;if(g)DARK5[id]=0;try{_h.apply(this,arguments);}finally{if(g)DARK5[id]=a;}try{if(g)giDraw(a);smkDraw();drawFallers();}catch(e){console.warn('mood153',e);}};}
{const _s=drawSfx;drawSfx=function(){_s.apply(this,arguments);const t=performance.now(),dt=Math.min(.05,(t-lastT)/1000);lastT=t;try{drawImp(dt);bubDraw(dt);}catch(e){console.warn('mood153',e);}};}
M153.phase=()=>PH[phase()][window.LANG==="ko"?0:1];M153.bubble=bubble;M153.TL=TL;M153.VIL=VIL;M153.GI=GI;M153.land=land;
})();
