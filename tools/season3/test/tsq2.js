// 서브 퀘스트 10개 전부: 게시판에서 받기 → 실제 몬스터 처치·실제 채집 → 게시판에서 보상 (node tsq2.js)
// 몬스터는 그 지역에 실제로 나온 것을 자동 사냥으로 잡고(체력만 1로 낮춤), 재료는 실제 채집 자리에서 캐요.
const fs=require('fs');const OUT=process.env.OUT||'shots/sq2';fs.mkdirSync(OUT,{recursive:true});
require('./h.js')(async(pg,errs)=>{
 const hide=()=>pg.evaluate(()=>{const t=document.getElementById('toast');if(t)t.style.display='none';});
 const btn=()=>pg.evaluate(()=>[...document.querySelectorAll('#fmB .fm-bt button')].map(b=>b.textContent));
 const click=(re)=>pg.evaluate((re)=>{const b=[...document.querySelectorAll('#fmB .fm-bt button')].find(b=>new RegExp(re).test(b.textContent));if(!b)return 0;b.click();return 1;},re);
 const toCamp=async(id)=>{await pg.evaluate((id)=>{try{setHunt(false);hero.hp=stats().hp;if(hero.st==='dead')hero.st='idle';}catch(e){}try{closeAll();closeFac();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===id);
   if(RGN.cur!==id)linkGo5({rid:id,land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:'야영지'});},id);
  await pg.waitForTimeout(4500);
  if(await pg.evaluate((id)=>RGN.cur!==id,id))console.log('  !! 야영지 이동 실패 '+id);
  await pg.evaluate(()=>{const n=SP5.find(n=>n.g3&&n.k==='sq3'&&n.r3===RGN.cur);hero.x=n.x+40;hero.y=n.y+20;hero.d=1;mobs.length=0;});await pg.waitForTimeout(600);};
 const open=()=>pg.evaluate(()=>{const n=NODES.find(n=>n.g3&&n.k==='sq3');n.on();});
 let bad=0;const L=await pg.evaluate(()=>{P.g3.sq={};return 0;});
 const SQ=[['D161',['S16a','kill','s3mosq',8],['S16b','mat','s3leaf',6]],['D171',['S17a','kill','s3wolf',8],['S17b','mat','s3iron',5]],['D181',['S18a','kill','s3crab',8],['S18b','mat','s3cry',5]],['D191',['S19a','kill','s3eye',8],['S19b','kill','s3sol',8]],['D201',['S20a','kill','s3knight',8],['S20b','kill','s3sham',6]]];
 for(const [id,...qs] of SQ.filter(q=>!process.env.ONLY||q[0]===process.env.ONLY)){
  await toCamp(id);await open();await pg.waitForTimeout(400);
  const b0=await btn();await hide();await pg.screenshot({path:OUT+'/'+id+'_1_받기전.png'});
  await click('^받기');await pg.waitForTimeout(200);await click('^받기');await pg.waitForTimeout(300);
  const b1=await btn();await pg.evaluate(()=>closeFac());
  console.log('== '+id+' 게시판 ['+b0.join(' | ')+'] → 받은 뒤 ['+b1.join(' | ')+']');
  if(b0.filter(x=>/^받기/.test(x)).length!==2||b1.filter(x=>/^진행 중/.test(x)).length!==2){bad++;console.log('  !! 받기 이상');}
  for(const [qid,kind,tg,need] of qs){
   const t0=Date.now();let st;
   if(kind==='kill'){
    const z=await pg.evaluate((tg)=>{const r=SS3T.R3x(RGN.cur);hero.inv=99;const z=r.zones.find(z=>z[4].includes(tg));if(!z)return null;
     for(let x=z[0]+2;x<=z[2]-1;x+=2)for(let y=z[1]+1;y<=z[3]-1;y+=2){const px=x*TS+TS/2,py=y*TS+TS/2;if(!blocked(hero,px,py)&&mobListAt(px,py)){hero.x=px;hero.y=py;return [px,py];}}return null;},tg);
    if(!z){bad++;console.log('  !! '+qid+' 사냥터 없음');continue;}
    await pg.evaluate(()=>setHunt(true));
    while(Date.now()-t0<300000){
     st=await pg.evaluate(([qid,tg,z])=>{hero.inv=99;try{hero.hp=stats().hp;if(hero.st==='dead')hero.st='idle';}catch(e){}const o=P.g3.sq[qid];if(o.st!=='go')return o;
      const al=mobs.filter(m=>m.st!=='dead'&&m.m&&!m.b3&&!m.npc&&!m.dec3);for(const m of al)m.hp=1;
      const ms=al.filter(m=>m.m.id===tg);o._seen=Math.max(o._seen|0,ms.length);const pick=(ms.length?ms:al).sort((a,b)=>dist(a,hero)-dist(b,hero))[0];
      if(pick){if(dist(pick,hero)>60){hero.x=pick.x-30;hero.y=pick.y;}}else{hero.x=z[0];hero.y=z[1];}
      o._t=o._t||{};o._t[Math.floor(performance.now()/1000)]=o.c;
      return o;},[qid,tg,z]);
     if(st.st!=='go')break;
     if(st.c>=Math.ceil(need/2)&&!fs.existsSync(OUT+'/'+id+'_2_'+qid+'_진행중.png')){await hide();await pg.screenshot({path:OUT+'/'+id+'_2_'+qid+'_진행중.png'});}
     await pg.waitForTimeout(350);}
    await pg.evaluate(()=>setHunt(false));
   }else{
    while(Date.now()-t0<240000){
     st=await pg.evaluate(([qid,tg])=>{hero.inv=99;const o=P.g3.sq[qid];if(o.st!=='go')return o;mobs.length=0;
      if(window.__gn&&(typeof gathering!=='undefined'?gathering:hero.gather))return o;
      const ns=NODES.filter(n=>n.k===tg&&n.r5===RGN.cur&&!(n.cd>0));o._n=ns.length;if(!ns.length)return o;
      const n=ns.sort((a,b)=>Math.hypot(a.x-hero.x,a.y-hero.y)-Math.hypot(b.x-hero.x,b.y-hero.y))[0];hero.x=n.x;hero.y=n.y+12;auto=null;startGather(n);window.__gn=n;return o;},[qid,tg]);
     if(st.st!=='go')break;
     if(st.c>=Math.ceil(need/2)&&!fs.existsSync(OUT+'/'+id+'_2_'+qid+'_진행중.png')){await hide();await pg.screenshot({path:OUT+'/'+id+'_2_'+qid+'_진행중.png'});}
     await pg.waitForTimeout(500);}
   }
   const tr=await pg.evaluate(()=>[...document.querySelectorAll('#qtrack .sq3l')].map(e=>e.textContent).join(' / '));
   console.log('  '+qid+' '+kind+' '+tg+' '+need+' → '+JSON.stringify(st)+' '+Math.round((Date.now()-t0)/1000)+'초 | 추적창: '+tr);
   if(!st||st.st!=='ready'){bad++;console.log('  !! '+qid+' 못 끝냄');}
  }
  await toCamp(id);await hide();await pg.screenshot({path:OUT+'/'+id+'_3_돌아옴.png'});
  await open();await pg.waitForTimeout(400);const b2=await btn();
  const before=await pg.evaluate(()=>({g:P.gold,e:P.exp,lv:P.lv,c:P.pot.pot_cure|0,m:JSON.parse(JSON.stringify(P.mat))}));
  await click('^보상 받기');await pg.waitForTimeout(250);await click('^보상 받기');await pg.waitForTimeout(400);
  const b3=await btn();await pg.screenshot({path:OUT+'/'+id+'_4_보상받은뒤.png'});
  const d=await pg.evaluate((b)=>{const o={gold:P.gold-b.g,cure:(P.pot.pot_cure|0)-b.c,mat:{}};for(const k of Object.keys(P.mat))if((P.mat[k]|0)!==(b.m[k]|0))o.mat[k]=(P.mat[k]|0)-(b.m[k]|0);o.sq=Object.entries(P.g3.sq).map(([k,v])=>k+':'+v.st).join(' ');return o;},before);
  await pg.evaluate(()=>closeFac());
  console.log('  보상 전 ['+b2.join(' | ')+'] → 뒤 ['+b3.join(' | ')+']');console.log('  받은 것 '+JSON.stringify(d));
  if(b2.filter(x=>/^보상 받기/.test(x)).length!==2||b3.filter(x=>/^완료/.test(x)).length!==2){bad++;console.log('  !! 보상 이상');}
 }
 // 저장하고 다시 불러와도 완료가 남는지
 const sv=await pg.evaluate(()=>{save();const s=JSON.parse(localStorage.getItem('pxclassic2'));return JSON.stringify(s.slots[0].g3.sq);});
 console.log('저장된 상태 '+sv);console.log(bad?'결과: 이상 '+bad+'건':'결과: 10개 모두 정상');
},{save:fs.readFileSync('save_s3done.json','utf8')});
