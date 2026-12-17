/* ===================== 플레이 통계 (사용자 2026-12-17, 다이스 서바이버처럼) =====================
   중요한 순간을 숫자로만 이 폰에 모아 두었다가 묶어서 우리 서버(투기장 서버 /ev)로 보내요.
   - 이름·닉네임·캐릭터 이름·위치·연락처는 안 보내요. 기기 번호는 투기장과 같은 무작위 번호(DB.dev142)예요.
   - 서버는 180일 지나면 지워요 (server/arena-worker/src/stats.js 에 순간 목록과 숫자 뜻이 있어요).
   - 모아 둔 줄은 게임 저장(pxclassic2)과 따로 pxstat145q 에 두고, 보내면 지워요(최대 600개, 넘으면 오래된 것부터 버림).
   - 서버가 바쁘거나 인터넷이 없으면 다음에 다시 보내요. 게임은 기다리지 않아요. */
(function(){
 const URL='https://bongin-arena.kimdeyer001.workers.dev/ev';
 const VER='1.1.11';               // 앱 버전 — 버전 올릴 때 tools/arena142 의 APPV 와 같이 바꿔요
 // 개인정보처리방침 시행일(2026-12-24 0시, 한국 시간) 전에는 아무것도 모으지 않아요
 const START=Date.UTC(2026,11,23,15,0,0);
 const QK='pxstat145q',SK='pxstat145',QMAX=600,SEND_MAX=150,EVERY=10*60000;
 const AD_CODE=p=>p==='dia_free'?1:p==='revive'?2:p==='scroll_daily'?3:p==='skill_reset'?4:/^dia_/.test(p)?5:p==='arena142'?6:/^chapter_\d/.test(p)?7:p==='chapter_off'?8:9;
 const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}};
 const S=ls(SK)||{};                // 이 기기에서 한 번만 보내는 것들 (k1 첫 처치 등)
 let Q=ls(QK);if(!Array.isArray(Q))Q=[];
 function ev(k,a,b,c){if(Date.now()<START)return;Q.push([k,Date.now(),a|0,b|0,c|0]);if(Q.length>QMAX)Q.splice(0,Q.length-QMAX);ls(QK,Q);}
 function devId(){if(!DB.dev142){DB.dev142='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);try{saveDB();}catch(e){}}return DB.dev142;}
 function chNow(){try{const cur=P&&P.q?P.q.i|0:0;let n=0;const last={};QUESTS.forEach((q,i)=>{last[q.ch||1]=i;});for(const c in last)if(cur>last[c])n=Math.max(n,+c);return n;}catch(e){return 0;}}
 let busy=0,lastSend=0;
 function flush(force){if(busy||!Q.length)return;const t=Date.now();if(!force&&t-lastSend<60000)return;lastSend=t;
  const part=Q.slice(0,SEND_MAX),n=part.length;busy=1;
  let body;try{body=JSON.stringify({e:part,lang:window.LANG||'ko',ver:VER,lv:P?P.lv|0:undefined,cls:P?P.cls:undefined,ch:P?chNow():undefined});}catch(e){busy=0;return;}
  let p;try{p=fetch(URL,{method:'POST',keepalive:true,headers:{'content-type':'application/json','x-dev':devId()},body});}catch(e){busy=0;return;}
  p.then(r=>{busy=0;if(r.ok){Q.splice(0,n);ls(QK,Q);if(Q.length)setTimeout(()=>flush(1),3000);}}).catch(()=>{busy=0;});}

 // ---- 앱 켬 / 앱 내림 (한 판 = 켜서 내릴 때까지) ----
 const isNew=!S.i&&!((DB.slots||[]).some(Boolean));S.i=1;ls(SK,S);
 let ses={t:Date.now(),die:0,up:0};
 ev('op',isNew?1:0,P?P.lv|0:0);
 function sesEnd(){const secs=Math.round((Date.now()-ses.t)/1000);if(secs<2)return;
  if(fight){ev('bq',fight.ch);fight.q=1;}
  ev('ses',Math.min(secs,6*3600),ses.die,ses.up);ses={t:Date.now(),die:0,up:0};}
 let hidden=document.hidden;
 document.addEventListener('visibilitychange',()=>{if(document.hidden===hidden)return;hidden=document.hidden;
  if(hidden){sesEnd();flush(1);}else{ses={t:Date.now(),die:0,up:0};ev('op',0,P?P.lv|0:0);setTimeout(()=>flush(0),5000);}});
 addEventListener('pagehide',()=>{if(!hidden){hidden=true;sesEnd();flush(1);}});
 setTimeout(()=>flush(1),8000);
 setInterval(()=>{if(!hidden&&Q.length&&Date.now()-lastSend>EVERY)flush(1);},30000);

 // ---- 이야기(프롤로그) 끝: 끝까지 봄 / 건너뜀 ----
 // 이야기 화면(.tt-story)이 보였다가 사라지면 끝. 건너뛰기를 눌렀으면 0
 let stSkip=0,stOn=false;
 setInterval(()=>{const on=!!document.querySelector('.tt-story');if(on&&!stOn)stSkip=0;if(!on&&stOn)ev('st',stSkip?0:1);stOn=on;},300);
 // ---- 누른 단추 (튜토리얼 건너뛰기·끄기, 쓰러진 창) — 원래 동작 전에 기록만 ----
 document.addEventListener('click',e=>{const el=e.target&&e.target.closest?e.target:null;if(!el)return;
  if(el.closest('.tt-skip'))stSkip=1;
  try{if(el.closest('#tut101 .ok,#tut101 .off')&&typeof TUT!=='undefined'&&TUT.id&&typeof TSTEP101!=='undefined'){const i=TSTEP101.findIndex(s=>s.id===TUT.id),s0=TSTEP101[i];
   if(el.closest('.off'))ev('toff',i);else if(s0&&!s0.ack)ev('tsk',i);}}catch(err){}
  const b=el.closest('#dead86 button');if(b)revWay=b.dataset.a==='ad'?1:b.dataset.a==='tk'?2:0;},true);

 // ---- 기사 만듦 ----
 if(typeof startGame==='function'){const _g=startGame;startGame=function(){let nw=false;try{nw=!DB.slots[SEL.slot];}catch(e){}
  const r=_g.apply(this,arguments);try{if(nw&&P)ev('nc',['warrior','rogue','mage'].indexOf(P.cls));}catch(e){}track();return r;};}
 // ---- 첫 몬스터 처치 (기기마다 한 번) ----
 if(typeof onKill27==='function'){const _k=onKill27;onKill27=function(){if(!S.k1){S.k1=1;ls(SK,S);ev('k1');}return _k.apply(this,arguments);};}
 // ---- 광고 (보상형은 끝까지 봐서 보상 받은 때만, 전면은 뜬 때) ----
 if(typeof showAd86==='function'){const _a=showAd86;showAd86=function(place,onOk){return _a.call(this,place,function(){ev('ad',AD_CODE(String(place||'')),1);return onOk&&onOk.apply(this,arguments);});};}
 function wrapInter(){const A=window.APP;if(!A||!A.ads||!A.ads.showInterstitial||A.ads._s145)return;const _i=A.ads.showInterstitial;A.ads._s145=1;
  A.ads.showInterstitial=function(place){return Promise.resolve(_i.apply(this,arguments)).then(r=>{if(r&&r.ok)ev('ad',AD_CODE(String(place||'')),2);return r;});};}
 // ---- 부활 ----
 let revWay=0,revived=0;
 if(typeof revive86==='function'){const _r=revive86;revive86=function(){revived=revWay||1;return _r.apply(this,arguments);};}

 // ---- 0.5초마다 살펴보기: 레벨·퀘스트·장·쓰러짐·보스 싸움 ----
 let who=null,lv0=0,q0=0,ch0=0,dead=false,fight=null,lostT=0;
 function track(){if(!P){who=null;return;}if(who===P)return;who=P;lv0=P.lv|0;q0=P.q?P.q.i|0:0;ch0=chNow();dead=hero.st==='dead';fight=null;}
 function bossNear(){try{return mobs.find(m=>m.m&&m.m.boss&&m.st!=='dead'&&m.angry&&Math.hypot(m.x-hero.x,m.y-hero.y)<650);}catch(e){return null;}}
 function fightEnd(r){if(!fight)return;ev('be',fight.ch,r,Math.round((Date.now()-fight.t)/1000));if(r===1)ev('bk',fight.ch);fight=null;}
 setInterval(()=>{wrapInter();if(typeof playing==='undefined'||!playing||!P||typeof hero==='undefined')return;track();
  const lv=P.lv|0;if(lv>lv0){for(let x=lv0+1;x<=lv;x++)ev('lv',x);ses.up+=lv-lv0;}lv0=lv;
  const qi=P.q?P.q.i|0:0;if(qi>q0)ev('q',qi);q0=qi;
  const ch=chNow();if(ch>ch0)for(let x=ch0+1;x<=ch;x++)ev('ch',x);ch0=ch;
  const d=hero.st==='dead';
  if(d&&!dead){ev('die',lv,ch+1,fight?1:0);ses.die++;revWay=0;revived=0;fightEnd(2);}
  else if(!d&&dead){ev('rv',revived||3);revived=0;}
  dead=d;
  if(fight){const m=fight.m;
   if(m.st==='dead')fightEnd(1);
   else if(!mobs.includes(m)||!m.angry||Math.hypot(m.x-hero.x,m.y-hero.y)>1200){lostT+=.5;if(lostT>=8)fightEnd(3);}else lostT=0;}
  if(!fight&&!d){const b=bossNear();if(b){fight={m:b,t:Date.now(),ch:ch+1};lostT=0;ev('bs',ch+1);}}
 },500);
})();
