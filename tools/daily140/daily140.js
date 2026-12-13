/* ===================== 매일 할 거리 (사용자 2026-12-03) =====================
   1) 오늘의 임무 3개: 몬스터 60마리 · 채집 10번 · 장비 강화 1번 시도
      - 하나 끝낼 때마다 💎5, 3개 모두 끝내면 보너스 💎10 + 강화주문서 2장
      - 이 기기 전체에서 하루 한 번(DB.dm140). 어느 캐릭터로 해도 같이 채워져요. 밤 12시에 새로 시작.
      - 날짜를 되돌리면(back127) 받기를 막아요.
   2) 오프라인 보상: 앱을 떠나 있던 시간(10분 이상, 최대 8시간)만큼 기사단이 대신 사냥한 셈 치고
      골드·경험치를 줘요. 캐릭터마다(P.off140 = 마지막으로 본 시각).
      - 1시간 = 내 레벨 근처 보통 몬스터 30마리 (직접 사냥의 약 5%)
      - 경험치는 8시간을 다 채워도 1레벨을 넘지 않게 묶어요.
   옛 저장엔 DB.dm140·P.off140이 없어도 괜찮아요(처음 들어올 때 만들어요).
   글자는 아래 TX140 (17개 언어)에서 골라요. 이 창들은 data-noi18n 이라 자동 번역을 안 거쳐요. */
(function(){
 const LG=()=>window.LANG||'ko';
 const TX140={
  title:{ko:'오늘의 임무',en:'Daily Missions',ja:'本日の任務','zh-TW':'今日任務','zh-HK':'今日任務',es:'Misiones diarias',pt:'Missões diárias',de:'Tägliche Aufträge',fr:'Missions du jour',it:'Missioni giornaliere',ru:'Задания дня',tr:'Günlük görevler',id:'Misi harian',th:'ภารกิจประจำวัน',vi:'Nhiệm vụ hằng ngày',pl:'Misje dnia',nl:'Dagelijkse missies'},
  menu:{ko:'임무',en:'Missions',ja:'任務','zh-TW':'任務','zh-HK':'任務',es:'Misiones',pt:'Missões',de:'Aufträge',fr:'Missions',it:'Missioni',ru:'Задания',tr:'Görevler',id:'Misi',th:'ภารกิจ',vi:'Nhiệm vụ',pl:'Misje',nl:'Missies'},
  kill:{ko:'몬스터 {n}마리 처치',en:'Defeat {n} monsters',ja:'モンスターを{n}体倒す','zh-TW':'擊敗{n}隻怪物','zh-HK':'擊敗{n}隻怪物',es:'Derrota {n} monstruos',pt:'Derrote {n} monstros',de:'Besiege {n} Monster',fr:'Vaincre {n} monstres',it:'Sconfiggi {n} mostri',ru:'Победите {n} монстров',tr:'{n} canavar yen',id:'Kalahkan {n} monster',th:'กำจัดมอนสเตอร์ {n} ตัว',vi:'Hạ {n} quái vật',pl:'Pokonaj {n} potworów',nl:'Versla {n} monsters'},
  gather:{ko:'채집 {n}번',en:'Gather {n} times',ja:'採取を{n}回','zh-TW':'採集{n}次','zh-HK':'採集{n}次',es:'Recoge {n} veces',pt:'Colete {n} vezes',de:'{n}× sammeln',fr:'Récolter {n} fois',it:'Raccogli {n} volte',ru:'Соберите ресурсы {n} раз',tr:'{n} kez topla',id:'Kumpulkan {n} kali',th:'เก็บเกี่ยว {n} ครั้ง',vi:'Thu thập {n} lần',pl:'Zbieraj {n} razy',nl:'Verzamel {n} keer'},
  enh:{ko:'장비 강화 {n}번 시도',en:'Attempt {n} gear enhancement',ja:'装備強化を{n}回試す','zh-TW':'嘗試裝備強化{n}次','zh-HK':'嘗試裝備強化{n}次',es:'Intenta mejorar equipo {n} vez',pt:'Tente reforçar equipamento {n} vez',de:'Ausrüstung {n}× verstärken',fr:'Tenter une amélioration d\'équipement ({n})',it:'Prova a potenziare l\'equipaggiamento {n} volta',ru:'Попробуйте усилить снаряжение {n} раз',tr:'{n} kez ekipman güçlendirmeyi dene',id:'Coba penguatan gear {n} kali',th:'ลองเสริมอุปกรณ์ {n} ครั้ง',vi:'Thử cường hóa trang bị {n} lần',pl:'Spróbuj ulepszyć sprzęt {n} raz',nl:'Probeer {n}× uitrusting te versterken'},
  claim:{ko:'받기',en:'Claim',ja:'受け取る','zh-TW':'領取','zh-HK':'領取',es:'Reclamar',pt:'Resgatar',de:'Abholen',fr:'Récupérer',it:'Riscuoti',ru:'Забрать',tr:'Al',id:'Klaim',th:'รับ',vi:'Nhận',pl:'Odbierz',nl:'Ophalen'},
  claimed:{ko:'받았어요',en:'Claimed',ja:'受け取り済み','zh-TW':'已領取','zh-HK':'已領取',es:'Reclamado',pt:'Resgatado',de:'Abgeholt',fr:'Récupéré',it:'Riscosso',ru:'Получено',tr:'Alındı',id:'Diklaim',th:'รับแล้ว',vi:'Đã nhận',pl:'Odebrano',nl:'Opgehaald'},
  bonus:{ko:'3개 모두 끝내면 보너스',en:'Bonus for finishing all 3',ja:'3つすべて達成でボーナス','zh-TW':'完成全部3項的獎勵','zh-HK':'完成全部3項的獎勵',es:'Bonus por completar las 3',pt:'Bônus por concluir as 3',de:'Bonus für alle 3',fr:'Bonus pour les 3',it:'Bonus per tutte e 3',ru:'Бонус за все 3',tr:'3 görevin hepsi için bonus',id:'Bonus selesaikan ketiganya',th:'โบนัสเมื่อทำครบ 3 อย่าง',vi:'Thưởng khi xong cả 3',pl:'Bonus za wszystkie 3',nl:'Bonus voor alle 3'},
  note:{ko:'밤 12시에 새 임무가 나와요. 이 기기의 모든 캐릭터가 함께 채워요.',en:'New missions at midnight. All characters on this device share progress.',ja:'夜12時に新しい任務が出ます。この端末のキャラ全員で進めます。','zh-TW':'午夜12點會出現新任務。此裝置的所有角色共用進度。','zh-HK':'午夜12點會出現新任務。此裝置的所有角色共用進度。',es:'Nuevas misiones a medianoche. Todos los personajes de este dispositivo comparten el progreso.',pt:'Novas missões à meia-noite. Todos os personagens deste aparelho compartilham o progresso.',de:'Neue Aufträge um Mitternacht. Alle Charaktere auf diesem Gerät teilen den Fortschritt.',fr:'Nouvelles missions à minuit. Tous les personnages de cet appareil partagent la progression.',it:'Nuove missioni a mezzanotte. Tutti i personaggi di questo dispositivo condividono i progressi.',ru:'Новые задания в полночь. Прогресс общий для всех персонажей на устройстве.',tr:'Yeni görevler gece yarısı gelir. Bu cihazdaki tüm karakterler ilerlemeyi paylaşır.',id:'Misi baru muncul tengah malam. Semua karakter di perangkat ini berbagi progres.',th:'ภารกิจใหม่มาตอนเที่ยงคืน ทุกตัวละครในเครื่องนี้ใช้ความคืบหน้าร่วมกัน',vi:'Nhiệm vụ mới lúc nửa đêm. Mọi nhân vật trên máy này dùng chung tiến độ.',pl:'Nowe misje o północy. Wszystkie postacie na tym urządzeniu dzielą postęp.',nl:'Nieuwe missies om middernacht. Alle personages op dit apparaat delen de voortgang.'},
  done:{ko:'임무 완료: {t}',en:'Mission complete: {t}',ja:'任務達成: {t}','zh-TW':'任務完成:{t}','zh-HK':'任務完成:{t}',es:'Misión completada: {t}',pt:'Missão concluída: {t}',de:'Auftrag erfüllt: {t}',fr:'Mission accomplie : {t}',it:'Missione completata: {t}',ru:'Задание выполнено: {t}',tr:'Görev tamamlandı: {t}',id:'Misi selesai: {t}',th:'ภารกิจสำเร็จ: {t}',vi:'Hoàn thành nhiệm vụ: {t}',pl:'Misja wykonana: {t}',nl:'Missie voltooid: {t}'},
  date:{ko:'기기 날짜를 확인해 주세요',en:'Please check your device date',ja:'端末の日付を確認してください','zh-TW':'請確認裝置日期','zh-HK':'請確認裝置日期',es:'Revisa la fecha del dispositivo',pt:'Verifique a data do aparelho',de:'Bitte prüfe das Gerätedatum',fr:'Vérifiez la date de l\'appareil',it:'Controlla la data del dispositivo',ru:'Проверьте дату на устройстве',tr:'Cihaz tarihini kontrol edin',id:'Periksa tanggal perangkat',th:'โปรดตรวจสอบวันที่ของเครื่อง',vi:'Hãy kiểm tra ngày trên máy',pl:'Sprawdź datę urządzenia',nl:'Controleer de datum van je apparaat'},
  dia:{ko:'다이아',en:'Diamonds',ja:'ダイヤ','zh-TW':'鑽石','zh-HK':'鑽石',es:'Diamantes',pt:'Diamantes',de:'Diamanten',fr:'Diamants',it:'Diamanti',ru:'Алмазы',tr:'Elmas',id:'Berlian',th:'เพชร',vi:'Kim Cương',pl:'Diamenty',nl:'Diamanten'},
  scroll:{ko:'강화주문서',en:'Enhance Scrolls',ja:'強化の巻物','zh-TW':'強化卷軸','zh-HK':'強化卷軸',es:'Pergaminos de Mejora',pt:'Pergaminhos de Reforço',de:'Verstärkungsrollen',fr:'Parchemins d\'amélioration',it:'Pergamene di Potenziamento',ru:'Свитки усиления',tr:'Güçl. Parşömeni',id:'Gulungan Penguat',th:'ม้วนเสริมพลัง',vi:'Cuộn Cường Hóa',pl:'Zwoje Ulepszenia',nl:'Versterkrollen'},
  gold:{ko:'골드',en:'Gold',ja:'ゴールド','zh-TW':'金幣','zh-HK':'金幣',es:'Oro',pt:'Ouro',de:'Gold',fr:'Or',it:'Oro',ru:'Золото',tr:'Altın',id:'Emas',th:'ทอง',vi:'Vàng',pl:'Złoto',nl:'Goud'},
  exp:{ko:'경험치',en:'EXP',ja:'EXP','zh-TW':'經驗值','zh-HK':'經驗值',es:'EXP',pt:'EXP',de:'EXP',fr:'EXP',it:'EXP',ru:'ОПЫТ',tr:'EXP',id:'EXP',th:'EXP',vi:'EXP',pl:'EXP',nl:'EXP'},
  offT:{ko:'돌아온 걸 환영해요',en:'Welcome back',ja:'おかえりなさい','zh-TW':'歡迎回來','zh-HK':'歡迎回來',es:'¡Bienvenido de nuevo!',pt:'Bem-vindo de volta!',de:'Willkommen zurück',fr:'Bon retour !',it:'Bentornato!',ru:'С возвращением!',tr:'Tekrar hoş geldin',id:'Selamat datang kembali',th:'ยินดีต้อนรับกลับ',vi:'Chào mừng trở lại',pl:'Witaj ponownie',nl:'Welkom terug'},
  offB:{ko:'자리를 비운 {t} 동안 기사단이 대신 사냥했어요.',en:'While you were away for {t}, the Knights hunted for you.',ja:'離れていた{t}の間、騎士団が代わりに狩りをしました。','zh-TW':'你離開的{t}期間,騎士團替你狩獵了。','zh-HK':'你離開的{t}期間,騎士團替你狩獵了。',es:'Mientras estuviste fuera {t}, la orden cazó por ti.',pt:'Enquanto você esteve fora por {t}, a ordem caçou por você.',de:'Während deiner Abwesenheit ({t}) hat der Orden für dich gejagt.',fr:'Pendant ton absence ({t}), l\'ordre a chassé pour toi.',it:'Mentre eri via per {t}, l\'ordine ha cacciato per te.',ru:'Пока вас не было ({t}), орден охотился за вас.',tr:'{t} boyunca yokken tarikat senin için avlandı.',id:'Selama kamu pergi {t}, ordo berburu untukmu.',th:'ระหว่างที่คุณไม่อยู่ {t} อัศวินได้ล่าแทนคุณ',vi:'Trong {t} bạn vắng mặt, đoàn kỵ sĩ đã săn thay bạn.',pl:'Podczas twojej nieobecności ({t}) zakon polował za ciebie.',nl:'Terwijl je {t} weg was, jaagde de orde voor je.'},
  offCap:{ko:'최대 8시간까지 쌓여요',en:'Stacks up to 8 hours',ja:'最大8時間までたまります','zh-TW':'最多累積8小時','zh-HK':'最多累積8小時',es:'Se acumula hasta 8 horas',pt:'Acumula até 8 horas',de:'Sammelt sich bis zu 8 Std.',fr:'Se cumule jusqu\'à 8 h',it:'Si accumula fino a 8 ore',ru:'Копится до 8 часов',tr:'En fazla 8 saat birikir',id:'Terkumpul hingga 8 jam',th:'สะสมได้สูงสุด 8 ชั่วโมง',vi:'Tích lũy tối đa 8 giờ',pl:'Kumuluje się do 8 godzin',nl:'Spaart op tot 8 uur'}
 };
 const HM={ko:['시간 ','분'],en:['h ','m'],ja:['時間','分'],'zh-TW':['小時','分'],'zh-HK':['小時','分'],es:[' h ',' min'],pt:[' h ',' min'],de:[' Std. ',' Min.'],fr:[' h ',' min'],it:[' h ',' min'],ru:[' ч ',' мин'],tr:[' sa ',' dk'],id:[' jam ',' mnt'],th:[' ชม. ',' นาที'],vi:[' giờ ',' phút'],pl:[' godz. ',' min'],nl:[' u ',' min']};
 const T=(k,o)=>{const e=TX140[k]||{};let s=e[LG()]||e.en||e.ko||k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s;};
 const H=(el,h)=>{if(window.rawHTML)rawHTML(el,h);else el.innerHTML=h;};
 const fmt=n=>Number(n).toLocaleString('en-US');
 const hm=ms=>{const m=Math.floor(ms/60000),h=Math.floor(m/60),u=HM[LG()]||HM.en;return (h?h+u[0]:'')+(m%60)+u[1];};
 window.T140=T;

 // ---------------- 1) 오늘의 임무 ----------------
 const DM=[{id:'kill',n:60,dia:5},{id:'gather',n:10,dia:5},{id:'enh',n:1,dia:5}];
 const BONUS={dia:10,scroll:2};
 // 겨울 축제(fest144) 기간에는 보상 2배 (2026-12-13)
 const MUL=()=>{try{return window.fest144On&&window.fest144On()?2:1;}catch(e){return 1;}};
 const dm=()=>{const t=dkey127();let s=DB.dm140;
  if(!s||typeof s!=='object'||(s.d!==t&&!back127()))s=DB.dm140={d:t,p:{},c:{},b:0};
  s.p=s.p||{};s.c=s.c||{};return s;};
 const full=(s,x)=>(s.p[x.id]|0)>=x.n;
 const canN=()=>{if(!P||!DB)return 0;const s=dm();let n=DM.filter(x=>full(s,x)&&!s.c[x.id]).length;if(DM.every(x=>s.c[x.id])&&!s.b)n++;return n;};
 function prog(id,v){if(!P||!DB||!(v>0))return;const s=dm(),x=DM.find(y=>y.id===id);if(!x||full(s,x))return;
  s.p[id]=Math.min(x.n,(s.p[id]|0)+v);try{saveDB();}catch(e){}
  if(full(s,x)){toast(T('done',{t:T(id,{n:x.n})}),'g');}
  badge();if(isOpen('pDm140'))draw();}
 window.dmProg140=prog;
 function give(dia,sc,what){if(dia)DB.dia107=(DB.dia107|0)+dia;if(sc)P.scroll=(P.scroll|0)+sc;
  save();try{saveDB();}catch(e){}try{refreshSide();}catch(e){}
  const g=[dia?'💎 '+T('dia')+' +'+dia:'',sc?'📜 '+T('scroll')+' +'+sc:''].filter(Boolean).join(', ');
  toast(T('claimed')+': '+g,'g');try{log(what+' — '+g,'g');}catch(e){}}
 function claim(id){if(!P)return;if(back127()){toast(T('date'),'w');return;}const s=dm();
  if(id==='bonus'){if(s.b||!DM.every(x=>s.c[x.id]))return;s.b=Date.now();give(BONUS.dia*MUL(),BONUS.scroll*MUL(),T('bonus'));}
  else{const x=DM.find(y=>y.id===id);if(!x||s.c[id]||!full(s,x))return;s.c[id]=Date.now();give(x.dia*MUL(),0,T(id,{n:x.n}));}
  badge();draw();}
 // 처치·채집은 qEvent로, 강화는 주문서를 실제로 썼을 때만 셈
 {const _q=qEvent;qEvent=function(t,w,n){const r=_q.apply(this,arguments);try{if(t==='kill')prog('kill',1);else if(t==='gather')prog('gather',1);}catch(e){}return r;};}
 {const _e=doEnhance;doEnhance=function(){const a=P?(P.scroll|0):0;const r=_e.apply(this,arguments);try{if(P&&(P.scroll|0)<a)prog('enh',1);}catch(e){}return r;};}
 // 창
 const pan=document.createElement('div');pan.id='pDm140';pan.className='pan';pan.setAttribute('data-noi18n','1');
 H(pan,'<div class="ph"><span id="dmH"></span><button id="dmX">✕</button></div><div class="pb" id="dmB"></div>');
 $('pMenu').parentNode.appendChild(pan);PANS.push('pDm140');$('dmX').onclick=()=>pan.style.display='none';
 function draw(){if(!isOpen('pDm140')||!P)return;const s=dm();
  H($('dmH'),'🗒️ '+T('title'));
  const row=x=>{const p=s.p[x.id]|0,f=full(s,x),c=s.c[x.id];
   return `<div class="dm1${f&&!c?' rd':''}${c?' gt':''}"><div class="tx"><b>${T(x.id,{n:x.n})}</b>
    <div class="br"><i style="width:${Math.round(100*p/x.n)}%"></i></div><small>${p}/${x.n} · 💎${x.dia*MUL()}${MUL()>1?' <em class="x2">×2</em>':''}</small></div>
    <button data-dm="${x.id}" ${f&&!c?'':'disabled'}>${c?T('claimed'):T('claim')}</button></div>`;};
  const all=DM.every(x=>s.c[x.id]);
  H($('dmB'),DM.map(row).join('')+
   `<div class="dm1 bn${all&&!s.b?' rd':''}${s.b?' gt':''}"><div class="tx"><b>🎁 ${T('bonus')}</b><small>💎${BONUS.dia*MUL()} · 📜 ${T('scroll')} ×${BONUS.scroll*MUL()}${MUL()>1?' <em class="x2">×2</em>':''}</small></div>
    <button data-dm="bonus" ${all&&!s.b?'':'disabled'}>${s.b?T('claimed'):T('claim')}</button></div>
   <div class="dmn">${T('note')}</div>`);
  $('dmB').querySelectorAll('button[data-dm]').forEach(b=>b.onclick=()=>claim(b.dataset.dm));}
 window.openDm140=function(){if(!P)return;closeAll();['pMenu','pBag','pShop','pChar'].forEach(x=>{const e=$(x);if(e)e.style.display='none';});pan.style.display='flex';draw();};
 const g=document.querySelector('#pMenu .mgrid');
 if(g&&!$('mDm140')){const b=document.createElement('button');b.className='ib';b.id='mDm140';b.style.position='relative';
  H(b,'<svg viewBox="0 0 24 24" fill="none" stroke="#e0b866" stroke-width="1.8"><rect x="5" y="3" width="14" height="18" rx="2" fill="#2c3a5a"/><path d="M8.5 8.5l1.5 1.5 3-3M8.5 14.5l1.5 1.5 3-3" stroke="#7fe08a"/><path d="M15 9h1.5M15 15h1.5"/></svg>'+T('menu')+'<b class="dot88"></b>');
  b.onclick=()=>window.openDm140();g.appendChild(b);}
 {const m=$('bMenu');if(m&&!$('dmDot')){const d=document.createElement('i');d.id='dmDot';m.style.position='relative';m.appendChild(d);}}
 function badge(){const n=canN();const d=document.querySelector('#mDm140 .dot88');if(d){d.style.display=n?'block':'none';d.textContent=n;}
  const b=$('dmDot');if(b)b.style.display=n?'block':'none';}
 window.dmBadge140=badge;

 // ---------------- 2) 오프라인 보상 ----------------
 const MIN_MS=10*60*1000,MAX_MS=8*60*60*1000,KPH=30;
 let offPend=null;
 function rate(lv){// 내 레벨 -5 ~ 내 레벨 보통 몬스터(보스·정예 빼고)의 평균 경험치·골드
  const L=[];for(const k in MOB){const m=MOB[k];if(!m||!m.lv||!m.ex||!Array.isArray(m.g)||m.dummy)continue;
   if(m.lv>lv||m.lv<lv-5)continue;if(m.ex>needExp(m.lv)*.05)continue;L.push(m);}
  if(!L.length)return {ex:Math.max(2,lv*3),g:Math.max(2,lv*1.5)};
  return {ex:L.reduce((a,m)=>a+m.ex,0)/L.length,g:L.reduce((a,m)=>a+(m.g[0]+m.g[1])/2,0)/L.length};}
 function calc(ms){const h=Math.min(ms,MAX_MS)/3600000,r=rate(P.lv|0||1);
  const capped=typeof LVCAP!=='undefined'&&P.lv>=LVCAP;
  let ex=Math.round(r.ex*KPH*h);ex=Math.min(ex,Math.round(needExp(P.lv)*h/8));
  return {ms:Math.min(ms,MAX_MS),gold:Math.round(r.g*KPH*h),ex:capped?0:ex};}
 const stamp=()=>{if(P&&typeof playing!=='undefined'&&playing&&!document.hidden)P.off140=Date.now();};
 function check(){if(!P||typeof playing==='undefined'||!playing)return;const now=Date.now(),last=+P.off140||0;
  if(!last||now<last){P.off140=now;return;}const gap=now-last;P.off140=now;if(gap<MIN_MS)return;
  const r=calc(gap);if(!(r.gold>0||r.ex>0))return;
  if(offPend){offPend.ms=Math.min(MAX_MS,offPend.ms+r.ms);offPend.gold+=r.gold;offPend.ex+=r.ex;}else offPend=r;
  save();showOff();}
 const op=document.createElement('div');op.id='pOff140';op.className='pan';op.setAttribute('data-noi18n','1');
 $('pMenu').parentNode.appendChild(op);
 function showOff(){if(!offPend)return;const r=offPend;
  H(op,`<div class="ph"><span>🌙 ${T('offT')}</span></div><div class="pb">
   <div class="ofb">${T('offB',{t:'<b>'+hm(r.ms)+'</b>'})}</div>
   <div class="ofr">${r.gold?`<span>💰 ${T('gold')} <b>+${fmt(r.gold)}</b></span>`:''}${r.ex?`<span>✨ ${T('exp')} <b>+${fmt(r.ex)}</b></span>`:''}</div>
   <button id="offGo" class="go2">${T('claim')}</button><div class="dmn">${T('offCap')}</div></div>`);
  op.style.display='flex';$('offGo').onclick=takeOff;}
 function takeOff(){const r=offPend;offPend=null;op.style.display='none';if(!r||!P)return;
  P.gold=(P.gold|0)+r.gold;if(r.ex)gainExp(r.ex);save();try{refreshSide();}catch(e){}
  try{log('🌙 '+T('offT')+' — 💰 +'+fmt(r.gold)+(r.ex?' · ✨ +'+fmt(r.ex):''),'g');}catch(e){}}
 // 다른 캐릭터로 바꾸거나 처음 시작할 때
 {const _sg=startGame;startGame=function(){offPend=null;op.style.display='none';const r=_sg.apply(this,arguments);try{check();badge();}catch(e){}return r;};}
 // 앱을 내렸다가 다시 올릴 때
 addEventListener('visibilitychange',()=>{try{if(document.hidden){if(P&&playing){P.off140=Date.now();save();}}else check();}catch(e){}});
 setInterval(()=>{try{stamp();if(P&&typeof playing!=='undefined'&&playing)badge();}catch(e){}},15000);
 setInterval(()=>{try{if(P&&typeof playing!=='undefined'&&playing)badge();}catch(e){}},2000);

 const css=document.createElement('style');css.textContent=`
#pDm140{left:50%;transform:translateX(-50%);width:min(460px,calc(100% - 16px));bottom:auto;max-height:calc(100% - 70px)}
#pDm140 .pb{overflow:auto;padding:8px;display:flex;flex-direction:column;gap:6px}
.dm1{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;background:rgba(40,46,66,.7);border:1px solid #3a4458}
.dm1.rd{border-color:var(--brass);background:linear-gradient(90deg,rgba(201,164,92,.2),rgba(40,46,66,.7))}
.dm1.gt{opacity:.55}
.dm1 .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.dm1 .tx b{font-size:13px;color:#f1ead8;overflow-wrap:anywhere}
.dm1 .tx small{font-size:10.5px;color:#9aa0b8}
.dm1 .br{height:6px;border-radius:3px;background:#1a1f2c;overflow:hidden}
.dm1 .br i{display:block;height:100%;background:linear-gradient(90deg,#7fe08a,#c9e07a)}
.dm1 button{flex:none;padding:5px 12px;min-width:64px}
.dm1.bn{border-style:dashed}
.dm1 em.x2{font-style:normal;font-weight:700;color:#8fd3ff;background:rgba(80,140,200,.25);border-radius:4px;padding:0 4px}
.dmn{font-size:10.5px;color:#9aa0b8;line-height:1.5;padding:2px 2px 0}
#dmDot{position:absolute;right:-3px;bottom:-3px;width:11px;height:11px;border-radius:50%;background:#d9342a;border:1px solid #fff3;display:none}
#pOff140{left:50%;top:50%;bottom:auto;transform:translate(-50%,-50%);width:min(360px,calc(100% - 24px));max-height:calc(100% - 24px);z-index:60}
#pOff140 .pb{padding:12px;display:flex;flex-direction:column;gap:10px;align-items:stretch;text-align:center}
#pOff140 .ofb{font-size:13px;line-height:1.6;color:#f1ead8}
#pOff140 .ofr{display:flex;flex-direction:column;gap:4px;font-size:14px;color:#f1ead8}
#pOff140 .ofr b{color:#ffd34a}
#pOff140 button{align-self:center;padding:7px 28px;font-weight:700}
`;document.head.appendChild(css);
})();
