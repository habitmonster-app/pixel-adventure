// 구글 플레이 그래픽 이미지 1024x500: 그 언어 첫 화면(게임 이름이 그 언어로)에서 버튼을 숨기고 찍기
// node feature.js <lang> [lang...]
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();
for(const lang of process.argv.slice(2)){const OUT=`/home/user/i18n_work/store_out/${lang}`;fs.mkdirSync(OUT,{recursive:true});
 const ctx=await b.newContext({viewport:{width:1024,height:500},deviceScaleFactor:2});const p=await ctx.newPage();
 await p.addInitScript(()=>{window.Capacitor={isNativePlatform:()=>true,Plugins:{}};});
 await p.goto('http://localhost:8765/index.html?lang='+lang);await p.waitForTimeout(3500);
 await p.addStyleTag({content:'#ttx .tt-bt,#ttx .tt-lang,#ttx .tt-tip{visibility:hidden!important}'});await p.waitForTimeout(600);
 await p.screenshot({path:OUT+'/_fg2x.png'});await ctx.close();
 require('child_process').execSync(`python3 -I -c "
from PIL import Image
Image.open('${OUT}/_fg2x.png').convert('RGB').resize((1024,500),Image.LANCZOS).save('${OUT}/feature-graphic-1024x500_${lang}.png')"`);fs.unlinkSync(OUT+'/_fg2x.png');console.log('fg',lang);}
await b.close();})();
