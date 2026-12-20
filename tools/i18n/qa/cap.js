// 스토어 스크린샷용 장면 찍기: node cap.js <lang> <play|ios|ipad> [scenes(쉼표)]
// 결과: raw/<lang>/<kind>_<장면><번호>.png  (장면마다 여러 장 → compose에서 가장 화려한 것 고름)
const {chromium}=require('playwright');const fs=require('fs');
const L=require('/mnt/project-files/pixel-adventure/classic/v55/tests/lib.js');
const lang=process.argv[2]||'en',kind=process.argv[3]||'play',ONLY=(process.argv[4]||'').split(',').filter(Boolean);
const VP={play:[{width:960,height:540},2],ios:[{width:932,height:430},3],ipad:[{width:1366,height:1024},2]};
const OUT='/home/user/i18n_work/raw/'+lang;fs.mkdirSync(OUT,{recursive:true});
const today=(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
const NAMES={ko:['아르텐','바람','별빛'],ja:['アルテン','ゲイル','スター'],'zh-TW':['亞爾坦','疾風','星光'],'zh-CN':['亚尔坦','疾风','星光'],ru:['Артен','Гейл','Звезда'],th:['อาร์เทน','เกล','สตาร์'],default:['Arthen','Gale','Starlight']};
async function run(scene,cls,fn,extra){if(ONLY.length&&!ONLY.includes(scene))return;
 const b=await chromium.launch();const ctx=await b.newContext({viewport:VP[kind][0],deviceScaleFactor:VP[kind][1]});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{window.Capacitor={isNativePlatform:()=>true,Plugins:{}};try{localStorage.setItem('pxclassic2_opt',JSON.stringify({chatFold:1}))}catch(e){}});
 await p.goto('http://localhost:8765/index.html?lang='+lang);await p.waitForTimeout(1500);
 const W=ms=>p.waitForTimeout(ms);
 const shot=async n=>{await p.screenshot({path:`${OUT}/${kind}_${n}.png`});};
 const clr=async()=>{for(let i=0;i<60;i++){if(!await p.evaluate(()=>!!talk))break;await p.evaluate(()=>nextLine());await W(80);}};
 const pop=async()=>{await p.evaluate(()=>{for(const el of document.querySelectorAll('.pop5 button,.bt5 button')){}});};
 const nm=NAMES[lang]||NAMES.default;
 const gear=`c.eq=Object.assign({},c.eq,${cls==='warrior'?"{armor:'torso_armour_plate',cape:'capeR',shield:'shield_crusader',weapon:'w_glowsword',head:'hat_helmet_maximus',arm:'arms_armour',shoulder:'shoulders_pauldrons',legs:'legs_armour',feet:'feet_armour'}":cls==='mage'?"{weapon:'k9_staff'}":"{weapon:'k9_dagger'}"});for(const k in c.eq)c.bag[c.eq[k]]=1;c.gold=48210;c.scroll=24;c.tut101={off:1,d:{}};c.att125={n:3,last:'${today}'};
 for(const k of ['k9_sword','k9_armor','k9_neck','k10_ring','g_torso','g_helm','g_legs','k9_dagger','k9_bow','k9_staff'])c.bag[k]=1;`+(extra||'');
 await p.evaluate(([s,g,nm,cls])=>{const cc=eval(s+';'+g+';c');DB.slots=[cc,newChar(cls==='rogue'?'mage':'rogue',{hs:5,hc:4,sk:2,bd:1},nm[1]),newChar(cls==='mage'?'warrior':'mage',{hs:7,hc:6,sk:1,bd:1},nm[2])];DB.slots[1].lv=38;DB.slots[2].lv=41;DB.cur=0;saveDB();},
  [L.save9.replace("'대열'",JSON.stringify(nm[0])).replace("newChar('warrior'","newChar('"+cls+"'"),gear,nm,cls]);
 await p.evaluate(()=>{const b=document.querySelector('#ttx [data-s]')||document.querySelector('#ttx .tt-go');if(b)b.click();});await W(900);
 await p.evaluate(()=>{const s=document.querySelector('.tt-skip');if(s)s.click();});await W(900);
 await p.evaluate(()=>openSelect());await W(1500);
 const ctxo={p,W,shot,clr,errs,
  enter:async()=>{await p.click('#go');await W(3000);await clr();
   await p.evaluate(()=>{for(const b of SKT[P.cls])for(const x of b.s)P.sk[x.id]=x.max;for(let i=0;i<P.qs.length;i++)P.qs[i]=null;for(const b of SKT[P.cls])for(const x of b.s)if(x.t!=='pas'&&!P.qs.includes(x.id)){const e=P.qs.indexOf(null);if(e>=0)P.qs[e]=x.id;}P.hp=stats().hp;buildHero();refreshSide();try{drawQ()}catch(e){}});
   await p.evaluate(()=>{setInterval(()=>{try{if(P){P.hp=stats().hp;P.mp=stats().mp;}}catch(e){}},150);});},
  near:async()=>{await p.evaluate(()=>{let best=null,bn=-1;for(const m of mobs){if(m.st==='dead')continue;let n=0;for(const o of mobs)if(o.st!=='dead'&&Math.hypot(o.x-m.x,o.y-m.y)<220)n++;if(n>bn){bn=n;best=m;}}if(best){hero.x=best.x-90;hero.y=best.y+10;}});await W(1500);},
  tp:async id=>{await p.evaluate(id=>{const A=R5(id);const e=A.entry||A.west;const ex=Array.isArray(e)?e[0]:e.x,ey=Array.isArray(e)?e[1]:e.y;hero.x=(ex+6)*32;hero.y=ey*32;},id);await W(3000);await clr();}};
 try{await fn(ctxo);}catch(e){console.log('scene fail',scene,e.message);}
 if(errs.length)console.log(scene,'errs',errs.slice(0,2));await b.close();}
(async()=>{
// 1 마법사 마법
await run('1mage','mage',async c=>{await c.enter();await c.tp('D102');await c.near();await c.p.evaluate(()=>{setZoom(1);setHunt(true);});for(let k=0;k<14;k++){await c.W(900);await c.clr();await c.shot('1mage'+k);}});
// 2 강화해서 빛나는 무기 (+10, 확대)
await run('2glow','warrior',async c=>{await c.enter();await c.p.evaluate(()=>{P.enh=P.enh||{};for(const s in P.eq)if(P.eq[s])P.enh[P.eq[s]]=10;buildHero();refreshSide();});await c.tp('D92');await c.near();
 await c.p.evaluate(()=>{setZoom(0);});await c.p.evaluate(()=>setHunt(true));for(let k=0;k<6;k++){await c.W(1200);await c.clr();await c.shot('2glow'+k);}
 await c.p.evaluate(()=>setHunt(false));await c.p.evaluate(()=>{openEnh();});await c.W(1200);await c.shot('2glowenh');});
// 3 보스
await run('3boss','warrior',async c=>{await c.enter();await c.p.evaluate(()=>{P.enh=P.enh||{};P.enh[P.eq.weapon]=9;buildHero();const f=f10();Object.assign(f,{s1:1,s2:1,s3:1,seal:1,boss:1,post:1,ack:1,rw1:1});P.ch10=1;P.s1={lv:P.lv,cls:P.cls};save();});
 await c.tp('D103');await c.p.evaluate(()=>{try{fix10N()}catch(e){}const n=SP5.find(n=>n.si==='mem10');if(n){hero.x=n.x+40;hero.y=n.y+10;}});await c.W(1500);
 await c.p.evaluate(()=>{memory10();setInterval(()=>{const e=document.getElementById('e10c');if(e)e.style.display='none';},100);});await c.W(1200);await c.clr();await c.W(2500);await c.clr();await c.p.evaluate(()=>setHunt(true));
 for(let i=0;i<6;i++){await c.W(700);await c.clr();await c.p.evaluate(()=>{if(BS10.e&&BS10.e.hp<BS10.e.m.hp*.6)BS10.e.hp=BS10.e.m.hp*.75;});await c.shot('3boss'+i);}});
// 4 마을
await run('4town','warrior',async c=>{await c.enter();await c.p.evaluate(()=>{setZoom(1);});await c.W(1500);for(let k=0;k<3;k++){await c.shot('4town'+k);await c.p.evaluate(k=>{hero.x+=k%2?-120:160;},k);await c.W(1600);await c.clr();}},'c.x=784;c.y=616;');
// 5 캐릭터 만들기/선택
await run('5sel','warrior',async c=>{await c.shot('5sel0');});
// 6 자동 사냥 (도적)
await run('6auto','rogue',async c=>{await c.enter();await c.tp('D83');await c.near();await c.p.evaluate(()=>{setZoom(2);setHunt(true);});for(let k=0;k<6;k++){await c.W(1300);await c.clr();await c.shot('6auto'+k);}});
// 7 얼어붙은 북쪽 (시즌 2)
await run('7frost','mage',async c=>{await c.enter();await c.p.evaluate(()=>{P.lv=55;});await c.tp('D131');await c.near();await c.p.evaluate(()=>{setZoom(2);setHunt(true);});for(let k=0;k<6;k++){await c.W(1300);await c.clr();await c.shot('7frost'+k);}});
// 8 스킬 트리
await run('8skill','mage',async c=>{await c.enter();await c.p.evaluate(()=>openSkill());await c.W(1200);await c.shot('8skill0');});
})();
