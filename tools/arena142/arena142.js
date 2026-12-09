/* ===================== 투기장 (비동기 대전) — 틀 (사용자 2026-12-08) =====================
   사용자 결정: 서버 Cloudflare, 나는 직접 조작 + 자동 버튼 / 상대는 컴퓨터가 움직임, 레벨 15부터,
   도전 하루 2번 무료 + 광고 1번 볼 때마다 +1번(하루 최대 +2), 보상은 다이아.
   - 내 캐릭터(모습·장비·스킬·능력치)를 '대표 캐릭터'로 서버에 올려요. 다른 사람은 그 사본과 싸워요.
   - 지금은 서버가 아직 없어서 ARENA_URL 이 비어 있으면 '가짜 서버'(이 기기 안 가짜 상대 30명)로 돌아요.
     가짜 서버 저장은 pxarena142_mock 따로 — 게임 저장(pxclassic2)은 DB.ar142(닉네임·오늘 횟수)만 더해요.
   - 싸움은 게임 세계와 따로인 결투장 화면에서 해요. 그동안 세계는 멈춰요(몬스터가 나를 못 때림).
   - 사냥 쪽 숫자(장비·강화·스킬)는 안 건드려요. 투기장 안에서만 PV 배율을 붙여요. */
(function(){
 const ARENA_URL='https://bongin-arena.kimdeyer001.workers.dev';            // Cloudflare 서버 주소가 생기면 여기에 (비어 있으면 가짜 서버)
 const APPV='1.1.8';         // 앱 버전(운영 화면 통계용) — 버전 올릴 때 같이 바꿔요
 const OPEN_LV=15,FREE=2,ADMAX=2,WIN_DIA=2,WIN_DIA_MAX=10,TIME=60;
 // 투기장 안에서만 쓰는 배율 (사냥 숫자는 그대로)
 const PV={hp:3,dmg:1,ls:.5,heal:.5,stun:.4,stunMax:1,dodgeMax:30,drMax:40,pot:3,potHeal:.25};
 const LG=()=>window.LANG||'ko';
 const TX={
  menu:{ko:'투기장',en:'Arena'},
  title:{ko:'투기장',en:'Arena'},
  lock:{ko:'레벨 {n}부터 들어갈 수 있어요',en:'Unlocks at Lv.{n}'},
  nickT:{ko:'투기장 닉네임 정하기',en:'Choose your Arena name'},
  nickB:{ko:'다른 사람의 순위표와 대전 상대 목록에 보이는 이름이에요. 2~10글자, 한글·영문·숫자만 돼요.',en:'Shown on rankings and to other players. 2–10 letters or numbers.'},
  nickBad:{ko:'2~10글자, 한글·영문·숫자로 정해 주세요',en:'Use 2–10 letters or numbers'},
  nickNo:{ko:'쓸 수 없는 말이 들어 있어요',en:'That name is not allowed'},
  ok:{ko:'정하기',en:'OK'},
  rep:{ko:'내 대표 캐릭터',en:'My champion'},
  repN:{ko:'투기장에 들어올 때마다 지금 모습·장비·스킬로 바뀌어 올라가요',en:'Updated with your current look, gear and skills each time you enter'},
  score:{ko:'점수',en:'Score'},rank:{ko:'순위',en:'Rank'},
  wl:{ko:'{w}승 {l}패',en:'{w}W {l}L'},
  tries:{ko:'오늘 남은 도전',en:'Challenges left today'},
  adT:{ko:'📺 광고 보고 +1번',en:'📺 Watch ad: +1'},
  adLeft:{ko:'({n}번 남음)',en:'({n} left)'},
  noTry:{ko:'오늘 도전을 다 썼어요. 밤 12시에 다시 채워져요',en:'No challenges left. Refills at midnight'},
  tabF:{ko:'⚔ 도전',en:'⚔ Fight'},tabR:{ko:'🏆 순위',en:'🏆 Ranking'},tabL:{ko:'🛡 방어 기록',en:'🛡 Defense log'},
  pick:{ko:'싸울 상대를 고르세요',en:'Choose an opponent'},
  easy:{ko:'쉬움',en:'Easy'},mid:{ko:'보통',en:'Even'},hard:{ko:'어려움',en:'Hard'},
  cp:{ko:'전투력',en:'Power'},
  fight:{ko:'도전',en:'Fight'},
  re:{ko:'🔄 상대 새로 찾기',en:'🔄 New opponents'},
  winP:{ko:'이기면 +{n}',en:'Win +{n}'},
  weekly:{ko:'주간 순위 보상 (매주 월요일 0시 정산)',en:'Weekly rewards (Mondays 00:00)'},
  wk:{ko:'1위 💎100 · 2~3위 💎70 · 4~10위 💎40 · 11~30위 💎20 · 참가 💎5 · 매주 점수는 1,000점(브론즈)부터 다시 시작',en:'1st 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Joined 💎5 · Scores reset to 1,000 (Bronze) weekly'},
  winRew:{ko:'이길 때마다 💎{a} (하루 최대 💎{b})',en:'Each win 💎{a} (max 💎{b}/day)'},
  noLog:{ko:'아직 나에게 도전한 사람이 없어요',en:'No one has challenged you yet'},
  defW:{ko:'{n}님의 도전을 막아냈어요',en:'You defended against {n}'},
  defL:{ko:'{n}님에게 졌어요',en:'You lost to {n}'},
  ago:{ko:'{n} 전',en:'{n} ago'},
  mock:{ko:'시험용: 서버 대신 이 기기 안 가짜 상대와 싸워요',en:'Test: fighting local fake opponents (no server yet)'},
  auto:{ko:'자동',en:'AUTO'},atk:{ko:'공격',en:'ATK'},pot:{ko:'물약',en:'Potion'},
  quit:{ko:'포기',en:'Give up'},
  ready:{ko:'준비…',en:'Ready…'},go:{ko:'싸워라!',en:'Fight!'},
  win:{ko:'승리!',en:'Victory!'},lose:{ko:'패배',en:'Defeat'},
  timeup:{ko:'시간 끝 — 남은 체력이 많은 쪽이 이겨요',en:'Time up — higher HP% wins'},
  back:{ko:'투기장으로',en:'Back to Arena'},
  dia:{ko:'다이아',en:'Diamonds'},
  diaCap:{ko:'(오늘 이긴 보상은 다 받았어요)',en:'(Daily win reward maxed)'},
  dodge:{ko:'회피',en:'Dodge'},
  quitQ:{ko:'포기하면 진 것으로 쳐요. 포기할까요?',en:'Giving up counts as a loss. Give up?'},
  yes:{ko:'포기',en:'Give up'},no:{ko:'계속 싸우기',en:'Keep fighting'},
  ctrl:{ko:'왼쪽을 끌어서 움직이고, 오른쪽 버튼으로 공격·스킬을 써요',en:'Drag on the left to move, tap buttons on the right'},
  npc:{ko:'훈련병',en:'Trainee'},pc:{ko:'기사',en:'Knight'},
  npcN:{ko:'훈련병 = 기사단이 보낸 연습 상대(컴퓨터). 기사 = 다른 사람의 캐릭터',en:'Trainee = practice opponent (computer). Knight = another player'},
  next:{ko:'{t}까지 {n}',en:'{n} to {t}'},
  rv:{ko:'복수하기',en:'Revenge'},rvB:{ko:'이기면 점수 1.5배',en:'Win: 1.5× score'},rvDone:{ko:'복수함',en:'Done'},rvGone:{ko:'그 사람을 찾을 수 없어요',en:'Player not found'},rvWin:{ko:'복수 성공!',en:'Revenge!'},
  ban:{ko:'투기장을 쓸 수 없는 기기예요',en:'This device cannot use the Arena'},
  rwT:{ko:'지난주 투기장 보상',en:'Last week\'s Arena reward'},rwB:{ko:'지난주 {r}위를 했어요! 💎{n}을 받으세요',en:'You placed #{r} last week! Claim 💎{n}'},claim:{ko:'받기',en:'Claim'},
  tierUp:{ko:'{t} 등급으로 올랐어요!',en:'Promoted to {t}!'},tierDn:{ko:'{t} 등급으로 내려갔어요',en:'Dropped to {t}'},
  srvErr:{ko:'투기장 서버에 연결하지 못했어요. 잠시 뒤 다시 해 주세요',en:'Could not reach the Arena server. Try again later'}
 };
 const T=(k,o)=>{const e=TX[k]||{};let s=e[LG()]||e.en||e.ko||k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s;};
 const H=(el,h)=>{if(window.rawHTML)rawHTML(el,h);else el.innerHTML=h;};
 const fmt=n=>Number(n).toLocaleString('en-US');
 const rr=(a,b)=>a+Math.random()*(b-a);
 window.T142=T;

 // ---------------- 기기 번호·오늘 횟수 (게임 저장 DB 안, 옛 저장엔 없어도 괜찮아요) ----------------
 function dev(){if(!DB.dev142){DB.dev142='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);try{saveDB();}catch(e){}}return DB.dev142;}
 function day(){const t=dkey127();let s=DB.ar142;if(!s||typeof s!=='object')s=DB.ar142={};
  if(s.d!==t&&!back127()){s.d=t;s.used=0;s.ad=0;s.dia=0;}return s;}
 const triesLeft=()=>{const s=day();return Math.max(0,FREE+(s.ad|0)-(s.used|0));};

 // ---------------- 대표 캐릭터 사본 ----------------
 function snap(){const st=stats(),eq={},enh={},sk={};
  for(const s in P.eq){const k=P.eq[s];if(!k)continue;const b=baseOf81(k);eq[s]=b;const e=enhLv(k)|0;if(e)enh[s]=e;}
  for(const id in (P.sk||{}))if(P.sk[id])sk[id]=P.sk[id];
  return {cls:P.cls,lv:P.lv|0,look:Object.assign({},P.look),eq,enh,sk,qs:(P.qs||[]).filter(Boolean),
   st:{atk:st.atk,def:st.def,hp:st.hp,sp:st.sp,crit:st.crit||0,ls:st.ls||0,dr:st.dr||0,dodge:st.dodge||0,cdr:st.cdr||0},cp:combatPower(),v:1};}

 // ---------------- 주(週)·등급 ----------------
 // 한 주 = 한국 시간 월요일 0시부터. 매주 점수가 1000점으로 돌아가요(서버도 같은 셈).
 function wkKey(t){const k=new Date((t||Date.now())+9*3600000);const d=(k.getUTCDay()+6)%7;k.setUTCDate(k.getUTCDate()-d);return k.toISOString().slice(0,10);}
 const TIERS=[{n:{ko:'브론즈',en:'Bronze'},s:0,c:'#c98a5a',i:'🥉'},{n:{ko:'실버',en:'Silver'},s:1100,c:'#c8d0dc',i:'🥈'},{n:{ko:'골드',en:'Gold'},s:1250,c:'#ffd34a',i:'🥇'},
  {n:{ko:'플래티넘',en:'Platinum'},s:1450,c:'#7fe0d0',i:'💠'},{n:{ko:'마스터',en:'Master'},s:1700,c:'#c98bff',i:'👑'}];
 const tierI=sc=>{let i=0;TIERS.forEach((t,j)=>{if((sc|0)>=t.s)i=j;});return i;};
 const tierB=(sc,big)=>{const t=TIERS[tierI(sc)];return `<span class="ar-tier${big?' big':''}" style="--tc:${t.c}">${t.i} ${t.n[LG()]||t.n.en}</span>`;};
 const gainOf=(my,opp,rev)=>{let d=Math.max(10,Math.min(30,Math.round(20+((opp|0)-(my|0))/20)));if(rev)d=Math.round(d*1.5);return d;};
 const WKREW=[[1,100],[3,70],[10,40],[30,20]];const wkDia=(rank,fought)=>{if(!fought)return 0;for(const [r,d] of WKREW)if(rank<=r)return d;return 5;};

 // ---------------- 기사단 훈련병 (컴퓨터 상대, 이 기기 안에서 만들어요) ----------------
 // 실제 사람이 적을 때 빈자리를 채워요. 순위표에는 안 나오고, 카드에 '훈련병'이라고 보여요.
 const NICKS=['바람검','달빛도적','불꽃마녀','검은늑대','은빛방패','새벽별','한밤궁수','푸른서리','작은용사','철벽기사','그림자칼','별똥별','마계사냥꾼','초록요정','붉은여우','하늘빛','강철주먹','눈꽃마법','고요한검','폭풍전야','Aria','Kaito','Luna','Rex','Mira','Nox','Sora','Vex','Iris','Odin'];
 const SETS=[[0,'d1'],[25,'m6'],[31,'k7'],[36,'k8'],[41,'k9']];
 function fakeChar(lv,cls,i,cpT){const look={hs:(Math.random()*LOOK.hair.length)|0,hc:(Math.random()*HAIRC.length)|0,sk:(Math.random()*4)|0,bd:Math.random()<.3?1+((Math.random()*2)|0):0};
  const c=newChar(cls,look,NICKS[i%NICKS.length]);c.lv=lv;
  let set='d1';for(const [l,s] of SETS)if(lv>=l)set=s;
  const S=SET104.find(s=>s.id===set);const eq=Object.assign({},c.eq);
  if(S)for(const gr of S.g){let k=gr[0];if(gr.length>1&&/_(sword|dagger|bow|staff)$/.test(gr[0])){k=cls==='warrior'?gr[0]:cls==='mage'?gr[3]:(Math.random()<.5?gr[1]:gr[2]);}
   else if(gr.length>1)k=gr[(Math.random()*gr.length)|0];const g=GEAR[k];if(!g||!g.s)continue;if(g.s==='shield'&&cls!=='warrior')continue;if(g.s==='head'&&Math.random()<.55)continue;eq[g.s]=k;}
  c.eq=eq;c.enh={};const enh={};for(const s in eq)if(Math.random()<.6){const n=(Math.random()*Math.min(10,lv/5))|0;if(n){c.enh[eq[s]]=n;enh[s]=n;}}
  let pts=lv-1;const sk={};for(const b of SKT[cls])for(const s of b.s){if(pts<=0)break;if(lv<s.need)continue;const n=Math.min(s.max,pts,1+((Math.random()*s.max)|0));sk[s.id]=n;pts-=n;}
  c.sk=sk;const st=statsOf(c);const qs=Object.keys(sk).filter(id=>SKBY[id].t!=='pas').slice(-6);
  // 전투력을 원하는 값(cpT) 둘레로 맞춰요
  const cp0=combatPower(c),k=cpT?Math.max(.3,cpT/Math.max(1,cp0)):1;for(const x of ['atk','def','hp'])st[x]=Math.round(st[x]*k);
  return {cls,lv,look,eq,enh,sk,qs,st:{atk:st.atk,def:st.def,hp:st.hp,sp:st.sp,crit:st.crit||0,ls:st.ls||0,dr:st.dr||0,dodge:st.dodge||0,cdr:st.cdr||0},cp:Math.round(cp0*k),v:1};}
 const randLv=()=>Math.max(OPEN_LV,Math.min(typeof LVCAP!=='undefined'?LVCAP:55,Math.round(Math.max(OPEN_LV,P.lv|0)+rr(-8,6))));
 const CL3=['warrior','rogue','mage'];
 const TK='pxarena142_trn';
 function trainees(){const my=combatPower(),wk=wkKey();let t=null;try{t=JSON.parse(localStorage.getItem(TK)||'null');}catch(e){}
  if(!t||t.v!==1||t.wk!==wk||Math.abs(my/(t.cp||1)-1)>.3){const L=[];
   for(let i=0;i<30;i++){const s=fakeChar(randLv(),CL3[i%3],i,my*rr(.7,1.35));L.push({id:'npc:'+i,npc:1,nick:NICKS[i],snap:s,score:Math.max(500,Math.round(1000+(s.cp/my-1)*600+rr(-40,40))),w:0,l:0});}
   t={v:1,wk,cp:my,list:L};try{localStorage.setItem(TK,JSON.stringify(t));}catch(e){}}
  return t.list;}

 // ---------------- 가짜 서버 (ARENA_URL 이 비어 있을 때만) ----------------
 // 실제 사람 3명이 있는 것처럼 흉내 내요(카드에 '기사'). 저장은 pxarena142_mock 따로.
 const MK='pxarena142_mock';
 function mockDB(){let m=null;try{m=JSON.parse(localStorage.getItem(MK)||'null');}catch(e){}
  if(!m||!m.list||m.v!==2){const L=[],my=combatPower();
   for(let i=0;i<3;i++){const s=fakeChar(randLv(),CL3[(i+1)%3],i+12,my*rr(.75,1.3));L.push({id:'p'+i,nick:NICKS[(i*7+3)%NICKS.length]+(i<4?'':String(i)),snap:s,score:0,w:0,l:0});}
   m={v:2,list:L,me:null,log:[],wk:''};}
  const wk=wkKey();if(m.wk!==wk){ // 새 주: 지난주 순위로 보상 남기고 모두 1000점부터
   if(m.wk&&m.me){const r=mockRank(m).find(x=>x.id==='me');const d=wkDia(r?r.rank:99,m.me.fw);if(d)m.reward={wk:m.wk,rank:r?r.rank:0,dia:d};}
   for(const x of m.list){x.score=Math.round(1000+rr(-30,260));x.w=(rr(0,8))|0;x.l=(rr(0,6))|0;}if(m.me){m.me.score=1000;m.me.w=0;m.me.l=0;m.me.fw=0;}m.wk=wk;}
  return m;}
 const mockSave=m=>{try{localStorage.setItem(MK,JSON.stringify(m));}catch(e){}};
 function mockRank(m){const all=m.list.concat(m.me?[m.me]:[]).filter(x=>!x.hid).sort((a,b)=>b.score-a.score);all.forEach((x,i)=>x.rank=i+1);return all;}
 const pub=x=>({id:x.id,nick:x.nick,snap:x.snap,score:x.score,w:x.w,l:x.l});
 const MOCK={
  async hello(o){const m=mockDB();if(!m.me)m.me={id:'me',nick:o.nick,score:1000,w:0,l:0};Object.assign(m.me,{nick:o.nick,snap:o.snap});
   if(!m.lastDef||Date.now()-m.lastDef>3600000){m.lastDef=Date.now();const n=1+((rr(0,3))|0);for(let i=0;i<n;i++){const o2=m.list[(Math.random()*m.list.length)|0],w=Math.random()<.45;
    m.log.unshift({id:o2.id,nick:o2.nick,cls:o2.snap.cls,win:w,t:Date.now()-rr(0,3600000),d:w?5:-5,rv:0});m.me.score=Math.max(0,m.me.score+(w?5:-5));}m.log=m.log.slice(0,30);}
   mockRank(m);mockSave(m);return {me:m.me,reward:m.reward&&!m.reward.got?m.reward:null,wk:m.wk};},
  async claim(o){const m=mockDB();if(m.reward&&m.reward.wk===o.wk)m.reward.got=1;mockSave(m);return {ok:1};},
  async find(){const m=mockDB();return {list:m.list.filter(x=>!x.hid).map(pub)};},
  async opp(o){const m=mockDB();const x=m.list.find(y=>y.id===o.id);return x?pub(x):null;},
  async result(o){const m=mockDB();if(!m.me)return {delta:0,me:null};const opp=o.npc?null:m.list.find(x=>x.id===o.opp);
   const os=opp?opp.score:(o.npc&&o.npc.score)||1000;const d=o.win?gainOf(m.me.score,os,o.rev):-Math.min(m.me.score,10);
   m.me.score+=d;m.me.fw=1;if(o.win)m.me.w++;else m.me.l++;
   if(opp){if(o.win){opp.l++;opp.score=Math.max(0,opp.score-5);}else{opp.w++;opp.score+=5;}}
   if(o.rev){const L=m.log.find(x=>(x.f||x.t)===o.rev);if(L)L.rv=1;}
   mockRank(m);mockSave(m);return {delta:d,me:m.me};},
  async rank(){const m=mockDB();return {list:mockRank(m).slice(0,30).map(x=>({rank:x.rank,nick:x.nick,cls:x.snap.cls,lv:x.snap.lv,cp:x.snap.cp,score:x.score,w:x.w,l:x.l,me:x.id==='me',snap:x.snap}))};},
  async log(){return {list:mockDB().log};},
  async ping(){return {ok:1};}};
 // 진짜 서버 (Cloudflare Workers, server/arena-worker) — 주소만 넣으면 같은 모양으로 불러요
 const NET={
  async call(p,body){const r=await fetch(ARENA_URL+p,{method:body?'POST':'GET',headers:{'content-type':'application/json','x-dev':dev()},body:body?JSON.stringify(body):undefined});
   if(r.status===403){const e=new Error('banned');e.ban=1;throw e;}if(!r.ok)throw new Error('http '+r.status);return r.json();},
  hello(o){return this.call('/hello',o);},claim(o){return this.call('/claim',o);},find(){return this.call('/find',{});},opp(o){return this.call('/opp',o);},
  result(o){return this.call('/result',o);},rank(){return this.call('/rank');},log(){return this.call('/log');},ping(o){return this.call('/ping',o);}};
 const API=ARENA_URL?NET:MOCK;

 // 상대 3명 고르기: 실제 사람(기사)을 먼저, 모자라면 훈련병으로 채워요 (약함·비슷함·강함)
 function pick3(real){const my=combatPower(),used=new Set(),out=[];const all=real.map(x=>({x,r:x.snap.cp/my})),tr=trainees().map(x=>({x,r:x.snap.cp/my}));
  const any=(L,lo,hi)=>{const c=L.filter(p=>p.r>=lo&&p.r<hi&&!used.has(p.x.id));return c.length?c[(Math.random()*c.length)|0].x:null;};
  for(const [lo,hi] of [[0,.92],[.92,1.08],[1.08,99]]){let o=any(all,lo,hi)||any(tr,lo,hi)||any(all,0,99)||any(tr,0,99);if(o){used.add(o.id);out.push(o);}}
  return out.sort((a,b)=>a.snap.cp-b.snap.cp);}

 // ---------------- 투기장 창 ----------------
 const pan=document.createElement('div');pan.id='pAr142';pan.className='pan';pan.setAttribute('data-noi18n','1');
 H(pan,'<div class="ph"><span id="arH"></span><button id="arX">✕</button></div><div class="pb" id="arB"></div>');
 $('pMenu').parentNode.appendChild(pan);PANS.push('pAr142');$('arX').onclick=()=>pan.style.display='none';
 let TAB='f',ME=null,OPPS=null,RANK=null,LOG=null,busy=0;
 function portrait(cv,s){buildSheet(s.look,s.eq).then(r=>{const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,cv.width,cv.height);g.drawImage(r.sheet,40,256+34,48,48,0,0,cv.width,cv.height);}).catch(()=>{});}
 const CLSI={warrior:'⚔️',rogue:'🗡️',mage:'🔮'};
 const CLSN={warrior:{ko:'전사',en:'Warrior'},rogue:{ko:'도적',en:'Rogue'},mage:{ko:'마법사',en:'Mage'}};
 const clsN=c=>(CLSN[c]&&(CLSN[c][LG()]||CLSN[c].en))||c;
 const who=o=>o.npc?`<i class="ar-who npc">${T('npc')}</i>`:`<i class="ar-who pc">${T('pc')}</i>`;
 function draw(){if(!isOpen('pAr142')||!P)return;H($('arH'),'🏟️ '+T('title'));const s=day(),left=triesLeft(),adl=Math.max(0,ADMAX-(s.ad|0));
  const me=ME||{score:1000,w:0,l:0};const ti=tierI(me.score),nx=TIERS[ti+1];
  let h=`<div class="ar-me"><canvas id="arMeC" width="56" height="56"></canvas><div class="tx"><small>${T('rep')}</small><b>${esc((DB.ar142&&DB.ar142.nick)||'')} ${tierB(me.score,1)}</b>
   <span>${CLSI[P.cls]} ${clsN(P.cls)} · Lv.${P.lv} · ${T('cp')} ${fmt(combatPower())}</span>
   <span>${T('score')} <em>${fmt(me.score)}</em>${nx?` <small class="nx">(${T('next',{t:nx.n[LG()]||nx.n.en,n:nx.s-me.score})})</small>`:''} · ${T('rank')} <em>${me.rank?me.rank:'-'}</em> · ${T('wl',{w:me.w|0,l:me.l|0})}</span></div>
   <div class="tries"><small>${T('tries')}</small><b>${left}</b><button id="arAd" ${adl?'':'disabled'}>${T('adT')}<br><small>${T('adLeft',{n:adl})}</small></button></div></div>
   <div class="ar-tabs"><button data-t="f" class="${TAB==='f'?'on':''}">${T('tabF')}</button><button data-t="r" class="${TAB==='r'?'on':''}">${T('tabR')}</button><button data-t="l" class="${TAB==='l'?'on':''}">${T('tabL')}${LOG&&LOG.some(x=>!x.win&&!x.rv)?'<b class="dot"></b>':''}</button></div><div class="ar-body">`;
  if(TAB==='f'){h+=`<div class="ar-sub">${T('pick')}</div>`;
   if(!OPPS)h+='<div class="ar-wait">…</div>';
   else{const lab=[['easy','#7fe08a'],['mid','#ffd34a'],['hard','#ff7a6a']];
    h+='<div class="ar-opps">'+OPPS.map((o,i)=>{const L=lab[Math.min(2,i)];const gain=gainOf(me.score,o.score);
     return `<div class="ar-opp${o.npc?' npc':''}"><div class="tag" style="background:${L[1]}">${T(L[0])}</div><canvas data-i="${i}" width="64" height="64"></canvas>
      <b>${esc(o.nick)}</b>${who(o)}<span>${CLSI[o.snap.cls]} ${clsN(o.snap.cls)} · Lv.${o.snap.lv}</span><span>${T('cp')} ${fmt(o.snap.cp)}</span><span>${tierB(o.score)} ${fmt(o.score)}</span>
      <button data-f="${i}" ${left?'':'disabled'}>${T('fight')}<small>${T('winP',{n:gain})}</small></button></div>`;}).join('')+'</div>';
    h+=`<div class="ar-row"><button id="arRe">${T('re')}</button><span class="ar-note">${T('winRew',{a:WIN_DIA,b:WIN_DIA_MAX})}<br>${T('npcN')}</span></div>`;}}
  else if(TAB==='r'){h+=`<div class="ar-wk"><b>🎁 ${T('weekly')}</b><span>${T('wk')}</span><span class="tl">${TIERS.map(t=>`<span class="ar-tier" style="--tc:${t.c}">${t.i} ${t.n[LG()]||t.n.en} ${fmt(t.s)}+</span>`).join(' ')}</span></div>`;
   if(!RANK)h+='<div class="ar-wait">…</div>';
   else h+='<div class="ar-rank">'+RANK.map((x,i)=>`<div class="ar-r${x.me?' me':''}"><em class="n${x.rank<=3?x.rank:''}">${x.rank}</em><canvas data-r="${i}" width="32" height="32"></canvas><b>${esc(x.nick)}</b><span>${CLSI[x.cls]} Lv.${x.lv}</span><span class="cp">${tierB(x.score)}</span><span class="sc">${fmt(x.score)}</span></div>`).join('')+'</div>';}
  else{if(!LOG)h+='<div class="ar-wait">…</div>';else if(!LOG.length)h+=`<div class="ar-wait">${T('noLog')}</div>`;
   else h+='<div class="ar-log">'+LOG.map((x,i)=>{const m=Math.max(1,Math.round((Date.now()-x.t)/60000));const ago=m<60?m+(LG()==='ko'?'분':'m'):Math.round(m/60)+(LG()==='ko'?'시간':'h');
    const rv=!x.win?(x.rv?`<span class="rvd">${T('rvDone')}</span>`:`<button data-rv="${i}" ${left?'':'disabled'}>⚔ ${T('rv')}<small>${T('rvB')}</small></button>`):'';
    return `<div class="ar-l ${x.win?'w':'l'}"><span>${x.win?'🛡️':'💥'} ${T(x.win?'defW':'defL',{n:'<b>'+esc(x.nick)+'</b>'})}<small>${T('ago',{n:ago})}</small></span><em>${x.d>0?'+':''}${x.d}</em>${rv}</div>`;}).join('')+'</div>';}
  h+=`</div>${ARENA_URL?'':`<div class="ar-mock">🧪 ${T('mock')}</div>`}`;
  H($('arB'),h);
  portrait($('arMeC'),{look:P.look,eq:P.eq});
  $('arB').querySelectorAll('.ar-tabs button').forEach(b=>b.onclick=()=>{TAB=b.dataset.t;load();draw();});
  if(OPPS)$('arB').querySelectorAll('canvas[data-i]').forEach(c=>portrait(c,OPPS[+c.dataset.i].snap));
  if(RANK)$('arB').querySelectorAll('canvas[data-r]').forEach(c=>portrait(c,RANK[+c.dataset.r].snap));
  $('arB').querySelectorAll('button[data-f]').forEach(b=>b.onclick=()=>startFight(OPPS[+b.dataset.f]));
  $('arB').querySelectorAll('button[data-rv]').forEach(b=>b.onclick=()=>revenge(LOG[+b.dataset.rv]));
  const re=$('arRe');if(re)re.onclick=()=>{OPPS=null;draw();getOpps();};
  const ad=$('arAd');if(ad)ad.onclick=adTry;}
 const err=e=>{if(e&&e.ban){pan.style.display='none';toast(T('ban'),'w');return;}toast(T('srvErr'),'w');};
 function getOpps(){API.find().then(r=>{OPPS=pick3((r&&r.list)||[]);draw();}).catch(e=>{OPPS=pick3([]);draw();err(e);});}
 function load(){if(TAB==='r'&&!RANK)API.rank().then(r=>{RANK=r.list||[];draw();}).catch(err);
  if(TAB==='l'&&!LOG)API.log().then(r=>{LOG=r.list||[];draw();}).catch(err);
  if(TAB==='f'&&!OPPS)getOpps();}
 function revenge(x){if(!x||x.win||x.rv)return;API.opp({id:x.id}).then(o=>{if(!o){toast(T('rvGone'),'w');return;}o.rev=x.f||x.t;startFight(o);}).catch(err);}
 function adTry(){const s=day();if((s.ad|0)>=ADMAX)return;const ok=()=>{const s2=day();s2.ad=Math.min(ADMAX,(s2.ad|0)+1);try{saveDB();}catch(e){}draw();toast(T('tries')+' +1','g');};
  if(typeof adRemoved86==='function'&&adRemoved86()){ok();return;}if(typeof showAd86==='function')showAd86('arena142',ok);else ok();}
 // 지난주 순위 보상 받기
 function showReward(r){if(!r||!r.dia)return;const d=document.createElement('div');d.className='ar-nick';d.setAttribute('data-noi18n','1');
  H(d,`<div class="box"><b>🎁 ${T('rwT')}</b><p>${T('rwB',{r:r.rank,n:r.dia})}</p><button id="arRw">${T('claim')} 💎${r.dia}</button></div>`);document.body.appendChild(d);
  $('arRw').onclick=()=>{d.remove();API.claim({wk:r.wk}).then(()=>{DB.dia107=(DB.dia107|0)+r.dia;try{saveDB();}catch(e){}try{refreshSide();}catch(e){}toast('💎 +'+r.dia,'g');}).catch(err);};}
 // 닉네임
 const BAD=['시발','씨발','병신','개새','좆','fuck','shit','admin','운영자','관리자','훈련병'];
 function askNick(then){const d=document.createElement('div');d.className='ar-nick';d.setAttribute('data-noi18n','1');
  H(d,`<div class="box"><b>🏟️ ${T('nickT')}</b><p>${T('nickB')}</p><input id="arNk" maxlength="10" value="${esc(P.name||'')}"><div class="er" id="arNkE"></div><button id="arNkOk">${T('ok')}</button></div>`);
  document.body.appendChild(d);const go=()=>{const v=($('arNk').value||'').trim();
   if(!/^[0-9A-Za-z가-힣ㄱ-ㅎㅏ-ㅣ]{2,10}$/.test(v)){$('arNkE').textContent=T('nickBad');return;}
   if(BAD.some(b=>v.toLowerCase().includes(b))){$('arNkE').textContent=T('nickNo');return;}
   DB.ar142=DB.ar142||{};DB.ar142.nick=v;try{saveDB();}catch(e){}d.remove();then();};
  $('arNkOk').onclick=go;$('arNk').onkeydown=e=>{if(e.key==='Enter')go();};}
 window.openAr142=function(){if(!P)return;if((P.lv|0)<OPEN_LV){toast(T('lock',{n:OPEN_LV}),'w');return;}
  dev();day();if(!DB.ar142.nick){askNick(window.openAr142);return;}
  closeAll();['pMenu','pBag','pShop','pChar'].forEach(x=>{const e=$(x);if(e)e.style.display='none';});pan.style.display='flex';
  OPPS=null;RANK=null;LOG=null;draw();
  API.hello({nick:DB.ar142.nick,snap:snap(),lang:LG(),ver:APPV}).then(r=>{ME=r.me;load();if(TAB!=='l')API.log().then(x=>{LOG=x.list||[];draw();}).catch(()=>{});draw();showReward(r.reward);}).catch(e=>{err(e);load();});};
 const g=document.querySelector('#pMenu .mgrid');
 if(g&&!$('mAr142')){const b=document.createElement('button');b.className='ib';b.id='mAr142';
  H(b,'<svg viewBox="0 0 24 24" fill="none" stroke="#e0b866" stroke-width="1.8"><path d="M4 20h16M6 20V10M18 20V10M3 10h18L12 4z" fill="#2c3a5a"/><path d="M9.5 17l5-5M14.5 17l-5-5" stroke="#ffd34a"/></svg>'+T('menu'));
  b.onclick=()=>window.openAr142();g.appendChild(b);}

 // ---------------- 운영 화면용 익명 신호 (서버가 있을 때만) ----------------
 // 보내는 것: 무작위 기기 번호, 게임 언어, 앱 버전, 레벨, 직업, 끝낸 장 수. 이름·위치·광고 ID는 안 보내요.
 function chDone(){try{const cur=P.q?P.q.i|0:0;let n=0;const last={};QUESTS.forEach((q,i)=>{last[q.ch||1]=i;});for(const c in last)if(cur>last[c])n=Math.max(n,+c);return n;}catch(e){return 0;}}
 let pingT=0;function ping(){if(!ARENA_URL||!P)return;const t=Date.now();if(t-pingT<3600000)return;pingT=t;
  API.ping({lang:LG(),ver:APPV,lv:P.lv|0,cls:P.cls,ch:chDone(),nick:!!(DB.ar142&&DB.ar142.nick)}).catch(()=>{});}
 {const _sg=startGame;startGame=function(){const r=_sg.apply(this,arguments);try{setTimeout(ping,3000);}catch(e){}return r;};}
 addEventListener('visibilitychange',()=>{if(!document.hidden)try{ping();}catch(e){}});

 // ======================= 결투장 (게임 세계와 따로) =======================
 const W=480,HH=290,CX=W/2,CY=HH/2+22,RX=196,RY=92;
 const ov=document.createElement('div');ov.id='ar142';ov.setAttribute('data-noi18n','1');
 H(ov,`<canvas id="arC"></canvas><div class="top"><div class="hp me"><canvas id="arPm" width="40" height="40"></canvas><div><b id="arNm"></b><i><s id="arHm"></s></i><small id="arHmT"></small></div></div>
  <div class="tm" id="arTm">60</div><div class="hp foe"><div><b id="arNf"></b><i><s id="arHf"></s></i><small id="arHfT"></small></div><canvas id="arPf" width="40" height="40"></canvas></div></div>
  <button id="arQuit">${T('quit')}</button><div id="arStick"><i></i></div>
  <div class="ctl"><div class="sks" id="arSks"></div><div class="row"><button id="arPot">🧪<small id="arPotN"></small></button><button id="arAuto">${T('auto')}</button><button id="arAtk">${T('atk')}</button></div></div>
  <div id="arMsg"></div><div id="arEnd"></div>`);
 document.body.appendChild(ov);
 const C2=$('arC'),X2=C2.getContext('2d');
 let F=null; // 지금 싸움
 const DVv=[[0,-1],[-1,0],[0,1],[1,0]];
 const dirTo2=(a,b)=>{const dx=b.x-a.x,dy=b.y-a.y;return Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?0:2);};
 function mkF(s,nick,x,d,me){const st=Object.assign({},s.st);st.dodge=Math.min(PV.dodgeMax,st.dodge||0);st.dr=Math.min(PV.drMax,st.dr||0);
  const wb=s.eq&&s.eq.weapon,rk=wb?RANGED[wb]:null;
  return {me,nick,s,st,x,y:CY,d,st_:'idle',f:0,ft:0,hp:st.hp*PV.hp,max:st.hp*PV.hp,sheet:null,meta:{a:'slash',n:6},cd:{},atkCd:0,pot:PV.pot,potCd:0,stun:0,slow:0,buff:{},rk,
   rng:rk?210:40,hit:0,act:null,kb:0,kx:0,ky:0,auto:!me};}
 // 스킬 하나 쓰기(내 것·상대 것 같은 규칙). 투기장에선 MP를 안 써요(쿨타임만).
 function canCast(a,b,id){const s=SKBY[id],lv=(a.s.sk||{})[id]|0;if(!s||!lv||s.t==='pas')return false;if((a.cd[id]||0)>F.t)return false;
  const d=Math.hypot(b.x-a.x,b.y-a.y);
  switch(s.t){case 'heal':return a.hp<a.max*.55;case 'buff':return d<140;case 'strike':case 'multi':return d<(s.rng||42)+14;case 'whirl':return d<(s.rad||58)*.9;
   case 'line':return d<(s.len||130)*.9;case 'dash':return d<(s.dist||120)+30&&d>30;case 'shadow':return d<240;
   case 'proj':case 'chain':return d<(s.rng||200);case 'rain':return d<(s.rng||200);}return false;}
 function cast(a,b,id){const s=SKBY[id],lv=(a.s.sk||{})[id]|0;a.cd[id]=F.t+s.cd*(1-Math.min(40,a.st.cdr||0)/100);a.d=dirTo2(a,b);
  a.st_='atk';a.f=0;a.ft=0;a.done=1;const m=s.m?val(s.m,lv):0,col=(SKT[s.cls]&&SKT[s.cls][s.b]&&SKT[s.cls][s.b].c)||'#fff';
  pops(a.x,a.y-80,s.n,'#e8f2ff',.9,2);
  const later=(t,f)=>F.later.push({t:F.t+t,f});
  if(s.t==='heal'){const v=val(s.v,lv)*PV.heal;a.hp=Math.min(a.max,a.hp+a.max*v/100);pops(a.x,a.y-56,'+'+Math.round(a.max*v/100),'#7fe08a');fxs({k:'ring',x:a.x,y:a.y,r:40,c:'#7fe08a',l:.5});return;}
  if(s.t==='buff'){a.buff[s.st]={v:val(s.v,lv),u:F.t+(s.dur||8)};fxs({k:'ring',x:a.x,y:a.y,r:34,c:col,l:.5});return;}
  if(s.t==='dash'||s.t==='shadow'){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;if(s.t==='shadow'){a.x=b.x+dx/l*26;a.y=b.y+dy/l*12;a.d=dirTo2(a,b);}else{const go=Math.max(0,l-26);a.x+=dx/l*go;a.y+=dy/l*go;}clampA(a);
   fxs({k:'trail',x:a.x,y:a.y,c:col,l:.35});later(.12,()=>dmg(a,b,m,s,col));return;}
  if(s.t==='proj'||s.t==='chain'){const n=s.n_||1;for(let i=0;i<n;i++)later(.18+i*.08,()=>shoot(a,b,m,s,col));return;}
  if(s.t==='rain'){const tx=b.x,ty=b.y;fxs({k:'mark',x:tx,y:ty,r:s.rad||46,c:col,l:.55});later(.55,()=>{fxs({k:'ring',x:tx,y:ty,r:s.rad||46,c:col,l:.45});if(Math.hypot(b.x-tx,b.y-ty)<(s.rad||46)+10)dmg(a,b,m,s,col);});return;}
  const hits=s.t==='multi'?s.hits:1;for(let i=0;i<hits;i++)later(.2+i*.14,()=>{const d=Math.hypot(b.x-a.x,b.y-a.y),r=s.t==='whirl'?(s.rad||58):s.t==='line'?(s.len||130):(s.rng||42)+14;
   fxs({k:s.t==='whirl'?'ring':s.t==='line'?'line':'slash',x:a.x,y:a.y,d:a.d,r,c:col,l:.3,tx:b.x,ty:b.y});if(d<r+8)dmg(a,b,m,s,col);});}
 function shoot(a,b,m,s,col){const dx=b.x-a.x,dy=(b.y-20)-(a.y-26),l=Math.hypot(dx,dy)||1,v=320;F.shots.push({x:a.x,y:a.y-26,vx:dx/l*v,vy:dy/l*v,l:1,own:a,tg:b,m,s,c:col||'#ffd34a',sz:s?5:3});}
 function dmg(a,b,mult,s,col){if(b.hp<=0||F.end)return;const bs=b.st;
  if(Math.random()*100<(bs.dodge||0)){pops(b.x,b.y-50,T('dodge'),'#9fd0ff');return;}
  const atk=a.st.atk*(1+((a.buff.atk&&a.buff.atk.u>F.t)?a.buff.atk.v/100:0)),def=bs.def*(1+((b.buff.def&&b.buff.def.u>F.t)?b.buff.def.v/100:0));
  let d=Math.max(1,atk*mult*rr(.85,1.15)*100/(100+def*2.5)*(1-(bs.dr||0)/100)*PV.dmg);const cr=Math.random()*100<((a.st.crit||0)+((a.buff.crit&&a.buff.crit.u>F.t)?a.buff.crit.v:0));if(cr)d*=1.8;d=Math.round(d);
  b.hp=Math.max(0,b.hp-d);b.hit=.18;const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;b.kx=dx/l;b.ky=dy/l;b.kb=cr?140:90;
  if(a.st.ls)a.hp=Math.min(a.max,a.hp+d*a.st.ls/100*PV.ls);
  if(s&&s.frz)b.stun=Math.max(b.stun,Math.min(PV.stunMax,s.frz*PV.stun));if(s&&s.slow)b.slow=Math.max(b.slow,s.slow*PV.stun);
  pops(b.x,b.y-48,cr?d+'!':d,cr?'#ffd34a':(b.me?'#ff6b6b':'#fff'),cr?1.1:.8,cr);fxs({k:'hit',x:b.x,y:b.y-24,c:col||'#fff',l:.18});
  if(cr)F.shake=4;}
 function basic(a,b){if(a.st_!=='idle'&&a.st_!=='walk')return;if(a.atkCd>F.t)return;a.d=dirTo2(a,b);a.st_='atk';a.f=0;a.ft=0;a.done=0;a.atkCd=F.t+.12;}
 function basicHit(a,b){if(a.rk){shoot(a,b,1,null,a.rk==='magic'?'#b48cff':'#f3e2b0');return;}
  const d=Math.hypot(b.x-a.x,b.y-a.y);fxs({k:'slash',x:a.x,y:a.y,d:a.d,r:40,c:'#fff',l:.18});if(d<a.rng+12)dmg(a,b,1,null);}
 function potion(a){if(a.pot<=0||a.potCd>F.t||a.hp>=a.max)return false;a.pot--;a.potCd=F.t+5;const h=a.max*PV.potHeal;a.hp=Math.min(a.max,a.hp+h);pops(a.x,a.y-58,'+'+Math.round(h),'#7fe08a');fxs({k:'ring',x:a.x,y:a.y,r:28,c:'#ff6b8a',l:.4});return true;}
 function clampA(e){const u=(e.x-CX)/RX,v=(e.y-CY)/RY,d=Math.hypot(u,v);if(d>1){e.x=CX+(e.x-CX)/d;e.y=CY+(e.y-CY)/d;}}
 function move(e,vx,vy,dt){const l=Math.hypot(vx,vy);if(l<.1){if(e.st_==='walk')e.st_='idle';return;}
  const sp=(e.st.sp||80)*((e.buff.sp&&e.buff.sp.u>F.t)?1+e.buff.sp.v/100:1)*(e.slow>0?.5:1);e.x+=vx/l*sp*dt;e.y+=vy/l*sp*dt;clampA(e);
  e.d=Math.abs(vx)>Math.abs(vy)?(vx<0?1:3):(vy<0?0:2);if(e.st_!=='atk')e.st_='walk';}
 // 자동(상대는 늘, 나는 '자동' 켰을 때)
 function think(a,b,dt){if(a.st_==='atk')return;
  if(a.hp<a.max*.35&&potion(a))return;
  for(const id of a.s.qs||[])if(canCast(a,b,id)){cast(a,b,id);return;}
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  if(a.rk){if(d<90)move(a,-dx+rr(-20,20),-dy+rr(-20,20),dt);else if(d>a.rng*.85)move(a,dx,dy,dt);else{a.d=dirTo2(a,b);basic(a,b);}return;}
  if(d>a.rng)move(a,dx,dy*1.4,dt);else basic(a,b);}
 // 입력
 const joy={x:0,y:0,id:null,ox:0,oy:0};const keys={};
 addEventListener('keydown',e=>{if(!F)return;keys[e.key.toLowerCase()]=1;if(e.key===' '||e.key.toLowerCase()==='j'){pAtk();e.preventDefault();}const n=+e.key;if(n>=1&&n<=6)pSk(n-1);});
 addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0;});
 const stick=$('arStick');
 C2.addEventListener('pointerdown',e=>{if(!F||F.end)return;const r=C2.getBoundingClientRect();if(e.clientX-r.left>r.width*.55)return;joy.id=e.pointerId;joy.ox=e.clientX;joy.oy=e.clientY;joy.x=joy.y=0;
  stick.style.display='block';stick.style.left=(e.clientX-50)+'px';stick.style.top=(e.clientY-50)+'px';stick.firstChild.style.transform='';try{C2.setPointerCapture(e.pointerId);}catch(_){}});
 C2.addEventListener('pointermove',e=>{if(e.pointerId!==joy.id)return;let dx=e.clientX-joy.ox,dy=e.clientY-joy.oy;const l=Math.hypot(dx,dy);if(l>40){dx*=40/l;dy*=40/l;}joy.x=dx/40;joy.y=dy/40;stick.firstChild.style.transform=`translate(${dx}px,${dy}px)`;});
 const up=e=>{if(e.pointerId!==joy.id)return;joy.id=null;joy.x=joy.y=0;stick.style.display='none';};C2.addEventListener('pointerup',up);C2.addEventListener('pointercancel',up);
 const pAtk=()=>{if(!F||F.end||F.t<0)return;const a=F.A;if(a.stun>0)return;a.auto=false;$('arAuto').classList.remove('on');basic(a,F.B);};
 function pSk(i){if(!F||F.end||F.t<0)return;const a=F.A,id=(a.s.qs||[])[i];if(!id||a.st_==='atk'||a.stun>0)return;const s=SKBY[id];
  if((a.cd[id]||0)>F.t)return;if(!canCast(a,F.B,id)&&!['buff','heal'].includes(s.t)){pops(a.x,a.y-80,LG()==='ko'?'너무 멀어요':'Too far','#ffb3a0',.7);return;}cast(a,F.B,id);}
 $('arAtk').onclick=pAtk;$('arPot').onclick=()=>{if(F&&!F.end&&F.t>=0)potion(F.A);};
 $('arAuto').onclick=()=>{if(!F)return;F.A.auto=!F.A.auto;$('arAuto').classList.toggle('on',F.A.auto);};
 $('arQuit').onclick=()=>{if(!F||F.end)return;const d=document.createElement('div');d.className='ar-nick';H(d,`<div class="box"><p>${T('quitQ')}</p><div class="r2"><button id="arQn">${T('no')}</button><button id="arQy" class="red">${T('yes')}</button></div></div>`);ov.appendChild(d);
  $('arQn').onclick=()=>d.remove();$('arQy').onclick=()=>{d.remove();if(F&&!F.end){F.A.hp=0;finish(false);}};};
 function drawSk(){const a=F.A;H($('arSks'),(a.s.qs||[]).slice(0,6).map((id,i)=>{const s=SKBY[id];return `<button data-k="${i}">${typeof skIcon==='function'?skIcon(s):s.n}<i></i><b>${i+1}</b></button>`;}).join(''));
  $('arSks').querySelectorAll('button').forEach(b=>b.onclick=()=>pSk(+b.dataset.k));}
 // 효과
 const pops=(x,y,t,c,l=.8,big)=>F&&F.fx.push({k:'txt',x,y,t:String(t),c,l,l0:l,big});
 const fxs=o=>{if(F){o.l0=o.l;F.fx.push(o);}};
 // 시작
 async function startFight(o){if(busy||!P)return;if(triesLeft()<1){toast(T('noTry'),'w');return;}busy=1;
  const s=day();s.used=(s.used|0)+1;try{saveDB();}catch(e){}
  try{if(typeof setHunt==='function')setHunt(false);}catch(e){}
  const mine=snap();
  F={t:-1.6,A:mkF(mine,DB.ar142.nick,CX-120,3,1),B:mkF(o.snap,o.nick,CX+120,1,0),o,shots:[],fx:[],later:[],end:0,shake:0,last:performance.now()};
  const [ra,rb]=await Promise.all([buildSheet(P.look,P.eq),buildSheet(o.snap.look,o.snap.eq)]).catch(()=>[null,null]);
  if(ra){F.A.sheet=ra.sheet;F.A.meta=ra.meta;}if(rb){F.B.sheet=rb.sheet;F.B.meta=rb.meta;}
  portraitC($('arPm'),F.A);portraitC($('arPf'),F.B);
  $('arNm').textContent=F.A.nick;$('arNf').textContent=o.nick;$('arAuto').classList.toggle('on',F.A.auto);
  drawSk();$('arEnd').style.display='none';H($('arEnd'),'');pan.style.display='none';ov.style.display='block';fit();busy=0;
  msg(T('ready'),1.4);setTimeout(()=>{if(F&&!F.end)msg(T('go'),.9);},1500);
  if(!DB.ar142.tip){DB.ar142.tip=1;try{saveDB();}catch(e){}setTimeout(()=>{if(F&&!F.end)msg(T('ctrl'),3);},2600);}}
 function portraitC(cv,e){const g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,40,40);if(e.sheet)g.drawImage(e.sheet,40,256+34,48,48,0,0,40,40);}
 let msgT=null;function msg(t,s){const m=$('arMsg');m.textContent=t;m.style.display='block';clearTimeout(msgT);msgT=setTimeout(()=>m.style.display='none',s*1000);}
 let SC=1,OX=0,OY=0;
 function fit(){const r=ov.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);C2.width=Math.round(r.width*dpr);C2.height=Math.round(r.height*dpr);
  SC=Math.min(r.width/W,r.height/(HH+40))*dpr;if(r.height>r.width*1.1)SC*=1.9;OX=(C2.width-W*SC)/2;OY=(C2.height-HH*SC)/2+8*dpr;}
 // 세로 화면에선 크게 당겨 보고, 두 사람 가운데를 따라가요
 function cam(){const vw=C2.width/SC;if(vw>=W){OX=(C2.width-W*SC)/2;return;}const mid=(F.A.x+F.B.x)/2;const cx=Math.max(0,Math.min(W-vw,mid-vw/2));OX=-cx*SC;}
 addEventListener('resize',()=>{if(F)fit();});
 // 한 틀(1/60초쯤)
 function step(dt){const A=F.A,B=F.B;F.t+=dt;if(F.end){F.endT-=dt;}
  if(F.t>=0&&!F.end){
   for(const e of [A,B]){if(e.stun>0)e.stun-=dt;if(e.slow>0)e.slow-=dt;if(e.hit>0)e.hit-=dt;
    if(e.kb>0){e.x+=e.kx*e.kb*dt;e.y+=e.ky*e.kb*dt*.6;e.kb=Math.max(0,e.kb-600*dt);clampA(e);}}
   // 나
   if(A.stun<=0){if(A.auto)think(A,B,dt);else{let vx=joy.x+((keys.arrowright||keys.d)?1:0)-((keys.arrowleft||keys.a)?1:0),vy=joy.y+((keys.arrowdown||keys.s)?1:0)-((keys.arrowup||keys.w)?1:0);if(A.st_!=='atk')move(A,vx,vy,dt);}}
   if(B.stun<=0)think(B,A,dt);
   if(TIME-F.t<=0){finish(A.hp/A.max>B.hp/B.max,1);}}
  for(const e of [A,B])anim2(e,dt,e===A?B:A);
  for(const l of F.later.slice())if(F.t>=l.t){F.later.splice(F.later.indexOf(l),1);if(!F.end)l.f();}
  for(const s of F.shots){s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;const b=s.tg;if(s.l>0&&Math.hypot(b.x-s.x,(b.y-24)-s.y)<20){s.l=0;dmg(s.own,b,s.m,s.s,s.c);}}
  F.shots=F.shots.filter(s=>s.l>0);
  for(const f of F.fx){f.l-=dt;if(f.k==='txt')f.y-=26*dt;}F.fx=F.fx.filter(f=>f.l>0);
  if(F.shake>0)F.shake=Math.max(0,F.shake-dt*20);
  if(!F.end&&F.t>=0){if(A.hp<=0)finish(false);else if(B.hp<=0)finish(true);}}
 function anim2(e,dt,foe){if(e.hp<=0&&F.end){if(e.st_!=='dead'){e.st_='dead';e.ft=0;}e.ft+=dt*10;e.f=Math.min(5,Math.floor(e.ft));return;}
  if(e.st_==='walk'){e.ft+=dt*10;e.f=1+(Math.floor(e.ft)%8);}
  else if(e.st_==='idle'){e.f=0;e.ft=0;}
  else if(e.st_==='atk'){const n=e.meta.n||6;e.ft+=dt*(n>8?20:14);e.f=Math.floor(e.ft);
   if(!e.done&&e.f>=Math.floor(n*(e.meta.a==='shoot'?.65:.5))){e.done=1;if(!F.end)basicHit(e,foe);}
   if(e.f>=n){e.st_='idle';e.f=0;e.ft=0;}}}
 // 그리기
 const BG=document.createElement('canvas');
 function bakeBG(){BG.width=W;BG.height=HH+40;const g=BG.getContext('2d');
  g.fillStyle='#1b1a22';g.fillRect(0,0,W,HH+40);
  // 뒷벽
  for(let y=0;y<70;y+=14)for(let x=(y/14%2)*16;x<W;x+=32){g.fillStyle=`hsl(240,8%,${20+((x*7+y*3)%9)}%)`;g.fillRect(x,y,31,13);}
  g.fillStyle='#0008';g.fillRect(0,62,W,10);
  // 쇠창살 문
  for(const gx of [W/2-60]){g.fillStyle='#120f14';g.fillRect(gx,8,120,60);g.strokeStyle='#6b6a72';g.lineWidth=3;for(let i=0;i<=6;i++){g.beginPath();g.moveTo(gx+i*20,8);g.lineTo(gx+i*20,68);g.stroke();}g.beginPath();g.moveTo(gx,24);g.lineTo(gx+120,24);g.stroke();}
  // 바닥 돌
  for(let y=72;y<HH+40;y+=20)for(let x=((y/20)%2)*20;x<W;x+=40){g.fillStyle=`hsl(30,10%,${26+((x*13+y*7)%8)}%)`;g.fillRect(x,y,39,19);}
  // 모래 결투장
  const gr=g.createRadialGradient(CX,CY,20,CX,CY,RX);gr.addColorStop(0,'#9b8360');gr.addColorStop(1,'#6e5c44');
  g.save();g.scale(1,RY/RX);g.beginPath();g.arc(CX,CY*RX/RY,RX+14,0,7);g.fillStyle='#3a3029';g.fill();g.beginPath();g.arc(CX,CY*RX/RY,RX,0,7);g.restore();
  g.save();g.translate(0,0);g.beginPath();g.ellipse(CX,CY,RX,RY,0,0,7);g.fillStyle=gr;g.fill();g.restore();
  g.strokeStyle='#c9a45c88';g.lineWidth=2;g.beginPath();g.ellipse(CX,CY,RX-8,RY-6,0,0,7);g.stroke();
  g.strokeStyle='#c9a45c55';g.beginPath();g.ellipse(CX,CY,40,20,0,0,7);g.stroke();
  for(let i=0;i<180;i++){const a=Math.random()*7,r=Math.sqrt(Math.random());g.fillStyle=Math.random()<.5?'#0000001a':'#ffffff12';g.fillRect(CX+Math.cos(a)*RX*r,CY+Math.sin(a)*RY*r,2,1);}
  // 기둥
  for(const px of [30,W-30]){g.fillStyle='#4a4652';g.fillRect(px-14,20,28,HH-10);g.fillStyle='#5c5866';g.fillRect(px-14,20,6,HH-10);g.fillStyle='#2c2a32';g.fillRect(px-18,HH+4,36,12);}}
 bakeBG();
 const TORCH=[[30,40],[W-30,40]];
 function render(){cam();const g=X2;g.setTransform(1,0,0,1,0,0);g.fillStyle='#0d0c12';g.fillRect(0,0,C2.width,C2.height);
  const sh=F.shake?rr(-F.shake,F.shake):0;g.setTransform(SC,0,0,SC,OX+sh*SC,OY);g.imageSmoothingEnabled=false;g.drawImage(BG,0,0);
  const t=performance.now()/1000;for(const [x,y] of TORCH){const fl=.8+Math.sin(t*9+x)*.1+Math.random()*.08;const gr=g.createRadialGradient(x,y,2,x,y,60*fl);gr.addColorStop(0,'#ffcf6a99');gr.addColorStop(1,'#ffcf6a00');g.fillStyle=gr;g.fillRect(x-70,y-70,140,140);g.fillStyle='#ffb347';g.beginPath();g.ellipse(x,y,4,7*fl,0,0,7);g.fill();}
  for(const f of F.fx)if(f.k==='mark'){g.globalAlpha=.5;g.strokeStyle=f.c;g.lineWidth=2;g.beginPath();g.ellipse(f.x,f.y,f.r,f.r*.5,0,0,7);g.stroke();g.globalAlpha=1;}
  const ents=[F.A,F.B].sort((a,b)=>a.y-b.y);for(const e of ents)drawF(g,e);
  for(const s of F.shots){g.fillStyle=s.c;g.shadowColor=s.c;g.shadowBlur=8;g.beginPath();g.arc(s.x,s.y,s.sz,0,7);g.fill();g.shadowBlur=0;}
  for(const f of F.fx){const p=1-f.l/f.l0;g.globalAlpha=Math.max(0,f.l/f.l0);
   if(f.k==='ring'){g.strokeStyle=f.c;g.lineWidth=3;g.beginPath();g.ellipse(f.x,f.y-6,f.r*(.4+.6*p),f.r*(.4+.6*p)*.55,0,0,7);g.stroke();}
   else if(f.k==='slash'){const [dx,dy]=DVv[f.d],a0=Math.atan2(dy,dx);g.strokeStyle=f.c;g.lineWidth=4;g.beginPath();g.arc(f.x,f.y-24,Math.min(60,f.r)*.8,a0-1+p*.6,a0+.6+p*.6);g.stroke();}
   else if(f.k==='line'){g.strokeStyle=f.c;g.lineWidth=10*(1-p)+2;g.beginPath();g.moveTo(f.x,f.y-12);g.lineTo(f.x+(f.tx-f.x)*Math.min(1,p*2),f.y-12+(f.ty-f.y)*Math.min(1,p*2));g.stroke();}
   else if(f.k==='hit'){g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,10*(1-p)+3,0,7);g.fill();}
   else if(f.k==='trail'){g.fillStyle=f.c;g.beginPath();g.ellipse(f.x,f.y-20,18*(1-p)+4,26*(1-p)+4,0,0,7);g.fill();}
   else if(f.k==='txt'){g.font=`bold ${f.big===2?11:f.big?16:12}px Galmuri11, sans-serif`;g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText(f.t,f.x,f.y);g.fillStyle=f.c;g.fillText(f.t,f.x,f.y);}
   g.globalAlpha=1;}
  g.setTransform(1,0,0,1,0,0);}
 function drawF(g,e){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(e.x,e.y-2,12,5,0,0,7);g.fill();
  // 발밑 표시: 나는 파랑, 상대는 빨강
  g.strokeStyle=e.me?'#5ab0ff':'#ff5a5a';g.lineWidth=1.5;g.beginPath();g.ellipse(e.x,e.y-2,16,7,0,0,7);g.stroke();
  if(!e.sheet)return;if(e.hit>0&&((e.hit*30|0)%2))g.globalAlpha=.5;
  if(e.st_==='dead')g.drawImage(e.sheet,e.f*64,512,64,64,e.x-32,e.y-62,64,64);
  else if(e.st_==='atk')g.drawImage(e.sheet,Math.min(e.f,(e.meta.n||6)-1)*128,576+e.d*128,128,128,e.x-64,e.y-94,128,128);
  else g.drawImage(e.sheet,e.f*128,e.d*128,128,128,e.x-64,e.y-94,128,128);
  g.globalAlpha=1;if(e.stun>0){g.fillStyle='#ffd34a';g.font='12px sans-serif';g.textAlign='center';g.fillText('💫',e.x,e.y-66);}
  g.font='bold 10px Galmuri11, sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText(e.nick,e.x,e.y+12);g.fillStyle=e.me?'#bfe0ff':'#ffc9c0';g.fillText(e.nick,e.x,e.y+12);}
 function hudU(){const A=F.A,B=F.B;$('arHm').style.width=(100*A.hp/A.max)+'%';$('arHf').style.width=(100*B.hp/B.max)+'%';
  $('arHmT').textContent=fmt(Math.ceil(A.hp))+' / '+fmt(Math.round(A.max));$('arHfT').textContent=fmt(Math.ceil(B.hp))+' / '+fmt(Math.round(B.max));
  $('arTm').textContent=Math.max(0,Math.ceil(TIME-Math.max(0,F.t)));$('arTm').classList.toggle('low',TIME-F.t<10);
  $('arPotN').textContent=A.pot;$('arPot').disabled=A.pot<=0;
  $('arSks').querySelectorAll('button').forEach(b=>{const id=A.s.qs[+b.dataset.k],s=SKBY[id],left=(A.cd[id]||0)-F.t,tot=s.cd*(1-Math.min(40,A.st.cdr||0)/100);
   b.querySelector('i').style.height=left>0?(100*left/tot)+'%':'0';b.classList.toggle('far',!canCast(A,B,id)&&!['buff','heal'].includes(s.t));});}
 async function finish(win,timeup){if(!F||F.end)return;F.end=1;F.endT=2;F.win=win;const o=F.o,dur=Math.max(0,F.t);
  if(timeup)msg(T('timeup'),2.2);
  const sc0=(ME&&ME.score)||1000;let r={delta:0};try{r=await API.result({opp:o.id,npc:o.npc?{score:o.score,cp:o.snap.cp,lv:o.snap.lv,cls:o.snap.cls}:null,win,dur:Math.round(dur*10)/10,rev:o.rev||0});}catch(e){err(e);}
  if(r&&r.me)ME=Object.assign(ME||{},r.me);
  let dia=0;const s=day();if(win&&(s.dia|0)<WIN_DIA_MAX){dia=Math.min(WIN_DIA,WIN_DIA_MAX-(s.dia|0));s.dia=(s.dia|0)+dia;DB.dia107=(DB.dia107|0)+dia;try{saveDB();}catch(e){}try{refreshSide();}catch(e){}}
  setTimeout(()=>{if(!F)return;const e=$('arEnd');
   H(e,`<div class="box ${win?'w':'l'}"><b>${win?'🏆 '+T('win'):T('lose')}</b><span>${esc(F.A.nick)} vs ${esc(o.nick)}</span>
    ${win&&o.rev?`<div class="rvw">⚔ ${T('rvWin')}</div>`:''}<div class="sc">${T('score')} <em>${(r.delta>0?'+':'')+(r.delta|0)}</em> → ${fmt((ME&&ME.score)||0)} ${tierB((ME&&ME.score)||0)}</div>
    ${(()=>{const a=tierI(sc0),b=tierI((ME&&ME.score)||0);if(a===b)return '';const t=TIERS[b];return `<div class="tch ${b>a?'up':'dn'}">${T(b>a?'tierUp':'tierDn',{t:t.i+' '+(t.n[LG()]||t.n.en)})}</div>`;})()}
    ${win?(dia?`<div class="dia">💎 ${T('dia')} +${dia}</div>`:`<div class="dia off">${T('diaCap')}</div>`):''}
    <button id="arBack">${T('back')}</button></div>`);
   e.style.display='flex';$('arBack').onclick=closeFight;},1200);
  try{log('🏟️ '+T('title')+': '+(win?T('win'):T('lose'))+' vs '+o.nick+' ('+(r.delta>0?'+':'')+(r.delta|0)+')',win?'g':'s');}catch(e){}}
 function closeFight(){F=null;ov.style.display='none';joy.id=null;joy.x=joy.y=0;OPPS=null;RANK=null;LOG=null;pan.style.display='flex';draw();load();}
 // 게임 돌리는 고리: 결투장 켜져 있으면 세계는 멈추고 결투장만 돌려요
 {const _lp=loop;let lt=0;loop=function(t){if(F){const dt=Math.min(.05,(t-(lt||t))/1000);lt=t;try{step(dt);render();hudU();}catch(e){console.error(e);}requestAnimationFrame(loop);return;}lt=0;_lp(t);};}
 window.AR142={snap,API,MOCK,PV,wkKey,tierI,trainees,get F(){return F;},startFight,step,think};

 const css=document.createElement('style');css.textContent=`
#pAr142{left:50%;transform:translateX(-50%);width:min(620px,calc(100% - 16px));bottom:auto;max-height:calc(100% - 60px)}
#pAr142 .pb{overflow:auto;padding:8px;display:flex;flex-direction:column;gap:8px}
.ar-me{display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:8px;background:linear-gradient(90deg,rgba(201,164,92,.18),rgba(40,46,66,.75));border:1px solid var(--brass,#c9a45c)}
.ar-me canvas{width:56px;height:56px;image-rendering:pixelated;background:#1a1f2c;border-radius:6px;flex:none}
.ar-me .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;font-size:11.5px;color:#cfd3e2}
.ar-me .tx small{color:#9aa0b8;font-size:10px}.ar-me .tx b{font-size:15px;color:#ffe9b0}.ar-me em{font-style:normal;color:#ffd34a;font-weight:700}
.ar-me .tries{display:flex;flex-direction:column;align-items:center;gap:3px;flex:none;text-align:center}
.ar-me .tries small{font-size:10px;color:#9aa0b8}.ar-me .tries>b{font-size:22px;color:#7fe08a;line-height:1}
.ar-me .tries button{font-size:10.5px;padding:3px 6px;line-height:1.25}
.ar-tabs{display:flex;gap:4px}.ar-tabs button{flex:1;padding:6px 0;font-size:12.5px;opacity:.7}.ar-tabs button.on{opacity:1;border-color:var(--brass,#c9a45c);color:#ffe9b0}
.ar-sub{font-size:12px;color:#cfd3e2;padding:0 2px}
.ar-wait{padding:24px;text-align:center;color:#9aa0b8;font-size:12px}
.ar-opps{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.ar-opp{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:16px 6px 8px;border-radius:8px;background:rgba(40,46,66,.75);border:1px solid #3a4458;font-size:10.5px;color:#aab0c6;text-align:center}
.ar-opp .tag{position:absolute;top:-1px;left:50%;transform:translateX(-50%);padding:1px 10px;border-radius:0 0 6px 6px;color:#14161d;font-weight:700;font-size:10.5px}
.ar-opp canvas{width:64px;height:64px;image-rendering:pixelated}
.ar-opp b{font-size:13px;color:#f1ead8;overflow-wrap:anywhere}
.ar-opp button{margin-top:4px;width:100%;padding:5px 0;font-weight:700;display:flex;flex-direction:column;align-items:center;line-height:1.2}
.ar-opp button small{font-weight:400;font-size:9.5px;color:#ffd34a}
.ar-row{display:flex;align-items:center;gap:8px}.ar-row button{flex:none;padding:5px 10px;font-size:11.5px}.ar-note{font-size:10.5px;color:#9aa0b8}
.ar-wk{display:flex;flex-direction:column;gap:2px;padding:6px 8px;border-radius:6px;border:1px dashed #c9a45c88;font-size:10.5px;color:#cfd3e2}.ar-wk b{color:#ffe9b0;font-size:11.5px}
.ar-rank{display:flex;flex-direction:column;gap:3px}
.ar-r{display:grid;grid-template-columns:26px 32px 1fr 64px 60px 50px;align-items:center;gap:6px;padding:3px 6px;border-radius:6px;background:rgba(40,46,66,.6);font-size:11px;color:#aab0c6}
.ar-r.me{background:rgba(90,176,255,.18);border:1px solid #5ab0ff88}
.ar-r em{font-style:normal;text-align:center;font-weight:700;color:#cfd3e2}.ar-r em.n1{color:#ffd34a}.ar-r em.n2{color:#d8dde8}.ar-r em.n3{color:#e0a070}
.ar-r canvas{width:32px;height:32px;image-rendering:pixelated}.ar-r b{color:#f1ead8;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ar-r .cp{text-align:right}.ar-r .sc{text-align:right;color:#ffd34a;font-weight:700}
.ar-log{display:flex;flex-direction:column;gap:3px}
.ar-l{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;background:rgba(40,46,66,.6);font-size:11.5px;color:#cfd3e2}.ar-l span{flex:1}.ar-l em{font-style:normal;font-weight:700}.ar-l.w em{color:#7fe08a}.ar-l.l em{color:#ff7a6a}.ar-l small{color:#9aa0b8;font-size:10px}
.ar-mock{font-size:10px;color:#ffb36a;text-align:center;opacity:.85}
.ar-nick{position:fixed;inset:0;z-index:300;background:#000a;display:flex;align-items:center;justify-content:center}
.ar-nick .box{width:min(340px,calc(100% - 24px));background:#232838;border:1px solid var(--brass,#c9a45c);border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:8px;color:#f1ead8;font-size:12.5px;text-align:center}
.ar-nick .box p{margin:0;color:#cfd3e2;line-height:1.5}.ar-nick input{font-size:16px;padding:8px;border-radius:6px;border:1px solid #4a5470;background:#151925;color:#fff;text-align:center}
.ar-nick .er{color:#ff8a7a;font-size:11px;min-height:14px}.ar-nick button{padding:7px 0;font-weight:700}.ar-nick .r2{display:flex;gap:8px}.ar-nick .r2 button{flex:1}.ar-nick .red{background:#7a2a24}
#ar142{position:fixed;inset:0;z-index:250;display:none;background:#0d0c12;touch-action:none;user-select:none;-webkit-user-select:none}
#ar142 #arC{position:absolute;inset:0;width:100%;height:100%}
#ar142 .top{position:absolute;left:0;right:0;top:calc(6px + env(safe-area-inset-top));display:flex;align-items:flex-start;justify-content:center;gap:10px;padding:0 calc(10px + env(safe-area-inset-left));pointer-events:none}
#ar142 .hp{display:flex;align-items:center;gap:6px;width:min(300px,38vw)}#ar142 .hp>div{flex:1;display:flex;flex-direction:column;gap:2px}
#ar142 .hp canvas{width:40px;height:40px;image-rendering:pixelated;background:#1a1f2c;border-radius:6px;border:1px solid #fff3;flex:none}
#ar142 .hp b{font-size:12px;color:#fff;text-shadow:0 1px 2px #000}#ar142 .foe>div{align-items:flex-end}
#ar142 .hp i{display:block;width:100%;height:12px;border-radius:6px;background:#2a1a1e;border:1px solid #000;overflow:hidden}
#ar142 .hp s{display:block;height:100%;background:linear-gradient(#7fe08a,#3c9a4c);transition:width .15s}#ar142 .foe s{background:linear-gradient(#ff8a7a,#c0392b);margin-left:auto}
#ar142 .hp small{font-size:9.5px;color:#cfd3e2}
#ar142 .tm{min-width:44px;text-align:center;font-size:22px;font-weight:700;color:#ffe9b0;text-shadow:0 2px 3px #000;padding-top:4px}#ar142 .tm.low{color:#ff6b5a}
#arQuit{position:absolute;left:calc(8px + env(safe-area-inset-left));bottom:calc(8px + env(safe-area-inset-bottom));font-size:11px;padding:4px 10px;opacity:.8}
#arStick{position:absolute;width:100px;height:100px;border-radius:50%;background:#ffffff14;border:2px solid #ffffff33;display:none;pointer-events:none}
#arStick i{position:absolute;left:30px;top:30px;width:40px;height:40px;border-radius:50%;background:#ffffff55}
#ar142 .ctl{position:absolute;right:calc(10px + env(safe-area-inset-right));bottom:calc(10px + env(safe-area-inset-bottom));display:flex;flex-direction:column;align-items:flex-end;gap:8px}
#ar142 .sks{display:grid;grid-template-columns:repeat(3,48px);gap:6px}
#ar142 .sks button{position:relative;width:48px;height:48px;padding:3px;border-radius:10px;overflow:hidden;background:#232838cc}
#ar142 .sks button svg{width:100%;height:100%}#ar142 .sks button i{position:absolute;left:0;right:0;bottom:0;background:#000a;pointer-events:none}
#ar142 .sks button b{position:absolute;right:3px;top:1px;font-size:9px;color:#fff;text-shadow:0 1px 1px #000}#ar142 .sks button.far{filter:grayscale(.6) brightness(.7)}
#ar142 .row{display:flex;gap:8px;align-items:flex-end}
#arAtk{width:76px;height:76px;border-radius:50%;font-size:15px;font-weight:700;background:radial-gradient(#8a3a2a,#4a1a14);border:2px solid #ffb36a}
#arAuto{width:52px;height:52px;border-radius:50%;font-size:11px;font-weight:700}#arAuto.on{background:#2c6a3a;border-color:#7fe08a;color:#dfffe4}
#arPot{width:52px;height:52px;border-radius:50%;font-size:18px;position:relative}#arPot small{position:absolute;right:4px;bottom:2px;font-size:10px}
#arMsg{position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);padding:8px 18px;border-radius:8px;background:#000b;color:#ffe9b0;font-size:18px;font-weight:700;display:none;pointer-events:none;text-align:center;max-width:80%}
#arEnd{position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:#0008}
#arEnd .box{min-width:240px;padding:16px 22px;border-radius:12px;background:#232838;border:2px solid #c9a45c;display:flex;flex-direction:column;align-items:center;gap:6px;color:#cfd3e2;font-size:12px}
#arEnd .box.w{border-color:#ffd34a;box-shadow:0 0 30px #ffd34a55}#arEnd .box.l{border-color:#8a8f9e}
#arEnd .box>b{font-size:26px;color:#ffe9b0}#arEnd .box.l>b{color:#cfd3e2}
#arEnd .sc{font-size:14px}#arEnd .sc em{font-style:normal;font-weight:700;color:#ffd34a}#arEnd .dia{font-size:14px;color:#9fe8ff}#arEnd .dia.off{font-size:11px;color:#9aa0b8}
#arEnd button{margin-top:6px;padding:7px 24px;font-weight:700}
.ar-tier{display:inline-block;padding:0 6px;border-radius:8px;border:1px solid var(--tc);color:var(--tc);font-size:10px;font-weight:700;line-height:15px;white-space:nowrap;vertical-align:middle}
.ar-tier.big{font-size:11px;line-height:17px;margin-left:4px}
.ar-me .nx{color:#9aa0b8;font-size:9.5px}
.ar-who{font-style:normal;font-size:9.5px;padding:0 6px;border-radius:6px;line-height:15px}.ar-who.pc{background:#2a5a9a;color:#dbeaff}.ar-who.npc{background:#4a4f60;color:#cfd3e2}
.ar-opp.npc{background:rgba(40,46,66,.5)}
.ar-tabs button{position:relative}.ar-tabs .dot{position:absolute;right:8px;top:6px;width:8px;height:8px;border-radius:50%;background:#d9342a}
.ar-l span small{display:block;color:#9aa0b8;font-size:10px}.ar-l button{flex:none;padding:4px 8px;font-size:11px;font-weight:700;display:flex;flex-direction:column;align-items:center;line-height:1.2;border-color:#ff7a6a}
.ar-l button small{font-weight:400;font-size:9px;color:#ffd34a}.ar-l .rvd{font-size:10.5px;color:#9aa0b8}
.ar-wk .tl{display:flex;flex-wrap:wrap;gap:4px;margin-top:3px}
#arEnd .rvw{font-size:15px;color:#ff9a7a;font-weight:700}#arEnd .tch{font-size:14px;font-weight:700}#arEnd .tch.up{color:#7fe08a}#arEnd .tch.dn{color:#ff9a7a}
@media (max-height:420px){#ar142 .sks{grid-template-columns:repeat(6,42px)}#ar142 .sks button{width:42px;height:42px}#arAtk{width:64px;height:64px}#arAuto,#arPot{width:46px;height:46px}}
@media (max-width:520px){.ar-r{grid-template-columns:22px 28px 1fr 52px 46px;font-size:10.5px}.ar-r .cp{display:none}.ar-r canvas{width:28px;height:28px}}
`;document.head.appendChild(css);
})();
