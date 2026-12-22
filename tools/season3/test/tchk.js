// 16~20장 점검: 장마다 야영지 게시판, 서브 퀘스트 대상(몬스터·채집 자리)이 실제로 나오는지, 장 사이 길이 열려 있는지 (node tchk.js)
const fs=require('fs');const OUT=process.env.OUT||'shots/chk';fs.mkdirSync(OUT,{recursive:true});
const SQ=[['D161','kill','s3mosq'],['D161','mat','s3leaf'],['D171','kill','s3wolf'],['D171','mat','s3iron'],['D181','kill','s3crab'],['D181','mat','s3cry'],['D191','kill','s3eye'],['D191','kill','s3sol'],['D201','kill','s3knight'],['D201','kill','s3sham']];
require('./h.js')(async(pg,errs)=>{
 const hide=()=>pg.evaluate(()=>{try{closeAll();}catch(e){}const t=document.getElementById('toast');if(t)t.style.display='none';});
 for(const id of ['D161','D171','D181','D191','D201']){
  await pg.evaluate((id)=>{try{closeAll();closeFac();}catch(e){}const n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===id);linkGo5({rid:id,land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:'야영지'});},id);
  await pg.waitForTimeout(4500);await hide();
  const cur=await pg.evaluate(()=>RGN.cur);
  const links=await pg.evaluate(()=>LINK5.filter(l=>l.m3&&l.a===RGN.cur).map(l=>l.n+':'+(l.cond()?'열림':'잠김')).join(', '));
  const nodes=await pg.evaluate(()=>['cam3','ret3','bn3','sq3'].map(k=>k+'='+(NODES.some(n=>n.g3&&n.k===k)?1:0)).join(' '));
  console.log('== '+id+' 도착 '+cur+' | 길 '+links+' | 야영지 '+nodes);
  await pg.evaluate(()=>{const n=SP5.find(n=>n.g3&&n.k==='sq3'&&n.r3===RGN.cur);hero.x=n.x+40;hero.y=n.y+20;hero.d=1;mobs.length=0;});await pg.waitForTimeout(700);await hide();
  await pg.screenshot({path:OUT+'/'+id+'_1_야영지.png'});
  await pg.evaluate(()=>board3());await pg.waitForTimeout(500);await pg.screenshot({path:OUT+'/'+id+'_2_게시판.png'});await pg.evaluate(()=>closeFac());
  for(const [rid,kind,tg] of SQ.filter(q=>q[0]===id)){
   const r=await pg.evaluate(async([kind,tg])=>{const r=SS3T.R3x(RGN.cur);hero.inv=99;
    if(kind==='kill'){const z=r.zones.find(z=>z[4].includes(tg));if(!z)return 'ZONE 없음';let best=null;
     for(let x=z[0]+2;x<=z[2]-1&&!best;x+=2)for(let y=z[1]+1;y<=z[3]-1;y+=2){const px=x*TS+TS/2,py=y*TS+TS/2;if(!blocked(hero,px,py)&&mobListAt(px,py)){best=[px,py];break;}}
     if(!best)return '설 자리 없음';hero.x=best[0];hero.y=best[1];return 'zone '+z.slice(0,4);}
    const n=NODES.filter(n=>n.k===tg||n.t===tg||n.m===tg);const all=(r.nodes||[]).filter(n=>n[0]===tg);if(!all.length)return 'NODE 없음';hero.x=all[0][1]*TS+TS/2-30;hero.y=(all[0][2]+1)*TS+20;return 'node '+all.length+'곳';},[kind,tg]);
   await pg.waitForTimeout(kind==='kill'?9000:1500);await hide();
   const c=await pg.evaluate(([kind,tg])=>kind==='kill'?mobs.filter(m=>m.m&&m.m.id===tg&&m.st!=='dead').length+'마리 (둘레 전체 '+mobs.length+')':'가방 '+(P.mat[tg]|0),[kind,tg]);
   console.log('  '+tg+' '+r+' → '+c);await pg.screenshot({path:OUT+'/'+id+'_3_'+tg+'.png'});}
 }
},{save:fs.readFileSync('save_s3done.json','utf8')});
