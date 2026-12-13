/* ===================== 처음 10분 · 레벨 15 목표 (사용자 2026-12-13) =====================
   iOS 유지율 1일 2% → 사용자 '1(처음 10분), 4(Lv15 전 목표) 전부 다듬자'.
   1) 출석부: 1장을 끝내기 전(새 캐릭터)에는 저절로 열지 않아요. 1장을 끝내면 그때 저절로 열려요. 메뉴 → 출석은 언제든.
      이 블록의 보상 창이 떠 있을 때도 저절로 열지 않고, 창이 닫힌 뒤 열려요.
   2) 첫 싸움 앞당기기: '한밤의 피난'(Q01_02)에서 주민 곁에 쥐마물이 1마리씩 나와 나를 쫓아와요.
   3) AUTO 사냥: 지금 메인 퀘스트 몬스터가 근처(700px)에 있으면 그것부터 잡아요. 나를 때리는 몬스터가 바로 곁에 있으면 그대로.
   4) 첫 보스: 척후대장 붉은발을 처음 잡으면 내 직업 '새벽' 무기(희귀) 1개 + '바로 장착' 창.
   5) Lv.15 목표: 퀘스트 칸 아래 '🏆 Lv.15 투기장 열림' 막대(누르면 설명), 레벨업 창에 '투기장까지 N레벨',
      15가 되는 순간 '투기장이 열렸어요! [가 보기]' 창(한 번만), 메뉴 투기장 단추에 'Lv.15' 자물쇠 표.
   저장: P.ob143 {boss1, ar15} 만 더해요 (pxclassic2 그대로). 글자는 17개 언어 TX, 만든 글은 data-noi18n.
   이 블록은 tools/onboard143/apply.sh 로 game/index.html 맨 끝에 붙어요. 다른 apply.sh를 다시 돌린 뒤에는 이것도 다시 돌려 주세요. */
(function(){
 const OPEN_LV=15;
 const LG=()=>window.LANG||'ko';
 const TX={
  goal:{ko:'🏆 Lv.15 투기장 열림',en:'🏆 Arena opens at Lv.15',ja:'🏆 Lv.15で闘技場オープン','zh-TW':'🏆 Lv.15 開放競技場','zh-HK':'🏆 Lv.15 開放競技場',es:'🏆 Arena en Nv.15',pt:'🏆 Arena no Nv.15',de:'🏆 Arena ab Lv.15',fr:'🏆 Arène au Nv.15',it:'🏆 Arena al Lv.15',ru:'🏆 Арена с ур.15',tr:'🏆 Arena Sv.15\'te açılır',id:'🏆 Arena buka di Lv.15',th:'🏆 สนามประลองเปิดที่ Lv.15',vi:'🏆 Đấu trường mở ở Lv.15',pl:'🏆 Arena od poz. 15',nl:'🏆 Arena vanaf Lv.15'},
  now:{ko:'지금 Lv.{n}',en:'Now Lv.{n}',ja:'現在 Lv.{n}','zh-TW':'目前 Lv.{n}','zh-HK':'目前 Lv.{n}',es:'Ahora Nv.{n}',pt:'Agora Nv.{n}',de:'Jetzt Lv.{n}',fr:'Actuel Nv.{n}',it:'Ora Lv.{n}',ru:'Сейчас ур.{n}',tr:'Şimdi Sv.{n}',id:'Sekarang Lv.{n}',th:'ตอนนี้ Lv.{n}',vi:'Hiện tại Lv.{n}',pl:'Teraz poz. {n}',nl:'Nu Lv.{n}'},
  infoT:{ko:'투기장',en:'Arena',ja:'闘技場','zh-TW':'競技場','zh-HK':'競技場',es:'Arena',pt:'Arena',de:'Arena',fr:'Arène',it:'Arena',ru:'Арена',tr:'Arena',id:'Arena',th:'สนามประลอง',vi:'Đấu trường',pl:'Arena',nl:'Arena'},
  info:{ko:'레벨 15가 되면 열려요. 다른 기사들의 캐릭터와 1:1로 겨루고, 이기면 다이아를 받아요. 매주 순위 보상은 1위 💎100!',
   en:'Opens at Level 15. Duel other knights\' characters 1-on-1 and earn diamonds for wins. Weekly ranking reward: 💎100 for 1st!',
   ja:'レベル15で開放。ほかの騎士のキャラクターと1対1で戦い、勝つとダイヤがもらえます。毎週のランキング報酬は1位 💎100！',
   'zh-TW':'等級 15 開放。與其他騎士的角色 1 對 1 對決，獲勝可得鑽石。每週排名獎勵第 1 名 💎100！',
   'zh-HK':'等級 15 開放。與其他騎士的角色 1 對 1 對決，勝出可得鑽石。每週排名獎勵第 1 名 💎100！',
   es:'Se abre en el nivel 15. Lucha 1 contra 1 con personajes de otros caballeros y gana diamantes. Premio semanal del ranking: ¡💎100 al 1.º!',
   pt:'Abre no nível 15. Duele 1 contra 1 com personagens de outros cavaleiros e ganhe diamantes. Prêmio semanal do ranking: 💎100 para o 1º!',
   de:'Öffnet ab Level 15. Kämpfe 1 gegen 1 gegen Figuren anderer Ritter und gewinne Diamanten. Wöchentliche Ranglistenbelohnung: 💎100 für Platz 1!',
   fr:'Ouvre au niveau 15. Affrontez en 1 contre 1 les personnages d\'autres chevaliers et gagnez des diamants. Récompense hebdo du classement : 💎100 pour le 1er !',
   it:'Si apre al livello 15. Sfida 1 contro 1 i personaggi di altri cavalieri e vinci diamanti. Premio settimanale in classifica: 💎100 al 1°!',
   ru:'Открывается на 15 уровне. Сражайтесь 1 на 1 с персонажами других рыцарей и получайте алмазы за победы. Награда недели за 1-е место: 💎100!',
   tr:'Seviye 15\'te açılır. Diğer şövalyelerin karakterleriyle bire bir dövüş, kazanınca elmas al. Haftalık sıralama ödülü: 1.\'ye 💎100!',
   id:'Terbuka di Level 15. Duel 1 lawan 1 dengan karakter ksatria lain dan dapatkan berlian saat menang. Hadiah peringkat mingguan: 💎100 untuk juara 1!',
   th:'เปิดที่เลเวล 15 ดวล 1 ต่อ 1 กับตัวละครของอัศวินคนอื่น ชนะแล้วได้เพชร รางวัลอันดับประจำสัปดาห์ ที่ 1 รับ 💎100!',
   vi:'Mở ở cấp 15. Đấu 1 chọi 1 với nhân vật của các hiệp sĩ khác, thắng nhận kim cương. Thưởng xếp hạng tuần: hạng 1 nhận 💎100!',
   pl:'Otwiera się na poziomie 15. Walcz 1 na 1 z postaciami innych rycerzy i zdobywaj diamenty. Cotygodniowa nagroda rankingu: 💎100 za 1. miejsce!',
   nl:'Opent op level 15. Duelleer 1 tegen 1 met personages van andere ridders en verdien diamanten. Wekelijkse ranglijstbeloning: 💎100 voor de 1e!'},
  ok:{ko:'알겠어요',en:'Got it',ja:'わかりました','zh-TW':'知道了','zh-HK':'知道了',es:'Entendido',pt:'Entendi',de:'Verstanden',fr:'Compris',it:'Capito',ru:'Понятно',tr:'Anladım',id:'Mengerti',th:'เข้าใจแล้ว',vi:'Đã hiểu',pl:'Rozumiem',nl:'Begrepen'},
  lvl:{ko:'🏆 투기장까지 {n}레벨',en:'🏆 {n} more levels to the Arena',ja:'🏆 闘技場まであと{n}レベル','zh-TW':'🏆 距離競技場還差 {n} 級','zh-HK':'🏆 距離競技場還差 {n} 級',es:'🏆 Faltan {n} niveles para la Arena',pt:'🏆 Faltam {n} níveis para a Arena',de:'🏆 Noch {n} Level bis zur Arena',fr:'🏆 Encore {n} niveaux avant l\'Arène',it:'🏆 Ancora {n} livelli per l\'Arena',ru:'🏆 До арены ещё {n} ур.',tr:'🏆 Arenaya {n} seviye kaldı',id:'🏆 {n} level lagi ke Arena',th:'🏆 อีก {n} เลเวลถึงสนามประลอง',vi:'🏆 Còn {n} cấp nữa tới Đấu trường',pl:'🏆 Jeszcze {n} poz. do Areny',nl:'🏆 Nog {n} levels tot de Arena'},
  lvl1:{ko:'🏆 다음 레벨에 투기장이 열려요!',en:'🏆 The Arena opens next level!',ja:'🏆 次のレベルで闘技場オープン！','zh-TW':'🏆 下一級開放競技場！','zh-HK':'🏆 下一級開放競技場！',es:'🏆 ¡La Arena se abre en el próximo nivel!',pt:'🏆 A Arena abre no próximo nível!',de:'🏆 Die Arena öffnet im nächsten Level!',fr:'🏆 L\'Arène ouvre au prochain niveau !',it:'🏆 L\'Arena si apre al prossimo livello!',ru:'🏆 Арена откроется на следующем уровне!',tr:'🏆 Arena bir sonraki seviyede açılıyor!',id:'🏆 Arena terbuka di level berikutnya!',th:'🏆 เลเวลถัดไปสนามประลองจะเปิด!',vi:'🏆 Cấp sau sẽ mở Đấu trường!',pl:'🏆 Arena otworzy się na następnym poziomie!',nl:'🏆 De Arena opent bij het volgende level!'},
  openT:{ko:'🏆 투기장이 열렸어요!',en:'🏆 The Arena is open!',ja:'🏆 闘技場がオープンしました！','zh-TW':'🏆 競技場開放了！','zh-HK':'🏆 競技場開放了！',es:'🏆 ¡La Arena está abierta!',pt:'🏆 A Arena está aberta!',de:'🏆 Die Arena ist geöffnet!',fr:'🏆 L\'Arène est ouverte !',it:'🏆 L\'Arena è aperta!',ru:'🏆 Арена открыта!',tr:'🏆 Arena açıldı!',id:'🏆 Arena sudah terbuka!',th:'🏆 สนามประลองเปิดแล้ว!',vi:'🏆 Đấu trường đã mở!',pl:'🏆 Arena jest otwarta!',nl:'🏆 De Arena is open!'},
  open:{ko:'다른 기사들과 겨루고 다이아를 받아요. 도전은 하루 2번 무료예요.',en:'Duel other knights and earn diamonds. 2 free challenges every day.',ja:'ほかの騎士と戦ってダイヤを手に入れよう。挑戦は1日2回無料です。','zh-TW':'與其他騎士對決並獲得鑽石。每天可免費挑戰 2 次。','zh-HK':'與其他騎士對決並獲得鑽石。每日可免費挑戰 2 次。',es:'Lucha contra otros caballeros y gana diamantes. 2 desafíos gratis al día.',pt:'Duele com outros cavaleiros e ganhe diamantes. 2 desafios grátis por dia.',de:'Kämpfe gegen andere Ritter und verdiene Diamanten. Täglich 2 kostenlose Herausforderungen.',fr:'Affrontez d\'autres chevaliers et gagnez des diamants. 2 défis gratuits par jour.',it:'Sfida altri cavalieri e guadagna diamanti. 2 sfide gratis al giorno.',ru:'Сражайтесь с другими рыцарями и получайте алмазы. 2 бесплатных вызова в день.',tr:'Diğer şövalyelerle dövüş ve elmas kazan. Günde 2 ücretsiz meydan okuma.',id:'Duel dengan ksatria lain dan dapatkan berlian. 2 tantangan gratis setiap hari.',th:'ดวลกับอัศวินคนอื่นและรับเพชร ท้าประลองฟรีวันละ 2 ครั้ง',vi:'Đấu với các hiệp sĩ khác và nhận kim cương. Mỗi ngày 2 lượt khiêu chiến miễn phí.',pl:'Walcz z innymi rycerzami i zdobywaj diamenty. 2 darmowe wyzwania dziennie.',nl:'Duelleer met andere ridders en verdien diamanten. Elke dag 2 gratis uitdagingen.'},
  go:{ko:'가 보기',en:'Go now',ja:'行ってみる','zh-TW':'前往','zh-HK':'前往',es:'Ir ahora',pt:'Ir agora',de:'Hingehen',fr:'Y aller',it:'Vai ora',ru:'Перейти',tr:'Şimdi git',id:'Pergi',th:'ไปเลย',vi:'Đi ngay',pl:'Idź teraz',nl:'Nu gaan'},
  later:{ko:'나중에',en:'Later',ja:'あとで','zh-TW':'稍後','zh-HK':'稍後',es:'Más tarde',pt:'Mais tarde',de:'Später',fr:'Plus tard',it:'Più tardi',ru:'Позже',tr:'Sonra',id:'Nanti',th:'ไว้ทีหลัง',vi:'Để sau',pl:'Później',nl:'Later'},
  bossT:{ko:'첫 보스 보상!',en:'First Boss Reward!',ja:'初ボス討伐報酬！','zh-TW':'首位頭目獎勵！','zh-HK':'首位頭目獎勵！',es:'¡Recompensa del primer jefe!',pt:'Recompensa do primeiro chefe!',de:'Belohnung für den ersten Boss!',fr:'Récompense du premier boss !',it:'Ricompensa del primo boss!',ru:'Награда за первого босса!',tr:'İlk patron ödülü!',id:'Hadiah Bos Pertama!',th:'รางวัลบอสตัวแรก!',vi:'Phần thưởng trùm đầu tiên!',pl:'Nagroda za pierwszego bossa!',nl:'Beloning eerste baas!'},
  boss:{ko:'척후대장 붉은발을 물리쳤어요! 내 직업 무기를 받았어요.',en:'You defeated {b}! You got a weapon for your class.',ja:'{b}を倒しました！自分の職業の武器をもらいました。','zh-TW':'擊敗了{b}！獲得了你職業的武器。','zh-HK':'擊敗了{b}！獲得了你職業的武器。',es:'¡Has derrotado a {b}! Recibiste un arma de tu clase.',pt:'Você derrotou {b}! Ganhou uma arma da sua classe.',de:'Du hast {b} besiegt! Du hast eine Waffe deiner Klasse erhalten.',fr:'Vous avez vaincu {b} ! Vous recevez une arme de votre classe.',it:'Hai sconfitto {b}! Hai ricevuto un\'arma della tua classe.',ru:'Вы победили: {b}! Вы получили оружие своего класса.',tr:'{b} yenildi! Sınıfına uygun bir silah aldın.',id:'Kamu mengalahkan {b}! Kamu mendapat senjata untuk kelasmu.',th:'ชนะ {b} แล้ว! ได้รับอาวุธสำหรับอาชีพของคุณ',vi:'Bạn đã hạ {b}! Bạn nhận được vũ khí cho nghề của mình.',pl:'Pokonano: {b}! Otrzymujesz broń swojej klasy.',nl:'Je hebt {b} verslagen! Je krijgt een wapen voor je klasse.'},
  rare:{ko:'희귀',en:'Rare',ja:'レア','zh-TW':'稀有','zh-HK':'稀有',es:'Raro',pt:'Raro',de:'Selten',fr:'Rare',it:'Raro',ru:'Редкое',tr:'Nadir',id:'Langka',th:'หายาก',vi:'Hiếm',pl:'Rzadki',nl:'Zeldzaam'},
  atk:{ko:'공격',en:'ATK',ja:'攻撃','zh-TW':'攻擊','zh-HK':'攻擊',es:'ATQ',pt:'ATQ',de:'ANG',fr:'ATQ',it:'ATT',ru:'АТК',tr:'SAL',id:'SER',th:'โจมตี',vi:'CÔNG',pl:'ATK',nl:'AAN'},
  equip:{ko:'바로 장착',en:'Equip now',ja:'すぐ装備','zh-TW':'立即裝備','zh-HK':'立即裝備',es:'Equipar ya',pt:'Equipar agora',de:'Jetzt anlegen',fr:'Équiper',it:'Equipaggia ora',ru:'Надеть',tr:'Hemen kuşan',id:'Pakai sekarang',th:'สวมใส่เลย',vi:'Trang bị ngay',pl:'Załóż teraz',nl:'Nu uitrusten'},
  eqd:{ko:'장착했어요!',en:'Equipped!',ja:'装備しました！','zh-TW':'已裝備！','zh-HK':'已裝備！',es:'¡Equipado!',pt:'Equipado!',de:'Angelegt!',fr:'Équipé !',it:'Equipaggiato!',ru:'Надето!',tr:'Kuşanıldı!',id:'Dipakai!',th:'สวมใส่แล้ว!',vi:'Đã trang bị!',pl:'Założono!',nl:'Uitgerust!'}
 };
 const T=(k,o)=>{const e=TX[k]||{};let s=e[LG()]||e.en||e.ko||k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s;};
 const H=(el,h)=>{if(window.rawHTML)rawHTML(el,h);else el.innerHTML=h;};
 const tr=s=>{try{return window.trEN?window.trEN(s):s;}catch(e){return s;}};
 const OB=()=>{P.ob143=P.ob143||{};return P.ob143;};
 const talking=()=>typeof talk!=='undefined'&&!!talk;

 {const st=document.createElement('style');st.textContent=`
#qtrack .g143{display:block;margin-top:4px;padding-top:4px;border-top:1px dashed rgba(231,200,134,.35);font-size:11px;color:#f3d98a;cursor:pointer}
#qtrack .g143 .r{display:flex;justify-content:space-between;gap:6px}#qtrack .g143 small{color:#aab;font-size:10px}
#qtrack .g143 i{display:block;height:4px;margin-top:3px;border-radius:2px;background:rgba(255,255,255,.12);overflow:hidden}
#qtrack .g143 i b{display:block;height:100%;background:linear-gradient(90deg,#c9a35a,#ffd34a)}
#stLv .g143l{margin-top:4px;font-size:12px;color:#ffd34a}
#mAr142{position:relative}#mAr142.lk143{opacity:.6}#mAr142.lk143::after{content:'🔒 Lv.15';position:absolute;top:2px;right:2px;font-size:9px;line-height:1;padding:2px 3px;border-radius:4px;background:rgba(0,0,0,.7);color:#ffd34a}
.m143{position:absolute;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.55)}
.m143 .bx{width:min(340px,calc(100% - 32px));background:linear-gradient(180deg,#1d2436,#141a28);border:2px solid #e7c886;border-radius:12px;padding:14px 16px;color:#e8e4d8;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.6)}
.m143 h3{margin:0 0 6px;font-size:17px;color:#ffd34a}.m143 p{margin:6px 0;font-size:13px;line-height:1.5}
.m143 .it{display:flex;align-items:center;gap:10px;justify-content:center;margin:10px 0;padding:8px;border-radius:8px;background:rgba(74,168,255,.12);border:1px solid #4aa8ff}
.m143 .it .ic{width:32px;height:32px;transform:scale(1.3)}.m143 .it b{color:#4aa8ff}.m143 .it small{display:block;color:#cfd3e0}
.m143 .bt{display:flex;gap:8px;justify-content:center;margin-top:10px}
.m143 button{font:inherit;font-size:13px;padding:7px 16px;border-radius:8px;border:1px solid #7a6a3a;background:#2a2416;color:#e8d8a8;cursor:pointer}
.m143 button.ok{background:linear-gradient(180deg,#ffd34a,#c9a35a);color:#2a1a00;border-color:#ffd34a;font-weight:700}`;document.head.appendChild(st);}
 function modal(html,btns){closeAll&&closeAll();const d=document.createElement('div');d.className='m143';d.setAttribute('data-noi18n','1');
  H(d,'<div class="bx">'+html+'<div class="bt"></div></div>');const bt=d.querySelector('.bt');
  btns.forEach(([t,f,ok])=>{const b=document.createElement('button');b.textContent=t;if(ok)b.className='ok';b.onclick=e=>{e.stopPropagation();d.remove();if(f)f();};bt.appendChild(b);});
  d.addEventListener('pointerdown',e=>e.stopPropagation());($('view')||document.body).appendChild(d);return d;}
 // 대화·다른 창이 없을 때 띄우기
 const later=[];function whenFree(f){later.push(f);}
 setInterval(()=>{try{if(!later.length||!P||talking()||document.querySelector('.m143'))return;
  if(document.querySelector('.pan[style*="display: flex"]'))return;const f=later.shift();f();}catch(e){}},700);

 // ---------- 1) 출석부: 1장 끝나기 전에는 저절로 열지 않기 ----------
 const hold=()=>!!(P&&P.q&&(P.q.i|0)<6);
 const busy=()=>!!document.querySelector('.m143');
 let held=0;
 if(typeof openAtt125==='function'){const _oa=openAtt125;let man=0;
  window.openAtt125=openAtt125=function(){if(!man&&(hold()||busy())){held=1;return;}return _oa.apply(this,arguments);};
  const b=$('mAtt');if(b)b.onclick=()=>{man=1;try{openAtt125();}finally{man=0;}};}
 setInterval(()=>{try{if(held&&P&&!hold()&&!busy()){held=0;if(typeof ATTSEEN125!=='undefined')ATTSEEN125='';}}catch(e){}},1500);

 // ---------- 2) 한밤의 피난: 주민 곁 쥐마물 ----------
 const escDone=new Set();
 function escTick(){const q=qCur();if(!q||q.id!=='Q01_02'||P.q.st!=='go'){escDone.clear();return;}
  for(const n of npcs){if(n.esc==null||n.fol||escDone.has(n.esc)||dist(n,hero)>300)continue;escDone.add(n.esc);
   const M=MOB.rat;if(!M)continue;let x=n.x+40,y=n.y+10;for(let t=0;t<20&&blocked({m:1},x,y);t++){x=n.x+rnd(-60,60);y=n.y+rnd(-50,50);}
   if(blocked({m:1},x,y))continue;mobs.push(ent({k:M.spr||'rat',m:M,x,y,hp:M.hp,hx:x,hy:y,wt:rnd(0,1),cd:1,ob143:1}));}
  for(const m of mobs)if(m.ob143&&m.st!=='dead'&&!m.angry&&dist(m,hero)<150&&!inTown(hero,-10))m.angry=1;}

 // ---------- 3) AUTO: 메인 퀘스트 몬스터 먼저 ----------
 if(typeof pickTarget==='function'){const _pt=pickTarget;
  pickTarget=function(){let k=null;try{const q=qCur();if(q&&P.q&&P.q.st==='go'&&q.goal&&q.goal.kill)k=q.goal.kill;}catch(e){}
   if(k&&!mobs.some(m=>m.angry&&m.st!=='dead'&&dist(m,hero)<110)){const keep=mobs;let r=null;
    try{mobs=keep.filter(m=>m.m&&m.m.id===k&&m.st!=='dead'&&dist(m,hero)<700);if(mobs.length)r=_pt.apply(this,arguments);}finally{mobs=keep;}
    if(r)return r;}
   return _pt.apply(this,arguments);};}

 // ---------- 4) 첫 보스 확정 무기 ----------
 function bossGear(){const c=P.cls;if(c==='warrior')return 'd1_sword';if(c==='mage')return 'd1_staff';
  const w=baseOf81(P.eq&&P.eq.weapon||''),g=GEAR[w]||{};return (RANGED[w]||RANGED[g.src])?'d1_bow':'d1_dagger';}
 function giveBoss(){const k=bossGear();if(!GEAR[k])return;const iid=addGear81(k,'event',{r:3});if(!iid)return;save();try{refreshSide();}catch(e){}
  const g=GEAR[k],rec=(P.inv||{})[iid]||{};
  whenFree(()=>modal('<h3>🎁 '+T('bossT')+'</h3><p>'+T('boss',{b:tr((MOB.rboss||{}).n||'')})+'</p><div class="it"><div class="ic" style="background-image:url(g/_icons.png);image-rendering:pixelated;'+iconCss(k)+'"></div><div><b>['+T('rare')+'] '+tr(g.n)+'</b><small>'+T('atk')+' +'+(g.atk||0)+'</small></div></div>',
   [[T('later'),null],[T('equip'),()=>{try{if(P.bag[iid]&&P.eq[g.s]!==iid){equip(iid);toast(T('eqd'),'g');save();refreshSide();}}catch(e){}},1]]));}
 const _qe=qEvent;qEvent=function(t,w,n){const q0=qCur();const r=_qe.apply(this,arguments);
  try{if(t==='kill'&&w==='rboss'&&P&&!OB().boss1&&q0&&q0.id==='Q01_06'){OB().boss1=1;giveBoss();}}catch(e){}return r;};

 // ---------- 5) Lv.15 목표 ----------
 const goalOn=()=>P&&(P.lv|0)<OPEN_LV;
 function infoPop(){modal('<h3>🏆 '+T('infoT')+' · Lv.'+OPEN_LV+'</h3><p>'+T('info')+'</p><p style="color:#ffd34a">'+T('now',{n:P.lv|0})+'</p>',[[T('ok'),null,1]]);}
 function drawGoal(){const el=$('qtrack');if(!el||!P)return;let g=el.querySelector('.g143');
  if(!goalOn()){if(g)g.remove();return;}
  const need=needExp(P.lv)||1,f=Math.max(0,Math.min(1,((P.lv-1)+Math.min(1,(P.exp||0)/need))/(OPEN_LV-1)));
  const h='<span class="r"><span>'+T('goal')+'</span><small>'+T('now',{n:P.lv|0})+'</small></span><i><b style="width:'+Math.round(f*100)+'%"></b></i>';
  if(!g){g=document.createElement('div');g.className='g143';g.setAttribute('data-noi18n','1');g.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();infoPop();});el.appendChild(g);}
  if(g._h!==h){H(g,h);g._h=h;}}
 if(typeof drawQT==='function'){const _dq=drawQT;drawQT=function(){const r=_dq.apply(this,arguments);try{drawGoal();}catch(e){}return r;};}
 if(typeof lvUpFx==='function'){const _lf=lvUpFx;lvUpFx=function(lv0){const r=_lf.apply(this,arguments);
  try{const box=document.querySelector('#stLv .lu-in');if(box&&P.lv<OPEN_LV){const d=document.createElement('div');d.className='g143l';d.setAttribute('data-noi18n','1');d.textContent=OPEN_LV-P.lv===1?T('lvl1'):T('lvl',{n:OPEN_LV-P.lv});box.appendChild(d);}
   if(lv0<OPEN_LV&&P.lv>=OPEN_LV&&!OB().ar15){OB().ar15=1;save();setTimeout(()=>whenFree(()=>modal('<h3>'+T('openT')+'</h3><p>'+T('open')+'</p>',[[T('later'),null],[T('go'),()=>{try{openAr142();}catch(e){}},1]])),2600);}
   drawGoal();}catch(e){}return r;};}
 setInterval(()=>{try{if(!P)return;if((P.lv|0)>=OPEN_LV&&!OB().ar15)OB().ar15=1;
  const b=$('mAr142');if(b)b.classList.toggle('lk143',(P.lv|0)<OPEN_LV);drawGoal();escTick();}catch(e){}},1000);
 setInterval(()=>{try{if(P&&typeof playing!=='undefined'&&playing)escTick();}catch(e){}},250);
})();
