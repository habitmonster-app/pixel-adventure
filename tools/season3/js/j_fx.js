// ----- 공격 효과 그림 (gen_fx3.py → m/s3fx_*.png, FXA3) -----
// tg3({... fx:'pool'}) 처럼 예고에 fx를 달면 맞는 순간에 맞춰 효과 그림이 나와요. 그림이 아직 없는 효과는 그냥 건너뜀.
const FXI3={},FXL3=[];
for(const n in FXA3){FXI3[n]=new Image();FXI3[n].src='m/s3fx_'+n+'.png';}
function fx3(n,x,y,o){const im=FXI3[n];if(!im||FXL3.length>24)return;FXL3.push(Object.assign({n,x,y,t0:performance.now(),T:900,s:1},o||{}));}
function fxTg3(o){const f=o.fx;if(!FXA3[f])return o;const A=FXA3[f];
 // 땅에서 솟는 효과: 가장 큰 칸(5번째)이 맞는 순간에 오도록 조금 먼저 시작
 const G={pool:[2.15,1150,.45,.1],roots:[2.3,1000,.5,.25],spore:[2.3,1100,.5,0],nova:[1.7,1100,.5,0],shock:[1.35,1100,.5,-.1]}[f];
 if(G){const w=o.r*G[0]/A.bw,x=o.x,y=o.y+o.r*G[3];setTimeout(()=>{if(in3())fx3(f,x,y,{T:G[1],s:w});},Math.max(0,(o.T-G[2])*1000));}
 if(f==='spit'){const d=o.r*.78,x1=o.x+Math.cos(o.a)*d,y1=o.y+Math.sin(o.a)*d*.9;
  setTimeout(()=>{if(in3())fx3('spit',o.x+Math.cos(o.a)*30,o.y-26,{T:820,s:.62,a:o.a,x1,y1,fly:.36});},Math.max(0,(o.T-.3)*1000));}
 return o;}
function fxDraw3(){if(!FXL3.length)return;const now=performance.now();X.save();X.imageSmoothingEnabled=true;
 for(let i=FXL3.length-1;i>=0;i--){const o=FXL3[i],p=(now-o.t0)/o.T;if(p>=1){FXL3.splice(i,1);continue;}const A=FXA3[o.n],im=FXI3[o.n];if(!im.complete||!im.naturalWidth)continue;
  let fr=Math.min(7,Math.floor(p*8)),x=o.x,y=o.y,rot=0;
  if(o.fly){if(p<o.fly){const q=p/o.fly;fr=1+Math.min(2,Math.floor(q*3));x=o.x+(o.x1-o.x)*q;y=o.y+(o.y1-o.y)*q;rot=o.a;}else{const q=(p-o.fly)/(1-o.fly);fr=4+Math.min(3,Math.floor(q*4));x=o.x1;y=o.y1;}}
  X.save();X.translate(Math.round(x-cam.x),Math.round(y-cam.y));if(rot)X.rotate(rot);X.scale(o.s,o.s);X.globalAlpha=p>.9?(1-p)/.1:1;
  X.drawImage(im,fr*A.CW,0,A.CW,A.CH,-A.ax,-A.ay,A.CW,A.CH);X.restore();}
 X.restore();}
let SH3=null;
function shDraw3(){const k=G3.mk,B=G3.bs,e=B&&B.e,A=FXA3.shield,im=FXI3.shield;if(!A||!im||!im.complete||!im.naturalWidth)return;const now=performance.now();
 if(k&&k.sh&&e&&e.st!=='dead'){if(!SH3||SH3.end)SH3={t0:now,x:e.x,y:e.y};SH3.x=e.x;SH3.y=e.y;}else if(SH3&&!SH3.end&&!SH3.test)SH3.end=now;
 if(!SH3)return;let fr;if(SH3.end){const q=(now-SH3.end)/450;if(q>=1){SH3=null;return;}fr=5+Math.min(2,Math.floor(q*3));}else{const q=(now-SH3.t0)/500;fr=q<1?Math.floor(q*4):4;}
 const z=190/A.bw;X.save();X.imageSmoothingEnabled=true;X.globalAlpha=SH3.end?.8:.55+.06*Math.sin(now/260);X.translate(Math.round(SH3.x-cam.x),Math.round(SH3.y-cam.y-28));X.scale(z,z);X.drawImage(im,fr*A.CW,0,A.CW,A.CH,-A.ax,-A.ay,A.CW,A.CH);X.restore();}
{const _d=drawSfx;drawSfx=function(){_d();if(P&&in3()){try{shDraw3();fxDraw3();}catch(e){}}else{FXL3.length=0;SH3=null;}};}
// 전용 효과 그림이 있는 공격은 기존 공용 타격 빛(파란 빛)을 내지 않음
{const _p=fxPick2;fxPick2=function(e){if(e&&e.fx&&FXA3[e.fx])return null;return _p(e);};}
window.s3fx={sh:e=>{SH3=e?{t0:performance.now(),x:e.x,y:e.y,test:1}:null;},fx3,tg:tg3,atk:(k,e,A)=>bAtk3(k,e,A||100,G3.bs||{})}; // 시험 도구(test/tf.js)용
