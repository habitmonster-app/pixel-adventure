// 공격 효과 영상: node tfv.js → /tmp/fxv/*.webm (효과 8가지를 차례로)
const fs=require('fs');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:900,height:420},locale:'ko-KR',recordVideo:{dir:'/tmp/fxv',size:{width:900,height:420}}});
 const pg=await ctx.newPage();await pg.route(/bongin-arena\.kimdeyer001\.workers\.dev|habitmonster-app\.github\.io/,r=>r.abort());await pg.addInitScript(s=>{localStorage.setItem('pxclassic2',s);},fs.readFileSync('save_s3done.json','utf8'));
 await pg.goto('http://localhost:8765/index.html');await pg.waitForTimeout(2500);
 await pg.evaluate(()=>{SEL.slot=0;startGame();});await pg.waitForTimeout(800);await pg.evaluate(()=>{document.querySelector('#tut101 .off')?.click();});await pg.waitForTimeout(4000);
 const clean=()=>pg.evaluate(()=>{try{closeAll();}catch(e){}document.querySelectorAll('.pan.on,.panel.on').forEach(p=>p.classList.remove('on'));});
 await clean();await pg.waitForTimeout(1500);await clean();
 const t0=Date.now();const marks=[];
 const L=[['독 웅덩이','pool','s3krag'],['독침','spit','s3krag'],['뿌리 가시','roots','s3mic'],['포자 구름','spore','s3mic'],['독 폭발','nova','s3mic'],['검은 수정 충격파','nova','s3varg'],['정화 화로 빛','brazier','s3krag'],['뿌리 보호막','shield','morga']];
 for(const [nm,K,ID] of L){
  await pg.evaluate(([nm,K,ID])=>{try{closeAll();}catch(e){}mobs.length=0;s3fx.sh(null);P.hp=P.mhp||P.hp;const m=MOB[ID],x=hero.x+130,y=hero.y;const e=ent({k:m.spr,m,x,y,hp:m.hp,hx:x,hy:y,wt:99,cd:99});mobs.push(e);window.TB=e;hero.inv=99;
   let d=document.getElementById('fxcap');if(!d){d=document.createElement('div');d.id='fxcap';d.style.cssText='position:fixed;left:50%;top:52px;transform:translateX(-50%);z-index:99999;background:rgba(0,0,0,.72);color:#ffe9a8;font:700 20px sans-serif;padding:6px 16px;border-radius:10px;border:1px solid #c9a24a';document.body.appendChild(d);}d.textContent=nm;},[nm,K,ID]);
  marks.push([nm,(Date.now()-t0)/1000]);await pg.waitForTimeout(500);
  for(let rep=0;rep<2;rep++){await pg.evaluate((K)=>{
    if(K==='pool')for(let i=0;i<3;i++)setTimeout(()=>s3fx.tg({k:'c',x:hero.x+(i-1)*70,y:hero.y+40+(i%2)*20,r:54,T:1.0,dmg:10,psn:1,c:'150,230,110',fx:'pool'}),i*400);
    else if(K==='brazier')s3fx.fx3('brazier',hero.x+60,hero.y+20,{T:1300,s:.75});
    else if(K==='shield'){s3fx.sh(TB);setTimeout(()=>s3fx.sh(null),1900);}
    else s3fx.atk(K,TB,100);},K);
   for(let i=0;i<(K==='nova'?12:K==='brazier'?6:10);i++){await pg.waitForTimeout(250);await clean();}}
 }
 console.log(JSON.stringify(marks),(Date.now()-t0)/1000);await ctx.close();await b.close();})();
