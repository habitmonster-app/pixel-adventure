// 공용 시험 도구(mood153): 통계 서버·우편함 주소는 막아요. module.exports(fn,{port,save,w,h,video,lang,throttle})
const {chromium}=require('playwright');const fs=require('fs');
module.exports=async function(fn,o={}){
 const b=await chromium.launch();const W=o.w||900,H=o.h||420;
 const ctx=await b.newContext({viewport:{width:W,height:H},locale:'ko-KR',...(o.video?{recordVideo:{dir:o.video,size:{width:W,height:H}}}:{})});
 const T0=Date.now();const pg=await ctx.newPage();pg.T0=T0;const blocked=[];
 await pg.route(/bongin-arena\.kimdeyer001\.workers\.dev|habitmonster-app\.github\.io/,r=>{blocked.push(r.request().url());r.abort();});
 const errs=[];pg.on('pageerror',e=>errs.push('PAGEERR '+e.message+' '+(e.stack||'').split('\n').slice(1,3).join(' ')));
 pg.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|net::/.test(m.text()))errs.push('CONSOLE '+m.text().slice(0,300));});
 const save=o.save?fs.readFileSync(o.save,'utf8'):null;
 await pg.addInitScript(([s,lang])=>{if(s&&!sessionStorage.getItem('x153')){localStorage.setItem('pxclassic2',s);sessionStorage.setItem('x153',1);}localStorage.setItem('pxclassic2_lang',lang);},[save,o.lang||'ko']);
 if(process.env.SEED)await pg.addInitScript(seed=>{let s=seed;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646;};},+process.env.SEED);
 if(o.throttle){const c=await ctx.newCDPSession(pg);await c.send('Emulation.setCPUThrottlingRate',{rate:o.throttle});}
 await pg.goto('http://localhost:'+(o.port||8765)+'/index.html');await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{if(!DB.slots[0]){SEL.slot=0;SEL.name='시험';}else SEL.slot=0;startGame();});
 await pg.waitForTimeout(900);await pg.evaluate(()=>{document.querySelector('#tut101 .off')?.click();try{closeAll();}catch(e){}});await pg.waitForTimeout(1200);
 try{await fn(pg,errs);}catch(e){console.log('TEST THROW',e.message.slice(0,600));}
 console.log('--- errors',errs.length,'blocked',blocked.length);for(const e of [...new Set(errs)].slice(0,15))console.log(e);
 await ctx.close();await b.close();};
