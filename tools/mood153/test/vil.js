// 마을 영상: 하루를 짧게(DAY초) 돌리고, 주인공이 촌장→약초꾼→대장장이 쪽으로 걸어가요. PORT, VID, SEC, DAY
const fs=require('fs');
require('./h.js')(async(pg)=>{
 await pg.evaluate(day=>{if(typeof 분위기153!=='undefined')분위기153.하루=day;hero.x=(MAP.cx)*TS+16;hero.y=(MAP.cy)*TS+110;try{setZoom(+(process.env.ZX||2));}catch(e){}
  // 시작을 아침으로 맞춰요: Date.now 를 하루 시작에 맞게 밀어요
  const d=day,off=d-((Date.now()/1000)%d);const _n=Date.now;Date.now=()=>_n()+off*1000+200;},+(process.env.DAY||40));
 await pg.waitForTimeout(1500);await pg.evaluate(()=>{try{closeAll();}catch(e){}document.querySelectorAll('.m143').forEach(m=>m.remove());});
 console.log('FIGHTSTART '+(Date.now()-pg.T0));
 await pg.evaluate(()=>{const W=[[1,-1.7],[7,7.6],[-10.3,5.4],[-5.5,-3.7],[2,3]].map(([a,b])=>[(MAP.cx+a)*TS+16,(MAP.cy+b)*TS+16]);let i=0,wait=0,path=null,pi=0;
  setInterval(()=>{try{closeAll();}catch(e){}document.querySelectorAll('.m143').forEach(m=>m.remove());},500);
  const _u=update;update=function(dt){_u.apply(this,arguments);if(talk)return;if(wait>0){wait-=dt;hero.st='idle';return;}
   if(!path){const w=W[i%W.length];const p=findPath(hero.x/TS|0,hero.y/TS|0,w[0]/TS|0,w[1]/TS|0)||[];path=p.map(([x,y])=>[x*TS+16,y*TS+16]);pi=0;}
   const w=path[pi];if(!w){path=null;i++;wait=3.5;return;}const dx=w[0]-hero.x,dy=w[1]-hero.y;if(Math.hypot(dx,dy)<5){pi++;return;}const l=Math.hypot(dx,dy);hero.x+=dx/l*95*dt;hero.y+=dy/l*95*dt;hero.d=Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?0:2);hero.st='walk';};});
 const t0=Date.now(),sec=+process.env.SEC||30,ph=[];while(Date.now()-t0<sec*1000){await pg.waitForTimeout(1000);ph.push(await pg.evaluate(()=>window.MOOD153?MOOD153.phase():'-'));}
 console.log('RESULT '+JSON.stringify({ph:ph.join(','),}));
},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:900,h:420,port:process.env.PORT||8765,video:process.env.VID});
