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
 const VER='1.1.9',ID='in-2026-12-update-1.1.9',DATE='2026-12-11';
 const LS_VER='pxclassic2_ver',LS_RV='pxclassic2_rv';
 const RV={minLv:10,playMs:5*60*1000,gapDays:60,max:3,delay:2500};
 const LG=()=>window.LANG||'ko';
 const TX141={
  t:{ko:'업데이트 소식 (1.1.9)',en:'Update News (1.1.9)',ja:'アップデートのお知らせ (1.1.9)','zh-TW':'更新消息 (1.1.9)','zh-HK':'更新消息 (1.1.9)',es:'Novedades de la actualización (1.1.9)',pt:'Novidades da atualização (1.1.9)',de:'Update-Neuigkeiten (1.1.9)',fr:'Nouveautés de la mise à jour (1.1.9)',it:'Novità dell\'aggiornamento (1.1.9)',ru:'Новости обновления (1.1.9)',tr:'Güncelleme haberleri (1.1.9)',id:'Kabar pembaruan (1.1.9)',th:'ข่าวอัปเดต (1.1.9)',vi:'Tin cập nhật (1.1.9)',pl:'Nowości w aktualizacji (1.1.9)',nl:'Update-nieuws (1.1.9)'},
  i:{ko:'기사님, 업데이트해 주셔서 고마워요!\n최근에 새로 생긴 것들이에요.',en:'Thanks for updating, Knight!\nHere\'s what\'s new lately.',ja:'騎士様、アップデートありがとうございます！\n最近追加された内容です。','zh-TW':'騎士大人,感謝你更新遊戲!\n以下是最近新增的內容。','zh-HK':'騎士大人,感謝你更新遊戲!\n以下是最近新增的內容。',es:'¡Gracias por actualizar, caballero!\nEsto es lo nuevo.',pt:'Obrigado por atualizar, cavaleiro!\nVeja as novidades.',de:'Danke fürs Aktualisieren, Ritter!\nDas ist neu.',fr:'Merci pour la mise à jour, chevalier !\nVoici les nouveautés.',it:'Grazie per l\'aggiornamento, cavaliere!\nEcco le novità.',ru:'Спасибо за обновление, рыцарь!\nВот что нового.',tr:'Güncellediğin için teşekkürler, şövalye!\nİşte yenilikler.',id:'Terima kasih sudah memperbarui, Ksatria!\nIni yang baru.',th:'ขอบคุณที่อัปเดตนะ อัศวิน!\nนี่คือสิ่งใหม่ล่าสุด',vi:'Cảm ơn bạn đã cập nhật, hiệp sĩ!\nĐây là những điểm mới.',pl:'Dzięki za aktualizację, rycerzu!\nOto nowości.',nl:'Bedankt voor het updaten, ridder!\nDit is er nieuw.'},
  b:{ko:'• 실시간 결투가 열렸어요! 지금 접속한 기사와 바로 1:1로 겨뤄요 (투기장 → ⚔ 실시간)\n• 방을 만들면 접속한 기사들에게 알림이 가요. [참가]를 누르면 바로 결투방으로!\n• 정해진 말과 이모지로 인사해요. 점수·도전 횟수·다이아와 상관없는 친선 결투예요',
     en:'• Live Duels are here! Fight a Knight who is online right now, 1 on 1 (Arena → ⚔ Live)\n• Create a room and online Knights get notified. Tap [Join] to jump straight in!\n• Greet each other with quick phrases and emoji. Friendly match: no effect on score, challenges or Diamonds',
     ja:'• リアルタイム決闘オープン!今オンラインの騎士とすぐに1対1で対戦(闘技場 → ⚔ リアルタイム)\n• 部屋を作るとオンラインの騎士に通知が届きます。[参加]ですぐ決闘部屋へ!\n• 定型文と絵文字であいさつ。スコア・挑戦回数・ダイヤに影響しない親善試合です',
     'zh-TW':'• 即時決鬥開放!和現在在線的騎士立刻 1 對 1 對戰(競技場 → ⚔ 即時)\n• 建立房間後,在線騎士會收到通知。按[參加]直接進入決鬥房!\n• 用固定短句和表情打招呼。友誼賽,不影響分數、挑戰次數和鑽石',
     'zh-HK':'• 即時決鬥開放!同而家在線嘅騎士即刻 1 對 1 對戰(競技場 → ⚔ 即時)\n• 開房之後,在線騎士會收到通知。撳[參加]直接入決鬥房!\n• 用固定短句同表情打招呼。友誼賽,唔影響分數、挑戰次數同鑽石',
     es:'• ¡Llegan los duelos en vivo! Lucha 1 contra 1 con un Caballero conectado ahora (Arena → ⚔ En vivo)\n• Crea una sala y se avisará a los Caballeros conectados. ¡Toca [Unirse] y entra directo!\n• Saluda con frases rápidas y emojis. Es amistoso: no cambia puntos, desafíos ni Diamantes',
     pt:'• Chegaram os duelos ao vivo! Enfrente 1 contra 1 um Cavaleiro online agora (Arena → ⚔ Ao vivo)\n• Crie uma sala e os Cavaleiros online serão avisados. Toque em [Entrar] e vá direto!\n• Cumprimente com frases rápidas e emojis. É amistoso: não muda pontos, desafios nem Diamantes',
     de:'• Live-Duelle sind da! Kämpfe 1 gegen 1 gegen einen Ritter, der gerade online ist (Arena → ⚔ Live)\n• Erstelle einen Raum und Ritter online werden benachrichtigt. Mit [Beitreten] geht es sofort los!\n• Grüße mit festen Sätzen und Emojis. Freundschaftsduell: keine Auswirkung auf Punkte, Kämpfe oder Diamanten',
     fr:'• Les duels en direct arrivent ! Affronte en 1 contre 1 un Chevalier connecté (Arène → ⚔ En direct)\n• Crée un salon et les Chevaliers connectés sont prévenus. Touche [Rejoindre] pour y aller direct !\n• Salue avec des phrases rapides et des emojis. Duel amical : aucun effet sur les points, défis ou Diamants',
     it:'• Arrivano i duelli dal vivo! Sfida 1 contro 1 un Cavaliere online adesso (Arena → ⚔ Dal vivo)\n• Crea una stanza e i Cavalieri online ricevono un avviso. Tocca [Entra] e sei subito dentro!\n• Saluta con frasi rapide ed emoji. Duello amichevole: nessun effetto su punti, sfide o Diamanti',
     ru:'• Онлайн-дуэли открыты! Сразитесь 1 на 1 с рыцарем, который сейчас в сети (Арена → ⚔ Онлайн)\n• Создайте комнату, и рыцари в сети получат уведомление. Нажмите [Войти] и сразу в бой!\n• Приветствуйте готовыми фразами и эмодзи. Дружеский бой: очки, попытки и алмазы не меняются',
     tr:'• Canlı düellolar geldi! Şu an çevrimiçi bir Şövalyeyle 1\'e 1 savaş (Arena → ⚔ Canlı)\n• Oda kurunca çevrimiçi Şövalyelere bildirim gider. [Katıl]\'a dokun, doğrudan odaya gir!\n• Hazır sözler ve emojilerle selamlaş. Dostluk maçı: puan, meydan okuma hakkı ve Elmas değişmez',
     id:'• Duel langsung hadir! Lawan 1 lawan 1 Ksatria yang sedang online (Arena → ⚔ Langsung)\n• Buat ruang dan Ksatria yang online akan diberi tahu. Ketuk [Gabung] untuk langsung masuk!\n• Sapa dengan kalimat cepat dan emoji. Duel persahabatan: skor, jatah tantangan, dan Berlian tidak berubah',
     th:'• ดวลเรียลไทม์มาแล้ว! ดวลตัวต่อตัวกับอัศวินที่ออนไลน์อยู่ตอนนี้ (สนามประลอง → ⚔ เรียลไทม์)\n• สร้างห้องแล้วอัศวินที่ออนไลน์จะได้รับแจ้งเตือน กด [เข้าร่วม] เพื่อเข้าห้องทันที!\n• ทักทายด้วยประโยคสำเร็จรูปและอีโมจิ เป็นการดวลมิตรภาพ ไม่มีผลกับคะแนน สิทธิ์ท้าดวล และเพชร',
     vi:'• Đấu trực tiếp đã mở! Đấu tay đôi với Hiệp sĩ đang trực tuyến (Đấu trường → ⚔ Trực tiếp)\n• Tạo phòng và Hiệp sĩ đang trực tuyến sẽ được báo. Chạm [Tham gia] để vào ngay!\n• Chào nhau bằng câu nói nhanh và emoji. Trận giao hữu: không ảnh hưởng điểm, lượt khiêu chiến hay Kim cương',
     pl:'• Pojedynki na żywo już są! Walcz 1 na 1 z Rycerzem, który jest teraz online (Arena → ⚔ Na żywo)\n• Utwórz pokój, a Rycerze online dostaną powiadomienie. Dotknij [Dołącz] i od razu do walki!\n• Witaj się gotowymi zwrotami i emoji. Pojedynek towarzyski: punkty, wyzwania i Diamenty się nie zmieniają',
     nl:'• Live duels zijn er! Vecht 1 tegen 1 met een Ridder die nu online is (Arena → ⚔ Live)\n• Maak een kamer en Ridders die online zijn krijgen een melding. Tik op [Meedoen] en je zit er meteen in!\n• Groet met vaste zinnen en emoji. Vriendschappelijk: geen invloed op score, uitdagingen of Diamanten'},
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
