// 언어별 미리보기 동영상 조각 녹화: node rec.js <lang>  → vid/<lang>/seg_*.webm
const {chromium}=require('playwright');const fs=require('fs');
const L=require('/mnt/project-files/pixel-adventure/classic/v55/tests/lib.js');
const lang=process.argv[2]||'en',ONLY=(process.argv[3]||'').split(',').filter(Boolean);
const OUT='/home/user/i18n_work/vid/'+lang;fs.mkdirSync(OUT,{recursive:true});
const CAP=lang==='en'?JSON.parse(fs.readFileSync('/home/user/i18n_work/store_en.json')):lang==='ko'?JSON.parse(fs.readFileSync('/home/user/i18n_work/store_ko.json')):JSON.parse(fs.readFileSync(`/home/user/i18n_work/out/${lang}/c00.json`));
const FONT={ja:"'Noto Serif CJK JP'",'zh-TW':"'Noto Serif CJK TC'",'zh-HK':"'Noto Serif CJK HK'",ko:"'Noto Serif CJK KR'",th:"'Noto Serif Thai'"}[lang]||"'Noto Serif'";
const today=(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
const NM={ko:'아르텐',ja:'アルテン','zh-TW':'亞爾坦','zh-HK':'亞爾坦',ru:'Артен',th:'อาร์เทน'}[lang]||'Arthen';
async function seg(name,cls,fn,extra){if(ONLY.length&&!ONLY.includes(name))return;
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:960,height:540},deviceScaleFactor:2,recordVideo:{dir:OUT+'/tmp_'+name,size:{width:960,height:540}}});const p=await ctx.newPage();
 await p.addInitScript(()=>{window.Capacitor={isNativePlatform:()=>true,Plugins:{}};try{localStorage.setItem('pxclassic2_opt',JSON.stringify({chatFold:1}))}catch(e){}});
 const t0=Date.now();
 await p.goto('http://localhost:8765/index.html?lang='+lang);await p.waitForTimeout(1500);
 const W=ms=>p.waitForTimeout(ms);const clr=async()=>{for(let i=0;i<60;i++){if(!await p.evaluate(()=>!!talk))break;await p.evaluate(()=>nextLine());await W(60);}};
 const capOn=async(t1,t2)=>{await p.evaluate(([a,b,F])=>{let c=document.getElementById('vcap');if(!c){c=document.createElement('div');c.id='vcap';c.setAttribute('data-noi18n','1');document.body.appendChild(c);}
  c.style.cssText='position:fixed;left:0;right:0;top:0;z-index:999999;padding:12px 0 16px;text-align:center;background:linear-gradient(180deg,rgba(20,4,10,.88),rgba(20,4,10,.55) 70%,rgba(20,4,10,0));pointer-events:none';
  const h=`<div style="font:700 34px ${F},serif;color:#fff1c8;text-shadow:0 2px 0 #4a1408,0 0 14px rgba(255,120,60,.5)">${a}</div><div style="font:700 17px 'Noto Sans','Noto Sans CJK JP','Noto Sans Thai',sans-serif;color:#f0b9a0;margin-top:2px">${b}</div>`;
  if(window.rawHTML)rawHTML(c,h);else c.innerHTML=h;},[t1,t2,FONT]);};
 let mark=0;
 const c={p,W,clr,capOn,mark:()=>{mark=(Date.now()-t0)/1000;},
  setup:async()=>{const gear=`c.eq=Object.assign({},c.eq,${cls==='warrior'?"{armor:'torso_armour_plate',cape:'capeR',shield:'shield_crusader',weapon:'w_glowsword',head:'hat_helmet_maximus',arm:'arms_armour',shoulder:'shoulders_pauldrons',legs:'legs_armour',feet:'feet_armour'}":cls==='mage'?"{weapon:'k9_staff'}":"{weapon:'k9_dagger'}"});for(const k in c.eq)c.bag[c.eq[k]]=1;c.gold=48210;c.scroll=24;c.tut101={off:1,d:{}};c.att125={n:3,last:'${today}'};`+(extra||'');
   await p.evaluate(([s,g])=>{const cc=eval(s+';'+g+';c');DB.slots=[cc,null,null];DB.cur=0;saveDB();},[L.save9.replace("'대열'",JSON.stringify(NM)).replace("newChar('warrior'","newChar('"+cls+"'"),gear]);
   await p.evaluate(()=>{const b=document.querySelector('#ttx [data-s]')||document.querySelector('#ttx .tt-go');if(b)b.click();});await W(900);
   await p.evaluate(()=>{const s=document.querySelector('.tt-skip');if(s)s.click();});await W(900);
   await p.evaluate(()=>openSelect());await W(800);await p.click('#go');await W(3000);await clr();
   await p.evaluate(()=>{for(const b of SKT[P.cls])for(const x of b.s)P.sk[x.id]=x.max;for(let i=0;i<P.qs.length;i++)P.qs[i]=null;for(const b of SKT[P.cls])for(const x of b.s)if(x.t!=='pas'&&!P.qs.includes(x.id)){const e=P.qs.indexOf(null);if(e>=0)P.qs[e]=x.id;}P.hp=stats().hp;buildHero();refreshSide();try{drawQ()}catch(e){}setInterval(()=>{try{if(P){P.hp=stats().hp;P.mp=stats().mp;}}catch(e){}},150);});},
  tp:async id=>{await p.evaluate(id=>{const A=R5(id);const e=A.entry||A.west;const ex=Array.isArray(e)?e[0]:e.x,ey=Array.isArray(e)?e[1]:e.y;hero.x=(ex+6)*32;hero.y=ey*32;},id);await W(2500);await clr();
   await p.evaluate(()=>{let best=null,bn=-1;for(const m of mobs){if(m.st==='dead')continue;let n=0;for(const o of mobs)if(o.st!=='dead'&&Math.hypot(o.x-m.x,o.y-m.y)<220)n++;if(n>bn){bn=n;best=m;}}if(best){hero.x=best.x-90;hero.y=best.y+10;}});await W(1200);await clr();}};
 try{await fn(c);}catch(e){console.log('seg fail',name,e.message);}
 const dur=(Date.now()-t0)/1000;const v=p.video();await ctx.close();const path=await v.path();fs.renameSync(path,`${OUT}/seg_${name}.webm`);fs.rmSync(OUT+'/tmp_'+name,{recursive:true,force:true});
 fs.writeFileSync(`${OUT}/seg_${name}.json`,JSON.stringify({start:mark,end:dur}));await b.close();}
(async()=>{
// 1 타이틀 (게임 이름이 그 언어로)
await seg('1title','warrior',async c=>{await c.p.addStyleTag({content:'#ttx .tt-lang{visibility:hidden!important}'});await c.W(500);c.mark();await c.W(3200);});
// 2 마법
await seg('2mage','mage',async c=>{await c.setup();await c.tp('D102');await c.p.evaluate(()=>{setZoom(1);setHunt(true);});await c.capOn(CAP.C1a,CAP.C1b);c.mark();await c.W(6500);});
// 3 강화 빛 (+10)
await seg('3glow','warrior',async c=>{await c.setup();await c.p.evaluate(()=>{P.enh=P.enh||{};for(const s in P.eq)if(P.eq[s])P.enh[P.eq[s]]=10;buildHero();refreshSide();});await c.tp('D92');await c.p.evaluate(()=>{setZoom(0);setHunt(true);});await c.capOn(CAP.C2a,CAP.C2b);c.mark();await c.W(5000);});
// 4 보스
await seg('4boss','warrior',async c=>{await c.setup();await c.p.evaluate(()=>{P.enh=P.enh||{};P.enh[P.eq.weapon]=9;buildHero();const f=f10();Object.assign(f,{s1:1,s2:1,s3:1,seal:1,boss:1,post:1,ack:1,rw1:1});P.ch10=1;P.s1={lv:P.lv,cls:P.cls};save();});
 await c.p.evaluate(id=>{const A=R5(id);const e=A.entry||A.west;const ex=Array.isArray(e)?e[0]:e.x,ey=Array.isArray(e)?e[1]:e.y;hero.x=(ex+6)*32;hero.y=ey*32;},'D103');await c.W(2500);await c.clr();
 await c.p.evaluate(()=>{try{fix10N()}catch(e){}const n=SP5.find(n=>n.si==='mem10');if(n){hero.x=n.x+40;hero.y=n.y+10;}});await c.W(1200);
 await c.p.evaluate(()=>{memory10();setInterval(()=>{const e=document.getElementById('e10c');if(e)e.style.display='none';},100);});await c.W(1200);await c.clr();await c.W(2500);await c.clr();await c.p.evaluate(()=>{setHunt(true);setInterval(()=>{try{if(BS10.e&&BS10.e.hp<BS10.e.m.hp*.6)BS10.e.hp=BS10.e.m.hp*.75;}catch(e){}},300);});
 await c.capOn(CAP.C3a,CAP.C3b);c.mark();for(let i=0;i<10;i++){await c.W(550);await c.clr();}});
// 5 얼음 지역
await seg('5frost','mage',async c=>{await c.setup();await c.p.evaluate(()=>{P.lv=55;});await c.tp('D131');await c.p.evaluate(()=>{setZoom(2);setHunt(true);});await c.capOn(CAP.C7a,CAP.C7b);c.mark();await c.W(4500);});
})();
