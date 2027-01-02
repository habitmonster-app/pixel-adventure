require('./h.js')(async(pg)=>{
 await pg.evaluate(()=>{hero.x=(MAP.cx)*TS;hero.y=(MAP.cy)*TS+100;try{setZoom(5);}catch(e){}});
 for(let i=0;i<4;i++){await pg.waitForTimeout(i?7000:3000);
  await pg.screenshot({path:'/tmp/t'+i+'.png'});
  console.log(await pg.evaluate(()=>JSON.stringify({ph:MOOD153.phase(),vil:MOOD153.VIL.map(e=>[e.x/TS-MAP.cx|0,e.y/TS-MAP.cy|0,e.st,!!e.path,npcs.includes(e)]),smoke:MOOD153.smoke})));}
},{save:'/home/user/pixel-adventure/tools/season3/test/save_s3done.json',w:1200,h:700});
