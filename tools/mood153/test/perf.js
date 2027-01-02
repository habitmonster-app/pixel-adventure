// 속도: 장면마다 5초 동안 한 장 그리는 간격(ms)과 update+draw 자바스크립트 시간. PORT, THR(CPU 느리게)
const port=process.env.PORT||8765;
require('./h.js')(async(pg)=>{
 const scenes=[['마을','R01',[24,20.4]],['고블린 던전','D53',[532,7]],['왕성 지하','D81',[1735,30]],['보스 공격','D161',[3326,32]]];
 for(const [nm,id,pt] of scenes){
  await pg.evaluate(async([id,pt])=>{const r=regById(id);hero.x=pt[0]*TS;hero.y=pt[1]*TS;if(RGN.cur!==id)await rgGo(id,{now:1,start:1});},[id,pt]);await pg.waitForTimeout(3500);
  await pg.evaluate(([pt,id])=>{try{closeAll();}catch(e){}document.querySelectorAll('.m143').forEach(m=>m.remove());hero.x=pt[0]*TS;hero.y=pt[1]*TS;try{setZoom(3);}catch(e){}
   if(id==='D161'&&!window.__sh){window.__sh=1;{const _u=update;update=function(dt){P.hp=stats().hp;_u.apply(this,arguments);};}setInterval(()=>{for(let i=0;i<6;i++){const q=i*1.05,d=40+i*22;S2.tg.push({k:'c',x:hero.x+Math.cos(q)*d,y:hero.y+Math.sin(q)*d*.7,r:44,T:1.1+i*.16,t:1.1+i*.16,dmg:1,boss:1,c:'150,230,110'});}S2.tg.push({k:'c',x:hero.x,y:hero.y,r:160,T:1.3,t:1.3,dmg:1,boss:1,c:'255,120,140'});},1500);}},[pt,id]);
  await pg.waitForTimeout(1500);
  const r=await pg.evaluate(()=>new Promise(res=>{const fr=[],js=[];let last=performance.now();const _d=draw;draw=function(){const t=performance.now();_d.apply(this,arguments);js.push(performance.now()-t);};
   function f(t){fr.push(t-last);last=t;if(fr.length<300&&performance.now()-T<5000)requestAnimationFrame(f);else{draw=_d;fr.sort((a,b)=>a-b);js.sort((a,b)=>a-b);res({fps:+(1000/(fr.reduce((a,b)=>a+b,0)/fr.length)).toFixed(1),p90:+fr[fr.length*.9|0].toFixed(1),drawMed:+js[js.length>>1].toFixed(2),drawP90:+js[js.length*.9|0].toFixed(2)});}}const T=performance.now();requestAnimationFrame(f);}));
  console.log('PERF',port,process.env.THR||1,nm,JSON.stringify(r));}
},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:900,h:420,port,throttle:+process.env.THR||0});
