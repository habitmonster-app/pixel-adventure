// 글자 넘침 점검: LANGX=<언어> ORI=<land|port> node tov.js  → /tmp/ov_<언어>_<ori>.json
// 20장 끝낸 저장으로 16~20장 화면(퀘스트 추적창·대화창·야영지 게시판·인물 메뉴·제작대·도감·지도·가방 등)을 열어 글자가 칸 밖으로 나간 곳을 모음
const fs=require('fs');const lang=process.env.LANGX||'ko',ori=process.env.ORI||'land';
const CHECK=()=>{const out=[];const VW=innerWidth,VH=innerHeight;
 const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while((n=tw.nextNode())){const t=n.data.trim();if(!t)continue;const el=n.parentElement;if(!el||el.closest('script,style')||!el.offsetParent&&getComputedStyle(el).position!=='fixed')continue;
  const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0)continue;
  const rg=document.createRange();rg.selectNodeContents(n);const tr=rg.getBoundingClientRect();if(tr.width<1)continue;
  if(tr.right<0||tr.bottom<0||tr.left>VW||tr.top>VH)continue;
  let box=el;while(box&&getComputedStyle(box).display==='inline')box=box.parentElement;
  const br=box.getBoundingClientRect();
  const over=Math.max(tr.right-br.right,br.left-tr.left,tr.bottom-br.bottom,br.top-tr.top);
  let clip=null;for(let a=box;a&&a!==document.body;a=a.parentElement){const c=getComputedStyle(a);if(c.overflow!=='visible'||c.overflowX!=='visible'){const ar=a.getBoundingClientRect();const o2=Math.max(tr.right-ar.right,ar.left-tr.left,tr.bottom-ar.bottom-2,ar.top-tr.top-2);if(o2>3&&a.scrollHeight<=a.clientHeight+2&&a.scrollWidth<=a.clientWidth+2){clip=o2;}break;}}
  const off=Math.max(tr.right-VW,-tr.left);
  if(over>200&&/^(n|g)$/.test(String(box.className)))continue;
  if(over>4||clip||off>2)out.push({t:t.slice(0,70),over:Math.round(over),clip:clip&&Math.round(clip),off:Math.round(off),cls:(box.id?'#'+box.id:'')+'.'+String(box.className).slice(0,30),box:Math.round(br.width)+'x'+Math.round(br.height)});}
 return out;};
const VP=ori==='land'?{w:844,h:390}:{w:390,h:844};
require('./h.js')(async(pg,errs)=>{
 const rep=[];let shots=0;fs.mkdirSync('shots/ov',{recursive:true});
 const ck=async(name)=>{await pg.waitForTimeout(250);const o=await pg.evaluate(CHECK);for(const x of o)rep.push({s:name,...x});if(o.length&&shots<40&&process.env.SHOT){await pg.screenshot({path:`shots/ov/${lang}_${ori}_${String(shots++).padStart(2,'0')}_${name.replace(/[^\w]/g,'_')}.png`});}};
 await pg.evaluate(()=>{P.name='Arthen';try{closeAll();}catch(e){}});
 const nq=await pg.evaluate(()=>QUESTS.length);const q0=await pg.evaluate(()=>QUESTS.findIndex(q=>/^Q16/.test(q.id||'')));
 console.log('quests',q0,nq);
 // 퀘스트 추적창과 대화창
 for(let i=q0<0?88:q0;i<nq;i++){
  for(const st of ['none','go']){await pg.evaluate(([i,st])=>{P.q={i,st,c:0};drawQT();},[i,st]);await ck('추적창 q'+i+' '+st);}
  const ls=await pg.evaluate((i)=>{const q=QUESTS[i],o=[];for(const k of ['say','ask','done','wait','intro'])if(Array.isArray(q[k]))o.push(...q[k].filter(x=>typeof x==='string'));const T=window.trEN||(x=>x);o.sort((a,b)=>T(b).length-T(a).length);return {from:q.from,l:o.slice(0,2)};},i);
  for(const l of ls.l){await pg.evaluate(([f,l])=>{talk={n:{n:npcName(f),say:[l]},i:0,onEnd:null};showLine();},[ls.from,l]);await ck('대화 q'+i);}
  await pg.evaluate(()=>{talk=null;document.getElementById('msg').style.display='none';});}
 await pg.evaluate((n)=>{P.q={i:n,st:'none',c:0};drawQT();},nq);await ck('추적창 끝');
 // 야영지 화면들
 for(const id of ['D161','D171','D181','D191','D201']){
  await pg.evaluate((id)=>{try{closeAll();closeFac();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===id);linkGo5({rid:id,land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:'야영지'});},id);await pg.waitForTimeout(3800);await ck(id+' 도착');
  await pg.evaluate(()=>board3());await ck(id+' 게시판');
  const ks=await pg.evaluate(()=>{closeFac();return NODES.filter(n=>n.g3&&FAC31[n.k]).map(n=>n.si||n.k);});
  for(const k of ks){await pg.evaluate((k)=>{try{closeFac();}catch(e){}const n=NODES.find(n=>n.g3&&(n.si||n.k)===k);if(n)FAC31[n.k](n);},k);await ck(id+' '+k);}
  await pg.evaluate(()=>{try{closeFac();}catch(e){}openCraft('plague');});await ck(id+' 제작대');await pg.evaluate(()=>closeAll());}
 for(const f of ["openDex104()","openPan('pMap')","openPan('pMenu')","openPan('pBag')","openPan('pChar')","openQuest()","openCraft('frost')","openShop()"]){await pg.evaluate((f)=>{try{closeAll();eval(f);}catch(e){}},f);await pg.waitForTimeout(400);await ck(f);}
 // 도감 탭들 끝까지 내려 보기
 await pg.evaluate(()=>{try{closeAll();openDex104();}catch(e){}});
 const tabs=await pg.evaluate(()=>[...document.querySelectorAll('.panel [data-t],.pan [data-t],#dex104 [data-t]')].filter(b=>b.offsetParent).length);
 for(let t=0;t<tabs;t++){await pg.evaluate((t)=>{const b=[...document.querySelectorAll('.panel [data-t],.pan [data-t],#dex104 [data-t]')].filter(b=>b.offsetParent)[t];if(b)b.click();},t);await pg.waitForTimeout(300);
  for(let k=0;k<12;k++){const end=await pg.evaluate(()=>{const s=[...document.querySelectorAll('*')].filter(e=>e.offsetParent&&e.scrollHeight>e.clientHeight+40&&/auto|scroll/.test(getComputedStyle(e).overflowY)).sort((a,b)=>b.scrollHeight-a.scrollHeight)[0];if(!s)return 1;const a=s.scrollTop;s.scrollTop=s.scrollHeight-(12-0)*0;s.scrollTop=a+s.clientHeight*3;return s.scrollTop===a?1:0;});if(k>=8||end)await ck('도감 탭'+t+' '+k);if(end)break;}}
 await pg.evaluate(()=>{try{closeAll();}catch(e){}});
 // 알림
 for(const t of ['📖 도감 등록: 역병 사냥개','세 번째 봉인구를 얻었어요','보스 전리품: 포자여왕의 화관 (미셀라)','마지막 야영지로 돌아가기 · 200골드']){await pg.evaluate((t)=>toast(t,'g'),t);await ck('알림');await pg.waitForTimeout(300);}
 fs.writeFileSync(`/tmp/ov_${lang}_${ori}.json`,JSON.stringify(rep));console.log('== 넘침',lang,ori,rep.length);
},{...VP,save:fs.readFileSync('save_s3done.json','utf8')});
