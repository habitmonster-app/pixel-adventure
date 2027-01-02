// 말풍선 넘침 점검: 언어마다 가장 긴 줄(기억·소문·혼잣말)을 한꺼번에 띄우고, 화면 가장자리에서도 찍어요
const L=process.env.LANGX||'ko',W=+(process.env.W||900),H=+(process.env.H||420);
require('./h.js')(async(pg)=>{
 const r=await pg.evaluate(async()=>{const M=MOOD153,T=M.TL(),el=npcs.find(n=>n.k==='elder');try{closeAll();}catch(e){}document.querySelectorAll('.m143').forEach(m=>m.remove());
  hero.x=el.x+20;hero.y=el.y+40;await new Promise(r=>setTimeout(r,1200));
  const V=M.VIL.filter(e=>npcs.includes(e));const lon=a=>a.slice().sort((p,q)=>q.length-p.length);
  V.forEach((e,i)=>{e.path=null;e.want=null;e.x=el.x+(i-2)*34;e.y=el.y+30+(i%2)*16;});
  M.bubble(el,lon(T.q)[0],1);V.forEach((e,i)=>M.bubble(e,i<2?T.r[i+1]:lon(T.v.flat())[i],i<2));
  return {lang:window.LANG,n:V.length};});
 await pg.waitForTimeout(500);await pg.screenshot({path:`/tmp/bub_${L}_${W}_mid.png`});
 // 가장자리: 장로가 화면 왼쪽 끝에 오게
 await pg.evaluate(()=>{const el=npcs.find(n=>n.k==='elder');hero.x=el.x+VW*.48;const M=MOOD153,T=M.TL();M.bubble(el,T.q.slice().sort((p,q)=>q.length-p.length)[0],1);});
 await pg.waitForTimeout(700);await pg.screenshot({path:`/tmp/bub_${L}_${W}_edge.png`});
 // 실제 그린 상자가 화면 안인지 숫자로 확인
 console.log(JSON.stringify(r));
},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:W,h:H,lang:L});
