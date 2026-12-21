// 새 인물 그림 확인: node tn.js  → shots/tn_npcs.png (네 명을 주인공 옆에 세워 찍음)
const fs=require('fs');
require('./h.js')(async(pg,errs)=>{
 const r=await pg.evaluate(()=>{try{closeAll();}catch(e){}mobs.length=0;hero.inv=99;
  const L=[['s3n_maren','정찰대장 마렌',2],['s3n_elia','정화사제 엘리아',2],['s3n_harin','약초꾼 하린',2],['s3n_urban','연구원 우르반',2],['s3n_maren','',1],['s3n_elia','',3],['s3n_harin','',0],['s3n_urban','',1]];
  L.forEach(([k,n,d],i)=>{const x=hero.x-150+(i%4)*84+(i>3?0:0),y=hero.y+(i>3?70:-40);const e=ent({k,n,x,y,d,say:['…'],hx:x,hy:y,wt:99});e.d=d;e.c3=1;npcs.push(e);});return npcs.length;});
 console.log(r);await pg.waitForTimeout(500);await pg.screenshot({path:'shots/tn_npcs.png'});
},{save:fs.readFileSync('save_s3done.json','utf8'),w:900,h:420});
