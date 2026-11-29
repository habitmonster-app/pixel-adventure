// 게임을 영어로 열어 사전(window.I18N_EN) 전체를 저장
const {chromium}=require('playwright');
const OUT=__dirname;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/index.html?lang=en');await p.waitForTimeout(5000);
const d=await p.evaluate(()=>JSON.stringify({D:window.I18N_EN,T:window.I18N_EN_T}));
require('fs').writeFileSync(OUT+'/runtime_en.json',d);
await p.screenshot({path:OUT+'/s0.png'});
console.log(Object.keys(JSON.parse(d).D).length);await b.close();})();
