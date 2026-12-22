// 왕성에서 먼 장으로 돌아갈 때: 퀘스트 순간이동이 지역을 넘어 되는지, 걸으면 얼마나 걸리는지
const fs=require('fs');
require('./h.js')(async(pg)=>{
 console.log('속도',await pg.evaluate(()=>JSON.stringify({sp:stats().sp,TS,run:runMul()})));
 for(const [qid,del] of [['Q20_06',['seal20','end20','sup20','rw20']],['Q18_06',['boss18']],['Q19_03',['sw0','ce0']]]){
  const r=await pg.evaluate(async([qid,del])=>{try{closeAll();}catch(e){}const f=P.g3;const bak=JSON.stringify(P);for(const k of del)delete f[k];P.q={i:QUESTS.findIndex(q=>q.id===qid),st:'go',c:0,r:[]};
   const t=questTarget(),i=tpInfo45();const o={q:qid,cur:RGN.cur,target:t&&{x:t.x/TS|0,y:t.y/TS|0,n:t.n},tp:i&&{cost:i.cost,to:[i.t.x/TS|0,i.t.y/TS|0],n:i.t.n}};
   if(i){const g=P.gold;tpGo45();await new Promise(r=>setTimeout(r,3000));o.after={cur:RGN.cur,x:hero.x/TS|0,y:hero.y/TS|0,paid:g-P.gold,blocked:blocked(hero,hero.x,hero.y),rg:regAt(hero.x)&&regAt(hero.x).id};}
   return JSON.stringify(o);},[qid,del]);
  console.log(r);await pg.screenshot({path:'shots/tp/4_왕성에서_'+qid+'_순간이동.png'});
  await pg.evaluate(async()=>{try{closeAll();}catch(e){}await rgGo('D72',{now:1,start:1});hero.x=1264*TS;hero.y=39*TS;});await pg.waitForTimeout(3000);}
},{save:fs.readFileSync('save_s3done.json','utf8')});
