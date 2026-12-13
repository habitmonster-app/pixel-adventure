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
 const VER='1.1.10',ID='in-2026-12-update-1.1.10',DATE='2026-12-15';
 const LS_VER='pxclassic2_ver',LS_RV='pxclassic2_rv';
 const RV={minLv:10,playMs:5*60*1000,gapDays:60,max:3,delay:2500};
 const LG=()=>window.LANG||'ko';
 const TX141={
  t:{ko:'업데이트 소식 (1.1.10)',en:'Update News (1.1.10)',ja:'アップデートのお知らせ (1.1.10)','zh-TW':'更新消息 (1.1.10)','zh-HK':'更新消息 (1.1.10)',es:'Novedades de la actualización (1.1.10)',pt:'Novidades da atualização (1.1.10)',de:'Update-Neuigkeiten (1.1.10)',fr:'Nouveautés de la mise à jour (1.1.10)',it:'Novità dell\'aggiornamento (1.1.10)',ru:'Новости обновления (1.1.10)',tr:'Güncelleme haberleri (1.1.10)',id:'Kabar pembaruan (1.1.10)',th:'ข่าวอัปเดต (1.1.10)',vi:'Tin cập nhật (1.1.10)',pl:'Nowości w aktualizacji (1.1.10)',nl:'Update-nieuws (1.1.10)'},
  i:{ko:'기사님, 업데이트해 주셔서 고마워요!\n최근에 새로 생긴 것들이에요.',en:'Thanks for updating, Knight!\nHere\'s what\'s new lately.',ja:'騎士様、アップデートありがとうございます！\n最近追加された内容です。','zh-TW':'騎士大人,感謝你更新遊戲!\n以下是最近新增的內容。','zh-HK':'騎士大人,感謝你更新遊戲!\n以下是最近新增的內容。',es:'¡Gracias por actualizar, caballero!\nEsto es lo nuevo.',pt:'Obrigado por atualizar, cavaleiro!\nVeja as novidades.',de:'Danke fürs Aktualisieren, Ritter!\nDas ist neu.',fr:'Merci pour la mise à jour, chevalier !\nVoici les nouveautés.',it:'Grazie per l\'aggiornamento, cavaliere!\nEcco le novità.',ru:'Спасибо за обновление, рыцарь!\nВот что нового.',tr:'Güncellediğin için teşekkürler, şövalye!\nİşte yenilikler.',id:'Terima kasih sudah memperbarui, Ksatria!\nIni yang baru.',th:'ขอบคุณที่อัปเดตนะ อัศวิน!\nนี่คือสิ่งใหม่ล่าสุด',vi:'Cảm ơn bạn đã cập nhật, hiệp sĩ!\nĐây là những điểm mới.',pl:'Dzięki za aktualizację, rycerzu!\nOto nowości.',nl:'Bedankt voor het updaten, ridder!\nDit is er nieuw.'},
  b:{ko:"• 겨울 축제(12월 24일~1월 7일): 샘빛 마을에 눈이 내리고 광장에 트리가 서요\n• 몬스터가 떨어뜨리는 ❄ 눈꽃 결정을 트리 옆 눈꽃 요정에게 건네 도장 7개를 모으면 축제 상자!\n• 축제 동안 오늘의 임무 보상 2배\n• 처음이 더 빨라졌어요: 첫 싸움이 앞당겨지고, AUTO가 퀘스트 몬스터를 먼저 잡아요\n• 첫 보스를 쓰러뜨리면 희귀 무기! Lv.15 투기장까지 남은 레벨도 보여 줘요",
     en:"• Winter Festival (Dec 24 – Jan 7): snow falls on Springlight Village and a tree stands in the square\n• Monsters drop ❄ Snow Crystals. Give them to the Snowflake Fairy by the tree and collect 7 stamps for a festival box!\n• Daily Mission rewards x2 during the festival\n• A faster start: the first fight comes sooner, and AUTO hunts quest monsters first\n• Defeat the first boss for a rare weapon! Plus a bar showing the levels left until the Arena at Lv.15",
     ja:"• 冬祭り(12月24日~1月7日):春光村に雪が降り、広場にツリーが立ちます\n• モンスターが落とす❄雪の結晶をツリーのそばの雪の妖精に渡し、スタンプを7個集めると祭りの箱!\n• 祭りの間、本日の任務の報酬が2倍\n• 序盤がスムーズに:最初の戦闘が早くなり、AUTOがクエストのモンスターを優先\n• 最初のボスを倒すとレア武器!Lv.15の闘技場まで残りレベルも表示",
     "zh-TW":"• 冬日慶典(12月24日~1月7日):春光村下起雪,廣場立起聖誕樹\n• 把怪物掉落的❄雪花結晶交給樹旁的雪花精靈,集滿7個章就能拿到慶典禮盒!\n• 慶典期間今日任務獎勵2倍\n• 開頭更順暢:第一場戰鬥提前,AUTO會先打任務怪物\n• 打倒第一個首領可獲得稀有武器!還會顯示距離Lv.15競技場的剩餘等級",
     "zh-HK":"• 冬日慶典(12月24日~1月7日):春光村落雪,廣場豎起聖誕樹\n• 將怪物掉落嘅❄雪花結晶交畀樹旁嘅雪花精靈,集滿7個印就有慶典禮盒!\n• 慶典期間今日任務獎勵2倍\n• 開頭更順暢:第一場戰鬥提前,AUTO會先打任務怪物\n• 打低第一個首領有稀有武器!仲會顯示距離Lv.15競技場仲差幾級",
     es:"• Festival de Invierno (24 dic – 7 ene): nieva en Aldea Luz de Primavera y hay un árbol en la plaza\n• Los monstruos sueltan ❄ Cristales de nieve. ¡Llévalos al Hada de las Nieves junto al árbol y junta 7 sellos para una caja festiva!\n• Recompensas de misiones diarias x2 durante el festival\n• Inicio más ágil: el primer combate llega antes y el AUTO caza primero los monstruos de la misión\n• ¡Vence al primer jefe y gana un arma rara! Y una barra muestra los niveles que faltan para la Arena (Nv.15)",
     pt:"• Festival de Inverno (24/12 – 7/1): neva na Vila Primaluz e há uma árvore na praça\n• Monstros soltam ❄ Cristais de neve. Leve à Fada da Neve ao lado da árvore e junte 7 carimbos para ganhar uma caixa festiva!\n• Recompensas das missões diárias x2 durante o festival\n• Começo mais rápido: a primeira luta chega antes e o AUTO caça primeiro os monstros da missão\n• Derrote o primeiro chefe e ganhe uma arma rara! E uma barra mostra quantos níveis faltam para a Arena (Nv.15)",
     de:"• Winterfest (24.12. – 7.1.): Im Dorf Frühlingslicht schneit es und auf dem Platz steht ein Baum\n• Monster lassen ❄ Schneekristalle fallen. Bring sie zur Schneeflockenfee am Baum und sammle 7 Stempel für eine Festkiste!\n• Tägliche Aufträge geben während des Fests doppelte Belohnung\n• Schnellerer Start: Der erste Kampf kommt früher und AUTO jagt zuerst Quest-Monster\n• Besiege den ersten Boss für eine seltene Waffe! Dazu zeigt eine Leiste die Level bis zur Arena (Lv.15)",
     fr:"• Fête d'hiver (24 déc. – 7 janv.) : il neige sur Clairprintemps et un sapin se dresse sur la place\n• Les monstres laissent des ❄ Cristaux de neige. Apporte-les à la Fée des flocons près du sapin et réunis 7 tampons pour un coffret de fête !\n• Récompenses des missions du jour x2 pendant la fête\n• Début plus rapide : le premier combat arrive plus tôt et l'AUTO chasse d'abord les monstres de quête\n• Bats le premier boss pour une arme rare ! Et une barre indique les niveaux restants avant l'Arène (Nv 15)",
     it:"• Festa d'Inverno (24 dic – 7 gen): nevica su Villaggio Primaluce e in piazza c'è un albero\n• I mostri lasciano ❄ Cristalli di neve. Portali alla Fata della Neve vicino all'albero e raccogli 7 timbri per una scatola festiva!\n• Ricompense delle missioni giornaliere x2 durante la festa\n• Inizio più rapido: il primo combattimento arriva prima e l'AUTO caccia prima i mostri della missione\n• Sconfiggi il primo boss per un'arma rara! E una barra mostra i livelli che mancano all'Arena (Lv.15)",
     ru:"• Зимний фестиваль (24 дек. – 7 янв.): в Деревне Весенний Свет идёт снег, а на площади стоит ёлка\n• Монстры роняют ❄ снежные кристаллы. Отдайте их фее снежинок у ёлки и соберите 7 печатей — получите праздничный ящик!\n• Награды за задания дня x2 во время фестиваля\n• Быстрее начало: первый бой раньше, а АВТО сначала охотится на монстров задания\n• Победите первого босса и получите редкое оружие! И полоска покажет, сколько уровней осталось до Арены (ур. 15)",
     tr:"• Kış Festivali (24 Ara – 7 Oca): Bahar Işığı Köyü'ne kar yağıyor, meydanda bir ağaç var\n• Canavarlar ❄ Kar Kristali düşürür. Onları ağacın yanındaki Kar Perisi'ne ver, 7 damga topla ve festival kutusunu kazan!\n• Festival boyunca günlük görev ödülleri 2 kat\n• Daha hızlı başlangıç: ilk savaş daha erken, AUTO önce görev canavarlarını avlar\n• İlk boss'u yen, nadir silah kazan! Ayrıca Arena'ya (Sv.15) kaç seviye kaldığını gösteren bir çubuk var",
     id:"• Festival Musim Dingin (24 Des – 7 Jan): salju turun di Desa Cahaya Mata Air dan ada pohon di alun-alun\n• Monster menjatuhkan ❄ Kristal Salju. Serahkan ke Peri Salju di dekat pohon dan kumpulkan 7 cap untuk kotak festival!\n• Hadiah misi harian x2 selama festival\n• Awal lebih cepat: pertarungan pertama lebih awal dan AUTO memburu monster misi lebih dulu\n• Kalahkan bos pertama untuk senjata langka! Ada juga bar sisa level menuju Arena (Lv.15)",
     th:"• เทศกาลฤดูหนาว (24 ธ.ค. – 7 ม.ค.): หิมะตกที่หมู่บ้านแสงวสันต์ และมีต้นไม้ตั้งอยู่กลางลาน\n• มอนสเตอร์ดรอป ❄ คริสตัลหิมะ นำไปให้ภูตเกล็ดหิมะข้างต้นไม้ สะสมครบ 7 ตรารับกล่องเทศกาล!\n• รางวัลภารกิจประจำวัน x2 ตลอดเทศกาล\n• เริ่มต้นเร็วขึ้น: การต่อสู้ครั้งแรกมาเร็วขึ้น และ AUTO จะล่ามอนสเตอร์ของเควสต์ก่อน\n• ชนะบอสตัวแรกรับอาวุธหายาก! และมีแถบบอกเลเวลที่เหลือจนถึงสนามประลอง (Lv.15)",
     vi:"• Lễ hội mùa đông (24/12 – 7/1): tuyết rơi ở Làng Xuân Quang và có cây thông giữa quảng trường\n• Quái vật rơi ❄ Tinh thể tuyết. Trao cho Tiên Bông Tuyết cạnh cây thông, gom đủ 7 con dấu để nhận hộp lễ hội!\n• Phần thưởng nhiệm vụ hằng ngày x2 trong lễ hội\n• Khởi đầu nhanh hơn: trận đánh đầu tiên đến sớm hơn và AUTO săn quái nhiệm vụ trước\n• Hạ trùm đầu tiên để nhận vũ khí hiếm! Thêm thanh hiển thị số cấp còn lại tới Đấu trường (Lv.15)",
     pl:"• Zimowy festiwal (24 gru – 7 sty): w Wiosce Wiosennego Blasku pada śnieg, a na placu stoi choinka\n• Potwory upuszczają ❄ Kryształy śniegu. Oddaj je Śnieżnej wróżce przy choince i zbierz 7 pieczątek, by dostać świąteczną skrzynkę!\n• Nagrody z misji dnia x2 podczas festiwalu\n• Szybszy start: pierwsza walka pojawia się wcześniej, a AUTO najpierw poluje na potwory z zadania\n• Pokonaj pierwszego bossa i zdobądź rzadką broń! Pasek pokazuje też, ile poziomów zostało do Areny (Poz. 15)",
     nl:"• Winterfeest (24 dec – 7 jan): het sneeuwt in Lentelichtdorp en er staat een boom op het plein\n• Monsters laten ❄ Sneeuwkristallen vallen. Geef ze aan de Sneeuwvlokfee bij de boom en verzamel 7 stempels voor een feestkist!\n• Beloningen van dagelijkse missies x2 tijdens het feest\n• Snellere start: het eerste gevecht komt eerder en AUTO jaagt eerst op questmonsters\n• Versla de eerste baas voor een zeldzaam wapen! Plus een balk met de levels tot de Arena (Lv.15)"},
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
