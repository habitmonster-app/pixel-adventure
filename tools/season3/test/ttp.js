// 순간이동 점검: ① 16장 첫 퀘스트 '리아에게 무료 순간이동' ② 장마다 귀환석 → 왕성 ③ 왕성 수로문으로 다시 16장 (node ttp.js)
const fs=require('fs');const OUT='shots/tp';fs.mkdirSync(OUT,{recursive:true});
const run=(save,fn)=>new Promise(r=>require('./h.js')(async(pg,errs)=>{await fn(pg);r();},{save:fs.readFileSync(save,'utf8')}));
(async()=>{
 await run('save_s2done.json',async pg=>{
  const st=()=>pg.evaluate(()=>JSON.stringify({cur:RGN.cur,x:hero.x/TS|0,y:hero.y/TS|0,q:qCur()&&qCur().id,st:P.q.st,gold:P.gold,btn:!!document.querySelector('#qtrack .tp3'),tp45:[...document.querySelectorAll('#qtrack .tp45')].map(b=>b.textContent).join('|'),blocked:blocked(hero,hero.x,hero.y)}));
  await pg.evaluate(()=>{try{closeAll();}catch(e){}});console.log('시작',await st());
  // 왕성 밖(15장 지역)으로 옮긴 뒤 버튼이 뜨는지
  await pg.evaluate(async()=>{const r=LINK5.find(l=>l.a==='D72'&&!l.m3);});
  const out=await pg.evaluate(()=>{const ids=Object.keys(RGNM5).filter(k=>k!=='D72'&&!/^D1[6-9]|^D20/.test(k));return ids.slice(-3).join(',');});console.log('다른 지역 후보',out);
  await pg.evaluate(async()=>{try{await rgGo('D151',{now:1,start:1});}catch(e){}});await pg.waitForTimeout(3500);await pg.evaluate(()=>{try{closeAll();drawQT();}catch(e){}});console.log('밖',await st());
  await pg.screenshot({path:OUT+'/1_리아_무료순간이동_전.png'});
  await pg.evaluate(()=>{const b=document.querySelector('#qtrack .tp3');if(b)b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));});
  await pg.waitForTimeout(4500);await pg.evaluate(()=>{try{closeAll();}catch(e){}});console.log('누른 뒤',await st());
  console.log('리아까지',await pg.evaluate(()=>{const n=npcs.find(n=>n.k==='k3ria0');return n?Math.round(Math.hypot(n.x-hero.x,n.y-hero.y)/TS)+'칸':'리아 없음';}));
  await pg.screenshot({path:OUT+'/2_리아_무료순간이동_후.png'});});
 await run('save_s3done.json',async pg=>{
  for(const id of ['D161','D171','D181','D191','D201']){
   await pg.evaluate((id)=>{try{closeAll();closeFac();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===id);linkGo5({rid:id,land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:'야영지'});},id);
   await pg.waitForTimeout(4200);const a=await pg.evaluate(()=>RGN.cur);
   await pg.evaluate(()=>{try{closeAll();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===RGN.cur);hero.x=n.x-20;hero.y=n.y+14;n.on();});
   await pg.waitForTimeout(4200);const b=await pg.evaluate(()=>JSON.stringify({cur:RGN.cur,x:hero.x/TS|0,y:hero.y/TS|0,blocked:blocked(hero,hero.x,hero.y)}));
   console.log('귀환석 '+a+' → '+b);if(id==='D161'||id==='D201'){await pg.evaluate(()=>{try{closeAll();}catch(e){}});await pg.screenshot({path:OUT+'/3_귀환석_'+id+'_왕성도착.png'});}}
  // 왕성에서 다시 16장으로 가는 문
  const g=await pg.evaluate(()=>LINK5.filter(l=>l.m3&&l.a==='D72').map(l=>l.n+':'+(l.cond()?'열림':'잠김')+' @'+l.at).join(' | '));console.log('왕성 쪽 문',g);
  // 세계 지도/빠른 이동이 있으면 상태
 });
})();
