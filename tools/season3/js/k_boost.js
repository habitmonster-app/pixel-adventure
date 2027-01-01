// ===== 2026-12-21 사용자 요청 '전부 다 보강': 16~20장 서브 퀘스트 · 시즌 3 장비 겉모습 · 보스 전리품 =====
// 저장: 전부 P.g3 안 (sq = 서브 퀘스트 상태, tr = 받은 전리품). 기존 저장은 그대로 열려요.

// ----- 1) 장비 겉모습: 독뿌리 수호 방어구는 전용 그림(옥빛 갑옷 + 금빛 장갑·장화), 무기·장신구는 옥빛 -----
{const TCG=['s3g',140,.6,.42],TCW=['s3w',150,.55,.46];
 const M={s3_helm:'hat_helmet_s3',s3_armor:'torso_armour_s3',s3_legs:'legs_armour_s3',s3_boots:'feet_armour_s3',s3_glove:'arms_armour_s3'};
 for(const k in M){const g=GEAR[k],s=M[k];if(!g||!S3GZ[s])continue;g.src=s;g.z=S3GZ[s];g.tc=TCG;TINT[s+'@s3g']=gimg(s);}   // 이미 색이 칠해진 그림이라 다시 칠하지 않아요
 GEAR.s3_boots.tc=GEAR.s3_glove.tc=['s3g2',45,.6,.5];TINT['feet_armour_s3@s3g2']=gimg('feet_armour_s3');TINT['arms_armour_s3@s3g2']=gimg('arms_armour_s3');
 for(const k of ['s3_sword','s3_dagger','s3_bow','s3_staff','s3_neck','s3_ring'])if(GEAR[k])GEAR[k].tc=TCW;}

// ----- 2) 보스 전리품: 보스마다 하나, 처음 이기면 반드시 받아요 (이미 이긴 저장은 들어올 때 받아요) -----
// 세트 밖 자리(허리띠·머리 장식·어깨·얼굴·망토)라 독뿌리 정화 세트와 같이 입을 수 있어요. 능력치는 고정.
const TR3=[['s3t_krag','belt_belly','늪지기의 비늘 허리띠','belt',{def:12,hp:110},['s3tk',95,.5,.36],'boss16','크라그'],
 ['s3t_mic','hat_accessory_plumage','포자여왕의 화관','deco',{def:8,hp:150},['s3tm',290,.6,.62],'boss17','미셀라'],
 ['s3t_beld','shoulders_pauldrons','수호상의 석견갑','shoulder',{def:26,hp:120},['s3tb',175,.28,.56],'boss18','벨드락'],
 ['s3t_varg','facial_mask_plain','흑수정 가면','face',{atk:8,crit:5},['s3tv',268,.55,.42],'boss19','바르곤'],
 ['s3t_morga','cape_tattered','역병사도의 망토','cape',{atk:10,def:12,hp:200},['s3tg',112,.7,.36],'seal20','모르가']];
for(const [k,src,n,s,st,tc] of TR3){const b=GEAR[src];if(!b||GEAR[k])continue;GEAR[k]=Object.assign({},b,{n,s,t:5,src,tc,cls:[],d1:1,def:0,atk:0,hp:0},st);}
function trophy3(){if(!P||!P.g3)return;const f=g3();for(const [k,,n,,,,flag,who] of TR3){if(!f[flag]||(f.tr&&f.tr[k]))continue;f.tr=f.tr||{};f.tr[k]=1;
  if(addGear81(k,'boss')){toast('보스 전리품: '+n+' ('+who+')','g');try{pop(hero.x,hero.y-80,'전리품 획득!','#ffe08a');}catch(e){}}save();refreshSide();}}
{const _c=capSync3;capSync3=function(){_c();if(P&&P.g3&&!G3.bs&&!G3.talking&&now()-(G3.trT||0)>2){G3.trT=now();trophy3();}};}

// ----- 3) 서브 퀘스트: 장마다 2개, 야영지 '의뢰 게시판'에서 받고 보상도 거기서 받아요 -----
// [id, 지역, 맡긴 사람, 이름, 종류(kill 처치 / mat 퀘스트 중 얻은 재료), 대상, 개수, 경험치, 골드, 덤(해독제·재료), 설명]
const SQ3L=[['S16a','D161','마렌','늪 모기 소탕','kill','s3mosq',8,2200,900,{pot:2},'야영지까지 날아드는 검은늪 모기를 줄여 줘.'],
 ['S16b','D161','엘리아','정화잎 넉넉히','mat','s3leaf',6,2200,900,{pot:3},'해독제를 넉넉히 만들게 정화잎을 더 모아 줘요.'],
 ['S17a','D171','하린','균사 늑대 사냥','kill','s3wolf',8,2500,1050,{s3leaf:3},'약초꾼들이 다니는 길에 균사 늑대가 늘었어요.'],
 ['S17b','D171','하린','늪철 캐 오기','mat','s3iron',5,2500,1050,{s3spore:1},'쉼터 울타리를 고칠 늪철이 필요해요.'],
 ['S18a','D181','마렌','갑각충 몰아내기','kill','s3crab',8,2700,1150,{s3iron:3},'수로를 막는 침수 갑각충을 몰아내 줘.'],
 ['S18b','D181','엘리아','맑은 정화수정','mat','s3cry',5,2700,1150,{pot:3},'성소 제단을 닦을 정화수정을 모아 줘요.'],
 ['S19a','D191','우르반','감시구 끄기','kill','s3eye',8,2900,1250,{s3cry:2},'연구소를 지켜보는 실험소 감시구를 부숴 주게.'],
 ['S19b','D191','우르반','감염병사 잠재우기','kill','s3sol',8,2900,1250,{s3blk:1},'흑수정에 물든 옛 동료들을 쉬게 해 주게.'],
 ['S20a','D201','카이렌','독뿌리 기사 꺾기','kill','s3knight',8,3200,1400,{s3cry:2},'제단을 지키는 독뿌리 기사의 수를 줄이자.'],
 ['S20b','D201','루미아','주술을 끊어라','kill','s3sham',6,3200,1400,{s3blk:1},'부패 주술사가 문에 힘을 보내고 있어요.']];
const sq3S=id=>{const f=g3();f.sq=f.sq||{};return f.sq[id]||(f.sq[id]={st:'none',c:0});};
const sq3Nm=q=>(q[4]==='kill'?MOB[q[5]].n+' ':MAT[q[5]].n+' ');
const sq3Goal=q=>sq3Nm(q)+q[6]+(q[4]==='kill'?'마리':'개');
const sq3Rw=q=>'경험치 '+q[7]+' · '+q[8]+'골드'+Object.entries(q[9]).map(([k,n])=>' · '+(k==='pot'?'해독제':MAT[k].n)+' '+n).join('');
function sq3Add(kind,what,n){if(!P||!P.g3||!P.g3.sq)return;let ch=0;for(const q of SQ3L){if(q[4]!==kind||q[5]!==what)continue;const o=P.g3.sq[q[0]];if(!o||o.st!=='go')continue;
  o.c=Math.min(q[6],(o.c|0)+n);ch=1;if(o.c>=q[6]){o.st='ready';toast('서브 퀘스트 「'+q[3]+'」 완료! 의뢰 게시판에서 보상을 받아요','g');}}
 if(ch)setTimeout(()=>{try{drawQT();}catch(e){}},0);}
{const _k=onKill27;onKill27=function(m){_k(m);try{const id=m.m&&m.m.id;if(id&&!m.dec3)sq3Add('kill',id,1);setTimeout(trophy3,900);}catch(e){}};
 const _a=addMat;addMat=function(k,n){_a(k,n);try{if(n>0)sq3Add('mat',k,n);}catch(e){}};}
function sq3Take(q){const o=sq3S(q[0]);if(o.st!=='none')return;o.st='go';o.c=0;toast('새 서브 퀘스트: '+q[3],'g');save();drawQT();board3();}
function sq3Done(q){const o=sq3S(q[0]);if(o.st!=='ready')return;o.st='done';gainExp(q[7]);P.gold+=q[8];
 for(const [k,n] of Object.entries(q[9])){if(k==='pot'){P.pot=P.pot||{};P.pot.pot_cure=(P.pot.pot_cure|0)+n;}else addMat(k,n);}
 toast('서브 퀘스트 보상: '+sq3Rw(q),'g');burst(hero.x,hero.y-30,'#ffe08a',16,110,2,36);save();refreshSide();board3();}
function board3(){const L=SQ3L.filter(q=>q[1]===RGN.cur);if(!L.length)return;const B=[],T=[];
 for(const q of L){const o=sq3S(q[0]);T.push(['['+q[2]+'] '+q[3]+' · '+sq3Goal(q),q[10],'보상: '+sq3Rw(q)]);
  if(o.st==='none')B.push(['받기 · '+q[3],()=>sq3Take(q)]);
  else if(o.st==='go')B.push(['진행 중 · '+q[3]+' '+o.c+'/'+q[6],()=>toast(sq3Nm(q)+o.c+'/'+q[6],'w')]);
  else if(o.st==='ready')B.push(['보상 받기 · '+q[3],()=>sq3Done(q)]);
  else B.push(['완료 · '+q[3],()=>toast('이미 끝낸 의뢰예요','w')]);}
 B.push(['닫기',()=>closeFac()]);facMenu({n:'의뢰 게시판 (서브 퀘스트)'},'야영지 사람들이 붙여 둔 의뢰예요. 끝낸 의뢰는 여기서 보상을 받아요.',B);
 try{const hi=$('fmB').querySelector('.fm-hi');for(const t of T){const d=document.createElement('p');d.className='fm-hi';d.style.margin='8px 0 0';
   t.forEach((x,i)=>{const e=document.createElement(i?'span':'b');e.style.display='block';e.textContent=x;d.appendChild(e);});hi.after(d);}
  const P2=[...$('fmB').querySelectorAll('p.fm-hi')];if(P2.length===3)P2[0].after(P2[2]);}catch(e){}}
window.board3=board3;
// 게시판 자리: 야영지 모닥불 왼쪽
for(const id of S3ID){const r=R3x(id);if(!r||!r.camp)continue;
 SP5.push({cd:0,z:'s3',hide:1,g5:1,g3:1,pers:1,k:'sq3',si:'sq'+id,r3:id,x:tx5(r.camp[0]-3),y:(r.camp[1]+2)*TS-6,lb:'의뢰 게시판',T:.4,on:()=>board3()});}
const sq3Mark=()=>{let m='';for(const q of SQ3L){if(q[1]!==RGN.cur)continue;const st=sq3S(q[0]).st;if(st==='ready')return '?';if(st==='none')m='!';}return m;};
// 게시판 그림 (귀환석과 같은 때에 그려요)
{const _r=retStone3;retStone3=function(){_r();if(!in3())return;const n=SP5.find(n=>n.g3&&n.k==='sq3'&&n.r3===RGN.cur);if(!n)return;
 const x0=Math.round(n.x-cam.x),y0=Math.round(n.y-cam.y-4);if(x0<-40||x0>VW+40||y0<-70||y0>VH+40)return;
 X.save();X.translate(x0,y0);X.scale(1.5,1.5);X.fillStyle='rgba(0,0,0,.28)';X.beginPath();X.ellipse(0,2,13,4,0,0,7);X.fill();
 X.fillStyle='#4a321c';X.fillRect(-10,-20,3,22);X.fillRect(7,-20,3,22);X.fillStyle='#6b4a2a';X.fillRect(-12,-24,24,17);X.fillStyle='#8a6238';X.fillRect(-11,-23,22,15);
 X.fillStyle='#4a321c';X.fillRect(-13,-26,26,3);X.fillStyle='#efe6c8';X.fillRect(-9,-21,7,9);X.fillStyle='#e6d8a8';X.fillRect(1,-20,7,8);
 X.fillStyle='#7a6a4a';X.fillRect(-8,-19,5,1);X.fillRect(-8,-17,5,1);X.fillRect(-8,-15,4,1);X.fillRect(2,-18,5,1);X.fillRect(2,-16,4,1);X.fillStyle='#c84040';X.fillRect(-6,-22,2,2);X.fillRect(4,-21,2,2);X.restore();
 const m=sq3Mark();if(m){const b=Math.sin(now()*4)*2;X.font='900 16px system-ui';X.textAlign='center';X.fillStyle='#000';X.fillText(m,x0+1,y0-46+b);X.fillStyle=m==='?'?'#7fe0ff':'#ffd34a';X.fillText(m,x0,y0-47+b);}};}
// 추적창: 받은 서브 퀘스트 줄 (기존 '서브' 표시와 같은 모양)
{const _d=drawQT;drawQT=function(){_d();const el=$('qtrack');if(!el||!P||!P.g3||!P.g3.sq)return;el.querySelectorAll('.sq3l').forEach(e=>e.remove());
 for(const q of SQ3L){const o=P.g3.sq[q[0]];if(!o||(o.st!=='go'&&o.st!=='ready'))continue;const s=document.createElement('span');s.className='sq27 sq3l'+(o.st==='ready'?' rd':'');
  const i=document.createElement('i');i.className='qtag sub';i.textContent='서브';s.appendChild(i);s.appendChild(document.createTextNode(q[3]+': '+(o.st==='ready'?'의뢰 게시판에서 보상 받기':sq3Nm(q)+o.c+'/'+q[6])));
  const tp=el.querySelector('.tp3');if(tp)el.insertBefore(s,tp);else el.appendChild(s);}};}

// ===== 2026-12-22 실전 점검 뒤 추가: 왕성에서 마지막 야영지로 바로 돌아가기 =====
// 시즌 3 지역에 있는 동안 그 지역을 기억해 두고(P.g3.lastR), 왕성에 있을 때 추적창에 버튼을 보여 줘요. 값은 퀘스트 순간이동과 같은 방식(200골드 고정).
const CAMPG3=200;
{const _c=capSync3;capSync3=function(){_c();try{if(P&&P.g3&&in3()&&P.g3.lastR!==RGN.cur){P.g3.lastR=RGN.cur;}}catch(e){}};}
const campBack3=()=>!!(P&&P.g3&&P.g3.lastR&&S3ID.includes(P.g3.lastR)&&RGN.cur==='D72'&&!RGN.busy&&hero.st!=='dead'&&!talk&&!riaFree3());
{const _d=drawQT;drawQT=function(){_d();const el=$('qtrack');if(!el||!P)return;let b=el.querySelector('.tpc3');
 if(!campBack3()){if(b)b.remove();return;}
 const lb='⚡ 마지막 야영지로 돌아가기 · '+RN3[P.g3.lastR].split(' · ')[0]+' ('+CAMPG3+'골드)';
 if(!b){b=document.createElement('button');b.className='tp45 tpc3';
  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!campBack3())return;if(P.gold<CAMPG3){toast('골드가 모자라요 ('+CAMPG3+' 골드 필요)','w');return;}
   const id=P.g3.lastR,n=SP5.find(n=>n.g3&&n.k==='ret3'&&n.r3===id);if(!n)return;P.gold-=CAMPG3;auto=null;SQAUTO=null;toast('✨ '+RN3[id].split(' · ')[0]+' 야영지로 순간이동 (-'+CAMPG3+' 골드)','g');
   linkGo5({rid:id,land:[Math.floor(n.x/TS)-2,Math.floor(n.y/TS)+1],n:RN3[id].split(' · ')[0]+' 야영지'});save();});}
 if(b.textContent!==lb)b.textContent=lb;if(el.lastChild!==b)el.appendChild(b);};}
