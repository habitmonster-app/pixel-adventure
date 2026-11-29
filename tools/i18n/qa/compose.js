// 스토어 스크린샷 만들기: node compose.js <lang> <play|ios|ipad>
// raw/<lang>/<kind>_<장면>*.png 중 가장 화려한 장면을 골라, 위에 그 언어 문구를 얹어 store_out/<lang>/<kind>/ 에 저장
const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
const lang=process.argv[2],kind=process.argv[3]||'play';
const SZ={play:[1920,1080],ios:[2796,1290],ipad:[2732,2048]};
const RAW='/home/user/i18n_work/raw/'+lang,OUT=`/home/user/i18n_work/store_out/${lang}/${kind}`;fs.mkdirSync(OUT,{recursive:true});
const CAP=(()=>{if(lang==='en'){const s=JSON.parse(fs.readFileSync('/home/user/i18n_work/store_en.json'));return s;}
 if(lang==='ko')return JSON.parse(fs.readFileSync('/home/user/i18n_work/store_ko.json'));
 return JSON.parse(fs.readFileSync(`/home/user/i18n_work/out/${lang}/c00.json`));})();
const FONT={ja:"'Noto Serif CJK JP'",'zh-TW':"'Noto Serif CJK TC'",'zh-CN':"'Noto Serif CJK SC'",ko:"'Noto Serif CJK KR'",th:"'Noto Serif Thai'"}[lang]||"'Noto Serif'";
const SANS={ja:"'Noto Sans CJK JP'",'zh-TW':"'Noto Sans CJK TC'",'zh-CN':"'Noto Sans CJK SC'",ko:"'Noto Sans CJK KR'",th:"'Noto Sans Thai'"}[lang]||"'Noto Sans'";
const SC=[['1mage','fx'],['2glow','fx'],['3boss','boss'],['4town','none'],['5sel','none'],['6auto','fx'],['7frost','fx'],['8skill','none']];
function pick(pref,mode){const fsx=fs.readdirSync(RAW).filter(f=>f.startsWith(kind+'_'+pref)&&f.endsWith('.png')&&!f.includes('enh'));if(!fsx.length)return null;if(fsx.length<2||mode==='none')return fsx.sort()[0];
 const out=execSync(`python3 -I -c "
from PIL import Image
import sys
mode=sys.argv[1]
for f in sys.argv[3:]:
  im=Image.open(sys.argv[2]+'/'+f).convert('RGB').resize((320,180));px=im.load();n=0
  for y in range(18,150):
    for x in range(40,250):
      r,g,b=px[x,y]
      if mode=='boss':n+= (r>140 and g<70 and b<90) or (r>220 and g>200 and b>150)
      else:n+= (r>220 and g>150 and b<120) or (r>200 and b>200 and g<150) or (r>230 and g>230 and b>230)
  print(f,n)
" ${mode} ${RAW} ${fsx.join(' ')}`).toString().trim().split('\n').map(l=>l.split(' ')).sort((a,b)=>b[1]-a[1]);return out[0][0];}
(async()=>{const b=await chromium.launch();const [w,h]=SZ[kind];const p=await b.newPage({viewport:{width:w,height:h}});
 for(let i=0;i<SC.length;i++){const [pref,mode]=SC[i];const f=pick(pref,mode);if(!f){console.log('miss',lang,kind,pref);continue;}
  const img='data:image/png;base64,'+fs.readFileSync(RAW+'/'+f).toString('base64');
  const t1=CAP['C'+(i+1)+'a'],t2=CAP['C'+(i+1)+'b'];
  const cap=Math.round(h*(kind==='ipad'?.17:.2));const iw=Math.min(Math.round((h-cap-h*.05)*w/h),Math.round(w*.94));
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
  await p.setContent(`<html><head><style>
  body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:radial-gradient(ellipse at 50% 120%,#7a1426 0%,#2a0712 45%,#0d0310 100%)}
  .t{position:absolute;top:0;left:${w*.03}px;right:${w*.03}px;height:${cap}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${h*.006}px;text-align:center}
  h1{margin:0;font-family:${FONT},serif;font-weight:700;font-size:${cap*.36}px;line-height:1.1;color:#fff1c8;text-shadow:0 ${cap*.03}px 0 #4a1408,0 0 ${cap*.15}px rgba(255,120,60,.45);white-space:nowrap}
  p{margin:0;font-family:${SANS},sans-serif;font-weight:700;font-size:${cap*.17}px;color:#f0b9a0;white-space:nowrap}
  img{position:absolute;left:${(w-iw)/2}px;top:${cap}px;width:${iw}px;border-radius:${h*.025}px;border:${Math.max(3,h*.004)}px solid #e9b765;box-shadow:0 0 ${h*.04}px rgba(255,90,60,.5)}
  </style></head><body><div class="t"><h1>${esc(t1)}</h1><p>${esc(t2)}</p></div><img src="${img}"></body></html>`);
  // 문구가 너무 길면 글자 줄이기
  await p.evaluate(()=>{for(const el of document.querySelectorAll('h1,p')){let f=parseFloat(getComputedStyle(el).fontSize);const max=el.parentElement.clientWidth;while(el.scrollWidth>max&&f>8){f-=1;el.style.fontSize=f+'px';}}});
  await p.waitForTimeout(300);
  await p.screenshot({path:`${OUT}/${kind}_${lang}_${i+1}.png`});}
 await b.close();console.log('done',lang,kind);})();
