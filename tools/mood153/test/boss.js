// 모르가 회고전 영상: PORT=8765(새것)/8766(예전) VID=폴더 SEC=초 ZX=확대 단계 SEED
const fs=require('fs');
require('./h.js')(async(pg)=>{
 await pg.evaluate(async()=>{try{closeAll();}catch(e){}if(RGN.cur!=='D201'){const r=regById('D201');hero.x=(r.x0+r.x1)/2*TS;await rgGo('D201',{now:1,start:1});}});await pg.waitForTimeout(2500);
 const info=await pg.evaluate(zx=>{try{closeAll();}catch(e){}const G3=SS3;G3.memGo=1;rgPopulate();const e=G3.bs&&G3.bs.e;if(!e)return 'no boss';hero.x=e.x;hero.y=e.y+150;
  const _hd=heroDamage;window.HITS=0;heroDamage=function(){HITS++;const r=_hd.apply(this,arguments);P.hp=Math.max(P.hp,stats().hp*.6);return r;};{const _u=update;update=function(dt){if(P.hp<stats().hp*.7)P.hp=stats().hp;_u.apply(this,arguments);if(P.hp<stats().hp*.7)P.hp=stats().hp;};}
  try{setZoom(zx);}catch(_){}setHunt(true);return JSON.stringify({b:e.m.id,hp:e.hp});},+(process.env.ZX||2));
 console.log('boss',info);console.log('FIGHTSTART '+(Date.now()-pg.T0));
 const t0=Date.now(),sec=+process.env.SEC||25;
 while(Date.now()-t0<sec*1000){await pg.waitForTimeout(700);try{await pg.evaluate(()=>{try{closeAll();}catch(e){}document.querySelectorAll('.m143').forEach(m=>m.remove());});}catch(e){}}
 const r=await pg.evaluate(T0=>({hits:HITS,m:window.MOOD153?{imp:MOOD153.imp,shad:MOOD153.shad}:null,ev:window.MOOD153?MOOD153.log.map(([t,k,v])=>[Math.round(performance.timeOrigin+t-T0),k,+v.toFixed(2)]):[]}),pg.T0);
 console.log('RESULT '+JSON.stringify({hits:r.hits,m:r.m,nev:r.ev.length}));
 if(process.env.VID)fs.writeFileSync(process.env.VID+'/ev.json',JSON.stringify(r.ev));
},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:900,h:420,port:process.env.PORT||8765,video:process.env.VID});
