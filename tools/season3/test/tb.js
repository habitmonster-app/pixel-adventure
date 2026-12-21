// 보스 그림 확인: node tb.js <mob id> <지역>
const fs=require('fs');const ID=process.argv[2]||'s3mic',RG=process.argv[3]||'D171';
require('./h.js')(async(pg,errs)=>{
 await pg.evaluate(async(RG)=>{try{closeAll();}catch(e){}await rgGo(RG,{now:1,start:1});},RG);await pg.waitForTimeout(2500);
 await pg.evaluate((ID)=>{try{closeAll();}catch(e){}const m=MOB[ID],x=hero.x+90,y=hero.y;const e=ent({k:m.spr,m,x,y,hp:m.hp,hx:x,hy:y,wt:1,cd:9});e.d=2;mobs.push(e);window.TB=e;hero.inv=99;},ID).catch(e=>console.log('spawn?',e.message.slice(0,200)));
 await pg.waitForTimeout(1500);await pg.evaluate(()=>{try{closeAll();}catch(e){}document.querySelectorAll('.pan,.panel').forEach(p=>p.classList.remove('on'));TB.st='walk';});await pg.waitForTimeout(300);await pg.screenshot({path:'shots/tb_'+ID+'_walk.png',clip:{x:250,y:60,width:450,height:300}});
 await pg.evaluate(()=>{const e=window.TB||mobs[mobs.length-1];gaSet2(e,'big');});await pg.waitForTimeout(700);await pg.screenshot({path:'shots/tb_'+ID+'_atk.png',clip:{x:250,y:60,width:450,height:300}});
},{save:fs.readFileSync('save_s3done.json','utf8')});
