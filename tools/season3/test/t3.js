// 시즌 2 끝난 캐릭터로 16~20장 끝까지 (+ 화면 찍기)
const fs=require('fs');
require('./h.js')(async(pg,errs)=>{
 await pg.evaluate(async()=>{try{closeAll();}catch(e){}hero.x=1300*TS;hero.y=52*TS;await rgGo('D72',{now:1,start:1});});
 await pg.waitForTimeout(2000);
 if(process.env.SHOT)await pg.evaluate(()=>{window.DRVSHOT=1;});
 if(process.env.TP)await pg.evaluate(()=>{window.DRVTP=1;});
 if(process.env.FIGHT)await pg.evaluate(()=>{window.DRVFIGHT=1;});
 if(process.env.REACH)await pg.evaluate(()=>{window.DRVREACH=1;});
 await pg.addScriptTag({content:fs.readFileSync('drv3.js','utf8')});
 let shot=0;const t0=Date.now();
 while(Date.now()-t0<(+process.env.MAXS||900)*1000){await pg.waitForTimeout(2500);
  const L=await pg.evaluate(()=>DRVLOG.splice(0));for(const l of L){console.log(l);if(/SHOT/.test(l)&&shot<(+process.env.MAXSHOT||70)){await pg.waitForTimeout(500);await pg.screenshot({path:'shots/s'+String(shot++).padStart(2,'0')+'_'+l.trim().split(' ')[0].replace(/[:]/g,'-')+'.png'});}}
  if(process.env.LANGX)await pg.evaluate(()=>{const S=window.DOMKO=window.DOMKO||new Set(),pn=P&&P.name||'\u0000';const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=n.nodeValue;if(!/[가-힣]/.test(t.split(pn).join('')))continue;const e=n.parentElement;if(!e||e.closest('script,style')||!e.getClientRects().length)continue;S.add(t.trim().slice(0,120));}});
  if(await pg.evaluate(()=>DRV.done))break;}
 await pg.waitForTimeout(3000);
 console.log(await pg.evaluate(()=>{save();return JSON.stringify({q:P.q,lv:P.lv,exp:P.exp,cap:LVCAP,ch:[P.ch16,P.ch17,P.ch18,P.ch19,P.ch20],s3:P.s3,gold:P.gold,mats:S3MAT.map(k=>k+':'+matN(k)),cure:(P.pot||{}).pot_cure})}));
 fs.writeFileSync('save_s3done.json',await pg.evaluate(()=>localStorage.getItem('pxclassic2')));
 await pg.screenshot({path:'shots/end.png'});
 // 번역 점검: 사전에 없어 조각 번역으로 떨어진 문장(I18N_MISS)과, 번역 뒤에도 한글이 남는 문장, 화면(DOM)에 보였던 한글
 if(process.env.LANGX){const r=await pg.evaluate(()=>{const KO=/[가-힣]/,pn=P&&P.name||'\u0000';const M=[...(window.I18N_MISS||new Map())].filter(x=>x[1]>0).map(x=>{let t='';try{t=window.trEN?trEN(x[0]):'';}catch(e){}return [x[0],x[1],t,KO.test(String(t).split(pn).join(''))?1:0];});return JSON.stringify({miss:M,dom:[...(window.DOMKO||[])]});});
  fs.writeFileSync('/tmp/miss_'+process.env.LANGX+'.json',r);const o=JSON.parse(r);console.log('== 번역 점검 '+process.env.LANGX+': 조각 번역 '+o.miss.length+' · 그중 한글 남음 '+o.miss.filter(x=>x[3]).length+' · 화면 한글 '+o.dom.length);}
},{save:fs.readFileSync('save_s2done.json','utf8')});
