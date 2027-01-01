// 시즌 2 끝난 캐릭터로 16~20장 끝까지 (+ 화면 찍기)
const fs=require('fs');
const SCAN=()=>{const S=window.DOMKO=window.DOMKO||new Set(),pn=P&&P.name||'\u0000';const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=n.nodeValue;if(!/[가-힣]/.test(t.split(pn).join('')))continue;const e=n.parentElement;if(!e||e.closest('script,style')||!e.getClientRects().length)continue;S.add(t.trim().slice(0,120));}};
require('./h.js')(async(pg,errs)=>{
 await pg.evaluate(async()=>{try{closeAll();}catch(e){}hero.x=1300*TS;hero.y=52*TS;await rgGo('D72',{now:1,start:1});});
 await pg.waitForTimeout(2000);
 if(process.env.SHOT)await pg.evaluate(()=>{window.DRVSHOT=1;});
 if(process.env.TP)await pg.evaluate(()=>{window.DRVTP=1;});
 if(process.env.FIGHT)await pg.evaluate(()=>{window.DRVFIGHT=1;});
 if(process.env.REACH)await pg.evaluate(()=>{window.DRVREACH=1;});
 if(process.env.LANGX)await pg.evaluate(()=>{P.name='Arthen';});
 await pg.addScriptTag({content:fs.readFileSync('drv3.js','utf8')});
 if(process.env.PAT)await pg.evaluate(()=>{window.PAT={};const seen=new WeakSet();setInterval(()=>{try{const b=mobs.find(m=>m.st!=='dead'&&m.m&&m.m.boss&&/^s3/.test(m.k||m.m.spr||'')||m.b3);if(!b||!S2.tg)return;const nm=b.m.n,o=PAT[nm]=PAT[nm]||{};for(const t of S2.tg){if(seen.has(t))continue;seen.add(t);const k=(t.k||'?')+(t.fx?'/'+t.fx:'')+(t.psn?'/독':'')+(t.r?'/r'+t.r:'')+(t.w?'/w'+t.w:'');o[k]=(o[k]||0)+1;}const ph=b.ph||b.phase||(b.b3&&b.b3.ph);if(ph!=null)o['단계 '+ph]=1;}catch(e){window.PATERR=e.message;}},120);});
 let shot=0;const t0=Date.now();
 while(Date.now()-t0<(+process.env.MAXS||900)*1000){await pg.waitForTimeout(2500);
  const L=await pg.evaluate(()=>DRVLOG.splice(0));for(const l of L){console.log(l);if(/SHOT/.test(l)&&shot<(+process.env.MAXSHOT||70)){await pg.waitForTimeout(500);await pg.screenshot({path:'shots/s'+String(shot++).padStart(2,'0')+'_'+l.trim().split(' ')[0].replace(/[:]/g,'-')+'.png'});}}
  if(process.env.LANGX)await pg.evaluate(SCAN);
  if(await pg.evaluate(()=>DRV.done))break;}
 await pg.waitForTimeout(3000);
 console.log(await pg.evaluate(()=>{save();return JSON.stringify({q:P.q,lv:P.lv,exp:P.exp,cap:LVCAP,ch:[P.ch16,P.ch17,P.ch18,P.ch19,P.ch20],s3:P.s3,gold:P.gold,mats:S3MAT.map(k=>k+':'+matN(k)),cure:(P.pot||{}).pot_cure})}));
 fs.writeFileSync(process.env.CLS?'/tmp/save_s3done_'+process.env.CLS+'.json':'save_s3done.json',await pg.evaluate(()=>localStorage.getItem('pxclassic2')));
 await pg.screenshot({path:'shots/end.png'});
 if(process.env.PAT)console.log('== 공격 패턴',await pg.evaluate(()=>JSON.stringify(window.PAT)+' '+(window.PATERR||'')));

 // 화면 둘러보기: 장마다 야영지 게시판·인물 메뉴·정화 작업대, 도감·지도·메뉴·가방 (번역 점검용)
 if(process.env.LANGX){const sc=async()=>{await pg.waitForTimeout(350);await pg.evaluate(SCAN);};
  for(const id of ['D161','D171','D181','D191','D201']){
   await pg.evaluate((id)=>{try{closeAll();closeFac();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===id);linkGo5({rid:id,land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:'야영지'});},id);await pg.waitForTimeout(4200);await sc();
   await pg.evaluate(()=>board3());await sc();
   const ks=await pg.evaluate(()=>{closeFac();return NODES.filter(n=>n.g3&&FAC31[n.k]).map(n=>n.si||n.k);});
   for(const k of ks){await pg.evaluate((k)=>{try{closeFac();}catch(e){}const n=NODES.find(n=>n.g3&&(n.si||n.k)===k);if(n)FAC31[n.k](n);},k);await sc();}
   await pg.evaluate(()=>{try{closeFac();}catch(e){}openCraft('plague');});await sc();await pg.evaluate(()=>closeAll());}
  for(const f of ["openDex104()","openPan('pMap')","openPan('pMenu')","openPan('pBag')","openPan('pChar')","openQuest()"]){await pg.evaluate((f)=>{try{closeAll();eval(f);}catch(e){}},f);await sc();}
  await pg.evaluate(()=>{try{closeAll();}catch(e){}});
  // 시즌 3 장비·세트 글
  await pg.evaluate(()=>{const S=window.DOMKO,pn=P&&P.name||'\u0000';const ck=t=>{const r=trEN(t);if(/[가-힣]/.test(String(r).split(pn).join('')))S.add('[글] '+String(r).slice(0,120));};
   for(const k in GEAR){if(INST81[k]||!/^s3/.test(k))continue;try{ck(GEAR[k].n);ck(statTxt(k));}catch(e){}}
   for(const st of SET104)if(st.id==='s3'||st.id==='s2'){ck(st.n);for(const b of st.b)ck(b[2]);}
   for(const k in MOB)if(/^s3/.test(k))ck(MOB[k].n);for(const k in MAT)if(/^s3/.test(k))ck(MAT[k].n);});}
 // 번역 점검: 사전에 없어 조각 번역으로 떨어진 문장(I18N_MISS)과, 번역 뒤에도 한글이 남는 문장, 화면(DOM)에 보였던 한글
 if(process.env.LANGX){const r=await pg.evaluate(()=>{const KO=/[가-힣]/,pn=P&&P.name||'\u0000';const M=[...(window.I18N_MISS||new Map())].filter(x=>x[1]>0).map(x=>{let t='';try{t=window.trEN?trEN(x[0]):'';}catch(e){}return [x[0],x[1],t,KO.test(String(t).split(pn).join(''))?1:0];});return JSON.stringify({miss:M,dom:[...(window.DOMKO||[])]});});
  fs.writeFileSync('/tmp/miss_'+process.env.LANGX+'.json',r);const o=JSON.parse(r);console.log('== 번역 점검 '+process.env.LANGX+': 조각 번역 '+o.miss.length+' · 그중 한글 남음 '+o.miss.filter(x=>x[3]).length+' · 화면 한글 '+o.dom.length);}
},{save:(()=>{const d=JSON.parse(fs.readFileSync('save_s2done.json','utf8'));const c=process.env.CLS;if(c&&d.slots[0].cls!==c){d.slots[0].cls=c;delete d.slots[0].eq.weapon;delete d.slots[0].eq.shield;}return JSON.stringify(d);})()});
