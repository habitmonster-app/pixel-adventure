// 동영상 끝 화면: 그 언어 첫 화면(버튼 숨김) + "지금 다운로드" + "17개 언어"  → vid/<lang>/endcard.png
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
for(const lang of process.argv.slice(2)){const OUT='/home/user/i18n_work/vid/'+lang;fs.mkdirSync(OUT,{recursive:true});
 const CAP=lang==='en'?JSON.parse(fs.readFileSync('/home/user/i18n_work/store_en.json')):lang==='ko'?JSON.parse(fs.readFileSync('/home/user/i18n_work/store_ko.json')):JSON.parse(fs.readFileSync(`/home/user/i18n_work/out/${lang}/c00.json`));
 const SANS={ja:"'Noto Sans CJK JP'",'zh-TW':"'Noto Sans CJK TC'",'zh-HK':"'Noto Sans CJK HK'",ko:"'Noto Sans CJK KR'",th:"'Noto Sans Thai'"}[lang]||"'Noto Sans'";
 const ctx=await b.newContext({viewport:{width:960,height:540},deviceScaleFactor:2});const p=await ctx.newPage();
 await p.addInitScript(()=>{window.Capacitor={isNativePlatform:()=>true,Plugins:{}};});
 await p.goto('http://localhost:8765/index.html?lang='+lang);await p.waitForTimeout(3500);
 await p.addStyleTag({content:'#ttx .tt-bt,#ttx .tt-lang,#ttx .tt-tip{visibility:hidden!important}'});
 await p.evaluate(([a,c,F])=>{const d=document.createElement('div');d.setAttribute('data-noi18n','1');d.style.cssText='position:fixed;left:0;right:0;bottom:46px;z-index:99999;text-align:center;pointer-events:none';
  const h=`<div style="display:inline-block;padding:10px 38px;border-radius:12px;background:linear-gradient(180deg,#ffe08a,#d9a43c);color:#2a1406;font:800 30px ${F},sans-serif;box-shadow:0 0 24px rgba(255,180,80,.6)">${a}</div><div style="margin-top:10px;font:700 17px ${F},sans-serif;color:#f0d9b0;text-shadow:0 2px 4px #000">🌐 ${c}</div>`;
  if(window.rawHTML)rawHTML(d,h);else d.innerHTML=h;document.body.appendChild(d);},[CAP.V_end,CAP.V_lang,SANS]);
 await p.waitForTimeout(500);await p.screenshot({path:OUT+'/endcard.png'});await ctx.close();console.log('end',lang);}
await b.close();})();
