// 공격 효과 그림 확인: node tf.js <효과> <mob id>  → shots/tf_<효과>_<n>.png
const fs=require('fs');const K=process.argv[2]||'pool',ID=process.argv[3]||'s3krag';
require('./h.js')(async(pg,errs)=>{
 await pg.evaluate((ID)=>{try{closeAll();}catch(e){}mobs.length=0;const m=MOB[ID],x=hero.x+130,y=hero.y;const e=ent({k:m.spr,m,x,y,hp:m.hp,hx:x,hy:y,wt:99,cd:99});mobs.push(e);window.TB=e;hero.inv=99;},ID);
 await pg.waitForTimeout(600);await pg.evaluate((K)=>{try{closeAll();}catch(e){}
  if(K==='pool')s3fx.tg({k:'c',x:hero.x+40,y:hero.y+30,r:54,T:1.0,dmg:10,psn:1,c:'150,230,110',fx:'pool'});
  else if(K==='brazier')setTimeout(()=>s3fx.fx3('brazier',hero.x+60,hero.y+20,{T:1300,s:.75}),500);
  else if(K==='shield'){s3fx.sh(TB);}
  else s3fx.atk(K,TB,100);},K);
 const W=K==='nova'?1300:K==='roots'||K==='spore'?700:560;
 for(let i=0;i<9;i++){await pg.waitForTimeout(i?150:W);await pg.evaluate(()=>{try{closeAll();}catch(e){}document.querySelectorAll('.pan.on,.panel.on').forEach(p=>p.classList.remove('on'));});await pg.screenshot({path:'shots/tf_'+K+'_'+i+'.png',clip:{x:130,y:0,width:560,height:400}});}
},{save:fs.readFileSync('save_s3done.json','utf8')});
