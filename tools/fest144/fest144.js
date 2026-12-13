/* ===================== 겨울 축제 (사용자 2026-12-13, 안 B) =====================
   기간: 한국 시간 2026-12-18 22:00 ~ 2027-01-07 22:00 (= UTC 13:00). 세계 어디서나 같은 순간에 켜지고 꺼져요.
   기간 안에만:
   1) 기간 한정 도전 '눈꽃 도장판'
      - 몬스터를 잡으면 50% 확률로 ❄ 눈꽃 결정 1개 (기기 전체 DB.fe144.c, 날이 바뀌어도 남아요)
      - 샘빛 마을 광장 트리 옆 '눈꽃 요정'에게 하루에 30개를 건네면 도장 1개 (하루 한 번, dkey127 날짜)
      - 도장 7개 → 우편함(앱 안 편지)에 축제 상자: 장비 상자 3 + 💎50 + 강화주문서 5
      - 날짜를 되돌리면(back127) 도장을 막아요.
   2) 오늘의 임무 보상 2배 (daily140이 window.fest144On()을 봐요)
   3) 샘빛 마을에 눈이 내리고 광장에 장식 트리가 서요.
   기간 밖에는 아무것도 안 보여요(받은 상자 편지만 우편함에 남아요).
   저장: DB.fe144 = {c:결정 수, s:[도장 찍은 날짜], m:상자 편지 만든 시각}. 옛 저장엔 없어도 괜찮아요.
   글자는 TX144 (17개 언어). 창은 data-noi18n 이라 자동 번역을 안 거쳐요. */
(function(){
 const START=Date.UTC(2026,11,18,13,0,0),END=Date.UTC(2027,0,7,13,0,0);
 const NEED=30,STAMPS=7,DROP=0.5,BOX={box:3,dia:50,scroll:5};
 const TREE={x:810,y:700},FAIRY={x:926,y:692};// 샘빛 마을(R01) 광장, 월드 좌표(트리는 왼쪽 x·바닥 y)
 const MAIL_ID='in-fest144-2026-box';
 const on=()=>{const t=Date.now();return t>=START&&t<END;};
 window.fest144On=on;
 const LG=()=>window.LANG||'ko';
 const TX144={
  name:{ko:"겨울 축제",en:"Winter Festival",ja:"冬祭り","zh-TW":"冬日慶典","zh-HK":"冬日慶典",es:"Festival de Invierno",pt:"Festival de Inverno",de:"Winterfest",fr:"Fête d'hiver",it:"Festa d'Inverno",ru:"Зимний фестиваль",tr:"Kış Festivali",id:"Festival Musim Dingin",th:"เทศกาลฤดูหนาว",vi:"Lễ hội mùa đông",pl:"Zimowy festiwal",nl:"Winterfeest"},
  menu:{ko:"축제",en:"Festival",ja:"祭り","zh-TW":"慶典","zh-HK":"慶典",es:"Festival",pt:"Festival",de:"Fest",fr:"Fête",it:"Festa",ru:"Фестиваль",tr:"Festival",id:"Festival",th:"เทศกาล",vi:"Lễ hội",pl:"Festiwal",nl:"Feest"},
  fairy:{ko:"눈꽃 요정",en:"Snowflake Fairy",ja:"雪の妖精","zh-TW":"雪花精靈","zh-HK":"雪花精靈",es:"Hada de las Nieves",pt:"Fada da Neve",de:"Schneeflockenfee",fr:"Fée des flocons",it:"Fata della Neve",ru:"Фея снежинок",tr:"Kar Perisi",id:"Peri Salju",th:"ภูตเกล็ดหิมะ",vi:"Tiên Bông Tuyết",pl:"Śnieżna wróżka",nl:"Sneeuwvlokfee"},
  cry:{ko:"눈꽃 결정",en:"Snow Crystal",ja:"雪の結晶","zh-TW":"雪花結晶","zh-HK":"雪花結晶",es:"Cristal de nieve",pt:"Cristal de neve",de:"Schneekristall",fr:"Cristal de neige",it:"Cristallo di neve",ru:"Снежный кристалл",tr:"Kar Kristali",id:"Kristal Salju",th:"คริสตัลหิมะ",vi:"Tinh thể tuyết",pl:"Kryształ śniegu",nl:"Sneeuwkristal"},
  how:{ko:"몬스터를 잡으면 ❄ 눈꽃 결정이 나와요. 하루에 {n}개를 샘빛 마을 광장 트리 옆 눈꽃 요정에게 건네면 도장 1개!",
   en:"Defeated monsters drop ❄ Snow Crystals. Bring {n} a day to the Snowflake Fairy by the tree in the Springlight Village square for 1 stamp!",
   ja:"モンスターを倒すと❄雪の結晶が出ます。1日{n}個を春光村の広場のツリーのそばにいる雪の妖精に渡すとスタンプ1個!",
   "zh-TW":"擊敗怪物會掉落❄雪花結晶。每天把{n}個交給春光村廣場聖誕樹旁的雪花精靈,就能蓋1個章!",
   "zh-HK":"擊敗怪物會掉落❄雪花結晶。每天把{n}個交給春光村廣場聖誕樹旁的雪花精靈,就能蓋1個印!",
   es:"Los monstruos derrotados sueltan ❄ Cristales de nieve. ¡Lleva {n} al día al Hada de las Nieves junto al árbol de la plaza de Aldea Luz de Primavera y gana 1 sello!",
   pt:"Monstros derrotados soltam ❄ Cristais de neve. Leve {n} por dia à Fada da Neve ao lado da árvore na praça da Vila Primaluz e ganhe 1 carimbo!",
   de:"Besiegte Monster lassen ❄ Schneekristalle fallen. Bring täglich {n} zur Schneeflockenfee am Baum auf dem Platz von Dorf Frühlingslicht – für 1 Stempel!",
   fr:"Les monstres vaincus laissent des ❄ Cristaux de neige. Apporte-en {n} par jour à la Fée des flocons près du sapin de la place de Clairprintemps pour 1 tampon !",
   it:"I mostri sconfitti lasciano ❄ Cristalli di neve. Portane {n} al giorno alla Fata della Neve vicino all'albero nella piazza di Villaggio Primaluce per 1 timbro!",
   ru:"Побеждённые монстры роняют ❄ снежные кристаллы. Принесите {n} в день фее снежинок у ёлки на площади Деревни Весенний Свет и получите 1 печать!",
   tr:"Yenilen canavarlar ❄ Kar Kristali düşürür. Günde {n} tanesini Bahar Işığı Köyü meydanındaki ağacın yanındaki Kar Perisi'ne getir, 1 damga kazan!",
   id:"Monster yang dikalahkan menjatuhkan ❄ Kristal Salju. Bawa {n} per hari ke Peri Salju di dekat pohon di alun-alun Desa Cahaya Mata Air untuk 1 cap!",
   th:"มอนสเตอร์จะดรอป ❄ คริสตัลหิมะ นำไปให้ภูตเกล็ดหิมะข้างต้นไม้ที่ลานหมู่บ้านแสงวสันต์วันละ {n} ชิ้น รับตราประทับ 1 ดวง!",
   vi:"Quái vật bị hạ sẽ rơi ❄ Tinh thể tuyết. Mỗi ngày mang {n} viên đến Tiên Bông Tuyết cạnh cây thông ở quảng trường Làng Xuân Quang để nhận 1 con dấu!",
   pl:"Pokonane potwory upuszczają ❄ Kryształy śniegu. Przynoś {n} dziennie Śnieżnej wróżce przy choince na placu Wioski Wiosennego Blasku, by dostać 1 pieczątkę!",
   nl:"Verslagen monsters laten ❄ Sneeuwkristallen vallen. Breng er {n} per dag naar de Sneeuwvlokfee bij de boom op het plein van Lentelichtdorp voor 1 stempel!"},
  have:{ko:"가진 눈꽃 결정",en:"Snow Crystals",ja:"持っている雪の結晶","zh-TW":"持有雪花結晶","zh-HK":"持有雪花結晶",es:"Cristales de nieve",pt:"Cristais de neve",de:"Schneekristalle",fr:"Cristaux de neige",it:"Cristalli di neve",ru:"Снежные кристаллы",tr:"Kar Kristalleri",id:"Kristal Salju",th:"คริสตัลหิมะที่มี",vi:"Tinh thể tuyết đang có",pl:"Kryształy śniegu",nl:"Sneeuwkristallen"},
  give:{ko:"❄ {n}개 건네고 도장 받기",en:"Give {n} ❄ for a stamp",ja:"❄{n}個渡してスタンプをもらう","zh-TW":"交出❄{n}個並蓋章","zh-HK":"交出❄{n}個並蓋印",es:"Entregar {n} ❄ y sellar",pt:"Entregar {n} ❄ e carimbar",de:"{n} ❄ abgeben & Stempel holen",fr:"Donner {n} ❄ pour un tampon",it:"Consegna {n} ❄ per un timbro",ru:"Отдать {n} ❄ и получить печать",tr:"{n} ❄ ver, damga al",id:"Serahkan {n} ❄ dan dapat cap",th:"มอบ ❄ {n} ชิ้น รับตราประทับ",vi:"Trao {n} ❄ để nhận dấu",pl:"Oddaj {n} ❄ za pieczątkę",nl:"Geef {n} ❄ voor een stempel"},
  todayOk:{ko:"오늘 도장을 받았어요. 내일 또 와요!",en:"Today's stamp received. Come back tomorrow!",ja:"今日のスタンプをもらいました。また明日!","zh-TW":"今天已蓋章,明天再來吧!","zh-HK":"今天已蓋印,明天再來吧!",es:"¡Sello de hoy conseguido! Vuelve mañana.",pt:"Carimbo de hoje recebido! Volte amanhã.",de:"Heutiger Stempel erhalten. Komm morgen wieder!",fr:"Tampon du jour reçu. Reviens demain !",it:"Timbro di oggi ricevuto. Torna domani!",ru:"Сегодняшняя печать получена. Приходите завтра!",tr:"Bugünün damgası alındı. Yarın yine gel!",id:"Cap hari ini sudah didapat. Datang lagi besok!",th:"รับตราประทับของวันนี้แล้ว พรุ่งนี้มาใหม่นะ!",vi:"Đã nhận dấu hôm nay. Mai lại đến nhé!",pl:"Dzisiejsza pieczątka zdobyta. Wróć jutro!",nl:"Stempel van vandaag ontvangen. Kom morgen terug!"},
  more:{ko:"❄ {k}개 더 모아 와요",en:"Collect {k} more ❄",ja:"あと❄{k}個集めてきて","zh-TW":"再收集❄{k}個","zh-HK":"再收集❄{k}個",es:"Reúne {k} ❄ más",pt:"Junte mais {k} ❄",de:"Sammle noch {k} ❄",fr:"Encore {k} ❄ à récolter",it:"Raccogline ancora {k} ❄",ru:"Соберите ещё {k} ❄",tr:"{k} ❄ daha topla",id:"Kumpulkan {k} ❄ lagi",th:"เก็บ ❄ อีก {k} ชิ้น",vi:"Thu thêm {k} ❄",pl:"Zbierz jeszcze {k} ❄",nl:"Verzamel nog {k} ❄"},
  far:{ko:"샘빛 마을 광장 트리 옆 눈꽃 요정에게 가져가요",en:"Take them to the Snowflake Fairy by the tree in the village square",ja:"春光村の広場のツリーのそばにいる雪の妖精に持っていこう","zh-TW":"帶去春光村廣場聖誕樹旁的雪花精靈","zh-HK":"帶去春光村廣場聖誕樹旁的雪花精靈",es:"Llévalos al Hada de las Nieves junto al árbol de la plaza",pt:"Leve à Fada da Neve ao lado da árvore na praça",de:"Bring sie zur Schneeflockenfee am Baum auf dem Dorfplatz",fr:"Apporte-les à la Fée des flocons près du sapin de la place",it:"Portali alla Fata della Neve vicino all'albero in piazza",ru:"Отнесите их фее снежинок у ёлки на площади",tr:"Köy meydanındaki ağacın yanındaki Kar Perisi'ne götür",id:"Bawa ke Peri Salju di dekat pohon di alun-alun desa",th:"นำไปให้ภูตเกล็ดหิมะข้างต้นไม้ที่ลานหมู่บ้าน",vi:"Mang đến Tiên Bông Tuyết cạnh cây thông ở quảng trường",pl:"Zanieś je Śnieżnej wróżce przy choince na placu",nl:"Breng ze naar de Sneeuwvlokfee bij de boom op het dorpsplein"},
  board:{ko:"눈꽃 도장판",en:"Snowflake Stamp Card",ja:"雪のスタンプカード","zh-TW":"雪花集章卡","zh-HK":"雪花集印卡",es:"Cartilla de sellos",pt:"Cartela de carimbos",de:"Stempelkarte",fr:"Carte de tampons",it:"Tessera dei timbri",ru:"Карточка печатей",tr:"Damga Kartı",id:"Kartu Cap",th:"การ์ดสะสมตรา",vi:"Thẻ tích dấu",pl:"Karta pieczątek",nl:"Stempelkaart"},
  prize:{ko:"도장 {n}개 선물 (우편함으로 와요)",en:"{n}-stamp gift (sent to your Mailbox)",ja:"スタンプ{n}個のプレゼント(郵便箱に届きます)","zh-TW":"集滿{n}個章的禮物(寄到信箱)","zh-HK":"集滿{n}個印的禮物(寄到信箱)",es:"Regalo de {n} sellos (llega al buzón)",pt:"Presente de {n} carimbos (vai para a caixa de correio)",de:"Geschenk für {n} Stempel (kommt in den Briefkasten)",fr:"Cadeau des {n} tampons (envoyé à la boîte aux lettres)",it:"Regalo dei {n} timbri (arriva nella posta)",ru:"Подарок за {n} печатей (придёт на почту)",tr:"{n} damga hediyesi (posta kutusuna gelir)",id:"Hadiah {n} cap (dikirim ke kotak surat)",th:"ของขวัญครบ {n} ตรา (ส่งเข้ากล่องจดหมาย)",vi:"Quà {n} con dấu (gửi vào hộp thư)",pl:"Prezent za {n} pieczątek (trafi do skrzynki)",nl:"Cadeau voor {n} stempels (komt in je postvak)"},
  done:{ko:"도장 {n}개를 다 모았어요! 우편함에서 선물을 받아요",en:"All {n} stamps collected! Claim your gift in the Mailbox",ja:"スタンプ{n}個コンプリート!郵便箱でプレゼントを受け取ろう","zh-TW":"已集滿{n}個章!到信箱領取禮物吧","zh-HK":"已集滿{n}個印!到信箱領取禮物吧",es:"¡Tienes los {n} sellos! Recoge tu regalo en el buzón",pt:"Você completou os {n} carimbos! Pegue o presente na caixa de correio",de:"Alle {n} Stempel gesammelt! Hol dein Geschenk im Briefkasten ab",fr:"Les {n} tampons sont réunis ! Récupère ton cadeau dans la boîte aux lettres",it:"Tutti i {n} timbri raccolti! Ritira il regalo nella posta",ru:"Все {n} печатей собраны! Заберите подарок на почте",tr:"{n} damganın hepsi toplandı! Hediyeni posta kutusundan al",id:"Semua {n} cap terkumpul! Ambil hadiah di kotak surat",th:"สะสมครบ {n} ตราแล้ว! รับของขวัญในกล่องจดหมาย",vi:"Đã đủ {n} con dấu! Nhận quà trong hộp thư nhé",pl:"Masz wszystkie {n} pieczątek! Odbierz prezent w skrzynce",nl:"Alle {n} stempels verzameld! Haal je cadeau op in je postvak"},
  x2:{ko:"축제 동안 오늘의 임무 보상 2배!",en:"Daily Mission rewards x2 during the festival!",ja:"祭りの間、本日の任務の報酬が2倍!","zh-TW":"慶典期間今日任務獎勵2倍!","zh-HK":"慶典期間今日任務獎勵2倍!",es:"¡Recompensas de misiones diarias x2 durante el festival!",pt:"Recompensas das missões diárias x2 durante o festival!",de:"Tägliche Aufträge geben während des Fests doppelte Belohnung!",fr:"Récompenses des missions du jour x2 pendant la fête !",it:"Ricompense delle missioni giornaliere x2 durante la festa!",ru:"Награды за задания дня x2 во время фестиваля!",tr:"Festival boyunca günlük görev ödülleri 2 kat!",id:"Hadiah misi harian x2 selama festival!",th:"รางวัลภารกิจประจำวัน x2 ตลอดเทศกาล!",vi:"Phần thưởng nhiệm vụ hằng ngày x2 trong lễ hội!",pl:"Nagrody z misji dnia x2 podczas festiwalu!",nl:"Beloningen van dagelijkse missies x2 tijdens het feest!"},
  say:{ko:"반짝이는 눈꽃 결정을 모아 오면 도장을 찍어 줄게요!",en:"Bring me sparkling Snow Crystals and I'll give you a stamp!",ja:"キラキラの雪の結晶を集めてきたら、スタンプを押してあげる!","zh-TW":"把閃閃發亮的雪花結晶帶來,我就幫你蓋章!","zh-HK":"把閃閃發亮的雪花結晶帶來,我就幫你蓋印!",es:"¡Tráeme cristales de nieve brillantes y te pondré un sello!",pt:"Traga cristais de neve brilhantes e eu te dou um carimbo!",de:"Bring mir funkelnde Schneekristalle, dann bekommst du einen Stempel!",fr:"Apporte-moi des cristaux de neige scintillants et je te donnerai un tampon !",it:"Portami cristalli di neve scintillanti e ti darò un timbro!",ru:"Принеси мне сверкающие снежные кристаллы — и я поставлю печать!",tr:"Bana parıldayan kar kristalleri getir, sana damga vereyim!",id:"Bawakan kristal salju yang berkilau, nanti kuberi cap!",th:"นำคริสตัลหิมะระยิบระยับมาให้ฉัน แล้วฉันจะประทับตราให้!",vi:"Mang tinh thể tuyết lấp lánh đến, ta sẽ đóng dấu cho!",pl:"Przynieś mi lśniące kryształy śniegu, a dostaniesz pieczątkę!",nl:"Breng me glinsterende sneeuwkristallen en je krijgt een stempel!"},
  got:{ko:"도장 {k}/{n}개!",en:"Stamp {k}/{n}!",ja:"スタンプ{k}/{n}個!","zh-TW":"集章 {k}/{n}!","zh-HK":"集印 {k}/{n}!",es:"¡Sello {k}/{n}!",pt:"Carimbo {k}/{n}!",de:"Stempel {k}/{n}!",fr:"Tampon {k}/{n} !",it:"Timbro {k}/{n}!",ru:"Печать {k}/{n}!",tr:"Damga {k}/{n}!",id:"Cap {k}/{n}!",th:"ตราประทับ {k}/{n}!",vi:"Con dấu {k}/{n}!",pl:"Pieczątka {k}/{n}!",nl:"Stempel {k}/{n}!"},
  mailT:{ko:"겨울 축제 도장 7개 선물",en:"Winter Festival 7-Stamp Gift",ja:"冬祭りスタンプ7個のプレゼント","zh-TW":"冬日慶典集滿7章禮物","zh-HK":"冬日慶典集滿7印禮物",es:"Regalo de 7 sellos del Festival de Invierno",pt:"Presente de 7 carimbos do Festival de Inverno",de:"Winterfest: Geschenk für 7 Stempel",fr:"Fête d'hiver : cadeau des 7 tampons",it:"Festa d'Inverno: regalo dei 7 timbri",ru:"Зимний фестиваль: подарок за 7 печатей",tr:"Kış Festivali 7 damga hediyesi",id:"Hadiah 7 cap Festival Musim Dingin",th:"ของขวัญครบ 7 ตรา เทศกาลฤดูหนาว",vi:"Quà 7 con dấu Lễ hội mùa đông",pl:"Zimowy festiwal: prezent za 7 pieczątek",nl:"Winterfeest: cadeau voor 7 stempels"},
  mailB:{ko:"기사님, 겨울 축제 도장 7개를 모두 모았어요!\n눈꽃 요정이 보낸 축제 상자를 받아 가세요. 🎄\n(장비 상자를 받으려면 장비 가방에 빈칸 3칸이 필요해요.)",
   en:"Knight, you collected all 7 Winter Festival stamps!\nHere is a festival box from the Snowflake Fairy. 🎄\n(You need 3 free gear bag slots to receive the Gear Boxes.)",
   ja:"騎士さま、冬祭りのスタンプを7個すべて集めました!\n雪の妖精からの祭りの箱を受け取ってください。🎄\n(装備ボックスを受け取るには装備バッグに空きが3つ必要です。)",
   "zh-TW":"騎士大人,你集滿了冬日慶典的7個章!\n請收下雪花精靈送來的慶典禮盒。🎄\n(領取裝備箱需要裝備背包有3個空格。)",
   "zh-HK":"騎士大人,你集滿了冬日慶典的7個印!\n請收下雪花精靈送來的慶典禮盒。🎄\n(領取裝備箱需要裝備背包有3個空格。)",
   es:"¡Caballero, reuniste los 7 sellos del Festival de Invierno!\nAquí tienes una caja festiva del Hada de las Nieves. 🎄\n(Necesitas 3 espacios libres en la bolsa de equipo para recibir las Cajas de Equipo.)",
   pt:"Cavaleiro, você reuniu os 7 carimbos do Festival de Inverno!\nAqui está uma caixa festiva da Fada da Neve. 🎄\n(Você precisa de 3 espaços livres na bolsa de equipamentos para receber as Caixas de Equip.)",
   de:"Ritter, du hast alle 7 Winterfest-Stempel gesammelt!\nHier ist eine Festkiste von der Schneeflockenfee. 🎄\n(Für die Ausrüstungskisten brauchst du 3 freie Plätze in der Ausrüstungstasche.)",
   fr:"Chevalier, tu as réuni les 7 tampons de la Fête d'hiver !\nVoici un coffret de fête de la part de la Fée des flocons. 🎄\n(Il faut 3 places libres dans le sac d'équipement pour recevoir les coffrets.)",
   it:"Cavaliere, hai raccolto tutti i 7 timbri della Festa d'Inverno!\nEcco una scatola festiva dalla Fata della Neve. 🎄\n(Servono 3 spazi liberi nella borsa equipaggiamento per ricevere le scatole.)",
   ru:"Рыцарь, вы собрали все 7 печатей Зимнего фестиваля!\nВот праздничный ящик от феи снежинок. 🎄\n(Чтобы получить ящики снаряжения, нужно 3 свободных места в сумке снаряжения.)",
   tr:"Şövalye, Kış Festivali'nin 7 damgasının hepsini topladın!\nKar Perisi'nden gelen festival kutusunu al. 🎄\n(Ekipman Kutularını almak için ekipman çantasında 3 boş yer gerekir.)",
   id:"Ksatria, kamu sudah mengumpulkan 7 cap Festival Musim Dingin!\nIni kotak festival dari Peri Salju. 🎄\n(Butuh 3 slot kosong di tas gear untuk menerima Kotak Gear.)",
   th:"อัศวิน คุณสะสมตราเทศกาลฤดูหนาวครบ 7 ดวงแล้ว!\nรับกล่องเทศกาลจากภูตเกล็ดหิมะได้เลย 🎄\n(ต้องมีช่องว่างในกระเป๋าอุปกรณ์ 3 ช่องเพื่อรับกล่องอุปกรณ์)",
   vi:"Kỵ sĩ, bạn đã gom đủ 7 con dấu Lễ hội mùa đông!\nHãy nhận hộp lễ hội từ Tiên Bông Tuyết. 🎄\n(Cần 3 ô trống trong túi trang bị để nhận Hộp Trang Bị.)",
   pl:"Rycerzu, masz wszystkie 7 pieczątek Zimowego festiwalu!\nOto świąteczna skrzynka od Śnieżnej wróżki. 🎄\n(Aby odebrać skrzynki ze sprzętem, potrzebujesz 3 wolnych miejsc w torbie na sprzęt.)",
   nl:"Ridder, je hebt alle 7 stempels van het Winterfeest!\nHier is een feestkist van de Sneeuwvlokfee. 🎄\n(Je hebt 3 vrije plekken in je uitrustingstas nodig voor de uitrustingskisten.)"},
  gotMail:{ko:"우편함에 축제 상자가 왔어요!",en:"A festival box arrived in your Mailbox!",ja:"郵便箱に祭りの箱が届きました!","zh-TW":"慶典禮盒已寄到信箱!","zh-HK":"慶典禮盒已寄到信箱!",es:"¡Llegó una caja festiva a tu buzón!",pt:"Uma caixa festiva chegou à sua caixa de correio!",de:"Eine Festkiste ist im Briefkasten!",fr:"Un coffret de fête est arrivé dans ta boîte aux lettres !",it:"È arrivata una scatola festiva nella posta!",ru:"Праздничный ящик пришёл на почту!",tr:"Posta kutuna festival kutusu geldi!",id:"Kotak festival tiba di kotak suratmu!",th:"กล่องเทศกาลมาถึงกล่องจดหมายแล้ว!",vi:"Hộp lễ hội đã đến hộp thư!",pl:"Świąteczna skrzynka czeka w skrzynce pocztowej!",nl:"Er staat een feestkist in je postvak!"},
  box:{ko:"장비 상자",en:"Gear Box",ja:"装備ボックス","zh-TW":"裝備箱","zh-HK":"裝備箱",es:"Caja de Equipo",pt:"Caixa de Equip.",de:"Ausr.-Kiste",fr:"Coffret équip.",it:"Scatola Equip",ru:"Ящик снаряж.",tr:"Ekipman Kutusu",id:"Kotak Gear",th:"กล่องอุปกรณ์",vi:"Hộp Trang Bị",pl:"Skrzynka ze sprzętem",nl:"Uitr.kist"}
 };
 const T=(k,o)=>{const e=TX144[k]||{};let s=e[LG()]||e.en||e.ko||k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s;};
 const T140=(k,o)=>window.T140?window.T140(k,o):k;
 const H=(el,h)=>{if(window.rawHTML)rawHTML(el,h);else el.innerHTML=h;};
 const st=()=>{let s=DB.fe144;if(!s||typeof s!=='object')s=DB.fe144={c:0,s:[]};if(!Array.isArray(s.s))s.s=[];s.c=Math.max(0,s.c|0);return s;};
 const today=()=>dkey127();
 const stampedToday=s=>s.s.indexOf(today())>=0;
 const inTownNow=()=>typeof RGN!=='undefined'&&RGN.cur==='R01';
 const nearFairy=()=>{try{return on()&&P&&inTownNow()&&hero&&hero.st!=='dead'&&Math.hypot(hero.x-FAIRY.x,hero.y-FAIRY.y)<64;}catch(e){return false;}};
 const canStamp=()=>{if(!on()||!P||!DB)return false;const s=st();return s.s.length<STAMPS&&!stampedToday(s)&&s.c>=NEED;};

 // ---------- 상자 편지 (도장 7개) ----------
 function mailObj(d){return {id:MAIL_ID,date:d,title:Object.assign({},TX144.mailT),body:Object.assign({},TX144.mailB),reward:Object.assign({},BOX)};}
 function ensureMail(){try{if(!DB)return;const s=st();if(s.s.length<STAMPS||typeof MAIL_IN==='undefined')return;
  if(!MAIL_IN.some(m=>m.id===MAIL_ID))MAIL_IN.push(mailObj(s.md||s.s[s.s.length-1]||today()));
  if(window.mailBadge5)mailBadge5();}catch(e){}}

 // ---------- 눈꽃 결정 드랍 ----------
 {const _q=qEvent;qEvent=function(t){const r=_q.apply(this,arguments);
  try{if(t==='kill'&&on()&&P&&DB&&Math.random()<DROP){const s=st();s.c++;if(typeof pop==='function')pop(hero.x,hero.y-64,'❄+1','#bfefff');
   if(s.c===NEED&&!stampedToday(s)&&s.s.length<STAMPS)toast('❄ '+T('cry')+' '+NEED+' — '+T('far'),'g');badge();}}catch(e){}
  return r;};}

 // ---------- 도장 ----------
 function stamp(){if(!P||!on())return;if(back127()){toast(T140('date'),'w');return;}
  if(!nearFairy()){toast(T('far'),'w');return;}
  const s=st();if(s.s.length>=STAMPS||stampedToday(s)||s.c<NEED)return;
  s.c-=NEED;s.s.push(today());
  if(s.s.length>=STAMPS){s.md=today();ensureMail();}
  save();try{saveDB();}catch(e){}
  toast('❄ '+T('got',{k:s.s.length,n:STAMPS})+(s.s.length>=STAMPS?' '+T('gotMail'):''),'g');
  try{log('❄ '+T('name')+' — '+T('got',{k:s.s.length,n:STAMPS}),'g');}catch(e){}
  burst=1.2;badge();draw();}

 // ---------- 창 ----------
 const pan=document.createElement('div');pan.id='pFe144';pan.className='pan';pan.setAttribute('data-noi18n','1');
 H(pan,'<div class="ph"><span id="feH"></span><button id="feX">✕</button></div><div class="pb" id="feB"></div>');
 $('pMenu').parentNode.appendChild(pan);PANS.push('pFe144');$('feX').onclick=()=>pan.style.display='none';
 const LOC={'zh-TW':'zh-TW','zh-HK':'zh-HK'};
 const fdt=t=>{try{return new Date(t).toLocaleString(LOC[LG()]||LG(),{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});}catch(e){return new Date(t).toLocaleString();}};
 function draw(){if(!isOpen('pFe144')||!P)return;const s=st(),k=s.s.length,td=stampedToday(s),near=nearFairy();
  H($('feH'),'❄ '+T('name'));
  let cells='';for(let i=0;i<STAMPS;i++){const d=i<k;cells+=`<div class="fe-c${d?' on':''}${i===STAMPS-1?' last':''}"><b>${d?'❄':i===STAMPS-1?'🎁':i+1}</b>${d?`<small>${s.s[i].slice(5).replace('-','/')}</small>`:''}</div>`;}
  let act;
  if(k>=STAMPS)act=`<div class="fe-msg ok">🎉 ${T('done',{n:STAMPS})}</div>`;
  else if(td)act=`<div class="fe-msg ok">✔ ${T('todayOk')}</div>`;
  else if(s.c<NEED)act=`<div class="fe-msg">${T('more',{k:NEED-s.c})}</div>`;
  else if(!near)act=`<div class="fe-msg">🎄 ${T('far')}</div>`;
  else act=`<button id="feGo" class="go2">${T('give',{n:NEED})}</button>`;
  H($('feB'),
   (near?`<div class="fe-say"><i></i><div><b>${T('fairy')}</b><span>${T('say')}</span></div></div>`:'')+
   `<div class="fe-per">📅 ${fdt(START)} ~ ${fdt(END)}</div>
   ${near?'':`<div class="fe-how">${T('how',{n:NEED})}</div>`}
   <div class="fe-t">${T('board')} <span>${k}/${STAMPS}</span></div>
   <div class="fe-g">${cells}</div>
   <div class="fe-have">❄ ${T('have')}: <b>${s.c}</b>${k<STAMPS&&!td?` <small>(${Math.min(s.c,NEED)}/${NEED})</small>`:''}</div>
   ${act}
   <div class="fe-pz">🎁 ${T('prize',{n:STAMPS})}<br><b>📦 ${T('box')} ×${BOX.box} · 💎${BOX.dia} · 📜 ${T140('scroll')} ×${BOX.scroll}</b></div>
   <div class="fe-x2">🗒️ ${T('x2')}</div>`);
  const g=$('feGo');if(g)g.onclick=stamp;}
 window.openFest144=function(){if(!P||!on())return;closeAll();['pMenu','pBag','pShop','pChar'].forEach(x=>{const e=$(x);if(e)e.style.display='none';});pan.style.display='flex';draw();};

 // 위쪽 '겨울 축제' 버튼 (기간에만) + 요정 곁 '말걸기' 자리 버튼
 const hb=document.createElement('button');hb.id='fe144b';hb.className='hud glass';hb.setAttribute('data-noi18n','1');
 hb.onclick=()=>window.openFest144();(($('money')&&$('money').parentNode)||document.body).appendChild(hb);
 const tb=document.createElement('button');tb.id='fe144t';tb.setAttribute('data-noi18n','1');
 tb.onclick=()=>window.openFest144();{const t0=$('talk');(t0&&t0.parentNode||document.body).appendChild(tb);}
 let lastL='';
 function badge(){const o=on()&&!!P&&typeof playing!=='undefined'&&playing;hb.style.display=o?'flex':'none';if(!o)return;
  const l=LG();if(l!==lastL){lastL=l;H(hb,'❄ '+T('name')+'<i class="fe-dot"></i>');tb.textContent='❄ '+T('fairy');}
  const d=hb.querySelector('.fe-dot');if(d)d.style.display=canStamp()?'block':'none';}
 window.feBadge144=badge;

 // ---------- 마을 그림: 트리·요정·눈 ----------
 let flakes=null,lastT=0,burst=0,treeDone=true;
 const ORN=[[48,40,'#ff5a5a'],[34,62,'#ffd34a'],[62,60,'#6fb8ff'],[44,82,'#ff8ad8'],[26,96,'#7fe08a'],[70,92,'#ff5a5a'],[52,108,'#ffd34a'],[36,120,'#6fb8ff'],[64,122,'#ff8ad8'],[20,128,'#ffd34a'],[78,126,'#7fe08a'],[48,70,'#7fe08a']];
 function star(cx,cy,r,c){X.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;X.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}X.closePath();X.fillStyle=c;X.fill();}
 function drawTree(){treeDone=true;if(typeof OBJIMG==='undefined'||!OBJIMG.complete||!MAP.rect||!MAP.rect.tree_p)return;
  const r=MAP.rect.tree_p,t=performance.now()/1000,sx=Math.round(TREE.x-rp87(cam.x)),sy=Math.round(TREE.y-r[3]-rp87(cam.y));
  if(sx>VW+40||sx+r[2]<-40||sy>VH+20||sy+r[3]<-40)return;
  // 바닥 눈 자리
  X.fillStyle='rgba(240,248,255,.75)';X.beginPath();X.ellipse(sx+r[2]/2,sy+r[3]-4,46,11,0,0,7);X.fill();
  X.drawImage(OBJIMG,r[0],r[1],r[2],r[3],sx,sy,r[2],r[3]);
  // 장식 줄(꼬마전구)
  X.lineWidth=1;X.strokeStyle='rgba(255,236,170,.7)';
  for(const [a,b] of [[32,52],[22,80],[16,110]]){X.beginPath();X.moveTo(sx+r[2]-a,sy+b-10);X.quadraticCurveTo(sx+r[2]/2,sy+b+8,sx+a,sy+b);X.stroke();}
  for(let i=0;i<ORN.length;i++){const [ox,oy,c]=ORN[i],tw=.55+.45*Math.sin(t*3+i*1.7);
   X.globalAlpha=.35*tw;X.fillStyle=c;X.beginPath();X.arc(sx+ox,sy+oy,5,0,7);X.fill();X.globalAlpha=1;
   X.fillStyle=c;X.beginPath();X.arc(sx+ox,sy+oy,2.4,0,7);X.fill();X.fillStyle='rgba(255,255,255,.8)';X.fillRect(sx+ox-1,sy+oy-1.5,1,1);}
  // 별
  const gl=.5+.5*Math.sin(t*2);X.globalAlpha=.3+.25*gl;X.fillStyle='#fff3a0';X.beginPath();X.arc(sx+r[2]/2,sy+12,13,0,7);X.fill();X.globalAlpha=1;
  star(sx+r[2]/2,sy+12,9,'#ffd34a');star(sx+r[2]/2,sy+12,4,'#fff6c8');
  // 선물 상자
  for(const [gx,w,h,c,rb] of [[18,14,11,'#d9342a','#ffd34a'],[64,12,10,'#3a7bd5','#fff'],[36,10,8,'#3fa34d','#ff5a5a']]){const bx=sx+gx,by=sy+r[3]-h-2;
   X.fillStyle='#0006';X.fillRect(bx+1,by+h,w,2);X.fillStyle=c;X.fillRect(bx,by,w,h);X.fillStyle=rb;X.fillRect(bx+w/2-1,by,2,h);X.fillRect(bx,by+h/2-1,w,2);}
  drawFairy(t);}
 function drawFairy(t){const s=st(),fx=Math.round(FAIRY.x-rp87(cam.x)),fy=Math.round(FAIRY.y-rp87(cam.y))-22+Math.sin(t*2.2)*3;
  const g=X.createRadialGradient(fx,fy,1,fx,fy,18+burst*14);g.addColorStop(0,'rgba(200,240,255,.85)');g.addColorStop(1,'rgba(160,210,255,0)');
  X.fillStyle=g;X.beginPath();X.arc(fx,fy,18+burst*14,0,7);X.fill();
  const fl=Math.sin(t*14)*.35;X.fillStyle='rgba(225,245,255,.75)';X.strokeStyle='rgba(140,200,255,.9)';X.lineWidth=1;
  for(const d of [-1,1]){X.beginPath();X.ellipse(fx+d*7,fy-4,7,4+fl*3,d*.6,0,7);X.fill();X.stroke();X.beginPath();X.ellipse(fx+d*6,fy+3,5,3,-d*.5,0,7);X.fill();X.stroke();}
  X.fillStyle='#eaf7ff';X.beginPath();X.ellipse(fx,fy+3,3.5,6,0,0,7);X.fill();// 몸(옷)
  X.fillStyle='#ffe3cf';X.beginPath();X.arc(fx,fy-5,4,0,7);X.fill();// 얼굴
  X.fillStyle='#bfe6ff';X.beginPath();X.arc(fx,fy-7.5,4.2,Math.PI,0);X.fill();// 머리
  X.fillStyle='#234';X.fillRect(fx-2,fy-5,1,1.5);X.fillRect(fx+1,fy-5,1,1.5);
  X.font='9px system-ui';X.textAlign='center';X.fillStyle='#fff';X.fillText('❄',fx,fy-12);
  // 바닥 그림자
  X.fillStyle='rgba(0,0,0,.22)';X.beginPath();X.ellipse(fx,Math.round(FAIRY.y-rp87(cam.y)),6,2,0,0,7);X.fill();
  if(typeof label==='function')label(T('fairy'),fx,fy-24,'#bfefff');
  if(canStamp()){X.font='900 16px system-ui';X.textAlign='center';X.fillStyle='#000';X.fillText('!',fx+1,fy-31);X.fillStyle='#ffd34a';X.fillText('!',fx,fy-32);}
  if(burst>0){X.font='12px system-ui';for(let i=0;i<8;i++){const a=i*Math.PI/4+t,rr=(1.2-burst)*40;X.globalAlpha=Math.max(0,burst);X.fillStyle='#e8f8ff';X.fillText('❄',fx+Math.cos(a)*rr,fy+Math.sin(a)*rr);}X.globalAlpha=1;}}
 function snow(dt){if(!flakes){flakes=[];for(let i=0;i<110;i++)flakes.push({x:Math.random()*VW,y:Math.random()*VH,r:.8+Math.random()*1.9,v:18+Math.random()*30,p:Math.random()*7});}
  const t=performance.now()/1000;X.fillStyle='rgba(225,235,255,.07)';X.fillRect(0,0,VW,VH);
  X.fillStyle='#fff';for(const f of flakes){f.y+=f.v*dt*(1+f.r*.3);f.x+=Math.sin(t*.8+f.p)*12*dt+6*dt;if(f.y>VH+4){f.y=-4;f.x=Math.random()*VW;}if(f.x>VW+4)f.x=-4;
   X.globalAlpha=.55+.35*(f.r/2.7);X.beginPath();X.arc(f.x,f.y,f.r,0,7);X.fill();}X.globalAlpha=1;}
 const showT=()=>on()&&!!P&&inTownNow();
 {const _dr=window.draw;window.draw=function(){treeDone=!showT();return _dr.apply(this,arguments);};}
 {const _de=drawEnt;drawEnt=function(e){if(!treeDone&&e&&e.y>=TREE.y-2)drawTree();return _de.apply(this,arguments);};}
 {const _ds=drawSfx;drawSfx=function(){if(!treeDone)drawTree();const r=_ds.apply(this,arguments);
  try{if(showT()){const n=performance.now(),dt=Math.min(.05,lastT?(n-lastT)/1000:0);lastT=n;snow(dt);if(burst>0)burst=Math.max(0,burst-dt);}else lastT=0;}catch(e){}return r;};}
 // 요정 곁이면 말걸기 자리에 '눈꽃 요정' 버튼 (말걸기 버튼이 떠 있으면 안 보여요)
 function talkBtn(){const t0=$('talk');const show=nearFairy()&&!(t0&&t0.style.display==='block')&&!(typeof talk!=='undefined'&&talk);tb.style.display=show?'block':'none';}
 setInterval(()=>{try{badge();talkBtn();if(isOpen('pFe144')){if(!on())pan.style.display='none';else draw();}}catch(e){}},400);
 {const _sg=startGame;startGame=function(){const r=_sg.apply(this,arguments);try{lastL='';ensureMail();badge();}catch(e){}return r;};}
 try{ensureMail();}catch(e){}

 const css=document.createElement('style');css.textContent=`
#fe144b{position:absolute;z-index:3;left:calc(50% + 62px);top:8px;display:none;align-items:center;gap:4px;padding:3px 10px;font-size:12px;font-weight:700;color:#e8f6ff;border:1px solid #8fd3ff;background:linear-gradient(180deg,rgba(40,70,110,.92),rgba(22,36,60,.92));border-radius:14px;white-space:nowrap}
@media (orientation:portrait){#fe144b{left:auto;right:8px;top:186px}}
#fe144b .fe-dot{position:absolute;right:-3px;top:-3px;width:10px;height:10px;border-radius:50%;background:#d9342a;border:1px solid #fff3;display:none}
#fe144t{position:absolute;z-index:2;left:max(34px,env(safe-area-inset-left));bottom:150px;display:none;border-color:#8fd3ff;color:#e8f6ff}
#pFe144{left:50%;transform:translateX(-50%);width:min(470px,calc(100% - 16px));bottom:auto;max-height:calc(100% - 64px);border-color:#8fd3ff}
#pFe144 .ph{background:linear-gradient(90deg,rgba(60,100,150,.55),rgba(16,20,31,0))}
#pFe144 .pb{overflow:auto;padding:8px 10px;display:flex;flex-direction:column;gap:6px}
#pFe144 .fe-say{display:flex;gap:8px;align-items:center;padding:6px 8px;border-radius:8px;background:rgba(120,190,255,.12);border:1px solid #4f7ca8}
#pFe144 .fe-say i{flex:none;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#fff,#bfe6ff 45%,rgba(140,200,255,.2) 70%)}
#pFe144 .fe-say div{display:flex;flex-direction:column;font-size:12px;color:#e8f6ff;line-height:1.4}
#pFe144 .fe-say b{color:#bfefff;font-size:11px}
#pFe144 .fe-per{font-size:11px;color:#bfd8ee}
#pFe144 .fe-how{font-size:12px;color:#f1ead8;line-height:1.5}
#pFe144 .fe-t{font-size:12.5px;font-weight:700;color:#bfefff;display:flex;justify-content:space-between}
#pFe144 .fe-g{display:grid;grid-template-columns:repeat(7,42px);gap:6px;justify-content:center}
#pFe144 .fe-c{width:42px;height:42px;box-sizing:border-box;border-radius:50%;border:2px dashed #4f6f90;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#6f8aa8;background:rgba(20,30,48,.7);min-width:0}
#pFe144 .fe-c b{font-size:14px;line-height:1}
#pFe144 .fe-c small{font-size:8px;color:#d6eeff;margin-top:1px}
#pFe144 .fe-c.on{border:2px solid #8fd3ff;background:radial-gradient(circle,#3d6fa3,#1d3554);color:#fff;box-shadow:0 0 8px rgba(143,211,255,.5)}
#pFe144 .fe-c.last{border-color:#c9a45c}
#pFe144 .fe-have{font-size:12.5px;color:#f1ead8}
#pFe144 .fe-have b{color:#bfefff;font-size:14px}
#pFe144 .fe-have small{color:#9aa0b8}
#pFe144 .fe-msg{font-size:12px;color:#ffd9a0;text-align:center;padding:6px;border-radius:6px;background:rgba(60,50,30,.35)}
#pFe144 .fe-msg.ok{color:#9fe8a8;background:rgba(40,70,50,.35)}
#pFe144 #feGo{align-self:center;padding:7px 18px;font-weight:700}
#pFe144 .fe-pz{font-size:11.5px;color:#d8cfb8;line-height:1.6;padding:6px 8px;border-radius:6px;border:1px dashed #c9a45c;background:rgba(201,164,92,.08)}
#pFe144 .fe-pz b{color:#ffd34a}
#pFe144 .fe-x2{font-size:11.5px;color:#9fe8a8}
`;document.head.appendChild(css);
})();
