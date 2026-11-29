// 언어별 화면 점검: node qa.js <lang> <land|port> [outdir]
// 화면 여러 개를 열어 스크린샷 + 글자가 자기 칸 밖으로 튀어나간 곳 찾기 + 번역 안 된 한국어 찾기
const {chromium}=require('playwright');const fs=require('fs');
const L=require('/mnt/project-files/pixel-adventure/classic/v55/tests/lib.js');
const lang=process.argv[2]||'de',ori=process.argv[3]||'land',OUT=(process.argv[4]||'/home/user/i18n_work/qa')+'/'+lang+'_'+ori;
fs.mkdirSync(OUT,{recursive:true});
const VP=ori==='land'?{width:844,height:390}:{width:390,height:844};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:VP,deviceScaleFactor:1,hasTouch:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.Capacitor={isNativePlatform:()=>true,Plugins:{}};});
await p.goto('http://localhost:8765/index.html?lang='+lang);await p.waitForTimeout(2500);
const W=ms=>p.waitForTimeout(ms);
const report=[];
const check=async(name)=>{await W(500);await p.screenshot({path:`${OUT}/${name}.png`});
 const r=await p.evaluate(()=>{const out=[],ko=[];const VW=innerWidth,VH=innerHeight;
  const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=tw.nextNode())){const t=n.data.trim();if(!t)continue;const el=n.parentElement;if(!el||!el.offsetParent&&getComputedStyle(el).position!=='fixed')continue;
   const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0)continue;
   if(/[가-힣]/.test(t)&&!el.closest('[data-noi18n]'))ko.push(t.slice(0,80));
   const rg=document.createRange();rg.selectNodeContents(n);const tr=rg.getBoundingClientRect();if(tr.width<1)continue;
   if(tr.right<0||tr.bottom<0||tr.left>VW||tr.top>VH)continue;
   // 글자가 들어 있는 칸(가장 가까운, 크기가 정해진 조상)
   let box=el;while(box&&getComputedStyle(box).display==='inline')box=box.parentElement;
   const br=box.getBoundingClientRect();
   const over=Math.max(tr.right-br.right,br.left-tr.left,tr.bottom-br.bottom,br.top-tr.top);
   let clip=null;for(let a=box;a&&a!==document.body;a=a.parentElement){const c=getComputedStyle(a);if(c.overflow!=='visible'||c.overflowX!=='visible'){const ar=a.getBoundingClientRect();const o2=Math.max(tr.right-ar.right,ar.left-tr.left,tr.bottom-ar.bottom-2,ar.top-tr.top-2);if(o2>3&&a.scrollHeight<=a.clientHeight+2&&a.scrollWidth<=a.clientWidth+2){clip=o2;}break;}}
   const off=Math.max(tr.right-VW,-tr.left);
   if(over>200&&/^(n|g)$/.test(String(box.className)))continue;
   if(over>4||clip||off>2)out.push({t:t.slice(0,60),over:Math.round(over),clip:clip&&Math.round(clip),off:Math.round(off),cls:(box.id?'#'+box.id:'')+'.'+String(box.className).slice(0,30)+' '+Math.round(br.width)+'x'+Math.round(br.height),path:(()=>{let a=box,o=[];for(let i=0;i<5&&a&&a!==document.body;i++){o.push(a.tagName.toLowerCase()+(a.id?'#'+a.id:'')+(a.className&&typeof a.className==='string'?'.'+a.className.trim().split(/\s+/).join('.'):''));a=a.parentElement;}return o.join(' < ');})()});}
  return {out,ko:[...new Set(ko)].slice(0,30)};});
 report.push({name,...r});};
const ev=(f,...a)=>p.evaluate(f,...a).catch(e=>errs.push('EV '+e.message));
const clr=async()=>{for(let i=0;i<60;i++){if(!await p.evaluate(()=>typeof talk!=='undefined'&&!!talk))break;await p.evaluate(()=>nextLine());await W(80);}};
const esc=async()=>{await p.keyboard.press('Escape');await W(300);await ev(()=>{document.querySelectorAll('#langPick').forEach(x=>x.remove());});};
await check('01_title');
await ev(()=>window.openLangPicker());await check('02_langpicker');await esc();
// 이야기
await ev(()=>{const b=document.querySelector('#ttx [data-p]')||document.querySelector('#ttx .tt-go');if(b)b.click();});await W(1500);await check('03_story');
await ev(()=>{const s=document.querySelector('.tt-skip');if(s)s.click();});await W(800);await check('04_after_story');
// 캐릭터 선택 + 저장 넣기 (9장 끝, Lv45 전사)
const gear=`c.tut101={off:1,d:{}};c.gold=48210;c.scroll=24;`;
await ev(([s,g])=>{const cc=eval(s+';'+g+';c');DB.slots=[cc,newChar('rogue',{hs:5,hc:4,sk:2,bd:1},'Gale'),null];DB.slots[1].lv=38;DB.cur=0;saveDB();openSelect();},[L.save9.replace("'대열'","'Arthen'"),gear]);await W(1200);
await check('05_select');
await p.click('#go').catch(e=>errs.push('go '+e.message));await W(3000);await clr();
await check('06_hud');
const panels=[['07_menu',()=>{const b=document.getElementById('mHelp')||null;openPan&&openPan('pMenu');}],['08_inv',()=>openInv()],['09_enh',()=>{P.enh=P.enh||{};openEnh();}],['10_stat',()=>openStat()],['11_skill',()=>openSkill()],['12_quest',()=>openQuest()],['13_craft',()=>openCraft()],['14_shop',()=>openShop()],['15_dia',()=>openDia107()],['16_mail',()=>openMail5()],['17_dex',()=>openDex104()],['18_att',()=>openAtt125()],['19_map',()=>document.getElementById('mMap').click()],['20_board',()=>openBoard()],['21_store',()=>openStore()]];
for(const [n,f] of panels){await ev(f);await W(700);await check(n);await esc();await ev(()=>{try{closeAll()}catch(e){}});}
// 대화(말풍선)
await ev(()=>{try{const n=(typeof SP5!=='undefined'?SP5:[]).find(n=>n.talk||n.si);if(n){hero.x=n.x+30;hero.y=n.y;}}catch(e){}});
await p.keyboard.press('Space').catch(()=>{});await W(800);await check('22_talk');
const miss=await p.evaluate(()=>window.I18N_MISS?[...window.I18N_MISS].map(x=>[x[0],x[1]]):[]).catch(()=>[]);
fs.writeFileSync(OUT+'/report.json',JSON.stringify({lang,ori,errs,miss,report},null,1));
const nOver=report.reduce((a,r)=>a+r.out.length,0),nKo=report.reduce((a,r)=>a+r.ko.length,0);
console.log(lang,ori,'miss',miss.length,'overflow',nOver,'korean',nKo,'errs',errs.length,errs.slice(0,3).join(' | '));
await b.close();})();
