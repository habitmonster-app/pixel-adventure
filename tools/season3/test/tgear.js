// 장비 점검: 59·60레벨 드롭, 장비 상자, 시즌 3 세트 낀 뒤 수치, 빙월·독뿌리 전설 제작 (node tgear.js)
const fs=require('fs');const OUT=process.env.OUT||'shots/gear';fs.mkdirSync(OUT,{recursive:true});
require('./h.js')(async(pg,errs)=>{
 const r=await pg.evaluate(()=>{const o=[];let bad=0;
  // 1) 드롭: 16~20장 일반 몬스터를 400마리씩 잡았을 때 떨어지는 장비
  for(const id of ['s3slime','s3wolf','s3crab','s3eye','s3sol','s3knight','s3sham']){const m=MOB[id];const n0=drops.length;for(let i=0;i<400;i++)dropGear81({m,x:hero.x,y:hero.y});
   const D=drops.slice(n0),L=D.map(d=>INST81[d.k]).filter(Boolean);const lv=L.map(r=>lvOf81(r.b));o.push('드롭 '+m.n+' Lv'+m.lv+': 400마리 중 '+D.length+'개'+(L.length?' · 장비 레벨 '+Math.min(...lv)+'~'+Math.max(...lv)+' · 예 '+GEAR[L[0].b].n:''));
   if(D.length<20)bad++;drops.length=n0;}
  // 2) 장비 상자: 레벨 55~60에서 50번씩
  const sv=P.lv,g=P.dia;const BX=DITEM107.box_gear;
  if(!BX){o.push('!! 장비 상자를 못 찾음');bad++;}else for(const lv of [55,58,59,60]){P.lv=lv;const b0=new Set(Object.keys(P.bag));for(let i=0;i<25;i++)BX.go();
   const N=Object.keys(P.bag).filter(k=>!b0.has(k)),lvs=N.map(k=>lvOf81(INST81[k].b));o.push('상자 내 레벨 '+lv+': '+N.length+'개 · 장비 레벨 '+Math.min(...lvs)+'~'+Math.max(...lvs)+' · 예 '+GEAR[N[0]].n);
   if(Math.min(...lvs)<44)bad++;for(const k of N){delete P.bag[k];delete P.inv[k];}}
  P.lv=sv;
  // 3) 세트 판정: 목록 수치 × 등급 배율 = 낀 뒤 수치
  const GM={1:.9,2:.95,3:1,4:1.1,5:1.25};
  for(const k of Object.keys(GEAR).filter(k=>/^s3_/.test(k)&&!INST81[k]))for(const r of [4,5]){const g0=GEAR[k],i=mkInst81(k,{r,src:'t'}),v=GEAR[i];
   const ok=['atk','def','hp'].every(s=>(v[s]|0)===(g0[s]>0?Math.max(1,Math.round(g0[s]*GM[r])):(g0[s]|0)));if(!ok)bad++;
   if(r===4||!ok)o.push((ok?'':'!! ')+'수치 '+g0.n+' 목록 '+[g0.atk|0,g0.def|0,g0.hp|0]+' → '+GRADE[r].n+' '+[v.atk|0,v.def|0,v.hp|0]);}
  // 4) 전설 제작 가능 여부
  for(const k of ['s2_sword','s2_armor','s2_ring','s3_sword','s3_armor','s3_neck','s3_ring']){const ok=legRec83(k);if(!ok)bad++;o.push((ok?'':'!! ')+'전설 제작 '+GEAR[k].n+': '+(ok?'열림 ('+recipeOf(k).at+')':'막힘'));}
  o.push(bad?'결과: 이상 '+bad+'건':'결과: 모두 정상');return o.join('\n');});
 console.log(r);
 // 화면: 정화 작업대 제작 창, 낀 뒤 장비 정보
 await pg.evaluate(()=>{try{closeAll();}catch(e){}P.mat[COREID81]=9;P.mat.gdust83=400;P.life=P.life||{};openCraft('plague');});await pg.waitForTimeout(700);await pg.screenshot({path:OUT+'/1_정화작업대_전설제작.png'});
 await pg.evaluate(()=>{try{closeAll();}catch(e){}openCraft('frost');});await pg.waitForTimeout(700);await pg.screenshot({path:OUT+'/2_빙월제작_전설제작.png'});
},{save:fs.readFileSync('save_s3done.json','utf8')});
