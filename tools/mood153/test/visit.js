const R=(process.env.REGS||'D61,D81').split(',');
require('./h.js')(async(pg)=>{
 for(const id of R){
 await pg.evaluate(async id=>{const r=regById(id);hero.x=(r.x0+r.x1)/2*TS;await rgGo(id,{now:1,start:1});},id);await pg.waitForTimeout(3000);await pg.evaluate(()=>{const r=RG.r;let best=null;for(let t=0;t<4000&&!best;t++){const x=rnd(r.x0*TS+60,r.x1*TS-60),y=rnd(60,WH-60);if(!blocked({},x,y)&&!blocked({},x+30,y)&&!blocked({},x-30,y))best=[x,y];}if(best){hero.x=best[0];hero.y=best[1];}try{closeAll();}catch(e){}});await pg.waitForTimeout(800);
 const info=await pg.evaluate(()=>{const r=RG.r;const objs={};for(const o of MAP.obj){if(o[1]>=r.x0*TS&&o[1]<r.x1*TS)objs[o[0]]=(objs[o[0]]||0)+1;}return JSON.stringify({rg:RGN.cur,hx:hero.x|0,hy:hero.y|0,x0:r.x0,x1:r.x1,objs,lights:(typeof LIGHTS5!=='undefined'?LIGHTS5.length:-1)});});
 console.log(info);await pg.screenshot({path:'/tmp/v_'+id+'.png'});}
},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:1000,h:560});
