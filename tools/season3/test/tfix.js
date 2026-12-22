// 2026-12-22 고친 것 확인: 야영지 물약 판매, 왕성→마지막 야영지 버튼, 세트 효과 글 (node tfix.js)
const fs=require('fs');const OUT='shots/fix';fs.mkdirSync(OUT,{recursive:true});const L=process.env.LANGX?'_'+process.env.LANGX:'';
require('./h.js')(async(pg)=>{
 const go=id=>pg.evaluate((id)=>{try{closeAll();closeFac();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===id);linkGo5({rid:id,land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:'야영지'});},id);
 await go('D201');await pg.waitForTimeout(4500);
 const r=await pg.evaluate(()=>{try{closeAll();}catch(e){}const n=npcs.find(n=>n.k==='k3ner');hero.x=n.x;hero.y=n.y+28;FAC31.k3ner(n);const B=[...document.querySelectorAll('#fmB .fm-bt button')];const g=P.gold;const o=[B.map(b=>b.textContent).join(' | ')];
  const pb=B.find(b=>/회복약|물약|Potion|Elixir/i.test(b.textContent)&&!/해독|Antidote/i.test(b.textContent));const before=JSON.stringify(P.pot);if(pb)pb.click();o.push('gold-'+(g-P.gold)+' '+before+' → '+JSON.stringify(P.pot));return o.join('\\n');});
 console.log(r);await pg.waitForTimeout(400);await pg.screenshot({path:OUT+'/1_20장_야영지_물약판매'+L+'.png'});
 await pg.evaluate(()=>{closeFac();const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===RGN.cur);n.on();});await pg.waitForTimeout(4500);
 await pg.evaluate(()=>{try{closeAll();}catch(e){}drawQT();const t=document.getElementById('toast');if(t)t.style.display='none';});await pg.waitForTimeout(300);
 console.log('왕성',await pg.evaluate(()=>JSON.stringify({cur:RGN.cur,last:P.g3.lastR,btn:[...document.querySelectorAll('#qtrack .tp45')].map(b=>b.textContent)})));
 await pg.screenshot({path:OUT+'/2_왕성_야영지로돌아가기_버튼'+L+'.png'});
 const g0=await pg.evaluate(()=>P.gold);await pg.evaluate(()=>{const b=document.querySelector('#qtrack .tpc3');if(b)b.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));});await pg.waitForTimeout(4500);
 await pg.evaluate(()=>{try{closeAll();}catch(e){}});console.log('누른 뒤',await pg.evaluate((g0)=>JSON.stringify({cur:RGN.cur,x:hero.x/TS|0,y:hero.y/TS|0,paid:g0-P.gold,blocked:blocked(hero,hero.x,hero.y)}),g0));
 await pg.screenshot({path:OUT+'/3_돌아온_20장_야영지'+L+'.png'});
 // 세트 효과·장비 수치
 await pg.evaluate(async()=>{for(const k of ['s3_helm','s3_armor','s3_legs','s3_boots','s3_glove','s3_neck','s3_sword']){const id=addGear81(k,'craft');if(id)equip(id);}try{await rebuildHero();}catch(e){}openInv('char');const id=P.eq.armor;try{IV.sel={t:'gear',k:id,slot:'armor'};drawInv();}catch(e){}});
 await pg.waitForTimeout(900);await pg.screenshot({path:OUT+'/4_시즌3_갑옷_세트효과'+L+'.png'});
 console.log('능력치',await pg.evaluate(()=>JSON.stringify({atk:stats().atk,def:stats().def,hp:stats().hp})));
},{save:fs.readFileSync('save_s3done.json','utf8')});
