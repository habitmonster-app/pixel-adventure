// 던전 빛 전후 사진 + 그리는 시간. REGS, PORT, THR(CPU 느리게 배수)
const R=(process.env.REGS||'D63,D81').split(',');const port=process.env.PORT||8765;
require('./h.js')(async(pg)=>{
 for(const id of R){
  await pg.evaluate(async id=>{const r=regById(id);hero.x=(r.x0+r.x1)/2*TS;await rgGo(id,{now:1,start:1});},id);await pg.waitForTimeout(3000);
  await pg.evaluate(([id,pt])=>{try{closeAll();}catch(e){}if(pt){hero.x=pt[0]*TS;hero.y=pt[1]*TS;}else{const r=RG.r;let best=null;for(let t=0;t<4000&&!best;t++){const x=rnd(r.x0*TS+60,r.x1*TS-60),y=rnd(60,WH-60);if(!blocked({},x,y)&&!blocked({},x+30,y)&&!blocked({},x-30,y))best=[x,y];}if(best){hero.x=best[0];hero.y=best[1];}}try{setZoom(3);}catch(e){}},[id,process.env['P_'+id]?process.env['P_'+id].split('_').map(Number):null]);
  await pg.waitForTimeout(1500);await pg.evaluate(()=>{try{closeAll();}catch(e){}});
  // 그리기 시간 재기: draw() 전체
  const ms=await pg.evaluate(()=>new Promise(res=>{const a=[];const _d=draw;draw=function(){const t=performance.now();_d();a.push(performance.now()-t);};setTimeout(()=>{draw=_d;a.sort((x,y)=>x-y);res({n:a.length,med:+a[a.length>>1].toFixed(2),p90:+a[a.length*.9|0].toFixed(2),gi:window.MOOD153?MOOD153.gi:null,hx:hero.x/TS|0,hy:hero.y/TS|0});},3000);}));
  console.log(id,port,JSON.stringify(ms));
  await pg.screenshot({path:'/tmp/gi_'+id+'_'+port+'.png'});}
},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:900,h:420,port,throttle:+process.env.THR||0});
