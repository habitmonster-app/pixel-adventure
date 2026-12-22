// 페이지 안에서 도는 시즌 3 자동 플레이 (흐름 시험용: 체력은 계속 채우고, 보스 체력 깎기는 기록에 남김)
window.DRVLOG=[];window.DRV={Fk:()=>{const q=qCur();if(!q||!q.goal||!q.goal.g3)return '';return q.id+':'+P.q.st+':'+(q.goal.g3.find(k=>!window.SS3T.f3flag(k))||'');},god:1,walk:1,t0:0,last:'',stuck:0,done:0};
(function(){const lg=s=>{DRVLOG.push(s);};const D=window.DRV,T=window.SS3T;{const _hd=heroDamage;heroDamage=function(d){D.hits=(D.hits||0)+1;D.maxHit=Math.max(D.maxHit||0,d|0);if(!D.god)return _hd(d);};}
// 걸어서 갈 수 있는지: 칸 단위 길 찾기 (a→b 칸 수, 없으면 -1)
const ok3=(x,y)=>!blocked(hero,x*TS+TS/2,y*TS+TS/2);
const near3t=(x,y)=>{for(let d=0;d<5;d++)for(let a=-d;a<=d;a++)for(let b=-d;b<=d;b++)if(ok3(x+a,y+b))return [x+a,y+b];return null;};
function path3(a,b){const r=T.R3x(RGN.cur);if(!r)return -2;const s=near3t(a[0],a[1]),g=near3t(b[0],b[1]);if(!s||!g)return -1;
 const seen=new Map([[s[0]+','+s[1],0]]),Q=[s];let n=0;while(Q.length&&n++<60000){const [x,y]=Q.shift(),d=seen.get(x+','+y);if(x===g[0]&&y===g[1])return d;
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+u)+','+(y+v);if(seen.has(k)||x+u<r.x0||x+u>=r.x0+r.w||y+v<0||y+v>62||!ok3(x+u,y+v))continue;seen.set(k,d+1);Q.push([x+u,y+v]);}}return -1;}
const ht3=()=>[Math.floor(hero.x/TS),Math.floor(hero.y/TS)];
function reach3(){try{if(!window.DRVREACH)return '';const r=T.R3x(RGN.cur);if(!r||!r.camp)return '';const h=ht3();const d=path3([r.camp[0],r.camp[1]+2],h);let w='';
 if(D.pp&&D.pp.r===RGN.cur){const l=path3(D.pp.t,h);w=' 걸음 '+l+'칸';}else w=' 걸음 지역이동';D.pp={r:RGN.cur,t:h};
 return (d>=0?' 길OK':' !!길 없음('+h+')')+w;}catch(e){return ' !!길확인 오류 '+e.message;}}
// 게임 안 순간이동 버튼 시험: 단계가 바뀔 때마다 한 번 눌러 보고, 내린 자리가 설 수 있는 곳인지·목표까지 길이 있는지·골드가 맞게 빠지는지 확인
function tpTest3(key){if(!window.DRVTP)return 0;const nw=performance.now();
 if(D.tp&&D.tp.key===key){if(D.tp.st!==1)return 0;if(nw-D.tp.t<1600||RGN.busy)return 1;D.tp.st=2;const o=D.tp,h=ht3(),tt=[Math.floor(o.tg.x/TS),Math.floor(o.tg.y/TS)];
  const same=T.R3x(RGN.cur)&&tt[0]>=T.R3x(RGN.cur).x0&&tt[0]<T.R3x(RGN.cur).x0+T.R3x(RGN.cur).w;const pl=same?path3(h,tt):-3;const cp=same&&T.R3x(RGN.cur).camp?path3([T.R3x(RGN.cur).camp[0],T.R3x(RGN.cur).camp[1]+2],h):0;
  const bad=[];if(blocked(hero,hero.x,hero.y))bad.push('벽 속');if(o.g-P.gold!==o.cost)bad.push('골드 '+(o.g-P.gold)+'≠'+o.cost);if(same&&pl<0)bad.push('목표까지 길 없음');if(same&&cp<0)bad.push('야영지에서 못 오는 곳');if(!same&&T.R3x(RGN.cur))bad.push('목표가 다른 지역');
  lg('  TP '+o.cost+'골드 '+o.from+'→'+h+' @'+RGN.cur+' 목표 '+(o.tg.n||'')+' 남은 '+(same?pl+'칸':'?')+(bad.length?' !!TP '+bad.join(', '):' TPOK')+(window.DRVSHOT&&D.tpShot!==RGN.cur+P.q.i?(D.tpShot=RGN.cur+P.q.i,' SHOT'):''));return 0;}
 D.tp={key,st:0};if(fac())return 0;const tg=questTarget(),i=tpInfo45();
 if(!i){lg('  TP 버튼 없음 '+(tg&&isFinite(tg.x)?'(목표까지 '+(dist(tg,hero)/TS|0)+'칸'+(dist(tg,hero)/TS<10?', 가까워서 정상)':')'+(S2.wave||(T.G3.bs&&T.G3.bs.on)?' 전투 중이라 정상':' !!TP 먼데 없음')):'(목표 없음)'));return 0;}
 P.gold=Math.max(P.gold,i.cost);D.tp.st=1;D.tp.t=nw;D.tp.from=ht3();D.tp.g=P.gold;D.tp.tg=i.t;D.tp.cost=i.cost;D.tpSum=(D.tpSum||0)+i.cost;tpGo45();return 1;}
// ===== 치트 없는 전투 시험 (DRVFIGHT): 무적·한 방 처치 없이 게임의 자동 사냥 + 물약 + 빨간 예고 피하기로 싸워 봐요 =====
const inTg=(e,x,y)=>{const dx=x-e.x,dy=y-e.y;if(e.k==='c')return Math.hypot(dx,dy/.7)<e.r+14;if(e.k==='f'){let g=Math.atan2(dy,dx)-e.a;g=Math.atan2(Math.sin(g),Math.cos(g));return Math.hypot(dx,dy)<e.r+14&&Math.abs(g)<e.arc/2+.25;}
 const c=Math.cos(e.a),s2=Math.sin(e.a),u=dx*c+dy*s2,v=Math.abs(-dx*s2+dy*c);return u>-20&&u<e.len+14&&v<e.w+14;};
const potN=()=>Object.keys(POT).filter(x=>POT[x].h&&P.pot&&P.pot[x]>0).reduce((a,x)=>a+P.pot[x],0);
function bot3(F){const mx=stats().hp;F.minHp=Math.min(F.minHp,P.hp/mx);
 if(hero.st==='dead'){joy.x=joy.y=0;if(!F.wasDead){F.wasDead=1;F.dead++;lg('  (쓰러짐 '+F.dead+'번째 · '+((performance.now()-F.t)/1000|0)+'초)'+(window.DRVSHOT&&F.dead===1?' SHOT':''));}
  const b=[...document.querySelectorAll('#dead86 button')].find(b=>b.dataset.a==='town');if(b)b.click();return 0;}
 if(F.wasDead){F.wasDead=0;F.back=performance.now();let buy=0;if(potN()<20&&POT.pot_s&&T.R3x(RGN.cur)){buy=Math.min(20-potN(),Math.floor(P.gold/POT.pot_s.p));P.gold-=buy*POT.pot_s.p;P.pot.pot_s=(P.pot.pot_s|0)+buy;}lg('  (다시 일어남 @'+RGN.cur+' '+ht3()+(buy?' · 야영지에서 빨간 물약 '+buy+'개 삼':'')+')');}
 if(P.hp<mx*.4&&potN()>0&&(!F.pT||performance.now()-F.pT>1200)){F.pT=performance.now();const n0=potN();drinkPot();if(potN()<n0)F.pot++;}
 if(PSN&&(P.pot.pot_cure|0)>0&&(!F.cT||performance.now()-F.cT>1500)){F.cT=performance.now();drinkEtc('pot_cure');F.cure++;}
 const dg=S2.tg.filter(e=>inTg(e,hero.x,hero.y));
 if(dg.length){let best=null;for(let r=50;r<=230&&!best;r+=45)for(let a=0;a<12;a++){const x=hero.x+Math.cos(a*Math.PI/6)*r,y=hero.y+Math.sin(a*Math.PI/6)*r;if(blocked(hero,x,y))continue;if(S2.tg.some(e=>inTg(e,x,y)))continue;best=[x-hero.x,y-hero.y];break;}
  if(best){const l=Math.hypot(best[0],best[1]);joy.x=best[0]/l;joy.y=best[1]/l;F.dodge++;}else{joy.x=joy.y=0;}}
 else{joy.x=joy.y=0;if(!hunt)setHunt(true);}
 return 1;}
const fNew=(k)=>({k,t:performance.now(),dead:0,pot:0,cure:0,dodge:0,minHp:1,lv:P.lv,pot0:potN()});
const fEnd=(F,what,ok)=>{joy.x=joy.y=0;setHunt(false);D.god=1;lg('  ['+what+'] '+(ok?'성공':'!!실전 실패(시간 넘김)')+' '+((performance.now()-F.t)/1000|0)+'초 · 쓰러짐 '+F.dead+' · 빨간 물약 '+F.pot+'개(남은 '+potN()+') · 해독제 '+F.cure+' · 최저 체력 '+Math.round(F.minHp*100)+'% · Lv'+F.lv+' 공격 '+stats().atk+' 방어 '+stats().def+' 체력 '+stats().hp);};
// 실전 시험용 캐릭터 준비: 보통 플레이어처럼 시즌 2 세트 + 배울 수 있는 스킬을 다 배우고, 장이 끝날 때마다 열리는 시즌 3 장비를 만들어 입고 물약을 채워요 (강화는 안 함)
function prep3(){if(!window.DRVFIGHT||!P)return;const give=L=>{for(const k of L){if(!GEAR[k])continue;const id=addGear81(k,'craft');if(id)equip(id);}};const st=()=>'Lv'+P.lv+' 공격 '+stats().atk+' 방어 '+stats().def+' 체력 '+stats().hp;
 const refill=()=>{P.pot=P.pot||{};P.pot.pot_sup=Math.max(P.pot.pot_sup|0,30);P.pot.pot_cure=Math.max(P.pot.pot_cure|0,10);};
 if(!D.prep){D.prep=1;const w={warrior:'s2_sword',rogue:'s2_dagger',mage:'s2_staff'}[P.cls];give([w,'s2_helm','s2_armor','s2_legs','s2_boots','s2_glove','s2_neck','s2_ring']);P.sk=P.sk||{};P.qs=P.qs||[null,null,null,null];
  let n=0,go=1;while(go&&n<600){go=0;for(const b of SKT[P.cls])for(const x of b.s){if(!canLearn(x)){P.sk[x.id]=(P.sk[x.id]||0)+1;if(x.t!=='pas'&&P.sk[x.id]===1){const e=P.qs.indexOf(null);if(e>=0&&!P.qs.includes(x.id))P.qs[e]=x.id;}go=1;n++;}}}
  refill();P.hp=stats().hp;try{buildHero();refreshSide();}catch(e){}lg('  [준비] 시즌 2 세트 + 스킬 '+n+'번 배움 → '+st()+' · 물약 30 · 해독제 10');}
 const w3={warrior:'s3_sword',rogue:'s3_dagger',mage:'s3_staff'}[P.cls];
 for(const [i,f,L] of [[2,'ch16',[]],[3,'ch17',[w3]],[4,'ch18',['s3_helm','s3_armor']],[5,'ch19',['s3_legs','s3_boots','s3_glove','s3_neck']]])if(P[f]&&D.prep<i){D.prep=i;give(L);refill();P.hp=stats().hp;try{buildHero();refreshSide();}catch(e){}lg('  [준비] '+f.slice(2)+'장 끝: '+(L.length?'새 장비 '+L.length+'개 · ':'')+'물약 채움 → '+st());}}
const NPCF={ria16:['k3ria0','무슨 일'],maren16:['k3maren','이야기하기'],harin17:['k3harin','이야기하기'],urban19:['k3urban','이야기하기'],kai20:['k3kai','이야기하기'],ria20:['k3ria','이야기하기'],lum20:['k3lum','이야기하기'],ner20:['k3ner','이야기하기']};
const fac=()=>$('facM').style.display==='flex';
const clickFac=txt=>{const bs=[...document.querySelectorAll('#fmB .fm-bt button')];const b=bs.find(b=>b.textContent.includes(txt));if(b){b.click();return 1;}lg('!! 버튼 없음 "'+txt+'" 있는 것: '+bs.map(b=>b.textContent).join(' | '));return 0;};
const tp=(x,y)=>{hero.x=tx5(x);hero.y=ty5(y);auto=null;};
const kill=m=>{hero.x=m.x+20;hero.y=m.y;hurt(m,m.hp+1);};
D.step=function(){try{
 if(!P||D.done)return;if(D.god){P.hp=stats().hp||9999;if(hero.st==='dead')lg('!! 죽음');}
 if(D.F&&D.F.k!==D.Fk()){fEnd(D.F,D.F.what,1);D.F=null;}
 if(talk){nextLine();return;}
 if(RGN.busy||gath)return;
 prep3();
 const q=qCur();if(!q||!(q.ch>=16)){if(fac()){lg('  메뉴: '+$('fmT').textContent);clickFac('계속 탐험');}if(!D.done){D.done=1;lg('== 맞은 횟수 '+D.hits+' 가장 큰 공격 '+D.maxHit+' 순간이동 골드 합 '+(D.tpSum||0));lg('== 퀘스트 끝 i='+P.q.i+' lv='+P.lv+' s3='+JSON.stringify(P.s3)+' ch20='+P.ch20);}return;}
 const key=q.id+':'+P.q.st+':'+q.goal.g3.filter(T.f3flag).length;if(key!==D.last){D.last=key;D.t0=performance.now();lg(key+' @'+RGN.cur+' lv'+P.lv+' exp'+P.exp+reach3()+(window.DRVSHOT?' SHOT':''));}
 if(D.F)D.t0=performance.now();
 if(performance.now()-D.t0>90000){lg('!! 멈춤 '+key+' cur='+RGN.cur+' hero='+(hero.x/TS).toFixed(1)+','+(hero.y/TS).toFixed(1)+' fac='+fac()+' wave='+!!S2.wave+' bs='+(T.G3.bs&&T.G3.bs.id)+' goal='+goalTxt(q,0));D.t0=performance.now();D.stuck++;if(D.stuck>2){D.done=1;}}
 if(tpTest3(key))return;
 if(P.q.st!=='go'){if(fac())closeFac();return;}
 const k=q.goal.g3.find(k=>!T.f3flag(k));if(!k)return;
 if(fac()){if(k==='talk20'){clickFac('왕실의 죄');return;}if(k==='mat20'&&clickFac('보급 받기'))return;const nf=NPCF[k];if(nf){if(!clickFac(nf[1]))closeFac();return;}closeFac();return;}
 const rs=NODES.find(n=>n.k==='rst');if(rs){hero.x=rs.x;hero.y=rs.y+10;if(!D.lpT||performance.now()-D.lpT>800){D.lpT=performance.now();lg('  봉인석 다시 켜기 '+rs.si);rs.on();}return;}
 const t=T.Q3T[k]&&T.Q3T[k]();if(!t){lg('!! 목표 없음 '+k);return;}
 if(RGN.cur!==t.rid){if(D.walk){if(!auto&&!S5.pend&&!T.G3.pend){lg('  걷기 qGo → '+t.rid);qGo();}
   if(!D.wk||D.wk.k!==k)D.wk={k,t:performance.now()};if(performance.now()-D.wk.t>75000){lg('!! 걸어서 못 감 '+RGN.cur+'→'+t.rid+' hero='+(hero.x/TS).toFixed(1)+','+(hero.y/TS).toFixed(1));D.wk=null;hero.x=tx5(t.x);hero.y=ty5(t.y);rgGo(t.rid,{now:1,start:1});}return;}
  hero.x=tx5(t.x);hero.y=ty5(t.y);rgGo(t.rid,{now:1,start:1});return;}
 if(k.startsWith('in'))return;
 if(NPCF[k]){const n=npcs.find(n=>n.k===NPCF[k][0]);if(!n){lg('!! NPC 없음 '+NPCF[k][0]);return;}hero.x=n.x;hero.y=n.y+28;startTalk(n);return;}
 if(k==='mat20'){const n=npcs.find(n=>n.k==='k3ria');if(n){hero.x=n.x;hero.y=n.y+28;startTalk(n);}return;}
 if(k==='core20'){P.gold=Math.max(P.gold,500);const r=T.plagueRec().find(r=>r[0]==='s3seal');if(!r){lg('!! 제작법 s3seal 없음');return;}craft(r[0],r[1],r[2]);return;}
 if(k==='psn16'){tp(t.x,t.y);if(!D.pT||performance.now()-D.pT>3000){D.pT=performance.now();lg('  독 기다림 fog='+T.inFog3(hero.x,hero.y)+' safe='+T.inSafe3(hero.x,hero.y)+' PSN='+!!PSN);}return;}
 if(k==='cure16'){if(PSN){P.pot.pot_cure=Math.max(1,P.pot.pot_cure|0);drinkEtc('pot_cure');}else tp(t.x,t.y);return;}
 if(T.GQ3[k]){const mat=T.GQ3[k][0];const ns=NODES.filter(n=>n.k===mat&&n.r5===RGN.cur&&!(n.cd>0));if(!ns.length){if(D.nn!==k){D.nn=k;lg('  (채집 자리 없음/쿨 '+k+')');}return;}
  const n=ns.sort((a,b)=>Math.hypot(a.x-hero.x,a.y-hero.y)-Math.hypot(b.x-hero.x,b.y-hero.y))[0];hero.x=n.x;hero.y=n.y+12;auto=null;startGather(n);return;}
 if(T.KQ3[k]&&window.DRVFIGHT&&!(D.Fx&&D.Fx[k])){const id=T.KQ3[k][0];if(!D.F){D.F=fNew(D.Fk());D.F.what='사냥 '+T.KQ3[k][3]+' '+T.KQ3[k][1]+'마리';D.god=0;tp(t.x,t.y);}
  if(performance.now()-D.F.t>200000){fEnd(D.F,D.F.what,0);D.F=null;D.Fx=D.Fx||{};D.Fx[k]=1;return;}
  if(bot3(D.F)&&D.F.back&&!mobs.some(m=>m.st!=='dead'&&dist(m,hero)<500)){D.F.back=0;tp(t.x,t.y);}return;}
 if(T.KQ3[k]){const id=T.KQ3[k][0];const m=mobs.find(m=>m.st!=='dead'&&m.m&&m.m.id===id&&!m.dec3);if(m)kill(m);else{const o=mobs.find(m=>m.st!=='dead'&&m.m&&!m.b3&&!m.dec3&&!m.npc&&T.ID3.includes(m.m.id));if(o)kill(o);else tp(t.x,t.y);if(D.nm!==k){D.nm=k;lg('  (그 몬스터가 안 보여 다른 몹을 잡아 다시 나오게 해요: '+k+')');}}return;}
 if(/^boss|^sup20/.test(k)&&window.DRVFIGHT&&!(D.Fx&&D.Fx[k])){const b=mobs.find(m=>m.st!=='dead'&&m.b3&&!m.sup);
  if(!D.F){D.F=fNew(D.Fk());D.F.what='보스 '+k;D.god=0;D.F.bhp=[];tp(t.x,t.y);}
  if(b&&!D.F.nm){D.F.nm=b.m.n;D.F.what='보스 '+b.m.n;D.F.h0=b.m.hp;}
  const el=performance.now()-D.F.t;if(b&&(!D.F.lt||el-D.F.lt>30000)){D.F.lt=el;lg('  ('+(el/1000|0)+'초 보스 체력 '+Math.round(b.hp/b.m.hp*100)+'% 내 체력 '+Math.round(P.hp/stats().hp*100)+'%'+(T.G3.mk?' 모르가 '+T.G3.mk.ph+'단계':'')+')'+(window.DRVSHOT&&!D.F.sh?(D.F.sh=1,' SHOT'):''));}
  if(el>420000||D.F.dead>=3){lg('  보스 남은 체력 '+(b?Math.round(b.hp/b.m.hp*100)+'%':'?'));fEnd(D.F,D.F.what,0);D.F=null;D.Fx=D.Fx||{};D.Fx[k]=1;return;}
  const rs2=NODES.find(n=>n.k==='rst');if(rs2&&hero.st!=='dead'){hero.x=rs2.x;hero.y=rs2.y+10;rs2.on();return;}
  if(bot3(D.F)&&(!b||dist(b,hero)>700)&&(!D.F.tpT||performance.now()-D.F.tpT>4000)){D.F.tpT=performance.now();tp(t.x,t.y);}return;}
 if(/^boss|^sup20/.test(k)){const b=mobs.find(m=>m.st!=='dead'&&m.b3&&!m.sup);if(!b){tp(t.x,t.y);if(!D.nb||performance.now()-D.nb>5000){D.nb=performance.now();lg('  (보스 없음 '+k+' bs='+(T.G3.bs&&T.G3.bs.id)+')');}return;}
  hero.x=b.x-70;hero.y=b.y+20;if(!D.bt||D.bt.e!==b){D.bt={e:b,t:performance.now(),ph:0};lg('  보스 '+b.m.n+' hp'+b.hp+' on='+(T.G3.bs&&T.G3.bs.on));}
  const mk=T.G3.mk;if(mk&&mk.ph!==D.bt.ph){D.bt.ph=mk.ph;lg('  모르가 '+mk.ph+'단계 (포자체 '+mobs.filter(m=>m.dec3&&m.st!=='dead').length+', 보호막 '+mk.sh+')'+(window.DRVSHOT?' SHOT':''));}
  if(performance.now()-D.bt.t>4000){D.bt.t=performance.now();const h0=b.hp;hurt(b,Math.ceil(b.m.hp*.12));if(b.hp===h0&&!(mk&&mk.sh))lg('  (피해가 안 들어가요 hp'+b.hp+')');}
  return;}
 if(k==='talk20'){tp(t.x,t.y);return;}
 let n=SP5.find(n=>n.g3&&n.si===(k==='seal20'||k==='end20'?'al20':k));if(!n&&t){const tt=t;n=SP5.find(s=>s.r3===tt.rid&&Math.floor(s.x/TS)===tt.x&&Math.floor(s.y/TS)===tt.y);}if(!n){lg('!! 상호작용 없음 '+k);return;}
 if(S2.wave){const m=mobs.find(m=>m.st!=='dead'&&m.w2);if(m)kill(m);return;}
 const gd=mobs.find(m=>m.st!=='dead'&&m.gd3);if(gd){kill(gd);return;}
 hero.x=n.x;hero.y=n.y+10;auto=null;
 if(!T.spOn3(n)){if(D.no!==k){D.no=k;lg('!! 노드 꺼져 있음 '+k);}return;}
 if(n.pre&&!n.pre()){if(D.no!==k+'p'){D.no=k+'p';lg('  pre 대기 '+k);}return;}
 D.no=null;n.on();
}catch(e){lg('!! 예외 '+e.message+' '+(e.stack||'').split('\n')[1]);}};
setInterval(D.step,200);})();
