// 보스 공격 모음(같은 순서로 예전/새것 둘 다): 큰 원 → 줄 → 부채꼴 → 떨어지는 공격 6개. PORT, VID, SEC, REG, PT
const fs=require('fs');
require('./h.js')(async(pg)=>{
 const reg=process.env.REG||'D161',pt=(process.env.PT||'').split('_').map(Number);
 await pg.evaluate(async id=>{const r=regById(id);hero.x=(r.x0+r.x1)/2*TS;await rgGo(id,{now:1,start:1});},reg);await pg.waitForTimeout(3000);
 const info=await pg.evaluate(([pt,zx])=>{try{closeAll();}catch(e){}if(pt.length===2){hero.x=pt[0]*TS;hero.y=pt[1]*TS;}else{const r=RG.r;let best=null;for(let t=0;t<6000&&!best;t++){const x=rnd(r.x0*TS+200,r.x1*TS-200),y=rnd(200,WH-200);let ok=1;for(let a=0;a<16&&ok;a++)for(const rr of [60,120,180])if(blocked({},x+Math.cos(a*.39)*rr,y+Math.sin(a*.39)*rr*.7))ok=0;if(ok)best=[x,y];}hero.x=best[0];hero.y=best[1];}
  for(let i=mobs.length-1;i>=0;i--)if(Math.hypot(mobs[i].x-hero.x,mobs[i].y-hero.y)<700)mobs.splice(i,1);window.spawnMob=()=>{};
  {const _u=update;update=function(dt){P.hp=stats().hp;_u.apply(this,arguments);P.hp=stats().hp;};}
  try{setZoom(zx);}catch(_){}return JSON.stringify({x:hero.x/TS|0,y:hero.y/TS|0,rg:RGN.cur});},[pt,+(process.env.ZX||3)]);
 console.log('at',info);await pg.waitForTimeout(1500);await pg.evaluate(()=>{try{closeAll();}catch(e){}document.querySelectorAll('.m143').forEach(m=>m.remove());});
 console.log('FIGHTSTART '+(Date.now()-pg.T0));
 await pg.evaluate(()=>{const A=1,seq=[
   ()=>S2.tg.push({k:'c',x:hero.x,y:hero.y,r:160,T:1.3,t:1.3,dmg:A,boss:1,label:'멀리!',c:'255,120,140'}),
   ()=>{const a=.35;S2.tg.push({k:'l',x:hero.x-Math.cos(a)*260,y:hero.y-Math.sin(a)*260,a,len:560,w:40,T:1.2,t:1.2,dmg:A,boss:1,c:'255,150,110',label:'강한 일격'});},
   ()=>S2.tg.push({k:'f',x:hero.x+150,y:hero.y-40,a:Math.PI+.25,r:220,arc:1.6,T:1.1,t:1.1,dmg:A,boss:1,c:'255,160,120'}),
   ()=>{for(let i=0;i<6;i++){const q=i*1.05+.3,d=40+i*22;S2.tg.push({k:'c',x:hero.x+Math.cos(q)*d,y:hero.y+Math.sin(q)*d*.7,r:44,T:1.1+i*.16,t:1.1+i*.16,dmg:A,boss:1,c:'150,230,110'});}}];
  let i=0;const go=()=>{seq[i%seq.length]();i++;};go();window.__show=setInterval(go,2600);});
 await pg.waitForTimeout((+process.env.SEC||22)*1000);
 const r=await pg.evaluate(T0=>({m:window.MOOD153?{imp:MOOD153.imp,shad:MOOD153.shad}:null,ev:window.MOOD153?MOOD153.log.map(([t,k,v])=>[Math.round(performance.timeOrigin+t-T0),k,+v.toFixed(2)]):[]}),pg.T0);
 console.log('RESULT '+JSON.stringify({m:r.m,nev:r.ev.length}));if(process.env.VID)fs.writeFileSync(process.env.VID+'/ev.json',JSON.stringify(r.ev));
},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:900,h:420,port:process.env.PORT||8765,video:process.env.VID});
