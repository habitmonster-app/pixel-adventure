// node trprobe.js <lang> <json list of korean>  → 각 문장이 어떻게 번역되는지
const {chromium}=require('playwright');const fs=require('fs');
const lang=process.argv[2],list=JSON.parse(fs.readFileSync(process.argv[3]));
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('http://localhost:8765/index.html?lang='+lang);await p.waitForTimeout(2000);
const r=await p.evaluate(l=>l.map(s=>[s,window.trEN(s)]),list);
for(const [a,c] of r)console.log(a,' => ',c);await b.close();})();
