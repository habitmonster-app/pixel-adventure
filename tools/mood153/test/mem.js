require('./h.js')(async(pg)=>{
 const out=[];
 for(const [k,dx,dy] of [['elder',1.2,-1.6],['herb',7,8.6],['smith',-10.3,5.4]]){
  await pg.evaluate(([dx,dy])=>{hero.x=(MAP.cx+dx)*TS+16;hero.y=(MAP.cy+dy)*TS+16;try{setZoom(1);}catch(e){}try{closeAll();}catch(e){}document.querySelectorAll('.m143').forEach(m=>m.remove());},[dx,dy]);
  await pg.waitForTimeout(2500);await pg.evaluate(()=>{try{closeAll();}catch(e){}});await pg.screenshot({path:'/tmp/mem_'+k+'.png'});}
},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:900,h:420,lang:process.env.LANGX||'ko'});
