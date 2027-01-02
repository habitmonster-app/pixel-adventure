// 무리 싸움 비교: 같은 자리·같은 몬스터 10마리와 자동 사냥으로 싸워 맞은 횟수를 세요
// PORT=8765(새것) / 8766(예전) · CLS=warrior|rogue|mage · VID=폴더(영상 찍기) · SEC=초 · SEED
const {chromium}=require('playwright');const HPX=+process.env.HPX||4;
(async()=>{const port=process.env.PORT||8765,cls=process.env.CLS||'warrior',sec=+process.env.SEC||25,N=+process.env.N||10;
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:900,height:420},locale:'ko-KR',...(process.env.VID?{recordVideo:{dir:process.env.VID,size:{width:900,height:420}}}:{})});
 const pg=await ctx.newPage();const T0=Date.now();await pg.route(/bongin-arena\.kimdeyer001\.workers\.dev|habitmonster-app\.github\.io/,r=>r.abort());
 const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(seed=>{let s=seed;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};},+(process.env.SEED||12345));
 await pg.goto('http://localhost:'+port+'/index.html');await pg.waitForTimeout(2500);
 await pg.evaluate(c=>{SEL.slot=0;SEL.name='시험';SEL.cls=c;try{SEL.c=c;}catch(e){}startGame();},cls);
 await pg.waitForTimeout(900);await pg.evaluate(()=>{document.querySelector('#tut101 .off')?.click();try{closeAll();}catch(e){}});await pg.waitForTimeout(1200);
 if(process.env.CRITX)await pg.evaluate(c=>{const _s=statsOf;statsOf=function(){const r=_s.apply(this,arguments);r.crit=c;return r;};},+process.env.CRITX);
 if(process.env.OFF)await pg.evaluate(o=>{for(const k of o.split(','))손맛152[k]=0;},process.env.OFF);
 const info=await pg.evaluate(({cls,N,HPX})=>{P.cls=cls;try{buildHero();}catch(e){}P.lv=12;P.hp=stats().hp;
  // 마을 밖 넓은 빈 땅 찾기
  const hx0=hero.x,hy0=hero.y;let best=null;for(let t=0;t<6000&&!best;t++){const x=hx0+rnd(-900,900),y=hy0+rnd(-600,600);if(inTown({x,y},-40))continue;let ok=1;for(let a=0;a<16&&ok;a++)for(const r of [40,80,120])if(blocked({m:1},x+Math.cos(a*.39)*r,y+Math.sin(a*.39)*r))ok=0;if(ok)best=[x,y];}
  hero.x=best[0];hero.y=best[1];for(let i=mobs.length-1;i>=0;i--)mobs.splice(i,1);
  window.spawnMob=()=>{};window.T={hits:0,dmg:0,kills:0,t0:0};
  const _hd=heroDamage;heroDamage=function(d){T.hits++;const h=P.hp;const r=_hd.apply(this,arguments);T.dmg+=Math.max(0,h-P.hp);P.hp=stats().hp;return r;};
  for(let i=0;i<N;i++){const a=i/N*6.283,x=hero.x+Math.cos(a)*110,y=hero.y+Math.sin(a)*80;const m=MOB.lizard;mobs.push(ent({k:m.spr||'lizard',m,x,y,hp:m.hp*HPX,hx:x,hy:y,wt:9,cd:0,angry:1}));}
  for(const m of mobs)m.angry=1;try{setZoom(+(window.ZOOMX||1));}catch(e){}setHunt(true);T.t0=performance.now();window.STC={};window.ATKN={};const _hd2=heroDamage;heroDamage=function(d){const a=mobs.filter(m=>m.st==='atk').length,t=mobs.filter(m=>m.tk152>0).length,w=mobs.filter(m=>m.hold>0).length;const k=a+'/'+t+'/'+w;ATKN[k]=(ATKN[k]||0)+1;return _hd2.apply(this,arguments);};setInterval(()=>{const k=hero.st+(hT?(':'+(Math.hypot(hT.x-hero.x,hT.y-hero.y)<26?'near':'far')+(hT.tk152>0?'T':hT.hold>0?'W':'')):':none');STC[k]=(STC[k]||0)+1;},100);return {x:hero.x|0,y:hero.y|0,hp:stats().hp,atk:stats().atk,feel:typeof 손맛152!=='undefined'};},{cls,N,HPX});
 console.log(JSON.stringify(info));console.log('FIGHTSTART '+(Date.now()-T0));
 if(process.env.DBG){await pg.waitForTimeout(3000);await pg.screenshot({path:'/tmp/h_'+port+'.png'});console.log(await pg.evaluate(()=>JSON.stringify({m:mobs.map(m=>[m.x|0,m.y|0,m.st,m.angry,m.hp|0]),h:[hero.x|0,hero.y|0,hero.st],hunt,rg:RGN.cur})));}
 if(process.env.SNAP){for(let i=0;i<6;i++){await pg.waitForTimeout(2000);await pg.screenshot({path:'/tmp/snap_'+port+'_'+i+'.png'});}}
 {const tEnd=Date.now()+sec*1000;while(Date.now()<tEnd){await pg.waitForTimeout(500);if(await pg.evaluate(()=>mobs.every(m=>m.st==='dead')))break;}}
 const r=await pg.evaluate(()=>({left:mobs.filter(m=>m.st!=='dead').map(m=>({x:m.x|0,y:m.y|0,st:m.st,hp:m.hp,hs:m.hs152,hold:m.hold,frz:m.frz,ang:m.angry,skip:m._skip127,d:Math.hypot(m.x-hero.x,m.y-hero.y)|0,inT:inTown(m,-20)})),hero:[hero.st,hT?1:0],hits:T.hits,dmg:T.dmg,alive:mobs.filter(m=>m.st!=='dead').length,hpLeft:mobs.reduce((a,m)=>a+Math.max(0,m.st==='dead'?0:m.hp),0)|0,slam:window.FEEL152?FEEL152.slams:0,sec:(performance.now()-T.t0)/1000|0,stc:STC,atkn:ATKN}));
 console.log('RESULT '+JSON.stringify(r)+' errors '+errs.length+' '+errs.slice(0,3).join(' | '));
 await ctx.close();await b.close();})();
