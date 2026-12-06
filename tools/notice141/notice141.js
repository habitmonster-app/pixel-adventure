/* ===================== 업데이트 소식 · 별점 (사용자 2026-12-06) =====================
   1) 업데이트 소식: 앱 안 우편함 편지(MAIL_IN에 하나 더). 이미 하던 사람이 새 버전으로 처음 들어오면
      출석부·오프라인 보상 창이 다 닫힌 뒤 우편함이 저절로 열리고 이 편지를 보여 줘요 (버전마다 한 번).
      - 처음 설치한 사람에게는 저절로 열지 않고, 편지도 읽음으로 해 둬요(빨간 점 없음).
      - 마지막으로 본 버전은 localStorage 'pxclassic2_ver' (캐릭터 저장 pxclassic2와 따로).
      - 다음 업데이트 때는 아래 VER·ID·DATE와 글(TX141.t/i/b/o)만 바꾸면 돼요.
   2) 별점 창: 애플·구글 공식 별점 창(앱에서만, APP.review). 기분 좋은 순간 = 보스를 쓰러뜨린 뒤 2.5초.
      - 조건: 앱 설치판 · 레벨 10 이상 · 이번에 켠 지 5분 넘게 놀았음 · 마지막 부탁에서 60일 지남 · 모두 3번까지
      - 실제로 창이 뜰지는 애플·구글이 정해요(1년에 몇 번까지만). 기록은 localStorage 'pxclassic2_rv'.
      - 설정 → 정보 칸에 '별점 남기기' 버튼(스토어 리뷰 쓰는 화면을 바로 열어요).
   글자는 TX141 (17개 언어). 이 블록이 만드는 글은 data-noi18n 이라 자동 번역을 안 거쳐요. */
(function(){
 const VER='1.1.7',ID='in-2026-12-update-1.1.7',DATE='2026-12-06';
 const LS_VER='pxclassic2_ver',LS_RV='pxclassic2_rv';
 const RV={minLv:10,playMs:5*60*1000,gapDays:60,max:3,delay:2500};
 const LG=()=>window.LANG||'ko';
 const TX141={
  t:{ko:'업데이트 소식 (1.1.7)',en:'Update News (1.1.7)',ja:'アップデートのお知らせ (1.1.7)','zh-TW':'更新消息 (1.1.7)','zh-HK':'更新消息 (1.1.7)',es:'Novedades de la actualización (1.1.7)',pt:'Novidades da atualização (1.1.7)',de:'Update-Neuigkeiten (1.1.7)',fr:'Nouveautés de la mise à jour (1.1.7)',it:'Novità dell\'aggiornamento (1.1.7)',ru:'Новости обновления (1.1.7)',tr:'Güncelleme haberleri (1.1.7)',id:'Kabar pembaruan (1.1.7)',th:'ข่าวอัปเดต (1.1.7)',vi:'Tin cập nhật (1.1.7)',pl:'Nowości w aktualizacji (1.1.7)',nl:'Update-nieuws (1.1.7)'},
  i:{ko:'기사님, 업데이트해 주셔서 고마워요!\n최근에 새로 생긴 것들이에요.',en:'Thanks for updating, Knight!\nHere\'s what\'s new lately.',ja:'騎士様、アップデートありがとうございます！\n最近追加された内容です。','zh-TW':'騎士大人,感謝你更新遊戲!\n以下是最近新增的內容。','zh-HK':'騎士大人,感謝你更新遊戲!\n以下是最近新增的內容。',es:'¡Gracias por actualizar, caballero!\nEsto es lo nuevo.',pt:'Obrigado por atualizar, cavaleiro!\nVeja as novidades.',de:'Danke fürs Aktualisieren, Ritter!\nDas ist neu.',fr:'Merci pour la mise à jour, chevalier !\nVoici les nouveautés.',it:'Grazie per l\'aggiornamento, cavaliere!\nEcco le novità.',ru:'Спасибо за обновление, рыцарь!\nВот что нового.',tr:'Güncellediğin için teşekkürler, şövalye!\nİşte yenilikler.',id:'Terima kasih sudah memperbarui, Ksatria!\nIni yang baru.',th:'ขอบคุณที่อัปเดตนะ อัศวิน!\nนี่คือสิ่งใหม่ล่าสุด',vi:'Cảm ơn bạn đã cập nhật, hiệp sĩ!\nĐây là những điểm mới.',pl:'Dzięki za aktualizację, rycerzu!\nOto nowości.',nl:'Bedankt voor het updaten, ridder!\nDit is er nieuw.'},
  b:{ko:'• 오늘의 임무: 매일 3가지 임무를 끝내고 다이아와 강화주문서를 받아요 (메뉴 → 임무)\n• 오프라인 보상: 쉬는 동안에도 기사단이 사냥해요 (최대 8시간)\n• 우편함으로 매주 보급품 선물이 와요',
     en:'• Daily Missions: finish 3 missions a day for Diamonds and Enhance Scrolls (Menu → Missions)\n• Offline rewards: the Knights keep hunting while you rest (up to 8 hours)\n• Weekly supply gifts now arrive in your Mailbox',
     ja:'• 本日の任務：毎日3つの任務を達成してダイヤと強化の巻物をゲット（メニュー → 任務）\n• オフライン報酬：休んでいる間も騎士団が狩りをします（最大8時間）\n• メールボックスに毎週補給品が届きます',
     'zh-TW':'• 今日任務：每天完成3項任務,領取鑽石與強化卷軸(選單 → 任務)\n• 離線獎勵：休息時騎士團也會替你狩獵(最多8小時)\n• 信箱每週送來補給禮物',
     'zh-HK':'• 今日任務：每天完成3項任務,領取鑽石與強化卷軸(選單 → 任務)\n• 離線獎勵：休息時騎士團也會替你狩獵(最多8小時)\n• 信箱每週送來補給禮物',
     es:'• Misiones diarias: completa 3 misiones al día y gana Diamantes y Pergaminos de Mejora (Menú → Misiones)\n• Recompensas sin conexión: la orden sigue cazando mientras descansas (hasta 8 horas)\n• Cada semana llegan suministros de regalo a tu Buzón',
     pt:'• Missões diárias: conclua 3 missões por dia e ganhe Diamantes e Pergaminhos de Reforço (Menu → Missões)\n• Recompensas offline: a ordem continua caçando enquanto você descansa (até 8 horas)\n• Toda semana chegam suprimentos de presente no Correio',
     de:'• Tägliche Aufträge: erfülle täglich 3 Aufträge für Diamanten und Verstärkungsrollen (Menü → Aufträge)\n• Offline-Belohnung: der Orden jagt weiter, während du pausierst (bis zu 8 Std.)\n• Jede Woche kommt Nachschub als Geschenk ins Postfach',
     fr:'• Missions du jour : accomplis 3 missions par jour pour gagner Diamants et Parchemins d\'amélioration (Menu → Missions)\n• Récompenses hors ligne : l\'ordre continue de chasser pendant ta pause (jusqu\'à 8 h)\n• Du ravitaillement offert arrive chaque semaine dans ton Courrier',
     it:'• Missioni giornaliere: completa 3 missioni al giorno per Diamanti e Pergamene di Potenziamento (Menu → Missioni)\n• Ricompense offline: l\'ordine continua a cacciare mentre riposi (fino a 8 ore)\n• Ogni settimana arrivano rifornimenti in regalo nella Posta',
     ru:'• Задания дня: выполняйте 3 задания в день и получайте алмазы и свитки усиления (Меню → Задания)\n• Награда офлайн: орден охотится, пока вы отдыхаете (до 8 часов)\n• Каждую неделю в почту приходят припасы в подарок',
     tr:'• Günlük görevler: her gün 3 görevi bitir, Elmas ve Güçlendirme Parşömeni kazan (Menü → Görevler)\n• Çevrimdışı ödül: sen dinlenirken tarikat avlanmaya devam eder (en fazla 8 saat)\n• Posta Kutusuna her hafta hediye erzak gelir',
     id:'• Misi harian: selesaikan 3 misi setiap hari untuk Berlian dan Gulungan Penguat (Menu → Misi)\n• Hadiah offline: ordo tetap berburu saat kamu istirahat (hingga 8 jam)\n• Pasokan hadiah datang ke Kotak Surat setiap minggu',
     th:'• ภารกิจประจำวัน: ทำ 3 ภารกิจต่อวันเพื่อรับเพชรและม้วนเสริมพลัง (เมนู → ภารกิจ)\n• รางวัลออฟไลน์: อัศวินล่าต่อแม้คุณพัก (สูงสุด 8 ชั่วโมง)\n• เสบียงของขวัญส่งมาที่กล่องจดหมายทุกสัปดาห์',
     vi:'• Nhiệm vụ hằng ngày: hoàn thành 3 nhiệm vụ mỗi ngày để nhận Kim Cương và Cuộn Cường Hóa (Menu → Nhiệm vụ)\n• Thưởng ngoại tuyến: đoàn kỵ sĩ vẫn săn khi bạn nghỉ (tối đa 8 giờ)\n• Quà tiếp tế gửi đến Hộp thư mỗi tuần',
     pl:'• Misje dnia: wykonuj 3 misje dziennie i zdobywaj Diamenty oraz Zwoje Ulepszenia (Menu → Misje)\n• Nagroda offline: zakon poluje, gdy odpoczywasz (do 8 godzin)\n• Co tydzień w Poczcie czeka zaopatrzenie w prezencie',
     nl:'• Dagelijkse missies: voltooi elke dag 3 missies voor Diamanten en Versterkrollen (Menu → Missies)\n• Offline beloning: de orde blijft jagen terwijl je rust (tot 8 uur)\n• Elke week komt er voorraad als cadeau in je Postvak'},
  o:{ko:'게임이 마음에 드셨다면 별점과 리뷰로 응원해 주세요. 큰 힘이 돼요! (설정 → 별점 남기기)',en:'If you enjoy the game, please cheer us on with a rating and review. It really helps! (Settings → Rate the game)',ja:'ゲームを気に入っていただけたら、評価とレビューで応援してください。大きな励みになります！（設定 → 評価する）','zh-TW':'如果喜歡這款遊戲,請給我們評分和評論,這對我們幫助很大!(設定 → 給予評分)','zh-HK':'如果喜歡這款遊戲,請給我們評分和評論,這對我們幫助很大!(設定 → 給予評分)',es:'Si te gusta el juego, apóyanos con una valoración y una reseña. ¡Nos ayuda mucho! (Ajustes → Valorar el juego)',pt:'Se você gosta do jogo, apoie-nos com uma nota e uma avaliação. Ajuda muito! (Configurações → Avaliar o jogo)',de:'Wenn dir das Spiel gefällt, unterstütze uns mit einer Bewertung und Rezension. Das hilft uns sehr! (Einstellungen → Spiel bewerten)',fr:'Si le jeu vous plaît, soutenez-nous avec une note et un avis. Ça nous aide beaucoup ! (Paramètres → Noter le jeu)',it:'Se il gioco ti piace, sostienici con un voto e una recensione. Ci aiuta tantissimo! (Impostazioni → Valuta il gioco)',ru:'Если вам нравится игра, поддержите нас оценкой и отзывом. Это очень помогает! (Настройки → Оценить игру)',tr:'Oyunu sevdiysen puan ve yorumla bize destek ol. Çok yardımcı oluyor! (Ayarlar → Oyunu puanla)',id:'Kalau kamu suka gamenya, dukung kami dengan rating dan ulasan. Sangat membantu! (Pengaturan → Beri rating)',th:'ถ้าชอบเกมนี้ ช่วยให้กำลังใจด้วยการให้คะแนนและรีวิวนะ ช่วยเราได้มาก! (ตั้งค่า → ให้คะแนนเกม)',vi:'Nếu bạn thích trò chơi, hãy ủng hộ chúng tôi bằng đánh giá sao và nhận xét. Điều đó giúp ích rất nhiều! (Cài đặt → Đánh giá trò chơi)',pl:'Jeśli gra ci się podoba, wesprzyj nas oceną i recenzją. To bardzo pomaga! (Ustawienia → Oceń grę)',nl:'Vind je het spel leuk? Steun ons met een beoordeling en review. Dat helpt enorm! (Instellingen → Beoordeel het spel)'},
  rate:{ko:'별점 남기기',en:'Rate the game',ja:'評価する','zh-TW':'給予評分','zh-HK':'給予評分',es:'Valorar el juego',pt:'Avaliar o jogo',de:'Spiel bewerten',fr:'Noter le jeu',it:'Valuta il gioco',ru:'Оценить игру',tr:'Oyunu puanla',id:'Beri rating',th:'ให้คะแนนเกม',vi:'Đánh giá trò chơi',pl:'Oceń grę',nl:'Beoordeel het spel'},
  rateBtn:{ko:'⭐ 리뷰 쓰기',en:'⭐ Write a review',ja:'⭐ レビューを書く','zh-TW':'⭐ 撰寫評論','zh-HK':'⭐ 撰寫評論',es:'⭐ Escribir reseña',pt:'⭐ Escrever avaliação',de:'⭐ Rezension schreiben',fr:'⭐ Écrire un avis',it:'⭐ Scrivi recensione',ru:'⭐ Написать отзыв',tr:'⭐ Yorum yaz',id:'⭐ Tulis ulasan',th:'⭐ เขียนรีวิว',vi:'⭐ Viết nhận xét',pl:'⭐ Napisz recenzję',nl:'⭐ Review schrijven'}
 };
 const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
 const T=k=>{const e=TX141[k]||{};return e[LG()]||e.en||e.ko||k;};
 const app=()=>{const A=window.APP;return A&&A.review&&A.review.request?A:null;};

 // ---------- 1) 업데이트 소식 편지 ----------
 // 편지 글은 언어마다 '인사 + 새로 생긴 것 + 별점 부탁'을 이어 붙여요 (별점 줄은 앱에서만)
 const join=()=>{const o={};for(const l in TX141.t){o[l]=TX141.i[l]+'\n\n'+TX141.b[l]+(app()?'\n\n'+TX141.o[l]:'');}return o;};
 if(typeof MAIL_IN!=='undefined'&&!MAIL_IN.some(m=>m.id===ID)){
  const L={id:ID,date:DATE,title:Object.assign({},TX141.t),body:{}};
  Object.defineProperty(L,'body',{get:join,enumerable:true});// 앱 연결(APP)이 늦게 생겨도 맞게
  MAIL_IN.push(L);}
 // 이 블록이 읽힐 때 이미 캐릭터가 있었으면 '하던 사람'
 const OLD=(()=>{try{return !!(DB&&DB.slots&&DB.slots.some(s=>s))||localStorage.getItem('pxclassic2_mail')!=null;}catch(e){return false;}})();
 let need=LS.get(LS_VER,null)!==VER,since=0;
 if(need&&!OLD){need=false;LS.set(LS_VER,VER);
  try{DB.mail5=DB.mail5&&typeof DB.mail5==='object'?DB.mail5:{};DB.mail5.r=DB.mail5.r||{};DB.mail5.c=DB.mail5.c||{};DB.mail5.r[ID]=Date.now();}catch(e){}}
 const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
 function quiet(){// 다른 창·대화·선택 화면이 없을 때만
  if(typeof talk!=='undefined'&&talk)return false;if(document.querySelector('.pan[style*="display: flex"]'))return false;
  const s=$('sel');if(s&&getComputedStyle(s).display!=='none')return false;return true;}
 function attDone(){// 출석부가 먼저 (오늘 이미 받았거나, 오늘 한 번 열렸으면 끝난 것)
  try{if(typeof att125==='function'&&att125().last===today())return true;}catch(e){}
  try{return ATTSEEN125===(DB?DB.cur:0)+(typeof today125==='function'?today125():today());}catch(e){return true;}}
 setInterval(()=>{try{
  if(!need||typeof playing==='undefined'||!playing||!P||!hero||hero.st==='dead'){since=0;return;}
  if(!since){since=Date.now();return;}if(Date.now()-since<4000)return;
  if(!attDone()||!quiet())return;
  need=false;LS.set(LS_VER,VER);
  if(typeof window.openMail5!=='function')return;window.openMail5();
  setTimeout(()=>{const b=document.querySelector('#pMail .mi5[data-id="'+ID+'"]');if(b)b.click();},60);
 }catch(e){}},1000);

 // ---------- 2) 별점 창 ----------
 const rv=()=>{const o=LS.get(LS_RV,null);return o&&typeof o==='object'?o:{n:0,t:0};};
 let playT=0,lastTick=Date.now(),rvPend=0;
 setInterval(()=>{const now=Date.now();if(typeof playing!=='undefined'&&playing&&P&&!document.hidden)playT+=Math.min(5000,now-lastTick);lastTick=now;},1000);
 function rvWhyNot(){const A=app();if(!A)return 'noapp';if(!P||(P.lv|0)<RV.minLv)return 'lv';if(playT<RV.playMs)return 'time';
  const o=rv();if((o.n|0)>=RV.max)return 'max';if(o.t&&Date.now()-o.t<RV.gapDays*864e5)return 'gap';return '';}
 function rvTry(){if(rvPend||rvWhyNot())return;rvPend=1;
  setTimeout(()=>{rvPend=0;try{
   if(rvWhyNot()||!P||!hero||hero.st==='dead')return;
   if(typeof ADBUSY86!=='undefined'&&ADBUSY86)return;if(typeof CH136!=='undefined'&&CH136.busy)return;
   const o=rv();o.n=(o.n|0)+1;o.t=Date.now();LS.set(LS_RV,o);
   Promise.resolve(app().review.request()).catch(()=>{});
  }catch(e){}},RV.delay);}
 window.rvWhyNot141=rvWhyNot;
 if(typeof onKill27==='function'){const _k=onKill27;onKill27=function(m){const r=_k.apply(this,arguments);try{if(m&&m.m&&m.m.boss)rvTry();}catch(e){}return r;};}

 // ---------- 설정 → 정보: 별점 남기기 ----------
 if(typeof drawOpt78==='function'){const _o=drawOpt78;drawOpt78=function(){_o.apply(this,arguments);try{
  const A=app(),o=$('opt78');if(!A||!o||$('optRate141'))return;
  const pr=$('optPriv135'),row=pr&&pr.closest('label');
  const l=document.createElement('label');l.setAttribute('data-noi18n','1');
  l.innerHTML='<span>'+T('rate')+'</span><div class="seg"><button type="button" id="optRate141">'+T('rateBtn')+'</button></div>';
  if(row&&row.parentNode)row.parentNode.insertBefore(l,row.nextSibling);else o.appendChild(l);
  $('optRate141').onclick=()=>{try{Promise.resolve(A.review.openStore()).catch(()=>{});}catch(e){}};
 }catch(e){}};}
})();
