/* ===================== 유지율 올리기 (사용자 2026-12-17) =====================
   1) 처음 길 줄이기: 새 캐릭터 이름 칸에 이름을 미리 넣어 둬요(바꿔도 돼요) → '캐릭터 생성'만 누르면 시작.
   2) 첫 싸움 쉽게: 칼 버튼을 누르면 가까운(56px 안) 몬스터 쪽으로 몸을 돌려요. 뒤에 있어도 맞아요.
   3) 7일 도전: 게임을 켠 날마다 하루치 과제(2개)가 열려요. 7번째 날이 열리고 과제 10개 이상 끝내면 큰 상.
      - 이 기기 전체에서 한 번(DB.d148). 과제 수는 도전을 시작한 뒤부터 센 것(처치·채집·강화·보스·오늘의 임무 완료).
      - 날짜를 되돌리면(back127) 날짜를 세지 않아요.
   4) 어서 와요 상자(오프라인 보상, daily140)에 '광고 보고 2배' 단추 + 가득 찼으면 '가득 찼어요'.
   5) 내일 약속 카드: 하루 한 번, 오늘의 임무를 다 끝냈을 때 또는 오늘 8분 넘게 했을 때 '내일 오면 받아요'.
   6) 폰 알림: 사람이 켰을 때만(DB.nt148=1). 앱을 내릴 때 다음 날·3일 뒤·7일 뒤, 자리 비움 보상이 가득 찰 때를 정해 두고,
      다시 켜면 모두 지워요. 밤 9시 ~ 아침 9시에는 보내지 않아요(그 시간이면 아침 9시로 미룸).
   글자는 TX148 (17개 언어). 이 창들은 data-noi18n. */
(function(){
 const LG=()=>window.LANG||'ko';
 const TX148={
  d7:{ko:'7일 도전',en:'7-Day Quest',ja:'7日チャレンジ','zh-TW':'7日挑戰','zh-HK':'7日挑戰',es:'Reto de 7 días',pt:'Desafio de 7 dias',de:'7-Tage-Aufgabe',fr:'Défi 7 jours',it:'Sfida di 7 giorni',ru:'7-дневное испытание',tr:'7 Günlük Görev',id:'Tantangan 7 Hari',th:'ภารกิจ 7 วัน',vi:'Thử thách 7 ngày',pl:'Wyzwanie 7 dni',nl:'7-dagenuitdaging'},
  d7s:{ko:'7일',en:'7 Days',ja:'7日','zh-TW':'7日','zh-HK':'7日',es:'7 días',pt:'7 dias',de:'7 Tage',fr:'7 jours',it:'7 giorni',ru:'7 дней',tr:'7 Gün',id:'7 Hari',th:'7 วัน',vi:'7 ngày',pl:'7 dni',nl:'7 dagen'},
  day:{ko:'{n}일째',en:'Day {n}',ja:'{n}日目','zh-TW':'第{n}天','zh-HK':'第{n}天',es:'Día {n}',pt:'Dia {n}',de:'Tag {n}',fr:'Jour {n}',it:'Giorno {n}',ru:'День {n}',tr:'{n}. gün',id:'Hari {n}',th:'วันที่ {n}',vi:'Ngày {n}',pl:'Dzień {n}',nl:'Dag {n}'},
  lock:{ko:'{n}번째로 게임을 켠 날 열려요',en:'Opens on the {n}th day you play',ja:'{n}日目のログインで開放','zh-TW':'第{n}天登入時開放','zh-HK':'第{n}天登入時開放',es:'Se abre el {n}.º día que juegues',pt:'Abre no {n}º dia em que você jogar',de:'Öffnet am {n}. Spieltag',fr:'S\'ouvre le {n}e jour de jeu',it:'Si apre al {n}° giorno di gioco',ru:'Откроется в {n}-й день игры',tr:'Oynadığın {n}. gün açılır',id:'Terbuka di hari ke-{n} kamu bermain',th:'เปิดในวันที่ {n} ที่เข้าเล่น',vi:'Mở vào ngày chơi thứ {n}',pl:'Otwiera się w {n}. dniu gry',nl:'Gaat open op je {n}e speeldag'},
  note:{ko:'게임을 켠 날마다 하루치 과제가 새로 열려요. 열린 과제는 언제든 끝낼 수 있어요. 이 기기의 모든 캐릭터가 함께 채워요.',en:'A new day of tasks opens each day you play. Open tasks can be finished any time. All characters on this device share progress.',ja:'ゲームを起動した日ごとに1日分の課題が開きます。開いた課題はいつでも達成できます。この端末のキャラ全員で進めます。','zh-TW':'每天登入都會開放一天份的任務。已開放的任務隨時都能完成。此裝置的所有角色共用進度。','zh-HK':'每天登入都會開放一天份的任務。已開放的任務隨時都能完成。此裝置的所有角色共用進度。',es:'Cada día que juegues se abren nuevas tareas. Las tareas abiertas se pueden terminar cuando quieras. Todos los personajes del dispositivo comparten el progreso.',pt:'A cada dia em que você joga, novas tarefas se abrem. Tarefas abertas podem ser concluídas a qualquer momento. Todos os personagens do aparelho compartilham o progresso.',de:'An jedem Spieltag öffnen sich neue Aufgaben. Offene Aufgaben kannst du jederzeit erledigen. Alle Charaktere auf diesem Gerät teilen den Fortschritt.',fr:'Chaque jour de jeu ouvre de nouvelles tâches. Les tâches ouvertes peuvent être finies à tout moment. Tous les personnages de l\'appareil partagent la progression.',it:'Ogni giorno di gioco si aprono nuovi compiti. I compiti aperti si possono finire quando vuoi. Tutti i personaggi del dispositivo condividono i progressi.',ru:'Каждый день игры открываются новые задачи. Открытые задачи можно выполнить в любое время. Прогресс общий для всех персонажей на устройстве.',tr:'Oynadığın her gün yeni görevler açılır. Açılan görevleri istediğin zaman bitirebilirsin. Bu cihazdaki tüm karakterler ilerlemeyi paylaşır.',id:'Setiap hari kamu bermain, tugas baru terbuka. Tugas yang terbuka bisa diselesaikan kapan saja. Semua karakter di perangkat ini berbagi progres.',th:'ทุกวันที่เข้าเล่นจะมีภารกิจใหม่เปิด ภารกิจที่เปิดแล้วทำให้เสร็จเมื่อไหร่ก็ได้ ทุกตัวละครในเครื่องนี้ใช้ความคืบหน้าร่วมกัน',vi:'Mỗi ngày bạn chơi sẽ mở nhiệm vụ mới. Nhiệm vụ đã mở có thể hoàn thành bất cứ lúc nào. Mọi nhân vật trên máy này dùng chung tiến độ.',pl:'Każdego dnia gry otwierają się nowe zadania. Otwarte zadania możesz skończyć kiedy chcesz. Wszystkie postacie na tym urządzeniu dzielą postęp.',nl:'Elke dag dat je speelt gaan nieuwe taken open. Open taken kun je altijd afmaken. Alle personages op dit apparaat delen de voortgang.'},
  big:{ko:'7일째 큰 상',en:'Day 7 Grand Prize',ja:'7日目の大賞','zh-TW':'第7天大獎','zh-HK':'第7天大獎',es:'Gran premio del día 7',pt:'Grande prêmio do dia 7',de:'Hauptpreis an Tag 7',fr:'Grand prix du jour 7',it:'Gran premio del giorno 7',ru:'Главный приз 7-го дня',tr:'7. gün büyük ödülü',id:'Hadiah besar hari 7',th:'รางวัลใหญ่วันที่ 7',vi:'Giải lớn ngày 7',pl:'Nagroda główna 7. dnia',nl:'Hoofdprijs dag 7'},
  bigHow:{ko:'7일째가 열리고 과제 {n}개를 끝내면 받아요 (지금 {k}개)',en:'Unlocks when Day 7 is open and {n} tasks are done (now {k})',ja:'7日目が開き、課題を{n}個達成で受け取れます（現在{k}個）','zh-TW':'第7天開放且完成{n}項任務即可領取(目前{k}項)','zh-HK':'第7天開放且完成{n}項任務即可領取(目前{k}項)',es:'Se obtiene con el día 7 abierto y {n} tareas hechas (ahora {k})',pt:'Liberado com o dia 7 aberto e {n} tarefas feitas (agora {k})',de:'Erhältlich, wenn Tag 7 offen ist und {n} Aufgaben erledigt sind (jetzt {k})',fr:'Disponible quand le jour 7 est ouvert et {n} tâches finies (actuellement {k})',it:'Si ottiene con il giorno 7 aperto e {n} compiti fatti (ora {k})',ru:'Доступно, когда открыт 7-й день и выполнено {n} задач (сейчас {k})',tr:'7. gün açılınca ve {n} görev bitince alınır (şu an {k})',id:'Didapat saat hari 7 terbuka dan {n} tugas selesai (sekarang {k})',th:'รับได้เมื่อวันที่ 7 เปิดและทำภารกิจครบ {n} อย่าง (ตอนนี้ {k})',vi:'Nhận khi ngày 7 đã mở và xong {n} nhiệm vụ (hiện {k})',pl:'Do odebrania, gdy dzień 7 jest otwarty i {n} zadań zrobionych (teraz {k})',nl:'Te halen als dag 7 open is en {n} taken klaar zijn (nu {k})'},
  kill:{ko:'몬스터 {n}마리 처치',en:'Defeat {n} monsters',ja:'モンスターを{n}体倒す','zh-TW':'擊敗{n}隻怪物','zh-HK':'擊敗{n}隻怪物',es:'Derrota {n} monstruos',pt:'Derrote {n} monstros',de:'Besiege {n} Monster',fr:'Vaincre {n} monstres',it:'Sconfiggi {n} mostri',ru:'Победите {n} монстров',tr:'{n} canavar yen',id:'Kalahkan {n} monster',th:'กำจัดมอนสเตอร์ {n} ตัว',vi:'Hạ {n} quái vật',pl:'Pokonaj {n} potworów',nl:'Versla {n} monsters'},
  gather:{ko:'채집 {n}번',en:'Gather {n} times',ja:'採取を{n}回','zh-TW':'採集{n}次','zh-HK':'採集{n}次',es:'Recoge {n} veces',pt:'Colete {n} vezes',de:'{n}× sammeln',fr:'Récolter {n} fois',it:'Raccogli {n} volte',ru:'Соберите ресурсы {n} раз',tr:'{n} kez topla',id:'Kumpulkan {n} kali',th:'เก็บเกี่ยว {n} ครั้ง',vi:'Thu thập {n} lần',pl:'Zbieraj {n} razy',nl:'Verzamel {n} keer'},
  enh:{ko:'장비 강화 {n}번 시도',en:'Attempt {n} gear enhancement',ja:'装備強化を{n}回試す','zh-TW':'嘗試裝備強化{n}次','zh-HK':'嘗試裝備強化{n}次',es:'Intenta mejorar equipo {n} vez',pt:'Tente reforçar equipamento {n} vez',de:'Ausrüstung {n}× verstärken',fr:'Tenter une amélioration d\'équipement ({n})',it:'Prova a potenziare l\'equipaggiamento {n} volta',ru:'Попробуйте усилить снаряжение {n} раз',tr:'{n} kez ekipman güçlendirmeyi dene',id:'Coba penguatan gear {n} kali',th:'ลองเสริมอุปกรณ์ {n} ครั้ง',vi:'Thử cường hóa trang bị {n} lần',pl:'Spróbuj ulepszyć sprzęt {n} raz',nl:'Probeer {n}× uitrusting te versterken'},
  boss:{ko:'보스 {n}마리 처치',en:'Defeat {n} boss',ja:'ボスを{n}体倒す','zh-TW':'擊敗{n}隻首領','zh-HK':'擊敗{n}隻首領',es:'Derrota {n} jefe',pt:'Derrote {n} chefe',de:'Besiege {n} Boss',fr:'Vaincre {n} boss',it:'Sconfiggi {n} boss',ru:'Победите {n} босса',tr:'{n} boss yen',id:'Kalahkan {n} bos',th:'กำจัดบอส {n} ตัว',vi:'Hạ {n} trùm',pl:'Pokonaj {n} bossa',nl:'Versla {n} baas'},
  lv:{ko:'레벨 {n} 달성',en:'Reach level {n}',ja:'レベル{n}到達','zh-TW':'達到等級{n}','zh-HK':'達到等級{n}',es:'Llega al nivel {n}',pt:'Alcance o nível {n}',de:'Erreiche Stufe {n}',fr:'Atteindre le niveau {n}',it:'Raggiungi il livello {n}',ru:'Достигните {n} уровня',tr:'{n}. seviyeye ulaş',id:'Capai level {n}',th:'ถึงเลเวล {n}',vi:'Đạt cấp {n}',pl:'Osiągnij poziom {n}',nl:'Bereik level {n}'},
  dm:{ko:'오늘의 임무 모두 끝내기 {n}번',en:'Finish all Daily Missions {n} time(s)',ja:'本日の任務をすべて達成 {n}回','zh-TW':'完成全部今日任務 {n}次','zh-HK':'完成全部今日任務 {n}次',es:'Completa todas las misiones diarias {n} vez/veces',pt:'Conclua todas as missões diárias {n} vez(es)',de:'Alle Tagesaufträge {n}× erfüllen',fr:'Finir toutes les missions du jour {n} fois',it:'Completa tutte le missioni giornaliere {n} volta/e',ru:'Выполните все задания дня {n} раз',tr:'Tüm günlük görevleri {n} kez bitir',id:'Selesaikan semua misi harian {n} kali',th:'ทำภารกิจประจำวันครบ {n} ครั้ง',vi:'Hoàn thành mọi nhiệm vụ hằng ngày {n} lần',pl:'Ukończ wszystkie misje dnia {n} raz(y)',nl:'Rond alle dagelijkse missies {n}× af'},
  rv:{ko:'부활권',en:'Revive Tickets',ja:'復活券','zh-TW':'復活券','zh-HK':'復活券',es:'Boletos de Revivir',pt:'Bilhetes de Reviver',de:'Wiederbelebungstickets',fr:'Tickets de résurrection',it:'Biglietti Rianimazione',ru:'Билеты воскрешения',tr:'Diriltme Bileti',id:'Tiket Bangkit',th:'ตั๋วฟื้นคืนชีพ',vi:'Vé Hồi Sinh',pl:'Bilety Wskrzeszenia',nl:'Herleefkaartjes'},
  box:{ko:'장비 상자',en:'Gear Box',ja:'装備ボックス','zh-TW':'裝備箱','zh-HK':'裝備箱',es:'Caja de equipo',pt:'Caixa de equipamento',de:'Ausrüstungskiste',fr:'Coffre d\'équipement',it:'Cassa equipaggiamento',ru:'Ящик снаряжения',tr:'Ekipman Kutusu',id:'Kotak Gear',th:'กล่องอุปกรณ์',vi:'Hộp trang bị',pl:'Skrzynia sprzętu',nl:'Uitrustingskist'},
  bagFull:{ko:'장비 가방 빈칸이 {n}칸 필요해요',en:'Need {n} free gear bag slots',ja:'装備バッグの空きが{n}枠必要です','zh-TW':'裝備背包需要{n}個空格','zh-HK':'裝備背包需要{n}個空格',es:'Necesitas {n} huecos libres en la bolsa',pt:'Precisa de {n} espaços livres na bolsa',de:'{n} freie Taschenplätze nötig',fr:'Il faut {n} places libres dans le sac',it:'Servono {n} spazi liberi nella borsa',ru:'Нужно {n} свободных мест в сумке',tr:'Çantada {n} boş yer gerekli',id:'Perlu {n} slot tas kosong',th:'ต้องมีช่องว่างในกระเป๋า {n} ช่อง',vi:'Cần {n} ô trống trong túi',pl:'Potrzeba {n} wolnych miejsc w torbie',nl:'{n} vrije tasvakken nodig'},
  got:{ko:'7일 도전 보상을 받았어요',en:'7-Day Quest reward received',ja:'7日チャレンジの報酬を受け取りました','zh-TW':'已領取7日挑戰獎勵','zh-HK':'已領取7日挑戰獎勵',es:'Recompensa del reto recibida',pt:'Recompensa do desafio recebida',de:'Belohnung erhalten',fr:'Récompense du défi reçue',it:'Ricompensa della sfida ricevuta',ru:'Награда испытания получена',tr:'Görev ödülü alındı',id:'Hadiah tantangan diterima',th:'ได้รับรางวัลภารกิจ 7 วันแล้ว',vi:'Đã nhận thưởng thử thách',pl:'Odebrano nagrodę wyzwania',nl:'Beloning ontvangen'},
  newDay:{ko:'7일 도전 {n}일째 과제가 열렸어요!',en:'7-Day Quest: Day {n} tasks are open!',ja:'7日チャレンジ {n}日目の課題が開きました！','zh-TW':'7日挑戰第{n}天任務已開放!','zh-HK':'7日挑戰第{n}天任務已開放!',es:'¡Reto de 7 días: tareas del día {n} abiertas!',pt:'Desafio de 7 dias: tarefas do dia {n} abertas!',de:'7-Tage-Aufgabe: Tag {n} ist offen!',fr:'Défi 7 jours : tâches du jour {n} ouvertes !',it:'Sfida di 7 giorni: compiti del giorno {n} aperti!',ru:'Испытание: задачи {n}-го дня открыты!',tr:'7 Günlük Görev: {n}. gün açıldı!',id:'Tantangan 7 Hari: tugas hari {n} terbuka!',th:'ภารกิจ 7 วัน: เปิดภารกิจวันที่ {n} แล้ว!',vi:'Thử thách 7 ngày: đã mở nhiệm vụ ngày {n}!',pl:'Wyzwanie 7 dni: zadania dnia {n} otwarte!',nl:'7-dagenuitdaging: taken van dag {n} zijn open!'},
  tmT:{ko:'내일 오면 받아요',en:'Come back tomorrow for',ja:'明日来ると受け取れます','zh-TW':'明天回來就能領取','zh-HK':'明天回來就能領取',es:'Vuelve mañana y recibe',pt:'Volte amanhã e receba',de:'Komm morgen wieder für',fr:'Reviens demain pour',it:'Torna domani per',ru:'Заходите завтра и получите',tr:'Yarın gel, al',id:'Kembali besok untuk',th:'กลับมาพรุ่งนี้เพื่อรับ',vi:'Quay lại ngày mai để nhận',pl:'Wróć jutro po',nl:'Kom morgen terug voor'},
  tmAtt:{ko:'출석 {n}일째 보상',en:'Check-in day {n} reward',ja:'出席{n}日目の報酬','zh-TW':'簽到第{n}天獎勵','zh-HK':'簽到第{n}天獎勵',es:'Premio de asistencia día {n}',pt:'Prêmio de presença dia {n}',de:'Check-in-Belohnung Tag {n}',fr:'Récompense de présence jour {n}',it:'Premio presenza giorno {n}',ru:'Награда за вход, день {n}',tr:'Giriş ödülü {n}. gün',id:'Hadiah absen hari {n}',th:'รางวัลเช็กอินวันที่ {n}',vi:'Thưởng điểm danh ngày {n}',pl:'Nagroda za obecność, dzień {n}',nl:'Inchecbeloning dag {n}'},
  oath:{ko:'맹세 세트 장비',en:'Oath Set gear',ja:'誓いセット装備','zh-TW':'誓言套裝裝備','zh-HK':'誓言套裝裝備',es:'Equipo del Conjunto Juramento',pt:'Equipamento do Conjunto Juramento',de:'Eid-Set-Ausrüstung',fr:'Équipement Serment',it:'Equipaggiamento Giuramento',ru:'Снаряжение комплекта Клятвы',tr:'Yemin Seti ekipmanı',id:'Gear Set Sumpah',th:'อุปกรณ์ชุดคำสาบาน',vi:'Trang bị bộ Lời Thề',pl:'Sprzęt zestawu Przysięgi',nl:'Eed-set uitrusting'},
  tmD7:{ko:'7일 도전 {n}일째 과제 열림',en:'7-Day Quest Day {n} opens',ja:'7日チャレンジ{n}日目が開く','zh-TW':'7日挑戰第{n}天開放','zh-HK':'7日挑戰第{n}天開放',es:'Se abre el día {n} del reto',pt:'Abre o dia {n} do desafio',de:'Tag {n} der 7-Tage-Aufgabe öffnet',fr:'Le jour {n} du défi s\'ouvre',it:'Si apre il giorno {n} della sfida',ru:'Откроется {n}-й день испытания',tr:'7 Günlük Görev {n}. gün açılır',id:'Hari {n} tantangan terbuka',th:'ภารกิจ 7 วัน วันที่ {n} เปิด',vi:'Mở ngày {n} của thử thách',pl:'Otworzy się dzień {n} wyzwania',nl:'Dag {n} van de uitdaging gaat open'},
  tmDm:{ko:'새 오늘의 임무 3개',en:'3 new Daily Missions',ja:'新しい本日の任務3つ','zh-TW':'3個新的今日任務','zh-HK':'3個新的今日任務',es:'3 nuevas misiones diarias',pt:'3 novas missões diárias',de:'3 neue Tagesaufträge',fr:'3 nouvelles missions du jour',it:'3 nuove missioni giornaliere',ru:'3 новых задания дня',tr:'3 yeni günlük görev',id:'3 misi harian baru',th:'ภารกิจประจำวันใหม่ 3 อย่าง',vi:'3 nhiệm vụ hằng ngày mới',pl:'3 nowe misje dnia',nl:'3 nieuwe dagelijkse missies'},
  tmOff:{ko:'자리 비움 보상 (최대 8시간 쌓임)',en:'Away rewards (stacks up to 8 hours)',ja:'放置報酬（最大8時間）','zh-TW':'離線獎勵(最多累積8小時)','zh-HK':'離線獎勵(最多累積8小時)',es:'Recompensas de ausencia (hasta 8 horas)',pt:'Recompensas de ausência (até 8 horas)',de:'Abwesenheitsbelohnung (bis 8 Std.)',fr:'Récompenses d\'absence (jusqu\'à 8 h)',it:'Ricompense di assenza (fino a 8 ore)',ru:'Награда за отсутствие (до 8 часов)',tr:'Uzak kalma ödülü (8 saate kadar)',id:'Hadiah saat pergi (hingga 8 jam)',th:'รางวัลตอนไม่อยู่ (สะสมสูงสุด 8 ชม.)',vi:'Thưởng vắng mặt (tối đa 8 giờ)',pl:'Nagroda za nieobecność (do 8 godz.)',nl:'Afwezigheidsbeloning (tot 8 uur)'},
  ok:{ko:'좋아요',en:'OK',ja:'OK','zh-TW':'好','zh-HK':'好',es:'Vale',pt:'Ok',de:'OK',fr:'OK',it:'OK',ru:'Хорошо',tr:'Tamam',id:'Oke',th:'ตกลง',vi:'OK',pl:'OK',nl:'Oké'},
  bell:{ko:'🔔 받을 때 알려 주세요',en:'🔔 Remind me',ja:'🔔 知らせてね','zh-TW':'🔔 提醒我','zh-HK':'🔔 提醒我',es:'🔔 Avísame',pt:'🔔 Me avise',de:'🔔 Erinnere mich',fr:'🔔 Me prévenir',it:'🔔 Avvisami',ru:'🔔 Напомнить',tr:'🔔 Bana hatırlat',id:'🔔 Ingatkan aku',th:'🔔 เตือนฉันด้วย',vi:'🔔 Nhắc tôi',pl:'🔔 Przypomnij mi',nl:'🔔 Herinner me'},
  ntSet:{ko:'폰 알림',en:'Phone notifications',ja:'スマホ通知','zh-TW':'手機通知','zh-HK':'手機通知',es:'Notificaciones',pt:'Notificações',de:'Benachrichtigungen',fr:'Notifications',it:'Notifiche',ru:'Уведомления',tr:'Bildirimler',id:'Notifikasi',th:'การแจ้งเตือน',vi:'Thông báo',pl:'Powiadomienia',nl:'Meldingen'},
  on:{ko:'켜기',en:'On',ja:'オン','zh-TW':'開','zh-HK':'開',es:'Sí',pt:'Ligar',de:'An',fr:'Oui',it:'Sì',ru:'Вкл',tr:'Açık',id:'Aktif',th:'เปิด',vi:'Bật',pl:'Wł.',nl:'Aan'},
  off:{ko:'끄기',en:'Off',ja:'オフ','zh-TW':'關','zh-HK':'關',es:'No',pt:'Desligar',de:'Aus',fr:'Non',it:'No',ru:'Выкл',tr:'Kapalı',id:'Mati',th:'ปิด',vi:'Tắt',pl:'Wył.',nl:'Uit'},
  ntWhy:{ko:'다음 날·3일 뒤·7일 뒤, 자리 비움 보상이 가득 찼을 때만 보내요. 밤 9시~아침 9시에는 보내지 않아요.',en:'Only the next day, after 3 and 7 days, and when away rewards are full. Never from 9 PM to 9 AM.',ja:'翌日・3日後・7日後、放置報酬が満タンの時だけ送ります。夜9時〜朝9時は送りません。','zh-TW':'只在隔天、3天後、7天後和離線獎勵已滿時發送。晚上9點到早上9點不發送。','zh-HK':'只在隔天、3天後、7天後和離線獎勵已滿時發送。晚上9點到早上9點不發送。',es:'Solo al día siguiente, a los 3 y 7 días, y cuando las recompensas de ausencia estén llenas. Nunca de 21:00 a 9:00.',pt:'Só no dia seguinte, após 3 e 7 dias, e quando as recompensas de ausência estiverem cheias. Nunca das 21h às 9h.',de:'Nur am nächsten Tag, nach 3 und 7 Tagen und wenn die Abwesenheitsbelohnung voll ist. Nie von 21 bis 9 Uhr.',fr:'Seulement le lendemain, après 3 et 7 jours, et quand les récompenses d\'absence sont pleines. Jamais de 21 h à 9 h.',it:'Solo il giorno dopo, dopo 3 e 7 giorni e quando le ricompense di assenza sono piene. Mai dalle 21 alle 9.',ru:'Только на следующий день, через 3 и 7 дней и когда награда за отсутствие полна. Никогда с 21:00 до 9:00.',tr:'Yalnızca ertesi gün, 3 ve 7 gün sonra ve uzak kalma ödülü dolunca. Saat 21:00–09:00 arası asla.',id:'Hanya besok, setelah 3 dan 7 hari, dan saat hadiah saat pergi penuh. Tidak pernah pukul 21.00–09.00.',th:'ส่งเฉพาะวันถัดไป หลัง 3 และ 7 วัน และเมื่อรางวัลตอนไม่อยู่เต็ม ไม่ส่งช่วง 3 ทุ่มถึง 9 โมงเช้า',vi:'Chỉ gửi ngày hôm sau, sau 3 và 7 ngày, và khi thưởng vắng mặt đầy. Không gửi từ 21:00 đến 9:00.',pl:'Tylko następnego dnia, po 3 i 7 dniach oraz gdy nagroda za nieobecność jest pełna. Nigdy od 21:00 do 9:00.',nl:'Alleen de volgende dag, na 3 en 7 dagen, en als de afwezigheidsbeloning vol is. Nooit van 21:00 tot 9:00.'},
  ntOn:{ko:'알림을 켰어요',en:'Notifications on',ja:'通知をオンにしました','zh-TW':'已開啟通知','zh-HK':'已開啟通知',es:'Notificaciones activadas',pt:'Notificações ativadas',de:'Benachrichtigungen an',fr:'Notifications activées',it:'Notifiche attivate',ru:'Уведомления включены',tr:'Bildirimler açıldı',id:'Notifikasi aktif',th:'เปิดการแจ้งเตือนแล้ว',vi:'Đã bật thông báo',pl:'Powiadomienia włączone',nl:'Meldingen aan'},
  ntOffT:{ko:'알림을 껐어요',en:'Notifications off',ja:'通知をオフにしました','zh-TW':'已關閉通知','zh-HK':'已關閉通知',es:'Notificaciones desactivadas',pt:'Notificações desativadas',de:'Benachrichtigungen aus',fr:'Notifications désactivées',it:'Notifiche disattivate',ru:'Уведомления выключены',tr:'Bildirimler kapatıldı',id:'Notifikasi mati',th:'ปิดการแจ้งเตือนแล้ว',vi:'Đã tắt thông báo',pl:'Powiadomienia wyłączone',nl:'Meldingen uit'},
  ntNo:{ko:'폰 설정에서 이 게임의 알림이 꺼져 있어요',en:'Notifications for this game are off in your phone settings',ja:'端末の設定でこのゲームの通知がオフになっています','zh-TW':'手機設定中已關閉本遊戲的通知','zh-HK':'手機設定中已關閉本遊戲的通知',es:'Las notificaciones del juego están desactivadas en los ajustes del teléfono',pt:'As notificações do jogo estão desativadas nas configurações do celular',de:'Benachrichtigungen sind in den Handy-Einstellungen aus',fr:'Les notifications du jeu sont désactivées dans les réglages du téléphone',it:'Le notifiche del gioco sono disattivate nelle impostazioni del telefono',ru:'Уведомления игры выключены в настройках телефона',tr:'Bu oyunun bildirimleri telefon ayarlarında kapalı',id:'Notifikasi game ini mati di pengaturan ponsel',th:'การแจ้งเตือนของเกมนี้ถูกปิดในการตั้งค่าโทรศัพท์',vi:'Thông báo của trò chơi đang tắt trong cài đặt điện thoại',pl:'Powiadomienia gry są wyłączone w ustawieniach telefonu',nl:'Meldingen voor dit spel staan uit in je telefooninstellingen'},
  n1:{ko:'오늘 출석 보상과 새 임무가 기다려요!',en:'Today\'s check-in reward and new missions are waiting!',ja:'今日の出席報酬と新しい任務が待っています！','zh-TW':'今天的簽到獎勵和新任務在等你!','zh-HK':'今天的簽到獎勵和新任務在等你!',es:'¡Te esperan el premio de asistencia y nuevas misiones!',pt:'O prêmio de presença e novas missões estão esperando!',de:'Deine Check-in-Belohnung und neue Aufträge warten!',fr:'Ta récompense de présence et de nouvelles missions t\'attendent !',it:'Ti aspettano il premio presenza e nuove missioni!',ru:'Вас ждут награда за вход и новые задания!',tr:'Günlük giriş ödülün ve yeni görevler seni bekliyor!',id:'Hadiah absen dan misi baru menunggumu!',th:'รางวัลเช็กอินและภารกิจใหม่รออยู่!',vi:'Thưởng điểm danh và nhiệm vụ mới đang chờ bạn!',pl:'Czeka nagroda za obecność i nowe misje!',nl:'Je inchecbeloning en nieuwe missies wachten!'},
  n3:{ko:'마계문이 아직 열려 있어요. 기사단이 당신을 기다려요.',en:'The Demon Gate is still open. The Knights are waiting for you.',ja:'魔界門はまだ開いています。騎士団があなたを待っています。','zh-TW':'魔界之門仍然開著。騎士團在等你。','zh-HK':'魔界之門仍然開著。騎士團在等你。',es:'La Puerta Demoníaca sigue abierta. La orden te espera.',pt:'O Portão Demoníaco ainda está aberto. A ordem espera por você.',de:'Das Dämonentor ist noch offen. Der Orden wartet auf dich.',fr:'La Porte démoniaque est toujours ouverte. L\'ordre t\'attend.',it:'La Porta Demoniaca è ancora aperta. L\'ordine ti aspetta.',ru:'Демонические врата всё ещё открыты. Орден ждёт вас.',tr:'İblis Kapısı hâlâ açık. Tarikat seni bekliyor.',id:'Gerbang Iblis masih terbuka. Ordo menunggumu.',th:'ประตูปีศาจยังเปิดอยู่ อัศวินกำลังรอคุณ',vi:'Cổng Quỷ vẫn đang mở. Đoàn kỵ sĩ đang chờ bạn.',pl:'Demoniczna Brama wciąż jest otwarta. Zakon na ciebie czeka.',nl:'De Demonenpoort staat nog open. De orde wacht op je.'},
  n7:{ko:'오랜만이에요! 출석부와 7일 도전 보상이 기다려요.',en:'Long time no see! Check-in and 7-Day Quest rewards are waiting.',ja:'お久しぶりです！出席簿と7日チャレンジの報酬が待っています。','zh-TW':'好久不見!簽到和7日挑戰獎勵在等你。','zh-HK':'好久不見!簽到和7日挑戰獎勵在等你。',es:'¡Cuánto tiempo! Te esperan premios de asistencia y del reto.',pt:'Quanto tempo! Prêmios de presença e do desafio estão esperando.',de:'Lange nicht gesehen! Check-in- und 7-Tage-Belohnungen warten.',fr:'Ça faisait longtemps ! Récompenses de présence et du défi t\'attendent.',it:'Quanto tempo! Ti aspettano premi presenza e della sfida.',ru:'Давно не виделись! Вас ждут награды за вход и испытание.',tr:'Uzun zaman oldu! Giriş ve 7 günlük görev ödülleri seni bekliyor.',id:'Lama tak jumpa! Hadiah absen dan tantangan menunggumu.',th:'ไม่ได้เจอกันนานเลย! รางวัลเช็กอินและภารกิจ 7 วันรออยู่',vi:'Lâu rồi không gặp! Thưởng điểm danh và thử thách đang chờ.',pl:'Dawno cię nie było! Czekają nagrody za obecność i wyzwanie.',nl:'Lang niet gezien! Incheck- en uitdagingsbeloningen wachten.'},
  nF:{ko:'자리 비움 보상이 가득 찼어요. 받으러 오세요!',en:'Your away rewards are full. Come claim them!',ja:'放置報酬が満タンです。受け取りに来てください！','zh-TW':'離線獎勵已滿,快來領取!','zh-HK':'離線獎勵已滿,快來領取!',es:'Tus recompensas de ausencia están llenas. ¡Ven a por ellas!',pt:'Suas recompensas de ausência estão cheias. Venha pegar!',de:'Deine Abwesenheitsbelohnung ist voll. Hol sie ab!',fr:'Tes récompenses d\'absence sont pleines. Viens les récupérer !',it:'Le tue ricompense di assenza sono piene. Vieni a prenderle!',ru:'Награда за отсутствие заполнена. Заберите её!',tr:'Uzak kalma ödülün doldu. Gel al!',id:'Hadiah saat pergi sudah penuh. Ayo ambil!',th:'รางวัลตอนไม่อยู่เต็มแล้ว มารับเลย!',vi:'Thưởng vắng mặt đã đầy. Vào nhận ngay!',pl:'Nagroda za nieobecność jest pełna. Odbierz ją!',nl:'Je afwezigheidsbeloning is vol. Kom hem ophalen!'},
  game:{ko:'봉인 기사단',en:'Seal Knights',ja:'封印騎士団','zh-TW':'封印騎士團','zh-HK':'封印騎士團',es:'Caballeros del Sello',pt:'Cavaleiros do Selo',de:'Siegelritter',fr:'Chevaliers du Sceau',it:'Cavalieri del Sigillo',ru:'Рыцари Печати',tr:'Mühür Şövalyeleri',id:'Ksatria Segel',th:'อัศวินผนึก',vi:'Kỵ Sĩ Phong Ấn',pl:'Rycerze Pieczęci',nl:'Zegelridders'},
  offAd:{ko:'📺 광고 보고 2배 받기',en:'📺 Watch ad for 2×',ja:'📺 広告を見て2倍','zh-TW':'📺 看廣告領2倍','zh-HK':'📺 看廣告領2倍',es:'📺 Ver anuncio: ×2',pt:'📺 Ver anúncio: 2×',de:'📺 Werbung: 2×',fr:'📺 Pub pour ×2',it:'📺 Guarda annuncio: ×2',ru:'📺 Реклама: ×2',tr:'📺 Reklam izle: 2×',id:'📺 Tonton iklan: 2×',th:'📺 ดูโฆษณารับ 2 เท่า',vi:'📺 Xem quảng cáo nhận ×2',pl:'📺 Reklama: 2×',nl:'📺 Bekijk advertentie: 2×'},
  offFull:{ko:'가득 찼어요 (최대 8시간)',en:'Full (max 8 hours)',ja:'満タン（最大8時間）','zh-TW':'已滿(最多8小時)','zh-HK':'已滿(最多8小時)',es:'Lleno (máx. 8 horas)',pt:'Cheio (máx. 8 horas)',de:'Voll (max. 8 Std.)',fr:'Plein (max 8 h)',it:'Pieno (max 8 ore)',ru:'Заполнено (макс. 8 часов)',tr:'Dolu (en fazla 8 saat)',id:'Penuh (maks. 8 jam)',th:'เต็มแล้ว (สูงสุด 8 ชม.)',vi:'Đã đầy (tối đa 8 giờ)',pl:'Pełne (maks. 8 godz.)',nl:'Vol (max. 8 uur)'}
 };
 const T=(k,o)=>{const e=TX148[k]||{};let s=e[LG()]||e.en||e.ko||k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s;};
 const T0=(k,o)=>(window.T140?window.T140(k,o):k);
 const H=(el,h)=>{if(window.rawHTML)rawHTML(el,h);else el.innerHTML=h;};
 const app=()=>{try{return typeof APP86==='function'?APP86():window.APP;}catch(e){return null;}};
 const now=()=>Date.now();
 window.T148=T;

 // ---------------- 1) 새 캐릭터 이름 미리 넣기 ----------------
 const NM={ko:['아린','도윤','하람','시온','루미','카이','레나','무진'],ja:['アレン','カイ','レナ','ミラ','ノア','リオ','ユウ','セナ'],'zh-TW':['亞倫','凱','蕾娜','米拉','諾亞','里歐','嵐','星'],'zh-HK':['亞倫','凱','蕾娜','米拉','諾亞','里歐','嵐','星'],
  ru:['Арен','Кай','Лена','Мира','Ной','Лео','Вера','Ян'],th:['อาเรน','ไค','เลนา','มีรา','โนอา','ลีโอ','ริน','ฟ้า'],def:['Aren','Kai','Lena','Rowan','Mira','Theo','Nova','Finn']};
 const pickName=()=>{const L=NM[LG()]||NM.def;const used=new Set((DB.slots||[]).filter(Boolean).map(c=>c.name));const free=L.filter(n=>!used.has(n));const a=free.length?free:L;return a[Math.floor(Math.random()*a.length)];};
 // 빈 칸을 고를 때 한 번만 넣어요(지우고 새로 적어도 다시 채우지 않아요)
 let nmFor=-1;
 if(typeof drawSelect==='function'){const _ds=drawSelect;drawSelect=function(){try{const i=SEL.slot;if(DB.slots[i])nmFor=-1;else if(nmFor!==i){nmFor=i;if(!SEL.name)SEL.name=pickName();}}catch(e){}return _ds.apply(this,arguments);};}

 // ---------------- 2) 칼 버튼: 가까운 몬스터 쪽으로 돌기 ----------------
 if(typeof doAttack==='function'){const _da=doAttack;doAttack=function(){try{if(!talk&&hero&&hero.st!=='atk'&&hero.st!=='dead'&&typeof mobs!=='undefined'){
   let b=null,bd=56;for(const m of mobs){if(m.st==='dead'||!m.m)continue;const d=Math.hypot(m.x-hero.x,m.y-hero.y);if(d<bd){bd=d;b=m;}}
   if(b&&bd>=6){const dx=b.x-hero.x,dy=b.y-hero.y;hero.d=Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?0:2);}}}catch(e){}return _da.apply(this,arguments);};}

 // ---------------- 3) 7일 도전 ----------------
 // 각 날: 과제 2개 · 보상(과제 하나마다 같은 보상)
 const DAYS=[
  {t:[['kill',30],['lv',5]],r:{dia:10,scroll:1}},
  {t:[['gather',10],['lv',8]],r:{dia:10,rv:1}},
  {t:[['enh',1],['dm',1]],r:{dia:15,scroll:2}},
  {t:[['kill',150],['lv',10]],r:{dia:15,rv:1}},
  {t:[['boss',1],['gather',30]],r:{dia:20,scroll:2}},
  {t:[['lv',12],['dm',2]],r:{dia:20,rv:2}},
  {t:[['kill',400],['lv',15]],r:{dia:25,scroll:3}}];
 const BIG={need:10,r:{dia:100,scroll:10,box:2}};
 const dkey=()=>typeof dkey127==='function'?dkey127():new Date().toDateString();
 const back=()=>typeof back127==='function'&&back127();
 function d7(){let s=DB.d148;if(!s||typeof s!=='object')s=DB.d148={st:now(),days:0,last:'',c:{kill:0,gather:0,enh:0,boss:0,dm:0,lv:0},g:{},big:0,tm:'',pl:0,pld:''};
  s.c=s.c||{};s.g=s.g||{};return s;}
 function lvNow(){let m=0;try{for(const c of DB.slots||[])if(c&&c.lv>m)m=c.lv;if(P&&P.lv>m)m=P.lv;}catch(e){}return m;}
 const val=(s,k)=>k==='lv'?Math.max(s.c.lv|0,lvNow()):(s.c[k]|0);
 const tid=(d,j)=>d+'_'+j;
 const isDone=(s,d,j)=>{const [k,n]=DAYS[d].t[j];return val(s,k)>=n;};
 const doneN=s=>{let n=0;for(let d=0;d<7;d++)for(let j=0;j<DAYS[d].t.length;j++)if(s.g[tid(d,j)])n++;return n;};
 const opened=s=>Math.min(7,s.days|0);
 function canN(){if(!P||!DB)return 0;const s=d7();let n=0;for(let d=0;d<opened(s);d++)for(let j=0;j<DAYS[d].t.length;j++)if(!s.g[tid(d,j)]&&isDone(s,d,j))n++;
  if(!s.big&&opened(s)>=7&&doneN(s)>=BIG.need)n++;return n;}
 function tickDay(){if(!P||!DB||back())return;const s=d7(),t=dkey();if(s.last===t)return;s.last=t;s.days=(s.days|0)+1;s.pl=0;s.pld=t;
  try{saveDB();}catch(e){}if(s.days<=7&&s.days>1)setTimeout(()=>{try{toast('🎯 '+T('newDay',{n:s.days}),'g');}catch(e){}},2500);}
 function add(k,v){if(!P||!DB||!(v>0))return;const s=d7();if(s.big&&opened(s)>=7)return;s.c[k]=(s.c[k]|0)+v;try{saveDB();}catch(e){}badge();if(isOpen('pD7148'))draw();}
 {const _q=qEvent;qEvent=function(t,w,n){const r=_q.apply(this,arguments);try{if(t==='kill')add('kill',1);else if(t==='gather')add('gather',1);}catch(e){}return r;};}
 {const _e=doEnhance;doEnhance=function(){const a=P?(P.scroll|0):0;const r=_e.apply(this,arguments);try{if(P&&(P.scroll|0)<a)add('enh',1);}catch(e){}return r;};}
 if(typeof onKill27==='function'){const _k=onKill27;onKill27=function(m){const r=_k.apply(this,arguments);try{if(m&&m.m&&m.m.boss)add('boss',1);}catch(e){}return r;};}
 // 오늘의 임무 3개를 모두 끝내고 보너스를 받으면 1번
 let dmSeen='';
 function dmWatch(){try{const x=DB.dm140;if(x&&x.b&&x.d&&dmSeen!==x.d){const s=d7();if(s.dmd!==x.d){s.dmd=x.d;s.c.dm=(s.c.dm|0)+1;try{saveDB();}catch(e){}tmTry('dm');}dmSeen=x.d;}}catch(e){}}
 const rwTxt=r=>[r.dia?'💎'+r.dia:'',r.scroll?'📜×'+r.scroll:'',r.rv?'🪽×'+r.rv:'',r.box?'🎁×'+r.box:''].filter(Boolean).join(' ');
 const rwLong=r=>[r.dia?'💎 '+T0('dia')+' +'+r.dia:'',r.scroll?'📜 '+T0('scroll')+' +'+r.scroll:'',r.rv?'🪽 '+T('rv')+' +'+r.rv:'',r.box?'🎁 '+T('box')+' +'+r.box:''].filter(Boolean).join(', ');
 function give(r){if(r.box&&typeof bagCap107==='function'&&typeof gearCnt107==='function'&&bagCap107()-gearCnt107()<r.box){toast(T('bagFull',{n:r.box}),'w');return false;}
  if(r.dia)DB.dia107=(DB.dia107|0)+r.dia;if(r.scroll)P.scroll=(P.scroll|0)+r.scroll;if(r.rv)P.rv86=(P.rv86|0)+r.rv;
  if(r.box)for(let i=0;i<r.box;i++){try{DITEM107.box_gear.go();}catch(e){}}
  save();try{saveDB();}catch(e){}try{refreshSide();}catch(e){}toast(T('got')+': '+rwLong(r),'g');try{log('🎯 '+T('d7')+' — '+rwLong(r),'g');}catch(e){}return true;}
 function claim(id){if(!P)return;if(back()){toast(T0('date'),'w');return;}const s=d7();
  if(id==='big'){if(s.big||opened(s)<7||doneN(s)<BIG.need)return;if(give(BIG.r)){s.big=now();}}
  else{const [d,j]=id.split('_').map(Number);if(d>=opened(s)||s.g[id]||!isDone(s,d,j))return;s.g[id]=now();
   if(!give(DAYS[d].r)){delete s.g[id];}}
  try{saveDB();}catch(e){}badge();draw();}
 const pan=document.createElement('div');pan.id='pD7148';pan.className='pan';pan.setAttribute('data-noi18n','1');
 H(pan,'<div class="ph"><span id="d7H"></span><button id="d7X">✕</button></div><div class="pb" id="d7B"></div>');
 $('pMenu').parentNode.appendChild(pan);PANS.push('pD7148');$('d7X').onclick=()=>pan.style.display='none';
 let selD=-1;
 function draw(){if(!isOpen('pD7148')||!P)return;const s=d7(),op=opened(s);if(selD<0||selD>6)selD=Math.max(0,Math.min(6,op-1));
  H($('d7H'),'🎯 '+T('d7'));
  const tabs=DAYS.map((D,d)=>{const lk=d>=op,all=D.t.every((x,j)=>s.g[tid(d,j)]),rd=!lk&&D.t.some((x,j)=>!s.g[tid(d,j)]&&isDone(s,d,j));
   return `<button class="d7t${d===selD?' on':''}${lk?' lk':''}${all?' ok':''}${rd?' rd':''}" data-d="${d}">${lk?'🔒':all?'✔':''}${T('day',{n:d+1})}</button>`;}).join('');
  const D=DAYS[selD],lk=selD>=op;
  const rows=D.t.map(([k,n],j)=>{const id=tid(selD,j),v=Math.min(n,val(s,k)),f=v>=n,g=s.g[id];
   return `<div class="dm1${!lk&&f&&!g?' rd':''}${g?' gt':''}"><div class="tx"><b>${T(k,{n})}</b><div class="br"><i style="width:${Math.round(100*v/n)}%"></i></div><small>${lk?'🔒':v+'/'+n} · ${rwTxt(D.r)}</small></div>
    <button data-c="${id}" ${!lk&&f&&!g?'':'disabled'}>${g?T0('claimed'):T0('claim')}</button></div>`;}).join('');
  const dn=doneN(s),bigOk=!s.big&&op>=7&&dn>=BIG.need;
  H($('d7B'),`<div class="d7ts">${tabs}</div>${lk?`<div class="d7lk">🔒 ${T('lock',{n:selD+1})}</div>`:''}${rows}
   <div class="dm1 d7big${bigOk?' rd':''}${s.big?' gt':''}"><div class="tx"><b>🏆 ${T('big')}</b><small>${rwLong(BIG.r)}</small><small>${T('bigHow',{n:BIG.need,k:dn})}</small></div>
    <button data-c="big" ${bigOk?'':'disabled'}>${s.big?T0('claimed'):T0('claim')}</button></div><div class="dmn">${T('note')}</div>`);
  $('d7B').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{selD=+b.dataset.d;draw();});
  $('d7B').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>claim(b.dataset.c));}
 window.openD7148=function(){if(!P)return;closeAll();['pMenu','pBag','pShop','pChar'].forEach(x=>{const e=$(x);if(e)e.style.display='none';});selD=-1;pan.style.display='flex';draw();};
 // 메뉴 칸 + 위쪽 단추
 const g=document.querySelector('#pMenu .mgrid');
 if(g&&!$('mD7148')){const b=document.createElement('button');b.className='ib';b.id='mD7148';b.style.position='relative';
  H(b,'<svg viewBox="0 0 24 24" fill="none" stroke="#e0b866" stroke-width="1.8"><circle cx="12" cy="12" r="9" fill="#3a2c4a"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2" fill="#ffd34a"/></svg>'+T('d7')+'<b class="dot88"></b>');
  b.onclick=()=>window.openD7148();g.appendChild(b);}
 const top=$('bMap');
 if(top&&!$('bD7148')){const b=document.createElement('button');b.className='ib';b.id='bD7148';b.setAttribute('data-noi18n','1');
  H(b,'<svg viewBox="0 0 24 24" fill="none" stroke="#e0b866" stroke-width="1.8"><circle cx="12" cy="12" r="9" fill="#3a2c4a"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2" fill="#ffd34a"/></svg><span>'+T('d7s')+'</span><i class="d7dot"></i>');
  b.onclick=()=>window.openD7148();top.parentNode.insertBefore(b,top);}
 function badge(){const n=canN();const d=document.querySelector('#mD7148 .dot88');if(d){d.style.display=n?'block':'none';d.textContent=n;}
  const t=$('bD7148');if(t){const s=DB&&DB.d148;t.style.display=(s&&s.big&&opened(s)>=7)?'none':'';const i=t.querySelector('.d7dot');if(i){i.style.display=n?'block':'none';i.textContent=n;}}}

 // ---------------- 4) 어서 와요 상자: 광고 2배 · 가득 참 ----------------
 // daily140의 #pOff140 창이 열리면 단추를 덧붙여요
 const OFF_MAX=8*3600000;
 function offPatch(){const op=$('pOff140');if(!op||op.style.display!=='flex'||op.dataset.p148)return;op.dataset.p148='1';
  const go=$('offGo');if(!go)return;
  // 가득 찼는지: 창에 적힌 시간 대신 P.off140 가 지워지기 전 값을 알 수 없어서, 8시간이 적힌 경우 '가득' 표시
  const hb=op.querySelector('.ofb b');if(hb&&/^8\D/.test(hb.textContent.trim())){const f=document.createElement('div');f.className='of148f';f.textContent='⏳ '+T('offFull');go.parentNode.insertBefore(f,go);}
  const A=app();if(!A||!A.ads)return;
  const ad=document.createElement('button');ad.id='offAd148';ad.className='go2';ad.textContent=T('offAd');go.parentNode.insertBefore(ad,go.nextSibling);
  ad.onclick=()=>{if(typeof showAd86!=='function')return;const g0=P.gold|0,ex0=P.exp|0,lv0=P.lv|0;
   // 먼저 보통으로 받고, 광고를 끝까지 보면 같은 만큼 한 번 더
   const o=op.querySelector('.ofr');const gm=o&&o.textContent.match(/\+([\d,]+)/g)||[];
   const gold=gm[0]?+gm[0].replace(/[+,]/g,''):0,ex=gm[1]?+gm[1].replace(/[+,]/g,''):0;
   showAd86('off148',()=>{try{go.click();}catch(e){}if(P){P.gold=(P.gold|0)+gold;if(ex&&typeof gainExp==='function')gainExp(ex);save();try{refreshSide();}catch(e){}
     toast('📺 ×2 — 💰 +'+Number(gold*2).toLocaleString('en-US')+(ex?' · ✨ +'+Number(ex*2).toLocaleString('en-US'):''),'g');}});};}
 const mo=new MutationObserver(()=>{const op=$('pOff140');if(op&&op.style.display!=='flex')delete op.dataset.p148;offPatch();});
 {const op=$('pOff140');if(op)mo.observe(op,{attributes:true,attributeFilter:['style'],childList:true});}

 // ---------------- 5) 내일 약속 카드 ----------------
 const tc=document.createElement('div');tc.id='pTm148';tc.className='pan';tc.setAttribute('data-noi18n','1');$('pMenu').parentNode.appendChild(tc);
 const blocked=()=>{try{if(typeof talk!=='undefined'&&talk)return 1;if(document.body.classList.contains('selmode'))return 1;if(typeof playing!=='undefined'&&!playing)return 1;
  if(PANS.some(id=>id!=='pTm148'&&isOpen(id)))return 1;if(['pOff140','pAtt','ntc141','pMail'].some(id=>{const e=$(id);return e&&getComputedStyle(e).display!=='none'&&e.offsetParent;}))return 1;
  if(typeof BS10!=='undefined'&&BS10&&BS10.e)return 1;}catch(e){}return 0;};
 let tmWant=0;
 function tmTry(why){if(!P||!DB)return;const s=d7(),t=dkey();if(s.tm===t)return;tmWant=1;}
 function tmShow(){const s=d7(),t=dkey();s.tm=t;tmWant=0;try{saveDB();}catch(e){}
  const A=att125?att125():{n:0,last:''};const nn=A.n+1;
  let ar=null;try{ar=attRew125(nn);}catch(e){}const dd=((nn-1)%35)+1;
  const items=[`<li>📅 ${T('tmAtt',{n:dd})}: ${ar&&ar.gear?ar.ic+' '+T('oath'):'📜 '+T0('scroll')+' ×1'}</li>`];
  const op=opened(s);if(op<7){const r=DAYS[op].r,k=DAYS[op].t.length,m={};for(const x in r)m[x]=r[x]*k;items.push(`<li>🎯 ${T('tmD7',{n:op+1})}: ${rwTxt(m)}</li>`);}
  items.push(`<li>🗒️ ${T('tmDm')}</li>`,`<li>🌙 ${T('tmOff')}</li>`);
  const A2=app(),ntOk=!!(A2&&A2.notify),on=!!DB.nt148;
  H(tc,`<div class="ph"><span>🌅 ${T('tmT')}</span><button id="tmX">✕</button></div><div class="pb"><ul>${items.join('')}</ul>
   <div class="tmb">${ntOk&&!on?`<button id="tmBell" class="go2">${T('bell')}</button>`:''}<button id="tmOk" class="go2">${T('ok')}</button></div>
   ${ntOk&&!on?`<div class="dmn">${T('ntWhy')}</div>`:''}</div>`);
  tc.style.display='flex';const cl=()=>{tc.style.display='none';};$('tmX').onclick=cl;$('tmOk').onclick=cl;
  if($('tmBell'))$('tmBell').onclick=async()=>{await ntToggle(true);cl();};}
 setInterval(()=>{try{if(!P||!DB||typeof playing==='undefined'||!playing||document.hidden)return;tickDay();dmWatch();badge();
   const s=d7(),t=dkey();if(s.pld!==t){s.pld=t;s.pl=0;}s.pl=(s.pl|0)+2;if(s.pl>=8*60&&s.tm!==t)tmWant=1;
   if(tmWant&&!blocked())tmShow();if(isOpen('pD7148')&&Math.random()<.25)draw();}catch(e){}},2000);
 {const _sg=startGame;startGame=function(){const r=_sg.apply(this,arguments);try{tickDay();badge();ntClear();}catch(e){}return r;};}

 // 튜토리얼 말풍선이 이 창들 위에 겹치지 않게
 if(typeof tutTick101==='function'){const _tt=tutTick101;tutTick101=function(){const r=_tt.apply(this,arguments);try{if(isOpen('pD7148')||($('pTm148')&&$('pTm148').style.display==='flex')){const e=$('tut101');if(e)e.style.display='none';}}catch(e){}return r;};}

 // ---------------- 6) 폰 알림 ----------------
 const NID=[14801,14803,14807,14808];
 const quiet=at=>{const d=new Date(at),h=d.getHours();if(h>=21){d.setDate(d.getDate()+1);d.setHours(9,0,0,0);}else if(h<9){d.setHours(9,0,0,0);}return d.getTime();};
 function ntPlan(){const t=now(),L=[],title=T('game');
  const a1=quiet(t+24*3600000),a3=quiet(t+3*24*3600000),a7=quiet(t+7*24*3600000);
  L.push({id:NID[0],at:a1,title,body:T('n1')},{id:NID[1],at:a3,title,body:T('n3')},{id:NID[2],at:a7,title,body:T('n7')});
  if(P){const f=quiet(t+OFF_MAX);if(Math.abs(f-a1)>3*3600000&&f<a1)L.push({id:NID[3],at:f,title,body:T('nF')});}
  return L;}
 function ntClear(){const A=app();if(A&&A.notify)try{A.notify.cancel(NID);}catch(e){}}
 async function ntSched(){const A=app();if(!A||!A.notify||!DB||!DB.nt148)return;try{await A.notify.cancel(NID);await A.notify.schedule(ntPlan());}catch(e){}}
 async function ntToggle(on){const A=app();if(!A||!A.notify)return;
  if(on){const p=await A.notify.ask();if(p!=='granted'){DB.nt148=0;try{saveDB();}catch(e){}toast(T('ntNo'),'w');drawOptRow();return;}
   DB.nt148=1;try{saveDB();}catch(e){}toast('🔔 '+T('ntOn'),'g');}
  else{DB.nt148=0;try{saveDB();}catch(e){}ntClear();toast(T('ntOffT'),'g');}
  drawOptRow();}
 window.ntPlan148=ntPlan;
 addEventListener('visibilitychange',()=>{try{if(document.hidden)ntSched();else ntClear();}catch(e){}});
 addEventListener('apppause',()=>{try{ntSched();}catch(e){}});
 // 설정 창: 폰 알림 켜기/끄기 (앱에서만)
 function drawOptRow(){const b1=$('nt148on'),b2=$('nt148off');if(!b1)return;const on=!!(DB&&DB.nt148);b1.classList.toggle('on',on);b2.classList.toggle('on',!on);}
 if(typeof drawOpt78==='function'){const _o=drawOpt78;drawOpt78=function(){_o.apply(this,arguments);try{
  const A=app(),o=$('opt78');if(!A||!A.notify||!o||$('nt148on'))return;
  const l=document.createElement('label');l.setAttribute('data-noi18n','1');l.className='nt148';
  l.innerHTML='<span>🔔 '+T('ntSet')+'</span><div class="seg"><button type="button" id="nt148on">'+T('on')+'</button><button type="button" id="nt148off">'+T('off')+'</button></div>';
  const w=document.createElement('div');w.className='nt148w';w.setAttribute('data-noi18n','1');w.textContent=T('ntWhy');
  const ls=o.querySelectorAll('label'),at=ls[1]||ls[0];if(at&&at.parentNode){at.parentNode.insertBefore(w,at.nextSibling);at.parentNode.insertBefore(l,w);}else{o.appendChild(l);o.appendChild(w);}
  $('nt148on').onclick=()=>ntToggle(true);$('nt148off').onclick=()=>ntToggle(false);drawOptRow();
 }catch(e){}};}

 const css=document.createElement('style');css.textContent=`
#pD7148{left:50%;transform:translateX(-50%);width:min(480px,calc(100% - 16px));bottom:auto;max-height:calc(100% - 64px)}
#pD7148 .pb{overflow:auto;padding:8px;display:flex;flex-direction:column;gap:6px}
#pD7148 .d7ts{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
#pD7148 .d7t{font-size:10.5px;padding:5px 1px;border-radius:6px;background:rgba(40,46,66,.8);border:1px solid #3a4458;color:#cfd3e0;white-space:nowrap;overflow:hidden;position:relative}
#pD7148 .d7t.on{border-color:#ffd34a;color:#ffd34a;background:rgba(201,164,92,.18)}
#pD7148 .d7t.lk{opacity:.55}#pD7148 .d7t.ok{color:#7fe08a}
#pD7148 .d7t.rd::after{content:'';position:absolute;top:2px;right:2px;width:7px;height:7px;border-radius:50%;background:#d9342a}
#pD7148 .d7lk{font-size:12px;color:#9aa0b8;text-align:center;padding:4px}
#pD7148 .d7big{border-color:#c0505a;background:linear-gradient(90deg,rgba(120,40,50,.45),rgba(40,46,66,.7))}
#pD7148 .d7big.rd{border-color:#ffd34a}
#bD7148{position:relative}#bD7148 .d7dot{position:absolute;top:-4px;right:-4px;min-width:16px;height:16px;border-radius:8px;background:#d9342a;color:#fff;font-size:10px;font-style:normal;line-height:16px;text-align:center;display:none;padding:0 3px}
#pTm148{left:50%;top:50%;bottom:auto;transform:translate(-50%,-50%);width:min(380px,calc(100% - 24px));max-height:calc(100% - 24px);z-index:58}
#pTm148 .pb{padding:10px 14px 12px;display:flex;flex-direction:column;gap:8px;overflow:auto}
#pTm148 ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}
#pTm148 li{font-size:13px;color:#f1ead8;background:rgba(40,46,66,.7);border:1px solid #3a4458;border-radius:8px;padding:7px 10px;line-height:1.4}
#pTm148 .tmb{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}#pTm148 .tmb button{padding:7px 16px;font-weight:700}
#pOff140 .of148f{font-size:12px;color:#ffb070}
#pOff140 #offAd148{align-self:center;padding:7px 18px;font-weight:700;background:linear-gradient(180deg,#5a8ad0,#2f5a9a);color:#fff;border:0;border-radius:7px}
div.nt148w{font-size:10.5px;color:#9aa0b8;line-height:1.45;margin:-2px 0 8px}
`;document.head.appendChild(css);
})();
