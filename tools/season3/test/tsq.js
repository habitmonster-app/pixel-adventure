// 서브 퀘스트 흐름 확인: 받기 → 처치·재료 세기 → 보상 (node tsq.js)
const fs=require('fs');
require('./h.js')(async(pg,errs)=>{
 await pg.evaluate(()=>{try{closeAll();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3==='D161');linkGo5({rid:'D161',land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:'야영지'});});
 await pg.waitForTimeout(5000);
 const r=await pg.evaluate(()=>{const o=[];const g=P.gold,pc=P.pot.pot_cure|0;board3();const B=[...document.querySelectorAll('#fmB .fm-bt button')];o.push(B.map(b=>b.textContent).join('|'));B[0].click();
  [...document.querySelectorAll('#fmB .fm-bt button')][1].click();
  for(let i=0;i<8;i++)onKill27({m:MOB.s3mosq,x:hero.x,y:hero.y,dec3:0,w3:1});addMat('s3leaf',6);drawQT();
  o.push(JSON.stringify(P.g3.sq));o.push(document.getElementById('qtrack').innerText.replace(/\n/g,' / '));
  board3();let C=[...document.querySelectorAll('#fmB .fm-bt button')];o.push(C.map(b=>b.textContent).join('|'));C[0].click();[...document.querySelectorAll('#fmB .fm-bt button')][1].click();
  o.push(JSON.stringify(P.g3.sq)+' gold+'+(P.gold-g)+' cure+'+((P.pot.pot_cure|0)-pc));o.push([...document.querySelectorAll('#fmB .fm-bt button')].map(b=>b.textContent).join('|'));
  o.push('tr '+JSON.stringify(P.g3.tr));return o.join('\n');});
 console.log(r);await pg.screenshot({path:'shots/cmp_after_board_done.png'});
},{save:fs.readFileSync('save_s3done.json','utf8')});
