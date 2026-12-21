// 보강 전후 비교 화면: node tcmp.js <before|after> → shots/cmp_<tag>_*.png
const fs=require('fs');const TAG=(process.argv[2]||'before')+(process.env.LANGX?'_'+process.env.LANGX:'');
require('./h.js')(async(pg,errs)=>{
 const clean=()=>pg.evaluate(()=>{try{closeAll();}catch(e){}});
 // 1) 16장 야영지
 await pg.evaluate(()=>{try{closeAll();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3==='D161');linkGo5({rid:'D161',land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:'야영지'});});
 await pg.waitForTimeout(5000);await clean();
 console.log(await pg.evaluate(()=>RGN.cur));
 await pg.evaluate(()=>{mobs.length=0;hero.inv=99;const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===RGN.cur);hero.x=n.x-60;hero.y=n.y+26;hero.d=2;});
 await pg.waitForTimeout(900);await clean();await pg.screenshot({path:'shots/cmp_'+TAG+'_camp.png'});
 if(/^after/.test(TAG)&&process.argv[3]!=='noboard'){await pg.evaluate(()=>{const n=SP5.find(n=>n.g3&&n.k==='sq3'&&n.r3===RGN.cur);if(n&&n.on)n.on();});await pg.waitForTimeout(600);await pg.screenshot({path:'shots/cmp_'+TAG+'_board.png'});await pg.evaluate(()=>{try{closeFac();}catch(e){}});}
 // 2) 시즌 3 장비 입은 모습
 await pg.evaluate(t=>{window.TAG3=t;},TAG);
 const r=await pg.evaluate(async()=>{try{closeAll();}catch(e){}const L=['s3_helm','s3_armor','s3_legs','s3_boots','s3_glove','s3_neck',P.cls==='warrior'?'s3_sword':P.cls==='mage'?'s3_staff':'s3_dagger'];
  for(const k of L){const id=addGear81(k,'craft');if(id)equip(id);}try{await rebuildHero();}catch(e){}return P.cls+' '+JSON.stringify(P.eq);});
 console.log(r);await pg.waitForTimeout(3500);await clean();await pg.evaluate(()=>{const t=document.getElementById('toast');if(t)t.style.display='none';hero.x+=140;hero.y+=60;});await pg.waitForTimeout(600);
 for(const d of [2,1,0]){await pg.evaluate((d)=>{hero.d=d;hero.st='idle';},d);await pg.waitForTimeout(250);await pg.screenshot({path:'shots/cmp_'+TAG+'_gear'+d+'.png',clip:{x:450-70,y:210-95,width:140,height:140}});}
 if(/^after/.test(TAG)){await pg.evaluate(async()=>{for(const x in P.bag)if(/^s3t_/.test(baseOf81(x))&&P.bag[x]>0)equip(x);try{await rebuildHero();}catch(e){}});await pg.waitForTimeout(3500);await clean();await pg.evaluate(()=>{const t=document.getElementById('toast');if(t)t.style.display='none';});
  for(const d of [2,1,0]){await pg.evaluate((d)=>{hero.d=d;hero.st='idle';},d);await pg.waitForTimeout(250);await pg.screenshot({path:'shots/cmp_'+TAG+'_tro'+d+'.png',clip:{x:450-70,y:210-95,width:140,height:140}});}}
 await pg.evaluate(()=>{openInv('char');});await pg.waitForTimeout(700);await pg.screenshot({path:'shots/cmp_'+TAG+'_char.png'});
 if(/^after/.test(TAG)){await pg.evaluate(()=>{const id=Object.keys(P.bag).find(x=>/^s3t_morga/.test(x));try{IV.sel={t:'gear',k:id,slot:'cape'};drawInv();}catch(e){}});await pg.waitForTimeout(500);await pg.screenshot({path:'shots/cmp_'+TAG+'_trodetail.png'});}
},{save:fs.readFileSync('save_s3done.json','utf8')});
