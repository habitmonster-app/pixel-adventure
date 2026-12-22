// '내일 오면 받아요' 카드: 보스전 중에는 안 뜨고, 끝나면 뜨는지 (node tcard.js)
const fs=require('fs');const OUT='shots/fix';fs.mkdirSync(OUT,{recursive:true});
require('./h.js')(async(pg)=>{
 await pg.evaluate(()=>{try{closeAll();closeFac();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3==='D201');linkGo5({rid:'D201',land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:'야영지'});});
 await pg.waitForTimeout(4500);
 const open=()=>pg.evaluate(()=>{const e=document.getElementById('pTm148');return !!(e&&getComputedStyle(e).display!=='none'&&e.offsetParent);});
 await pg.evaluate(()=>{try{closeAll();}catch(e){}window.GODT=setInterval(()=>{P.hp=stats().hp;PSN=null;},200);const r=SS3T.R3x('D201');hero.x=tx5(r.boss[0]-3);hero.y=ty5(r.boss[1]+1);SS3.memGo=1;SS3T.bsSpawn3();});
 await pg.waitForTimeout(3500);
 console.log('보스전',await pg.evaluate(()=>JSON.stringify({bs:SS3.bs&&SS3.bs.id,on:SS3.bs&&SS3.bs.on})));
 await pg.evaluate(()=>{const s=DB.d148;s.tm='';s.pld=(typeof dkey127==='function'?dkey127():new Date().toDateString());s.pl=600;});
 await pg.waitForTimeout(7000);console.log('보스전 중 카드 열림?',await open());await pg.evaluate(()=>{const t=document.getElementById('toast');if(t)t.style.display='none';});await pg.screenshot({path:OUT+'/5_보스전중_카드안뜸.png'});
 await pg.evaluate(()=>{const b=mobs.find(m=>m.b3&&m.st!=='dead');if(b){SS3.mk=null;b.hp=1;hurt(b,999999);}});
 let o=false;for(let i=0;i<12&&!o;i++){await pg.waitForTimeout(1500);await pg.evaluate(()=>{if(talk)nextLine();try{closeFac();}catch(e){}});o=await open();}
 console.log('보스전 끝난 뒤 카드 열림?',o,await pg.evaluate(()=>JSON.stringify({bs:!!SS3.bs,on:SS3.bs&&SS3.bs.on})));await pg.screenshot({path:OUT+'/6_보스전끝난뒤_카드뜸.png'});
},{save:fs.readFileSync('save_s3done.json','utf8')});
