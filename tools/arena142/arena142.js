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
 const APPV='1.1.10';         // 앱 버전(운영 화면 통계용) — 버전 올릴 때 같이 바꿔요
 const OPEN_LV=15,FREE=2,ADMAX=2,WIN_DIA=2,WIN_DIA_MAX=10,TIME=60;
 // 투기장 안에서만 쓰는 배율 (사냥 숫자는 그대로)
 const PV={hp:3,dmg:1,ls:.5,heal:.5,stun:.4,stunMax:1,dodgeMax:30,drMax:40,pot:3,potHeal:.25};
 const LG=()=>window.LANG||'ko';
 const TX={
  menu:{ko:'투기장',en:'Arena',ja:'闘技場','zh-TW':'競技場','zh-HK':'競技場',es:'Arena',pt:'Arena',de:'Arena',fr:'Arène',it:'Arena',ru:'Арена',tr:'Arena',id:'Arena',th:'สนามประลอง',vi:'Đấu trường',pl:'Arena',nl:'Arena'},
  title:{ko:'투기장',en:'Arena',ja:'闘技場','zh-TW':'競技場','zh-HK':'競技場',es:'Arena',pt:'Arena',de:'Arena',fr:'Arène',it:'Arena',ru:'Арена',tr:'Arena',id:'Arena',th:'สนามประลอง',vi:'Đấu trường',pl:'Arena',nl:'Arena'},
  lock:{ko:'레벨 {n}부터 들어갈 수 있어요',en:'Unlocks at Lv.{n}',ja:'Lv.{n}から入場できます','zh-TW':'Lv.{n}開放','zh-HK':'Lv.{n}開放',es:'Se desbloquea en Nv.{n}',pt:'Desbloqueia no Nv.{n}',de:'Ab Stufe {n}',fr:'Débloqué au Nv.{n}',it:'Si sblocca al Lv.{n}',ru:'Открывается с ур. {n}',tr:'Sv.{n} seviyesinde açılır',id:'Terbuka di Lv.{n}',th:'ปลดล็อกที่ Lv.{n}',vi:'Mở ở Lv.{n}',pl:'Odblokowane od poz. {n}',nl:'Ontgrendeld op Lv.{n}'},
  nickT:{ko:'투기장 닉네임 정하기',en:'Choose your Arena name',ja:'闘技場の名前を決める','zh-TW':'設定競技場名稱','zh-HK':'設定競技場名稱',es:'Elige tu nombre de Arena',pt:'Escolha seu nome na Arena',de:'Arena-Namen wählen',fr:'Choisis ton nom d\'Arène',it:'Scegli il tuo nome nell\'Arena',ru:'Выберите имя для Арены',tr:'Arena adını seç',id:'Pilih nama Arena',th:'ตั้งชื่อในสนามประลอง',vi:'Chọn tên Đấu trường',pl:'Wybierz nazwę na Arenie',nl:'Kies je Arena-naam'},
  nickB:{ko:'다른 사람의 순위표와 대전 상대 목록에 보이는 이름이에요. 2~10글자, 띄어쓰기·기호 없이 써 주세요.',en:'Shown on rankings and to other players. 2–10 letters or numbers.',ja:'ランキングや対戦相手リストで他の人に表示されます。2〜10文字、文字・数字のみ。','zh-TW':'會顯示在排行榜和其他玩家的對手列表中。2～10個字，只能用文字和數字。','zh-HK':'會顯示在排行榜和其他玩家的對手列表中。2～10個字，只能用文字和數字。',es:'Se muestra en la clasificación y a otros jugadores. 2–10 letras o números.',pt:'Aparece no ranking e para outros jogadores. 2–10 letras ou números.',de:'Wird in der Rangliste und anderen Spielern angezeigt. 2–10 Buchstaben oder Zahlen.',fr:'Affiché dans le classement et aux autres joueurs. 2 à 10 lettres ou chiffres.',it:'Mostrato in classifica e agli altri giocatori. 2–10 lettere o numeri.',ru:'Видно в рейтинге и другим игрокам. 2–10 букв или цифр.',tr:'Sıralamada ve diğer oyunculara görünür. 2–10 harf veya rakam.',id:'Tampil di peringkat dan ke pemain lain. 2–10 huruf atau angka.',th:'แสดงในอันดับและให้ผู้เล่นอื่นเห็น ใช้ตัวอักษรหรือตัวเลข 2–10 ตัว',vi:'Hiện trên bảng xếp hạng và với người chơi khác. 2–10 chữ hoặc số.',pl:'Widoczna w rankingu i dla innych graczy. 2–10 liter lub cyfr.',nl:'Zichtbaar in de ranglijst en voor andere spelers. 2–10 letters of cijfers.'},
  nickBad:{ko:'2~10글자, 띄어쓰기·기호 없이 정해 주세요',en:'Use 2–10 letters or numbers',ja:'2〜10文字の文字・数字にしてください','zh-TW':'請使用2～10個文字或數字','zh-HK':'請使用2～10個文字或數字',es:'Usa de 2 a 10 letras o números',pt:'Use de 2 a 10 letras ou números',de:'2–10 Buchstaben oder Zahlen verwenden',fr:'Utilise 2 à 10 lettres ou chiffres',it:'Usa 2–10 lettere o numeri',ru:'Используйте 2–10 букв или цифр',tr:'2–10 harf veya rakam kullan',id:'Gunakan 2–10 huruf atau angka',th:'ใช้ตัวอักษรหรือตัวเลข 2–10 ตัว',vi:'Dùng 2–10 chữ hoặc số',pl:'Użyj 2–10 liter lub cyfr',nl:'Gebruik 2–10 letters of cijfers'},
  nickNo:{ko:'쓸 수 없는 말이 들어 있어요',en:'That name is not allowed',ja:'使えない言葉が含まれています','zh-TW':'含有不能使用的字詞','zh-HK':'含有不能使用的字詞',es:'Ese nombre no está permitido',pt:'Esse nome não é permitido',de:'Dieser Name ist nicht erlaubt',fr:'Ce nom n\'est pas autorisé',it:'Questo nome non è consentito',ru:'Это имя недопустимо',tr:'Bu ad kullanılamaz',id:'Nama itu tidak diizinkan',th:'ไม่สามารถใช้ชื่อนี้ได้',vi:'Tên này không được phép',pl:'Ta nazwa jest niedozwolona',nl:'Die naam is niet toegestaan'},
  ok:{ko:'정하기',en:'OK',ja:'決定','zh-TW':'確定','zh-HK':'確定',es:'Aceptar',pt:'OK',de:'OK',fr:'OK',it:'OK',ru:'ОК',tr:'Tamam',id:'OK',th:'ตกลง',vi:'Xác nhận',pl:'OK',nl:'OK'},
  rep:{ko:'내 대표 캐릭터',en:'My champion',ja:'自分の代表キャラ','zh-TW':'我的代表角色','zh-HK':'我的代表角色',es:'Mi campeón',pt:'Meu campeão',de:'Mein Champion',fr:'Mon champion',it:'Il mio campione',ru:'Мой чемпион',tr:'Şampiyonum',id:'Jagoanku',th:'ตัวแทนของฉัน',vi:'Đại diện của tôi',pl:'Mój czempion',nl:'Mijn kampioen'},
  repN:{ko:'투기장에 들어올 때마다 지금 모습·장비·스킬로 바뀌어 올라가요',en:'Updated with your current look, gear and skills each time you enter',ja:'闘技場に入るたびに今の見た目・装備・スキルで更新されます','zh-TW':'每次進入競技場都會更新為目前的外觀、裝備和技能','zh-HK':'每次進入競技場都會更新為目前的外觀、裝備和技能',es:'Se actualiza con tu aspecto, equipo y habilidades actuales cada vez que entras',pt:'Atualizado com sua aparência, equipamento e habilidades atuais sempre que você entra',de:'Wird bei jedem Betreten mit deinem aktuellen Aussehen, deiner Ausrüstung und deinen Fertigkeiten aktualisiert',fr:'Mis à jour avec ton apparence, ton équipement et tes compétences à chaque entrée',it:'Aggiornato con aspetto, equipaggiamento e abilità attuali a ogni ingresso',ru:'Обновляется вашим текущим видом, снаряжением и навыками при каждом входе',tr:'Her girişte mevcut görünüm, ekipman ve yeteneklerinle güncellenir',id:'Diperbarui dengan tampilan, perlengkapan, dan skill saat ini setiap kali masuk',th:'อัปเดตเป็นรูปลักษณ์ อุปกรณ์ และสกิลปัจจุบันทุกครั้งที่เข้า',vi:'Cập nhật theo ngoại hình, trang bị và kỹ năng hiện tại mỗi lần vào',pl:'Aktualizowany o obecny wygląd, ekwipunek i umiejętności przy każdym wejściu',nl:'Wordt bij elke keer binnenkomen bijgewerkt met je huidige uiterlijk, uitrusting en vaardigheden'},
  score:{ko:'점수',en:'Score',ja:'スコア','zh-TW':'分數','zh-HK':'分數',es:'Puntos',pt:'Pontos',de:'Punkte',fr:'Score',it:'Punti',ru:'Очки',tr:'Puan',id:'Skor',th:'คะแนน',vi:'Điểm',pl:'Punkty',nl:'Score'},rank:{ko:'순위',en:'Rank',ja:'順位','zh-TW':'排名','zh-HK':'排名',es:'Puesto',pt:'Posição',de:'Rang',fr:'Rang',it:'Posizione',ru:'Место',tr:'Sıra',id:'Peringkat',th:'อันดับ',vi:'Hạng',pl:'Miejsce',nl:'Rang'},
  wl:{ko:'{w}승 {l}패',en:'{w}W {l}L',ja:'{w}勝 {l}敗','zh-TW':'{w}勝 {l}敗','zh-HK':'{w}勝 {l}敗',es:'{w}V {l}D',pt:'{w}V {l}D',de:'{w}S {l}N',fr:'{w}V {l}D',it:'{w}V {l}S',ru:'{w}П {l}Пр',tr:'{w}G {l}M',id:'{w}M {l}K',th:'ชนะ {w} แพ้ {l}',vi:'{w}T {l}B',pl:'{w}W {l}P',nl:'{w}W {l}V'},
  tries:{ko:'오늘 남은 도전',en:'Challenges left today',ja:'今日の残り挑戦','zh-TW':'今日剩餘挑戰','zh-HK':'今日剩餘挑戰',es:'Desafíos restantes hoy',pt:'Desafios restantes hoje',de:'Heute verbleibende Kämpfe',fr:'Défis restants aujourd\'hui',it:'Sfide rimaste oggi',ru:'Осталось вызовов сегодня',tr:'Bugün kalan meydan okuma',id:'Sisa tantangan hari ini',th:'ท้าดวลที่เหลือวันนี้',vi:'Lượt khiêu chiến còn lại hôm nay',pl:'Pozostałe wyzwania dziś',nl:'Uitdagingen over vandaag'},
  adT:{ko:'📺 광고 보고 +1번',en:'📺 Watch ad: +1',ja:'📺 広告を見て+1回','zh-TW':'📺 看廣告 +1次','zh-HK':'📺 看廣告 +1次',es:'📺 Ver anuncio: +1',pt:'📺 Ver anúncio: +1',de:'📺 Werbung ansehen: +1',fr:'📺 Voir une pub : +1',it:'📺 Guarda un annuncio: +1',ru:'📺 Реклама: +1',tr:'📺 Reklam izle: +1',id:'📺 Tonton iklan: +1',th:'📺 ดูโฆษณา: +1',vi:'📺 Xem quảng cáo: +1',pl:'📺 Obejrzyj reklamę: +1',nl:'📺 Bekijk advertentie: +1'},
  adLeft:{ko:'({n}번 남음)',en:'({n} left)',ja:'(残り{n}回)','zh-TW':'(剩{n}次)','zh-HK':'(剩{n}次)',es:'(quedan {n})',pt:'(restam {n})',de:'(noch {n})',fr:'(reste {n})',it:'(ne restano {n})',ru:'(осталось {n})',tr:'({n} kaldı)',id:'(sisa {n})',th:'(เหลือ {n})',vi:'(còn {n})',pl:'(zostało {n})',nl:'(nog {n})'},
  noTry:{ko:'오늘 도전을 다 썼어요. 밤 12시에 다시 채워져요',en:'No challenges left. Refills at midnight',ja:'今日の挑戦は使い切りました。夜12時に回復します','zh-TW':'今日的挑戰已用完，午夜12點會補滿','zh-HK':'今日的挑戰已用完，午夜12點會補滿',es:'No quedan desafíos. Se recargan a medianoche',pt:'Sem desafios restantes. Recarrega à meia-noite',de:'Keine Kämpfe mehr. Auffüllung um Mitternacht',fr:'Plus de défis. Recharge à minuit',it:'Nessuna sfida rimasta. Si ricarica a mezzanotte',ru:'Вызовы закончились. Обновятся в полночь',tr:'Meydan okuma kalmadı. Gece yarısı yenilenir',id:'Tantangan habis. Terisi ulang tengah malam',th:'ท้าดวลหมดแล้ว จะเติมใหม่ตอนเที่ยงคืน',vi:'Đã hết lượt. Hồi lại lúc nửa đêm',pl:'Brak wyzwań. Odnowią się o północy',nl:'Geen uitdagingen meer. Wordt om middernacht aangevuld'},
  tabF:{ko:'⚔ 도전',en:'⚔ Fight',ja:'⚔ 挑戦','zh-TW':'⚔ 挑戰','zh-HK':'⚔ 挑戰',es:'⚔ Luchar',pt:'⚔ Lutar',de:'⚔ Kampf',fr:'⚔ Combat',it:'⚔ Sfida',ru:'⚔ Бой',tr:'⚔ Savaş',id:'⚔ Tarung',th:'⚔ ท้าดวล',vi:'⚔ Khiêu chiến',pl:'⚔ Walka',nl:'⚔ Vechten'},tabR:{ko:'🏆 순위',en:'🏆 Ranking',ja:'🏆 ランキング','zh-TW':'🏆 排行榜','zh-HK':'🏆 排行榜',es:'🏆 Clasificación',pt:'🏆 Ranking',de:'🏆 Rangliste',fr:'🏆 Classement',it:'🏆 Classifica',ru:'🏆 Рейтинг',tr:'🏆 Sıralama',id:'🏆 Peringkat',th:'🏆 อันดับ',vi:'🏆 Xếp hạng',pl:'🏆 Ranking',nl:'🏆 Ranglijst'},tabL:{ko:'🛡 방어 기록',en:'🛡 Defense log',ja:'🛡 防衛記録','zh-TW':'🛡 防守紀錄','zh-HK':'🛡 防守紀錄',es:'🛡 Defensas',pt:'🛡 Defesas',de:'🛡 Verteidigung',fr:'🛡 Défenses',it:'🛡 Difese',ru:'🛡 Защита',tr:'🛡 Savunma',id:'🛡 Pertahanan',th:'🛡 บันทึกป้องกัน',vi:'🛡 Phòng thủ',pl:'🛡 Obrona',nl:'🛡 Verdediging'},
  pick:{ko:'싸울 상대를 고르세요',en:'Choose an opponent',ja:'戦う相手を選んでください','zh-TW':'選擇對手','zh-HK':'選擇對手',es:'Elige un rival',pt:'Escolha um oponente',de:'Wähle einen Gegner',fr:'Choisis un adversaire',it:'Scegli un avversario',ru:'Выберите соперника',tr:'Bir rakip seç',id:'Pilih lawan',th:'เลือกคู่ต่อสู้',vi:'Chọn đối thủ',pl:'Wybierz przeciwnika',nl:'Kies een tegenstander'},
  easy:{ko:'쉬움',en:'Easy',ja:'易しい','zh-TW':'簡單','zh-HK':'簡單',es:'Fácil',pt:'Fácil',de:'Leicht',fr:'Facile',it:'Facile',ru:'Легко',tr:'Kolay',id:'Mudah',th:'ง่าย',vi:'Dễ',pl:'Łatwy',nl:'Makkelijk'},mid:{ko:'보통',en:'Even',ja:'普通','zh-TW':'普通','zh-HK':'普通',es:'Parejo',pt:'Equilibrado',de:'Ebenbürtig',fr:'Équilibré',it:'Pari',ru:'Равный',tr:'Denk',id:'Seimbang',th:'สูสี',vi:'Ngang sức',pl:'Wyrównany',nl:'Gelijk'},hard:{ko:'어려움',en:'Hard',ja:'難しい','zh-TW':'困難','zh-HK':'困難',es:'Difícil',pt:'Difícil',de:'Schwer',fr:'Difficile',it:'Difficile',ru:'Сложно',tr:'Zor',id:'Sulit',th:'ยาก',vi:'Khó',pl:'Trudny',nl:'Moeilijk'},
  cp:{ko:'전투력',en:'Power',ja:'戦闘力','zh-TW':'戰鬥力','zh-HK':'戰鬥力',es:'Poder',pt:'Poder',de:'Kampfkraft',fr:'Puissance',it:'Potenza',ru:'Сила',tr:'Güç',id:'Kekuatan',th:'พลังต่อสู้',vi:'Lực chiến',pl:'Siła',nl:'Kracht'},
  fight:{ko:'도전',en:'Fight',ja:'挑戦','zh-TW':'挑戰','zh-HK':'挑戰',es:'Luchar',pt:'Lutar',de:'Kämpfen',fr:'Combattre',it:'Sfida',ru:'В бой',tr:'Savaş',id:'Tarung',th:'ท้าดวล',vi:'Đấu',pl:'Walcz',nl:'Vecht'},
  re:{ko:'🔄 상대 새로 찾기',en:'🔄 New opponents',ja:'🔄 相手を探し直す','zh-TW':'🔄 重新尋找對手','zh-HK':'🔄 重新尋找對手',es:'🔄 Nuevos rivales',pt:'🔄 Novos oponentes',de:'🔄 Neue Gegner',fr:'🔄 Nouveaux adversaires',it:'🔄 Nuovi avversari',ru:'🔄 Новые соперники',tr:'🔄 Yeni rakipler',id:'🔄 Lawan baru',th:'🔄 หาคู่ต่อสู้ใหม่',vi:'🔄 Tìm đối thủ mới',pl:'🔄 Nowi przeciwnicy',nl:'🔄 Nieuwe tegenstanders'},
  winP:{ko:'이기면 +{n}',en:'Win +{n}',ja:'勝利 +{n}','zh-TW':'勝利 +{n}','zh-HK':'勝利 +{n}',es:'Victoria +{n}',pt:'Vitória +{n}',de:'Sieg +{n}',fr:'Victoire +{n}',it:'Vittoria +{n}',ru:'Победа +{n}',tr:'Galibiyet +{n}',id:'Menang +{n}',th:'ชนะ +{n}',vi:'Thắng +{n}',pl:'Wygrana +{n}',nl:'Winst +{n}'},
  weekly:{ko:'주간 순위 보상 (매주 월요일 0시 정산)',en:'Weekly rewards (Mondays 00:00)',ja:'週間ランキング報酬(毎週月曜0時に精算)','zh-TW':'每週排行榜獎勵（每週一0點結算）','zh-HK':'每週排行榜獎勵（每週一0點結算）',es:'Premios semanales (lunes 00:00)',pt:'Recompensas semanais (segundas 00:00)',de:'Wochenbelohnungen (montags 00:00)',fr:'Récompenses hebdo (lundi 00:00)',it:'Premi settimanali (lunedì 00:00)',ru:'Еженедельные награды (пн 00:00)',tr:'Haftalık ödüller (Pazartesi 00:00)',id:'Hadiah mingguan (Senin 00:00)',th:'รางวัลประจำสัปดาห์ (วันจันทร์ 00:00)',vi:'Thưởng tuần (thứ Hai 00:00)',pl:'Nagrody tygodniowe (pon. 00:00)',nl:'Weekbeloningen (maandag 00:00)'},
  wk:{ko:'1위 💎100 · 2~3위 💎70 · 4~10위 💎40 · 11~30위 💎20 · 참가 💎5 · 매주 점수는 1,000점(브론즈)부터 다시 시작',en:'1st 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Joined 💎5 · Scores reset to 1,000 (Bronze) weekly',ja:'1位 💎100 · 2〜3位 💎70 · 4〜10位 💎40 · 11〜30位 💎20 · 参加 💎5 · スコアは毎週1,000(ブロンズ)にリセット','zh-TW':'第1名 💎100 · 2～3名 💎70 · 4～10名 💎40 · 11～30名 💎20 · 參加 💎5 · 分數每週重設為1,000（青銅）','zh-HK':'第1名 💎100 · 2～3名 💎70 · 4～10名 💎40 · 11～30名 💎20 · 參加 💎5 · 分數每週重設為1,000（青銅）',es:'1.º 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Participar 💎5 · Los puntos vuelven a 1.000 (Bronce) cada semana',pt:'1º 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Participar 💎5 · Pontos voltam a 1.000 (Bronze) toda semana',de:'1. 💎100 · 2.–3. 💎70 · 4.–10. 💎40 · 11.–30. 💎20 · Teilnahme 💎5 · Punkte werden wöchentlich auf 1.000 (Bronze) zurückgesetzt',fr:'1er 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Participation 💎5 · Score remis à 1 000 (Bronze) chaque semaine',it:'1° 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Partecipazione 💎5 · Punti azzerati a 1.000 (Bronzo) ogni settimana',ru:'1 место 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Участие 💎5 · Очки каждую неделю сбрасываются до 1000 (Бронза)',tr:'1. 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Katılım 💎5 · Puanlar her hafta 1.000\'e (Bronz) sıfırlanır',id:'#1 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Ikut 💎5 · Skor kembali ke 1.000 (Perunggu) tiap minggu',th:'อันดับ 1 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · เข้าร่วม 💎5 · คะแนนรีเซ็ตเป็น 1,000 (บรอนซ์) ทุกสัปดาห์',vi:'Hạng 1 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Tham gia 💎5 · Điểm đặt lại 1.000 (Đồng) mỗi tuần',pl:'1. 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Udział 💎5 · Punkty co tydzień wracają do 1000 (Brąz)',nl:'1e 💎100 · 2–3 💎70 · 4–10 💎40 · 11–30 💎20 · Deelname 💎5 · Score elke week terug naar 1.000 (Brons)'},
  winRew:{ko:'이길 때마다 💎{a} (하루 최대 💎{b})',en:'Each win 💎{a} (max 💎{b}/day)',ja:'勝つたびに💎{a}(1日最大💎{b})','zh-TW':'每次勝利 💎{a}（每天最多 💎{b}）','zh-HK':'每次勝利 💎{a}（每天最多 💎{b}）',es:'Cada victoria 💎{a} (máx. 💎{b}/día)',pt:'Cada vitória 💎{a} (máx. 💎{b}/dia)',de:'Pro Sieg 💎{a} (max. 💎{b}/Tag)',fr:'Chaque victoire 💎{a} (max 💎{b}/jour)',it:'Ogni vittoria 💎{a} (max 💎{b}/giorno)',ru:'За победу 💎{a} (макс. 💎{b}/день)',tr:'Her galibiyet 💎{a} (günde en fazla 💎{b})',id:'Tiap menang 💎{a} (maks 💎{b}/hari)',th:'ชนะแต่ละครั้ง 💎{a} (สูงสุด 💎{b}/วัน)',vi:'Mỗi trận thắng 💎{a} (tối đa 💎{b}/ngày)',pl:'Każda wygrana 💎{a} (maks. 💎{b}/dzień)',nl:'Elke winst 💎{a} (max 💎{b}/dag)'},
  noLog:{ko:'아직 나에게 도전한 사람이 없어요',en:'No one has challenged you yet',ja:'まだ誰も挑戦してきていません','zh-TW':'還沒有人向你挑戰','zh-HK':'還沒有人向你挑戰',es:'Nadie te ha desafiado aún',pt:'Ninguém desafiou você ainda',de:'Noch hat dich niemand herausgefordert',fr:'Personne ne t\'a encore défié',it:'Nessuno ti ha ancora sfidato',ru:'Вас ещё никто не вызывал',tr:'Henüz kimse sana meydan okumadı',id:'Belum ada yang menantangmu',th:'ยังไม่มีใครท้าดวลคุณ',vi:'Chưa ai khiêu chiến bạn',pl:'Nikt jeszcze cię nie wyzwał',nl:'Nog niemand heeft je uitgedaagd'},
  defW:{ko:'{n}님의 도전을 막아냈어요',en:'You defended against {n}',ja:'{n}さんの挑戦を防ぎました','zh-TW':'擋下了{n}的挑戰','zh-HK':'擋下了{n}的挑戰',es:'Te defendiste de {n}',pt:'Você se defendeu de {n}',de:'Du hast dich gegen {n} verteidigt',fr:'Tu as repoussé {n}',it:'Ti sei difeso da {n}',ru:'Вы отбились от {n}',tr:'{n} karşısında savundun',id:'Kamu bertahan dari {n}',th:'ป้องกัน {n} ได้',vi:'Bạn đã phòng thủ trước {n}',pl:'Obroniłeś się przed {n}',nl:'Je verdedigde je tegen {n}'},
  defL:{ko:'{n}님에게 졌어요',en:'You lost to {n}',ja:'{n}さんに負けました','zh-TW':'輸給了{n}','zh-HK':'輸給了{n}',es:'Perdiste contra {n}',pt:'Você perdeu para {n}',de:'Du hast gegen {n} verloren',fr:'Tu as perdu contre {n}',it:'Hai perso contro {n}',ru:'Вы проиграли {n}',tr:'{n} karşısında kaybettin',id:'Kamu kalah dari {n}',th:'แพ้ให้ {n}',vi:'Bạn đã thua {n}',pl:'Przegrałeś z {n}',nl:'Je verloor van {n}'},
  ago:{ko:'{n} 전',en:'{n} ago',ja:'{n}前','zh-TW':'{n}前','zh-HK':'{n}前',es:'hace {n}',pt:'há {n}',de:'vor {n}',fr:'il y a {n}',it:'{n} fa',ru:'{n} назад',tr:'{n} önce',id:'{n} lalu',th:'{n} ที่แล้ว',vi:'{n} trước',pl:'{n} temu',nl:'{n} geleden'},
  mock:{ko:'시험용: 서버 대신 이 기기 안 가짜 상대와 싸워요',en:'Test: fighting local fake opponents (no server yet)',ja:'テスト用:サーバーの代わりにこの端末内の仮の相手と戦います','zh-TW':'測試用：不連伺服器，與本機內的假對手對戰','zh-HK':'測試用：不連伺服器，與本機內的假對手對戰',es:'Prueba: luchas contra rivales falsos locales (sin servidor)',pt:'Teste: lutando contra oponentes falsos locais (sem servidor)',de:'Test: lokale Testgegner (kein Server)',fr:'Test : adversaires fictifs locaux (pas de serveur)',it:'Test: avversari finti locali (nessun server)',ru:'Тест: локальные ненастоящие соперники (без сервера)',tr:'Test: yerel sahte rakipler (sunucu yok)',id:'Uji: lawan palsu lokal (tanpa server)',th:'ทดสอบ: สู้กับคู่ต่อสู้จำลองในเครื่อง (ไม่มีเซิร์ฟเวอร์)',vi:'Thử nghiệm: đấu với đối thủ giả trên máy (không có máy chủ)',pl:'Test: lokalni fałszywi przeciwnicy (bez serwera)',nl:'Test: lokale nep-tegenstanders (geen server)'},
  auto:{ko:'자동',en:'AUTO',ja:'オート','zh-TW':'自動','zh-HK':'自動',es:'AUTO',pt:'AUTO',de:'AUTO',fr:'AUTO',it:'AUTO',ru:'АВТО',tr:'OTO',id:'AUTO',th:'ออโต้',vi:'TỰ ĐỘNG',pl:'AUTO',nl:'AUTO'},atk:{ko:'공격',en:'ATK',ja:'攻撃','zh-TW':'攻擊','zh-HK':'攻擊',es:'ATQ',pt:'ATQ',de:'ANG',fr:'ATQ',it:'ATT',ru:'АТК',tr:'SLD',id:'SERANG',th:'โจมตี',vi:'ĐÁNH',pl:'ATK',nl:'AANV'},pot:{ko:'물약',en:'Potion',ja:'ポーション','zh-TW':'藥水','zh-HK':'藥水',es:'Poción',pt:'Poção',de:'Trank',fr:'Potion',it:'Pozione',ru:'Зелье',tr:'İksir',id:'Ramuan',th:'ยา',vi:'Bình máu',pl:'Mikstura',nl:'Drankje'},
  quit:{ko:'포기',en:'Give up',ja:'降参','zh-TW':'放棄','zh-HK':'放棄',es:'Rendirse',pt:'Desistir',de:'Aufgeben',fr:'Abandonner',it:'Arrenditi',ru:'Сдаться',tr:'Pes et',id:'Menyerah',th:'ยอมแพ้',vi:'Bỏ cuộc',pl:'Poddaj się',nl:'Opgeven'},
  ready:{ko:'준비…',en:'Ready…',ja:'準備…','zh-TW':'準備…','zh-HK':'準備…',es:'Listo…',pt:'Prepare-se…',de:'Bereit…',fr:'Prêt…',it:'Pronti…',ru:'Готовность…',tr:'Hazır…',id:'Siap…',th:'เตรียมตัว…',vi:'Chuẩn bị…',pl:'Gotowi…',nl:'Klaar…'},go:{ko:'싸워라!',en:'Fight!',ja:'戦え!','zh-TW':'開戰！','zh-HK':'開戰！',es:'¡Lucha!',pt:'Lute!',de:'Kämpft!',fr:'Combattez !',it:'Combatti!',ru:'В бой!',tr:'Savaş!',id:'Bertarung!',th:'สู้!',vi:'Chiến!',pl:'Walcz!',nl:'Vecht!'},
  win:{ko:'승리!',en:'Victory!',ja:'勝利!','zh-TW':'勝利！','zh-HK':'勝利！',es:'¡Victoria!',pt:'Vitória!',de:'Sieg!',fr:'Victoire !',it:'Vittoria!',ru:'Победа!',tr:'Zafer!',id:'Menang!',th:'ชนะ!',vi:'Chiến thắng!',pl:'Zwycięstwo!',nl:'Overwinning!'},lose:{ko:'패배',en:'Defeat',ja:'敗北','zh-TW':'敗北','zh-HK':'敗北',es:'Derrota',pt:'Derrota',de:'Niederlage',fr:'Défaite',it:'Sconfitta',ru:'Поражение',tr:'Yenilgi',id:'Kalah',th:'แพ้',vi:'Thất bại',pl:'Porażka',nl:'Verlies'},
  timeup:{ko:'시간 끝 — 남은 체력이 많은 쪽이 이겨요',en:'Time up — higher HP% wins',ja:'時間切れ — 残りHPの割合が多い方の勝ち','zh-TW':'時間到 — 剩餘HP比例高者獲勝','zh-HK':'時間到 — 剩餘HP比例高者獲勝',es:'Tiempo — gana quien tenga más % de PV',pt:'Tempo esgotado — vence quem tiver mais % de PV',de:'Zeit um — mehr LP% gewinnt',fr:'Temps écoulé — le plus de PV% gagne',it:'Tempo scaduto — vince chi ha più PS%',ru:'Время вышло — побеждает тот, у кого больше % HP',tr:'Süre doldu — daha yüksek HP% kazanır',id:'Waktu habis — HP% lebih tinggi menang',th:'หมดเวลา — HP% มากกว่าชนะ',vi:'Hết giờ — ai còn nhiều % HP hơn thắng',pl:'Koniec czasu — wygrywa wyższy % HP',nl:'Tijd om — hoogste HP% wint'},
  back:{ko:'투기장으로',en:'Back to Arena',ja:'闘技場へ','zh-TW':'返回競技場','zh-HK':'返回競技場',es:'Volver a la Arena',pt:'Voltar à Arena',de:'Zurück zur Arena',fr:'Retour à l\'Arène',it:'Torna all\'Arena',ru:'На Арену',tr:'Arenaya dön',id:'Kembali ke Arena',th:'กลับสนามประลอง',vi:'Về Đấu trường',pl:'Wróć na Arenę',nl:'Terug naar Arena'},
  dia:{ko:'다이아',en:'Diamonds',ja:'ダイヤ','zh-TW':'鑽石','zh-HK':'鑽石',es:'Diamantes',pt:'Diamantes',de:'Diamanten',fr:'Diamants',it:'Diamanti',ru:'Алмазы',tr:'Elmas',id:'Berlian',th:'เพชร',vi:'Kim cương',pl:'Diamenty',nl:'Diamanten'},
  diaCap:{ko:'(오늘 이긴 보상은 다 받았어요)',en:'(Daily win reward maxed)',ja:'(今日の勝利報酬は上限です)','zh-TW':'（今日勝利獎勵已達上限）','zh-HK':'（今日勝利獎勵已達上限）',es:'(Premio diario de victorias al máximo)',pt:'(Recompensa diária de vitórias no máximo)',de:'(Tägliche Siegbelohnung erreicht)',fr:'(Récompense de victoire du jour au max)',it:'(Premio vittorie giornaliero al massimo)',ru:'(Дневной лимит наград за победы)',tr:'(Günlük galibiyet ödülü doldu)',id:'(Hadiah menang harian maksimal)',th:'(รับรางวัลชนะวันนี้ครบแล้ว)',vi:'(Đã nhận tối đa thưởng thắng hôm nay)',pl:'(Dzienny limit nagród za wygrane)',nl:'(Dagelijkse winstbeloning bereikt)'},
  dodge:{ko:'회피',en:'Dodge',ja:'回避','zh-TW':'閃避','zh-HK':'閃避',es:'Esquiva',pt:'Esquiva',de:'Ausweichen',fr:'Esquive',it:'Schivata',ru:'Уклонение',tr:'Kaçış',id:'Menghindar',th:'หลบ',vi:'Né',pl:'Unik',nl:'Ontwijk'},
  quitQ:{ko:'포기하면 진 것으로 쳐요. 포기할까요?',en:'Giving up counts as a loss. Give up?',ja:'降参すると負けになります。降参しますか?','zh-TW':'放棄會算作落敗，確定要放棄嗎？','zh-HK':'放棄會算作落敗，確定要放棄嗎？',es:'Rendirse cuenta como derrota. ¿Rendirse?',pt:'Desistir conta como derrota. Desistir?',de:'Aufgeben zählt als Niederlage. Aufgeben?',fr:'Abandonner compte comme une défaite. Abandonner ?',it:'Arrendersi conta come sconfitta. Arrendersi?',ru:'Сдача засчитывается как поражение. Сдаться?',tr:'Pes etmek yenilgi sayılır. Pes et?',id:'Menyerah dihitung kalah. Menyerah?',th:'ยอมแพ้จะนับว่าแพ้ ยอมแพ้ไหม?',vi:'Bỏ cuộc sẽ tính là thua. Bỏ cuộc?',pl:'Poddanie liczy się jako porażka. Poddać się?',nl:'Opgeven telt als verlies. Opgeven?'},
  yes:{ko:'포기',en:'Give up',ja:'降参','zh-TW':'放棄','zh-HK':'放棄',es:'Rendirse',pt:'Desistir',de:'Aufgeben',fr:'Abandonner',it:'Arrenditi',ru:'Сдаться',tr:'Pes et',id:'Menyerah',th:'ยอมแพ้',vi:'Bỏ cuộc',pl:'Poddaj się',nl:'Opgeven'},no:{ko:'계속 싸우기',en:'Keep fighting',ja:'戦い続ける','zh-TW':'繼續戰鬥','zh-HK':'繼續戰鬥',es:'Seguir luchando',pt:'Continuar lutando',de:'Weiterkämpfen',fr:'Continuer',it:'Continua a combattere',ru:'Продолжить бой',tr:'Savaşmaya devam',id:'Terus bertarung',th:'สู้ต่อ',vi:'Tiếp tục chiến',pl:'Walcz dalej',nl:'Doorvechten'},
  ctrl:{ko:'왼쪽을 끌어서 움직이고, 오른쪽 버튼으로 공격·스킬을 써요',en:'Drag on the left to move, tap buttons on the right',ja:'左側をドラッグで移動、右のボタンで攻撃・スキル','zh-TW':'拖曳左側移動，按右側按鈕攻擊和使用技能','zh-HK':'拖曳左側移動，按右側按鈕攻擊和使用技能',es:'Arrastra a la izquierda para moverte y toca los botones de la derecha',pt:'Arraste à esquerda para mover e toque nos botões à direita',de:'Links ziehen zum Bewegen, rechts Tasten antippen',fr:'Glisse à gauche pour bouger, touche les boutons à droite',it:'Trascina a sinistra per muoverti, tocca i pulsanti a destra',ru:'Тяните слева для движения, жмите кнопки справа',tr:'Hareket için solda sürükle, sağdaki düğmelere dokun',id:'Geser di kiri untuk bergerak, ketuk tombol di kanan',th:'ลากด้านซ้ายเพื่อเดิน แตะปุ่มด้านขวาเพื่อโจมตี/สกิล',vi:'Kéo bên trái để di chuyển, chạm nút bên phải',pl:'Przeciągnij po lewej, by się ruszać, stukaj przyciski po prawej',nl:'Sleep links om te bewegen, tik op de knoppen rechts'},
  npc:{ko:'훈련병',en:'Trainee',ja:'訓練兵','zh-TW':'訓練兵','zh-HK':'訓練兵',es:'Recluta',pt:'Recruta',de:'Rekrut',fr:'Recrue',it:'Recluta',ru:'Новобранец',tr:'Acemi',id:'Rekrut',th:'ทหารฝึก',vi:'Tân binh',pl:'Rekrut',nl:'Rekruut'},pc:{ko:'기사',en:'Knight',ja:'騎士','zh-TW':'騎士','zh-HK':'騎士',es:'Caballero',pt:'Cavaleiro',de:'Ritter',fr:'Chevalier',it:'Cavaliere',ru:'Рыцарь',tr:'Şövalye',id:'Ksatria',th:'อัศวิน',vi:'Hiệp sĩ',pl:'Rycerz',nl:'Ridder'},
  npcN:{ko:'훈련병 = 기사단이 보낸 연습 상대(컴퓨터). 기사 = 다른 사람의 캐릭터',en:'Trainee = practice opponent (computer). Knight = another player',ja:'訓練兵 = 騎士団が送った練習相手(コンピューター)。騎士 = 他のプレイヤーのキャラ','zh-TW':'訓練兵 = 騎士團派來的練習對手（電腦）。騎士 = 其他玩家的角色','zh-HK':'訓練兵 = 騎士團派來的練習對手（電腦）。騎士 = 其他玩家的角色',es:'Recluta = rival de práctica (CPU). Caballero = otro jugador',pt:'Recruta = oponente de treino (CPU). Cavaleiro = outro jogador',de:'Rekrut = Übungsgegner (Computer). Ritter = anderer Spieler',fr:'Recrue = adversaire d\'entraînement (IA). Chevalier = autre joueur',it:'Recluta = avversario d\'allenamento (CPU). Cavaliere = altro giocatore',ru:'Новобранец = тренировочный соперник (ИИ). Рыцарь = другой игрок',tr:'Acemi = antrenman rakibi (bilgisayar). Şövalye = başka oyuncu',id:'Rekrut = lawan latihan (komputer). Ksatria = pemain lain',th:'ทหารฝึก = คู่ซ้อม (คอมพิวเตอร์) อัศวิน = ผู้เล่นอื่น',vi:'Tân binh = đối thủ luyện tập (máy). Hiệp sĩ = người chơi khác',pl:'Rekrut = przeciwnik treningowy (komputer). Rycerz = inny gracz',nl:'Rekruut = oefentegenstander (computer). Ridder = andere speler'},
  next:{ko:'{t}까지 {n}',en:'{n} to {t}',ja:'{t}まで{n}','zh-TW':'距離{t}還差{n}','zh-HK':'距離{t}還差{n}',es:'{n} para {t}',pt:'{n} para {t}',de:'{n} bis {t}',fr:'{n} avant {t}',it:'{n} a {t}',ru:'{n} до {t}',tr:'{t} için {n}',id:'{n} lagi ke {t}',th:'อีก {n} ถึง {t}',vi:'Còn {n} tới {t}',pl:'{n} do {t}',nl:'{n} tot {t}'},
  rv:{ko:'복수하기',en:'Revenge',ja:'リベンジ','zh-TW':'復仇','zh-HK':'復仇',es:'Venganza',pt:'Vingança',de:'Rache',fr:'Revanche',it:'Vendetta',ru:'Реванш',tr:'İntikam',id:'Balas',th:'แก้แค้น',vi:'Phục thù',pl:'Rewanż',nl:'Wraak'},rvB:{ko:'이기면 점수 1.5배',en:'Win: 1.5× score',ja:'勝つとスコア1.5倍','zh-TW':'獲勝分數1.5倍','zh-HK':'獲勝分數1.5倍',es:'Victoria: puntos ×1,5',pt:'Vitória: pontos ×1,5',de:'Sieg: 1,5× Punkte',fr:'Victoire : score ×1,5',it:'Vittoria: punti ×1,5',ru:'Победа: очки ×1,5',tr:'Galibiyet: 1,5× puan',id:'Menang: skor ×1,5',th:'ชนะ: คะแนน ×1.5',vi:'Thắng: điểm ×1,5',pl:'Wygrana: punkty ×1,5',nl:'Winst: 1,5× score'},rvDone:{ko:'복수함',en:'Done',ja:'リベンジ済み','zh-TW':'已復仇','zh-HK':'已復仇',es:'Hecho',pt:'Feito',de:'Erledigt',fr:'Fait',it:'Fatto',ru:'Готово',tr:'Tamam',id:'Selesai',th:'แก้แค้นแล้ว',vi:'Đã phục thù',pl:'Zrobione',nl:'Gedaan'},rvGone:{ko:'그 사람을 찾을 수 없어요',en:'Player not found',ja:'その人が見つかりません','zh-TW':'找不到該玩家','zh-HK':'找不到該玩家',es:'Jugador no encontrado',pt:'Jogador não encontrado',de:'Spieler nicht gefunden',fr:'Joueur introuvable',it:'Giocatore non trovato',ru:'Игрок не найден',tr:'Oyuncu bulunamadı',id:'Pemain tidak ditemukan',th:'ไม่พบผู้เล่น',vi:'Không tìm thấy người chơi',pl:'Nie znaleziono gracza',nl:'Speler niet gevonden'},rvWin:{ko:'복수 성공!',en:'Revenge!',ja:'リベンジ成功!','zh-TW':'復仇成功！','zh-HK':'復仇成功！',es:'¡Venganza!',pt:'Vingança!',de:'Rache genommen!',fr:'Revanche prise !',it:'Vendetta!',ru:'Реванш взят!',tr:'İntikam alındı!',id:'Balas dendam!',th:'แก้แค้นสำเร็จ!',vi:'Phục thù thành công!',pl:'Rewanż!',nl:'Wraak genomen!'},
  ban:{ko:'투기장을 쓸 수 없는 기기예요',en:'This device cannot use the Arena',ja:'この端末は闘技場を利用できません','zh-TW':'此裝置無法使用競技場','zh-HK':'此裝置無法使用競技場',es:'Este dispositivo no puede usar la Arena',pt:'Este dispositivo não pode usar a Arena',de:'Dieses Gerät kann die Arena nicht nutzen',fr:'Cet appareil ne peut pas utiliser l\'Arène',it:'Questo dispositivo non può usare l\'Arena',ru:'Это устройство не может использовать Арену',tr:'Bu cihaz Arenayı kullanamaz',id:'Perangkat ini tidak bisa memakai Arena',th:'อุปกรณ์นี้ใช้สนามประลองไม่ได้',vi:'Thiết bị này không thể dùng Đấu trường',pl:'To urządzenie nie może korzystać z Areny',nl:'Dit apparaat kan de Arena niet gebruiken'},
  rwT:{ko:'지난주 투기장 보상',en:'Last week\'s Arena reward',ja:'先週の闘技場報酬','zh-TW':'上週競技場獎勵','zh-HK':'上週競技場獎勵',es:'Premio de Arena de la semana pasada',pt:'Recompensa da Arena da semana passada',de:'Arena-Belohnung der letzten Woche',fr:'Récompense d\'Arène de la semaine dernière',it:'Premio Arena della settimana scorsa',ru:'Награда Арены за прошлую неделю',tr:'Geçen haftanın Arena ödülü',id:'Hadiah Arena minggu lalu',th:'รางวัลสนามประลองสัปดาห์ที่แล้ว',vi:'Thưởng Đấu trường tuần trước',pl:'Nagroda Areny z zeszłego tygodnia',nl:'Arena-beloning van vorige week'},rwB:{ko:'지난주 {r}위를 했어요! 💎{n}을 받으세요',en:'You placed #{r} last week! Claim 💎{n}',ja:'先週は{r}位でした!💎{n}を受け取ってください','zh-TW':'上週第{r}名！請領取 💎{n}','zh-HK':'上週第{r}名！請領取 💎{n}',es:'¡Quedaste #{r} la semana pasada! Reclama 💎{n}',pt:'Você ficou em #{r} semana passada! Resgate 💎{n}',de:'Letzte Woche Platz {r}! Hol dir 💎{n}',fr:'Tu as fini #{r} la semaine dernière ! Récupère 💎{n}',it:'Sei arrivato #{r} la settimana scorsa! Riscuoti 💎{n}',ru:'Прошлая неделя: #{r} место! Заберите 💎{n}',tr:'Geçen hafta {r}. oldun! 💎{n} al',id:'Kamu peringkat #{r} minggu lalu! Klaim 💎{n}',th:'สัปดาห์ที่แล้วคุณได้อันดับ {r}! รับ 💎{n}',vi:'Tuần trước bạn hạng {r}! Nhận 💎{n}',pl:'Zeszły tydzień: miejsce {r}! Odbierz 💎{n}',nl:'Vorige week #{r}! Haal 💎{n} op'},claim:{ko:'받기',en:'Claim',ja:'受け取る','zh-TW':'領取','zh-HK':'領取',es:'Reclamar',pt:'Resgatar',de:'Abholen',fr:'Récupérer',it:'Riscuoti',ru:'Забрать',tr:'Al',id:'Klaim',th:'รับ',vi:'Nhận',pl:'Odbierz',nl:'Ophalen'},
  tierUp:{ko:'{t} 등급으로 올랐어요!',en:'Promoted to {t}!',ja:'{t}に昇格しました!','zh-TW':'晉升為{t}！','zh-HK':'晉升為{t}！',es:'¡Ascendiste a {t}!',pt:'Promovido a {t}!',de:'Aufgestiegen zu {t}!',fr:'Promu {t} !',it:'Promosso a {t}!',ru:'Повышение: {t}!',tr:'{t} ligine yükseldin!',id:'Naik ke {t}!',th:'เลื่อนขั้นเป็น {t}!',vi:'Thăng lên {t}!',pl:'Awans do {t}!',nl:'Gepromoveerd naar {t}!'},tierDn:{ko:'{t} 등급으로 내려갔어요',en:'Dropped to {t}',ja:'{t}に降格しました','zh-TW':'降級為{t}','zh-HK':'降級為{t}',es:'Bajaste a {t}',pt:'Rebaixado para {t}',de:'Abgestiegen zu {t}',fr:'Descendu en {t}',it:'Retrocesso a {t}',ru:'Понижение: {t}',tr:'{t} ligine düştün',id:'Turun ke {t}',th:'ตกลงไปที่ {t}',vi:'Rớt xuống {t}',pl:'Spadek do {t}',nl:'Gedegradeerd naar {t}'},
  srvErr:{ko:'투기장 서버에 연결하지 못했어요. 잠시 뒤 다시 해 주세요',en:'Could not reach the Arena server. Try again later',ja:'闘技場サーバーに接続できませんでした。しばらくして再度お試しください','zh-TW':'無法連線到競技場伺服器，請稍後再試','zh-HK':'無法連線到競技場伺服器，請稍後再試',es:'No se pudo conectar al servidor de la Arena. Inténtalo más tarde',pt:'Não foi possível conectar ao servidor da Arena. Tente mais tarde',de:'Arena-Server nicht erreichbar. Später erneut versuchen',fr:'Impossible de joindre le serveur de l\'Arène. Réessaie plus tard',it:'Impossibile raggiungere il server dell\'Arena. Riprova più tardi',ru:'Не удалось подключиться к серверу Арены. Попробуйте позже',tr:'Arena sunucusuna ulaşılamadı. Sonra tekrar dene',id:'Tidak bisa terhubung ke server Arena. Coba lagi nanti',th:'เชื่อมต่อเซิร์ฟเวอร์สนามประลองไม่ได้ ลองใหม่ภายหลัง',vi:'Không kết nối được máy chủ Đấu trường. Thử lại sau',pl:'Nie udało się połączyć z serwerem Areny. Spróbuj później',nl:'Kan de Arena-server niet bereiken. Probeer het later opnieuw'}
 ,mn:{ko:'{n}분',en:'{n}m',ja:'{n}分','zh-TW':'{n}分鐘','zh-HK':'{n}分鐘',es:'{n} min',pt:'{n} min',de:'{n} Min.',fr:'{n} min',it:'{n} min',ru:'{n} мин',tr:'{n} dk',id:'{n} mnt',th:'{n} นาที',vi:'{n} phút',pl:'{n} min',nl:'{n} min'},
  hr:{ko:'{n}시간',en:'{n}h',ja:'{n}時間','zh-TW':'{n}小時','zh-HK':'{n}小時',es:'{n} h',pt:'{n} h',de:'{n} Std.',fr:'{n} h',it:'{n} h',ru:'{n} ч',tr:'{n} sa',id:'{n} jam',th:'{n} ชั่วโมง',vi:'{n} giờ',pl:'{n} godz.',nl:'{n} uur'},
  far:{ko:'너무 멀어요',en:'Too far',ja:'遠すぎます','zh-TW':'太遠了','zh-HK':'太遠了',es:'Muy lejos',pt:'Muito longe',de:'Zu weit',fr:'Trop loin',it:'Troppo lontano',ru:'Слишком далеко',tr:'Çok uzak',id:'Terlalu jauh',th:'ไกลเกินไป',vi:'Quá xa',pl:'Za daleko',nl:'Te ver'}
 };
 // 이름은 자동 번역을 거치지 않게(다른 언어 화면에서 '은빛방패'가 뜻으로 바뀌던 것) 글자 사이에 보이지 않는 연결 문자를 넣어요
 const RN=v=>LG()==='ko'?String(v||''):String(v||'').split('').join('\u2060');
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
 const TIERS=[{n:{ko:'브론즈',en:'Bronze',ja:'ブロンズ','zh-TW':'青銅','zh-HK':'青銅',es:'Bronce',pt:'Bronze',de:'Bronze',fr:'Bronze',it:'Bronzo',ru:'Бронза',tr:'Bronz',id:'Perunggu',th:'บรอนซ์',vi:'Đồng',pl:'Brąz',nl:'Brons'},s:0,c:'#c98a5a',i:'🥉'},{n:{ko:'실버',en:'Silver',ja:'シルバー','zh-TW':'白銀','zh-HK':'白銀',es:'Plata',pt:'Prata',de:'Silber',fr:'Argent',it:'Argento',ru:'Серебро',tr:'Gümüş',id:'Perak',th:'ซิลเวอร์',vi:'Bạc',pl:'Srebro',nl:'Zilver'},s:1100,c:'#c8d0dc',i:'🥈'},{n:{ko:'골드',en:'Gold',ja:'ゴールド','zh-TW':'黃金','zh-HK':'黃金',es:'Oro',pt:'Ouro',de:'Gold',fr:'Or',it:'Oro',ru:'Золото',tr:'Altın',id:'Emas',th:'โกลด์',vi:'Vàng',pl:'Złoto',nl:'Goud'},s:1250,c:'#ffd34a',i:'🥇'},
  {n:{ko:'플래티넘',en:'Platinum',ja:'プラチナ','zh-TW':'白金','zh-HK':'白金',es:'Platino',pt:'Platina',de:'Platin',fr:'Platine',it:'Platino',ru:'Платина',tr:'Platin',id:'Platinum',th:'แพลทินัม',vi:'Bạch kim',pl:'Platyna',nl:'Platina'},s:1450,c:'#7fe0d0',i:'💠'},{n:{ko:'마스터',en:'Master',ja:'マスター','zh-TW':'大師','zh-HK':'大師',es:'Maestro',pt:'Mestre',de:'Meister',fr:'Maître',it:'Maestro',ru:'Мастер',tr:'Usta',id:'Master',th:'มาสเตอร์',vi:'Cao thủ',pl:'Mistrz',nl:'Meester'},s:1700,c:'#c98bff',i:'👑'}];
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
 const CLSN={warrior:{ko:'전사',en:'Warrior',ja:'戦士','zh-TW':'戰士','zh-HK':'戰士',es:'Guerrero',pt:'Guerreiro',de:'Krieger',fr:'Guerrier',it:'Guerriero',ru:'Воин',tr:'Savaşçı',id:'Pendekar',th:'นักรบ',vi:'Chiến binh',pl:'Wojownik',nl:'Krijger'},rogue:{ko:'도적',en:'Rogue',ja:'盗賊','zh-TW':'盜賊','zh-HK':'盜賊',es:'Pícaro',pt:'Ladino',de:'Schurke',fr:'Voleur',it:'Ladro',ru:'Разбойник',tr:'Haydut',id:'Pencuri',th:'โจร',vi:'Đạo tặc',pl:'Łotrzyk',nl:'Schurk'},mage:{ko:'마법사',en:'Mage',ja:'魔法使い','zh-TW':'魔法師','zh-HK':'魔法師',es:'Mago',pt:'Mago',de:'Magier',fr:'Mage',it:'Mago',ru:'Маг',tr:'Büyücü',id:'Penyihir',th:'จอมเวท',vi:'Pháp sư',pl:'Mag',nl:'Magiër'}};
 const clsN=c=>(CLSN[c]&&(CLSN[c][LG()]||CLSN[c].en))||c;
 const who=o=>o.npc?`<i class="ar-who npc">${T('npc')}</i>`:`<i class="ar-who pc">${T('pc')}</i>`;
 function draw(){if(!isOpen('pAr142')||!P)return;H($('arH'),'🏟️ '+T('title'));const s=day(),left=triesLeft(),adl=Math.max(0,ADMAX-(s.ad|0));
  const me=ME||{score:1000,w:0,l:0};const ti=tierI(me.score),nx=TIERS[ti+1];
  let h=`<div class="ar-me"><canvas id="arMeC" width="56" height="56"></canvas><div class="tx"><small>${T('rep')}</small><b>${esc((DB.ar142&&DB.ar142.nick)||'')} ${tierB(me.score,1)}</b>
   <span>${CLSI[P.cls]} ${clsN(P.cls)} · Lv.${P.lv} · ${T('cp')} ${fmt(combatPower())}</span>
   <span>${T('score')} <em>${fmt(me.score)}</em>${nx?` <small class="nx">(${T('next',{t:nx.n[LG()]||nx.n.en,n:nx.s-me.score})})</small>`:''} · ${T('rank')} <em>${me.rank?me.rank:'-'}</em> · ${T('wl',{w:me.w|0,l:me.l|0})}</span></div>
   <div class="tries"><small>${T('tries')}</small><b>${left}</b><button id="arAd" ${adl?'':'disabled'}>${T('adT')}<br><small>${T('adLeft',{n:adl})}</small></button></div></div>
   <div class="ar-tabs"><button data-t="f" class="${TAB==='f'?'on':''}">${T('tabF')}</button><button data-t="r" class="${TAB==='r'?'on':''}">${T('tabR')}</button><button data-t="l" class="${TAB==='l'?'on':''}">${T('tabL')}${LOG&&LOG.some(x=>!x.win&&!x.rv)?'<b class="dot"></b>':''}</button><button data-t="d" class="${TAB==='d'?'on':''}">${DT('tab')}${D.rooms.length?'<b class="dot g"></b>':''}</button></div><div class="ar-body">`;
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
  else if(TAB==='d'){h+=dTab();}
  else{if(!LOG)h+='<div class="ar-wait">…</div>';else if(!LOG.length)h+=`<div class="ar-wait">${T('noLog')}</div>`;
   else h+='<div class="ar-log">'+LOG.map((x,i)=>{const m=Math.max(1,Math.round((Date.now()-x.t)/60000));const ago=m<60?T('mn',{n:m}):T('hr',{n:Math.round(m/60)});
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
  const ad=$('arAd');if(ad)ad.onclick=adTry;if(TAB==='d')dBind();}
 const err=e=>{if(e&&e.ban){pan.style.display='none';toast(T('ban'),'w');return;}toast(T('srvErr'),'w');};
 function getOpps(){API.find().then(r=>{OPPS=pick3((r&&r.list)||[]);draw();}).catch(e=>{OPPS=pick3([]);draw();err(e);});}
 function load(){if(TAB==='r'&&!RANK)API.rank().then(r=>{RANK=r.list||[];draw();}).catch(err);
  if(TAB==='l'&&!LOG)API.log().then(r=>{LOG=r.list||[];draw();}).catch(err);
  if(TAB==='f'&&!OPPS)getOpps();if(TAB==='d'){if(D.on)dSend({t:'list'});else dConnect(1);}}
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
   if(!/^[\p{L}\p{M}\p{N}]{2,10}$/u.test(v)){$('arNkE').textContent=T('nickBad');return;}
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
 function cast(a,b,id){if(F.live&&a===F.A)dSend({t:'act',k:'s',id});const s=SKBY[id],lv=(a.s.sk||{})[id]|0;a.cd[id]=F.t+s.cd*(1-Math.min(40,a.st.cdr||0)/100);a.d=dirTo2(a,b);
  a.st_='atk';a.f=0;a.ft=0;a.done=1;const m=s.m?val(s.m,lv):0,col=(SKT[s.cls]&&SKT[s.cls][s.b]&&SKT[s.cls][s.b].c)||'#fff';
  pops(a.x,a.y-80,s.n,'#e8f2ff',.9,2);
  const later=(t,f)=>F.later.push({t:F.t+t,f});
  asHero(a,s,fc=>{sfx({k:'cast',x:hero.x,y:hero.y,r:22,c:fc,l:.4});if(typeof castAnim18==='function')castAnim18(s,.2);});
  if(s.t==='heal'){const v=val(s.v,lv)*PV.heal;a.hp=Math.min(a.max,a.hp+a.max*v/100);pops(a.x,a.y-56,'+'+Math.round(a.max*v/100),'#7fe08a');if(GFX)asHero(a,s,()=>{const c=CUR.c||'#7CFC00';sfx({k:'wave',x:hero.x,y:hero.y-4,r:30,c,l:.6});rise(hero.x,hero.y,CUR.c||'#9CFF6A',22);heal14(c);});else fxs({k:'ring',x:a.x,y:a.y,r:40,c:'#7fe08a',l:.5});return;}
  if(s.t==='buff'){a.buff[s.st]={v:val(s.v,lv),u:F.t+(s.dur||8)};if(GFX)asHero(a,s,fc=>{sfx({k:'wave',x:hero.x,y:hero.y-4,r:34,c:fc,l:.6});rise(hero.x,hero.y,fc,18);aura14(fc,s);});else fxs({k:'ring',x:a.x,y:a.y,r:34,c:col,l:.5});return;}
  if(s.t==='dash'||s.t==='shadow'){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,x0=a.x,y0=a.y;if(s.t==='shadow')asHero(a,s,()=>sfx({k:'puff',x:hero.x,y:hero.y-20,c:'#444',l:.4}));if(s.t==='shadow'){a.x=b.x+dx/l*26;a.y=b.y+dy/l*12;a.d=dirTo2(a,b);}else{const go=Math.max(0,l-26);a.x+=dx/l*go;a.y+=dy/l*go;}clampA(a);
   if(GFX){asHero(a,s,fc=>{if(s.t==='dash'){for(let i=0;i<8;i++)burst(x0+(hero.x-x0)*i/8,y0+(hero.y-y0)*i/8-4,'#d8c8a8',2,30,3,20);sfx({k:'trail',x:x0,y:y0-20,x2:hero.x,y2:hero.y-20,c:fc,l:.35});dash14(x0,y0,fc,s);}
     else{const [p,q]=DV[hero.d];sfx({k:'puff',x:hero.x,y:hero.y-20,c:fc,l:.4});fxImg(b.x,b.y-20,56,4,.42);slash14(p,q,42,fc,1);slash14(p,q,42,fc,2);sfx({k:'flash',x:b.x,y:b.y-22,r:30,c:fc,l:.2});}});}
   else fxs({k:'trail',x:a.x,y:a.y,c:col,l:.35});later(.12,()=>{dmg(a,b,m,s,col);if(s.t==='dash')asHero(a,s,fc=>burst(b.x,b.y-24,fc,8,100,3));});return;}
  if(s.t==='chain'&&GFX){const n=Math.max(1,Math.min(3,s.hits||1));for(let i=0;i<n;i++)later(.18+i*.1,()=>{asHero(a,s,fc=>{const c=CUR.c||'#b49cff';sfx({k:'bolt',x:hero.x,y:hero.y-30,x2:b.x,y2:b.y-24,c,l:.35});sfx({k:'flash',x:b.x,y:b.y-24,r:22,c:CUR.c||'#e8d8ff',l:.18});burst(b.x,b.y-24,CUR.c||'#e8d8ff',10,120,2.5);fxImg(b.x,b.y-22,30,2,.3);});if(i===0)dmg(a,b,m,s,col);});return;}
  if(s.t==='proj'||s.t==='chain'){const n=s.n_||1;if(GFX)asHero(a,s,fc=>{const [p,q]=DV[hero.d];if(typeof muzzle14==='function')muzzle14(p,q,s,fc);});for(let i=0;i<n;i++)later(.18+i*.08,()=>shoot(a,b,m,s,col));return;}
  if(s.t==='rain'){const tx=b.x,ty=b.y,rad=s.rad||46;if(GFX)asHero(a,s,fc=>{sfx({k:'mark',x:tx,y:ty,r:rad,c:fc,l:.6,ic:s.ic,fall:s.fall});if(typeof rain18==='function')rain18(s,tx,ty);if(s.fall==='meteor')sfx({k:'meteor',x:tx,y:ty,c:fc,l:.45,sz:rad>70?14:9});});else fxs({k:'mark',x:tx,y:ty,r:s.rad||46,c:col,l:.55});
   later(.55,()=>{if(GFX)asHero(a,s,fc=>boom(tx,ty,rad,fc,s.fall));else fxs({k:'ring',x:tx,y:ty,r:s.rad||46,c:col,l:.45});if(Math.hypot(b.x-tx,b.y-ty)<(s.rad||46)+10)dmg(a,b,m,s,col);});return;}
  const hits=s.t==='multi'?s.hits:1;for(let i=0;i<hits;i++)later(.2+i*.14,()=>{const d=Math.hypot(b.x-a.x,b.y-a.y),r=s.t==='whirl'?(s.rad||58):s.t==='line'?(s.len||130):(s.rng||42)+14;
   if(GFX)asHero(a,s,fc=>{const [p,q]=DV[hero.d];
     if(s.t==='whirl'){sfx({k:'spin',x:hero.x,y:hero.y-18,r:r*.85,c:fc,l:.45});sfx({k:'wave',x:hero.x,y:hero.y-4,r,c:fc,l:.5});ringBurst(hero.x,hero.y-10,r,fc,16);}
     else if(s.t==='line'){const n=Math.max(3,Math.ceil(r/26)),idx=fxIdx(s);for(let j=1;j<=n;j++){const x=hero.x+p*j*26,y=hero.y+q*j*26;fxImg(x,y-14,34,idx,.32);burst(x,y-10,fc,4,70,3);}sfx({k:'trail',x:hero.x,y:hero.y-20,x2:hero.x+p*r,y2:hero.y+q*r-20,c:fc,l:.3});}
     else{slash14(p,q,r,fc,i);hitImg14(p,q,r,s,fc,i===hits-1?1:.6);}});
   else fxs({k:s.t==='whirl'?'ring':s.t==='line'?'line':'slash',x:a.x,y:a.y,d:a.d,r,c:col,l:.3,tx:b.x,ty:b.y});if(d<r+8)dmg(a,b,m,s,col);});}
 function shoot(a,b,m,s,col){const dx=b.x-a.x,dy=(b.y-20)-(a.y-26),l=Math.hypot(dx,dy)||1,v=320;const sh={x:a.x,y:a.y-26,vx:dx/l*v,vy:dy/l*v,l:1,own:a,tg:b,m,s,c:col||'#ffd34a',sz:s?5:3};
  if(s&&GFX&&s.kind){asHero(a,s,()=>{sh.g={x:sh.x,y:sh.y,vx:sh.vx,vy:sh.vy,l:9,mine:1,kind:s.kind,dmg:0,big:1,c:CUR.c,z:CUR.k,p:CUR.p,sk:CUR.sk};});if(sh.g)GSH.push(sh.g);}
  F.shots.push(sh);}
 function dmg(a,b,mult,s,col){if(b.hp<=0||F.end)return;if(F.live&&a===F.B)return;const bs=b.st;
  if(Math.random()*100<(bs.dodge||0)){pops(b.x,b.y-50,T('dodge'),'#9fd0ff');if(F.live)dSend({t:'hit',dg:1});return;}
  const atk=a.st.atk*(1+((a.buff.atk&&a.buff.atk.u>F.t)?a.buff.atk.v/100:0)),def=bs.def*(1+((b.buff.def&&b.buff.def.u>F.t)?b.buff.def.v/100:0));
  let d=Math.max(1,atk*mult*rr(.85,1.15)*100/(100+def*2.5)*(1-(bs.dr||0)/100)*PV.dmg);const cr=Math.random()*100<((a.st.crit||0)+((a.buff.crit&&a.buff.crit.u>F.t)?a.buff.crit.v:0));if(cr)d*=1.8;d=Math.round(d);
  b.hp=Math.max(0,b.hp-d);b.hit=.18;const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1;b.kx=dx/l;b.ky=dy/l;b.kb=cr?140:90;
  if(a.st.ls)a.hp=Math.min(a.max,a.hp+d*a.st.ls/100*PV.ls);
  if(s&&s.frz)b.stun=Math.max(b.stun,Math.min(PV.stunMax,s.frz*PV.stun));if(s&&s.slow)b.slow=Math.max(b.slow,s.slow*PV.stun);
  if(F.live){F.hitT=performance.now();(F.pend=F.pend||[]).push({t:F.hitT,d});dSend({t:'hit',d,cr:cr?1:0,z:s&&s.frz?Math.round(Math.min(PV.stunMax,s.frz*PV.stun)*100)/100:0,sl:s&&s.slow?Math.round(s.slow*PV.stun*100)/100:0});}
  pops(b.x,b.y-48,cr?d+'!':d,cr?'#ffd34a':(b.me?'#ff6b6b':'#fff'),cr?1.1:.8,cr);fxs({k:'hit',x:b.x,y:b.y-24,c:col||'#fff',l:.18});
  if(cr)F.shake=4;}
 function basic(a,b){if(a.st_!=='idle'&&a.st_!=='walk')return;if(a.atkCd>F.t)return;a.d=dirTo2(a,b);a.st_='atk';a.f=0;a.ft=0;a.done=0;a.atkCd=F.t+.12;if(F.live&&a===F.A)dSend({t:'act',k:'a'});}
 function basicHit(a,b){if(a.rk){shoot(a,b,1,null,a.rk==='magic'?'#b48cff':'#f3e2b0');return;}
  const d=Math.hypot(b.x-a.x,b.y-a.y);fxs({k:'slash',x:a.x,y:a.y,d:a.d,r:40,c:'#fff',l:.18});if(d<a.rng+12)dmg(a,b,1,null);}
 function potion(a){if(a.pot<=0||a.potCd>F.t||a.hp>=a.max)return false;a.pot--;a.potCd=F.t+5;const h=a.max*PV.potHeal;a.hp=Math.min(a.max,a.hp+h);pops(a.x,a.y-58,'+'+Math.round(h),'#7fe08a');fxs({k:'ring',x:a.x,y:a.y,r:28,c:'#ff6b8a',l:.4});if(F.live&&a===F.A)dSend({t:'act',k:'p'});return true;}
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
  if((a.cd[id]||0)>F.t)return;if(!canCast(a,F.B,id)&&!['buff','heal'].includes(s.t)){pops(a.x,a.y-80,T('far'),'#ffb3a0',.7);return;}cast(a,F.B,id);}
 $('arAtk').onclick=pAtk;$('arPot').onclick=()=>{if(F&&!F.end&&F.t>=0)potion(F.A);};
 $('arAuto').onclick=()=>{if(!F)return;F.A.auto=!F.A.auto;$('arAuto').classList.toggle('on',F.A.auto);};
 $('arQuit').onclick=()=>{if(!F||F.end)return;const d=document.createElement('div');d.className='ar-nick';H(d,`<div class="box"><p>${T('quitQ')}</p><div class="r2"><button id="arQn">${T('no')}</button><button id="arQy" class="red">${T('yes')}</button></div></div>`);ov.appendChild(d);
  $('arQn').onclick=()=>d.remove();$('arQy').onclick=()=>{d.remove();if(F&&!F.end){F.A.hp=0;finish(false);}};};
 function drawSk(){const a=F.A;H($('arSks'),(a.s.qs||[]).slice(0,6).map((id,i)=>{const s=SKBY[id];return `<button data-k="${i}">${typeof skIcon==='function'?skIcon(s):s.n}<i></i><b>${i+1}</b></button>`;}).join(''));
  $('arSks').querySelectorAll('button').forEach(b=>b.onclick=()=>pSk(+b.dataset.k));}
 // 효과
 const pops=(x,y,t,c,l=.8,big)=>F&&F.fx.push({k:'txt',x,y,t:String(t),c,l,l0:l,big});
 const fxs=o=>{if(F){o.l0=o.l;F.fx.push(o);}};
 // ---- 원래 스킬 그림(사냥할 때와 같은 이펙트) 빌려 쓰기 (사용자 2026-12-09: 투기장 스킬이 원래 임팩트로 안 나옴) ----
 // 게임의 이펙트 함수들은 hero 자리 기준이라, 잠깐 hero를 싸우는 사람 자리로 옮겨서 부르고 되돌려요.
 // 그려진 이펙트(SFX·PART·스킬 투사체)는 결투가 열린 동안만 쓰고, 끝나면 비워요. 사냥터 숫자·저장은 안 건드려요.
 const GFX=typeof sfx==='function'&&typeof drawSfx==='function'&&typeof SFX!=='undefined'&&typeof PART!=='undefined'&&typeof hero!=='undefined';
 let GSH=[];
 const fcOf=s=>(s&&(s.fxc||(SKT[s.cls]&&SKT[s.cls][s.b]&&SKT[s.cls][s.b].c)))||'#fff';
 function asHero(a,s,fn){if(!GFX||!F)return;const o={x:hero.x,y:hero.y,d:hero.d},oc=CUR;hero.x=a.x;hero.y=a.y;hero.d=a.d;
  CUR=s?Object.assign(꾸미기(s),{sk:s}):DEFX;const L0=LATER.length,sh0=typeof shake!=='undefined'?shake:0;
  try{fn(CUR.c||fcOf(s));}catch(e){}
  const add=LATER.splice(L0);for(const l of add){const cx=l.cx||CUR;F.later.push({t:F.t+l.t,g:1,f:()=>asHero(a,null,()=>{const o2=CUR;CUR=cx;try{l.f();}catch(e){}CUR=o2;})});}
  try{if(shake>sh0){F.shake=Math.max(F.shake,Math.min(6,shake));shake=sh0;}}catch(e){}
  hero.x=o.x;hero.y=o.y;hero.d=o.d;CUR=oc;}
 function gfxStart(){if(!GFX)return;SFX.length=0;PART.length=0;GSH=[];}
 function gfxEnd(){if(!GFX)return;SFX.length=0;PART.length=0;GSH=[];}
 function gfxTick(dt){if(!GFX)return;for(let i=SFX.length-1;i>=0;i--){SFX[i].l-=dt;if(SFX[i].l<=0)SFX.splice(i,1);}
  for(let i=PART.length-1;i>=0;i--){const q=PART[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt;q.vx*=.93;q.l-=dt;if(q.l<=0)PART.splice(i,1);}}
 // 게임과 같은 그림(이펙트 그림판 fx2~4, 폭발 fx.jpg, 날아가는 그림)을 결투 화면에 바로 그려요
 function gfxDraw(g){if(!GFX||(!SFX.length&&!PART.length&&!GSH.length))return;
  try{g.save();g.lineCap='round';
  for(const f of SFX){const k=Math.max(0,f.l/f.l0),x=f.x,y=f.y,tt=1-k;g.save();g.globalAlpha=Math.min(1,k*1.6);g.strokeStyle=f.c||'#fff';g.fillStyle=f.c||'#fff';
   if(f.k==='anim'){const [IM,rw]=fxSheet(f.row);if(IM.complete&&IM.naturalWidth){const fr=Math.min(5,Math.floor(tt*6)),R=f.r;g.globalCompositeOperation='lighter';g.globalAlpha=k<.12?k/.12:1;g.drawImage(IM,fr*128,rw*128,128,128,x-R,y-R*1.3,R*2,R*2);}}
   else if(f.k==='img'){if(FXIMG.complete&&FXIMG.naturalWidth){const e=1-Math.pow(1-Math.min(1,tt/.55),3),R2=f.r*(.3+.9*e);g.globalCompositeOperation='lighter';g.globalAlpha=k>.35?1:k/.35;g.translate(x,y);g.rotate((f.rot||0)*tt);g.drawImage(FXIMG,f.i*128,0,128,128,-R2,-R2,R2*2,R2*2);}}
   else if(f.k==='flash'){const R=f.r*(1.4-k*.4),gr=g.createRadialGradient(x,y,0,x,y,R);gr.addColorStop(0,'#fff');gr.addColorStop(.4,f.c||'#fff');gr.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='lighter';g.globalAlpha=k;g.fillStyle=gr;g.beginPath();g.arc(x,y,R,0,7);g.fill();}
   else if(f.k==='ring'||f.k==='mark'||f.k==='cast'){const R=(f.r||24)*(f.k==='mark'?1:(1.1-k*.5));g.lineWidth=3;g.beginPath();g.ellipse(x,y,R,R*.55,0,0,7);g.stroke();}
   else if(f.k==='wave'||f.k==='spin'){const R=(f.r||30)*(1.15-k*.85);g.globalCompositeOperation='lighter';g.lineWidth=6*k+1;g.beginPath();g.ellipse(x,y,R,R*.5,0,0,7);g.stroke();}
   else if(f.k==='bolt'||f.k==='trail'){g.globalCompositeOperation='lighter';g.lineWidth=f.k==='bolt'?3:8*k+2;g.beginPath();g.moveTo(x,y);if(f.k==='bolt'){for(let q=1;q<6;q++)g.lineTo(x+(f.x2-x)*q/6+rr(-8,8),y+(f.y2-y)*q/6+rr(-8,8));}g.lineTo(f.x2,f.y2);g.stroke();}
   else if(f.k==='slash'){g.globalCompositeOperation='lighter';g.lineWidth=5*k+1;g.beginPath();g.arc(x,y,f.r||30,(f.a||0)-1.1+tt,(f.a||0)+.5+tt);g.stroke();}
   else if(f.k==='puff'){g.globalAlpha=k*.6;g.beginPath();g.arc(x,y,16+tt*14,0,7);g.fill();}
   g.restore();}
  g.globalCompositeOperation='lighter';for(const q of PART){g.globalAlpha=Math.max(0,Math.min(1,q.l/q.l0*1.5));g.fillStyle=q.c;const z=q.sz||2;g.fillRect(q.x-z/2,q.y-z/2,z,z);}
  g.globalAlpha=1;
  for(const sh of GSH){const f=sh.sk&&typeof FLY18!=='undefined'&&FLY18[sh.sk.id];let ok=0;
   if(f){const [IM,rw]=fxSheet(f[0]);if(IM.complete&&IM.naturalWidth){const R=f[4]*(sh.z||1),fr=f[1]+Math.floor(performance.now()/90)%f[2];g.save();g.translate(sh.x,sh.y);g.rotate(Math.atan2(sh.vy,sh.vx)-f[3]);g.drawImage(IM,fr*128,rw*128,128,128,-R,-R,R*2,R*2);g.restore();ok=1;}}
   if(!ok){const c=sh.c||'#ffd34a',gr=g.createRadialGradient(sh.x,sh.y,0,sh.x,sh.y,14);gr.addColorStop(0,'#fff');gr.addColorStop(.35,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(sh.x,sh.y,14,0,7);g.fill();}}
  g.restore();}catch(e){}}
 // 시작
 async function startFight(o){if(busy||!P)return;if(triesLeft()<1){toast(T('noTry'),'w');return;}busy=1;
  const s=day();s.used=(s.used|0)+1;try{saveDB();}catch(e){}
  try{if(typeof setHunt==='function')setHunt(false);}catch(e){}
  const mine=snap();
  F={t:-1.6,A:mkF(mine,DB.ar142.nick,CX-120,3,1),B:mkF(o.snap,o.nick,CX+120,1,0),o,shots:[],fx:[],later:[],end:0,shake:0,last:performance.now()};
  await setupF();busy=0;}
 async function setupF(){const o=F.o;
  const [ra,rb]=await Promise.all([buildSheet(P.look,P.eq),buildSheet(o.snap.look,o.snap.eq)]).catch(()=>[null,null]);
  if(ra){F.A.sheet=ra.sheet;F.A.meta=ra.meta;}if(rb){F.B.sheet=rb.sheet;F.B.meta=rb.meta;}
  portraitC($('arPm'),F.A);portraitC($('arPf'),F.B);
  $('arNm').textContent=RN(F.A.nick);$('arNf').textContent=RN(o.nick);$('arAuto').classList.toggle('on',F.A.auto);
  gfxStart();drawSk();$('arEnd').style.display='none';H($('arEnd'),'');pan.style.display='none';ov.style.display='block';fit();$('arChat').style.display='none';$('arQB').style.display='none';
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
   if(F.live)liveTick(dt);else if(B.stun<=0)think(B,A,dt);
   if(TIME-F.t<=0){if(!F.live)finish(A.hp/A.max>B.hp/B.max,1);
    else if(D.role==='h'){const w=A.hp/A.max>B.hp/B.max;dSend({t:'end',w:w?1:0});finish(w,1,'end');}
    else if(TIME-F.t<=-2.5)finish(A.hp/A.max>B.hp/B.max,1,'end');}}
  for(const e of [A,B])anim2(e,dt,e===A?B:A);
  for(const l of F.later.slice())if(F.t>=l.t){F.later.splice(F.later.indexOf(l),1);if(!F.end||l.g)l.f();}
  for(const s of F.shots){s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;const b=s.tg;if(s.l>0&&Math.hypot(b.x-s.x,(b.y-24)-s.y)<20){s.l=0;dmg(s.own,b,s.m,s.s,s.c);}}
  F.shots=F.shots.filter(s=>s.l>0);GSH=F.shots.filter(s=>s.g).map(s=>s.g);
  for(const f of F.fx){f.l-=dt;if(f.k==='txt')f.y-=26*dt;}F.fx=F.fx.filter(f=>f.l>0);gfxTick(dt);
  if(F.shake>0)F.shake=Math.max(0,F.shake-dt*20);
  if(!F.end&&F.t>=0){if(A.hp<=0)finish(false);else if(B.hp<=0&&!F.live)finish(true);}}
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
  for(const s of F.shots){if(s.g){s.g.x=s.x;s.g.y=s.y;s.g.vx=s.vx;s.g.vy=s.vy;continue;}g.fillStyle=s.c;g.shadowColor=s.c;g.shadowBlur=8;g.beginPath();g.arc(s.x,s.y,s.sz,0,7);g.fill();g.shadowBlur=0;}
  gfxDraw(g);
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
  g.font='bold 10px Galmuri11, sans-serif';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#000';g.strokeText(RN(e.nick),e.x,e.y+12);g.fillStyle=e.me?'#bfe0ff':'#ffc9c0';g.fillText(RN(e.nick),e.x,e.y+12);sayDraw(g,e);}
 function hudU(){const A=F.A,B=F.B;$('arHm').style.width=(100*A.hp/A.max)+'%';$('arHf').style.width=(100*B.hp/B.max)+'%';
  $('arHmT').textContent=fmt(Math.ceil(A.hp))+' / '+fmt(Math.round(A.max));$('arHfT').textContent=fmt(Math.ceil(B.hp))+' / '+fmt(Math.round(B.max));
  $('arTm').textContent=Math.max(0,Math.ceil(TIME-Math.max(0,F.t)));$('arTm').classList.toggle('low',TIME-F.t<10);
  $('arPotN').textContent=A.pot;$('arPot').disabled=A.pot<=0;
  $('arSks').querySelectorAll('button').forEach(b=>{const id=A.s.qs[+b.dataset.k],s=SKBY[id],left=(A.cd[id]||0)-F.t,tot=s.cd*(1-Math.min(40,A.st.cdr||0)/100);
   b.querySelector('i').style.height=left>0?(100*left/tot)+'%':'0';b.classList.toggle('far',!canCast(A,B,id)&&!['buff','heal'].includes(s.t));});}
 async function finish(win,timeup,why){if(!F||F.end)return;F.end=1;F.endT=2;F.win=win;const o=F.o,dur=Math.max(0,F.t);
  if(timeup)msg(T('timeup'),2.2);
  if(F.live){if(!win&&!timeup&&!why)dSend({t:'dead'});liveEnd(win,why);return;}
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
 function closeFight(){gfxEnd();F=null;ov.style.display='none';joy.id=null;joy.x=joy.y=0;OPPS=null;RANK=null;LOG=null;pan.style.display='flex';draw();load();}
 // 게임 돌리는 고리: 결투장 켜져 있으면 세계는 멈추고 결투장만 돌려요
 {const _lp=loop;let lt=0;loop=function(t){if(F){const dt=Math.min(.05,(t-(lt||t))/1000);lt=t;try{step(dt);render();hudU();}catch(e){console.error(e);}requestAnimationFrame(loop);return;}lt=0;_lp(t);};}
 // ---- 실시간 결투 글 (17개 언어) ----
 const DL={
 ko:{tab:'⚔ 실시간',info:'지금 접속한 기사와 바로 1:1 결투해요. 점수·도전 횟수·다이아와 상관없는 친선 결투예요.',make:'⚔ 방 만들기',rooms:'열린 결투방',none:'지금 열린 방이 없어요. 방을 만들면 접속한 기사들에게 알림이 가요.',join:'참가',conn:'결투 서버에 연결하는 중…',off:'결투 서버에 연결하지 못했어요. 잠시 뒤 다시 해 주세요',busy:'지금은 결투 서버가 붐벼요. 잠시 뒤 다시 해 주세요',ban:'{n}님이 결투 상대를 찾아요',banS:'Lv.{l} {c} · 실시간 1:1 결투',mute:'오늘은 그만 보기',full:'이미 다른 기사가 참가했어요',fullB:'한발 늦었어요! 방을 직접 만들거나 다른 방을 찾아보세요.',find:'다른 방 찾기',roomT:'{n}님의 결투방',friendly:'친선 결투 · 점수·다이아 변화 없음',waitO:'상대를 기다리는 중…',waitN:'접속한 기사들에게 알림을 보냈어요',close:'방 닫기',ready:'준비',unready:'준비 취소',rdy:'준비 완료',notRdy:'준비 중',leave:'나가기',me:'나',inM:'{n}님이 들어왔어요',outM:'{n}님이 나갔어요',quick:'정해진 말 · 누르면 바로 보내요',gone:'상대가 나가서 결투가 끝났어요',lost:'연결이 끊겼어요',exp:'아무도 들어오지 않아 방을 닫았어요',again:'방으로 돌아가기',host:'방장',waitS:'{s}초 뒤에 다시 방을 만들 수 있어요',bothR:'둘 다 준비하면 바로 시작해요',
  p:['안녕하세요!','한 판 해요!','잘 부탁해요!','준비됐어요','잠깐만요','덤벼라!','좋은 승부였어요','한 판 더!','고마워요!','다음에 또 봐요']},
 en:{tab:'⚔ Live',info:'Duel a knight who is online right now, 1 on 1. Friendly match: no effect on score, challenges or diamonds.',make:'⚔ Create room',rooms:'Open duel rooms',none:'No open rooms right now. Create one and online knights will be notified.',join:'Join',conn:'Connecting to the duel server…',off:'Could not connect to the duel server. Please try again later',busy:'The duel server is busy right now. Please try again later',ban:'{n} is looking for a duel',banS:'Lv.{l} {c} · Live 1v1 duel',mute:'Hide for today',full:'Another knight already joined',fullB:'Just missed it! Create your own room or find another one.',find:'Find another room',roomT:'{n}\'s duel room',friendly:'Friendly duel · No score or diamond change',waitO:'Waiting for an opponent…',waitN:'Online knights have been notified',close:'Close room',ready:'Ready',unready:'Cancel ready',rdy:'Ready',notRdy:'Not ready',leave:'Leave',me:'Me',inM:'{n} joined',outM:'{n} left',quick:'Quick chat · Tap to send',gone:'Your opponent left. The duel is over',lost:'Connection lost',exp:'No one joined, so the room was closed',again:'Back to room',host:'Host',waitS:'You can create a room again in {s}s',bothR:'Starts as soon as both are ready',
  p:['Hello!','Let\'s duel!','Good luck!','I\'m ready','Wait a sec','Bring it on!','Good game!','One more!','Thanks!','See you!']},
 ja:{tab:'⚔ リアルタイム',info:'今オンラインの騎士とすぐに1対1で決闘します。スコア・挑戦回数・ダイヤに影響しない親善試合です。',make:'⚔ 部屋を作る',rooms:'開いている決闘部屋',none:'今開いている部屋はありません。部屋を作るとオンラインの騎士に通知が届きます。',join:'参加',conn:'決闘サーバーに接続中…',off:'決闘サーバーに接続できませんでした。しばらくしてからもう一度お試しください',busy:'決闘サーバーが混み合っています。しばらくしてからもう一度お試しください',ban:'{n}さんが決闘相手を探しています',banS:'Lv.{l} {c} · リアルタイム1対1決闘',mute:'今日は表示しない',full:'すでに別の騎士が参加しました',fullB:'一足遅かった！自分で部屋を作るか、別の部屋を探してください。',find:'別の部屋を探す',roomT:'{n}さんの決闘部屋',friendly:'親善試合 · スコア・ダイヤの変化なし',waitO:'相手を待っています…',waitN:'オンラインの騎士に通知しました',close:'部屋を閉じる',ready:'準備',unready:'準備取消',rdy:'準備完了',notRdy:'準備中',leave:'退出',me:'自分',inM:'{n}さんが入室しました',outM:'{n}さんが退出しました',quick:'定型文 · タップで送信',gone:'相手が退出したため決闘は終了しました',lost:'接続が切れました',exp:'誰も入らなかったので部屋を閉じました',again:'部屋に戻る',host:'ホスト',waitS:'{s}秒後にまた部屋を作れます',bothR:'二人とも準備するとすぐ始まります',
  p:['こんにちは！','一戦やろう！','よろしく！','準備OK','ちょっと待って','かかってこい！','いい勝負だった！','もう一戦！','ありがとう！','またね！']},
 'zh-TW':{tab:'⚔ 即時',info:'和現在在線的騎士立刻 1 對 1 決鬥。這是友誼賽，不影響分數、挑戰次數和鑽石。',make:'⚔ 建立房間',rooms:'開放中的決鬥房',none:'現在沒有開放的房間。建立房間後，在線騎士會收到通知。',join:'參加',conn:'正在連線決鬥伺服器…',off:'無法連線決鬥伺服器，請稍後再試',busy:'決鬥伺服器現在很忙，請稍後再試',ban:'{n} 正在尋找決鬥對手',banS:'Lv.{l} {c} · 即時 1 對 1 決鬥',mute:'今天不再顯示',full:'已經有其他騎士參加了',fullB:'慢了一步！自己建立房間或找其他房間吧。',find:'找其他房間',roomT:'{n} 的決鬥房',friendly:'友誼賽 · 分數和鑽石不變',waitO:'等待對手中…',waitN:'已通知在線的騎士',close:'關閉房間',ready:'準備',unready:'取消準備',rdy:'已準備',notRdy:'準備中',leave:'離開',me:'我',inM:'{n} 進入了房間',outM:'{n} 離開了',quick:'快捷訊息 · 點一下就送出',gone:'對手離開了，決鬥結束',lost:'連線中斷',exp:'沒有人加入，房間已關閉',again:'回到房間',host:'房主',waitS:'{s} 秒後可以再建立房間',bothR:'雙方都準備好就立刻開始',
  p:['你好！','來一場吧！','請多指教！','我準備好了','等我一下','放馬過來！','打得好！','再來一場！','謝謝！','下次見！']},
 'zh-HK':{tab:'⚔ 即時',info:'同而家在線嘅騎士即刻 1 對 1 決鬥。呢個係友誼賽，唔影響分數、挑戰次數同鑽石。',make:'⚔ 開房',rooms:'開放緊嘅決鬥房',none:'而家冇開放嘅房。開房之後，在線騎士會收到通知。',join:'參加',conn:'連線緊決鬥伺服器…',off:'連唔到決鬥伺服器，請遲啲再試',busy:'決鬥伺服器而家好忙，請遲啲再試',ban:'{n} 搵緊決鬥對手',banS:'Lv.{l} {c} · 即時 1 對 1 決鬥',mute:'今日唔再顯示',full:'已經有其他騎士參加咗',fullB:'遲咗一步！自己開房或者搵第二間房啦。',find:'搵第二間房',roomT:'{n} 嘅決鬥房',friendly:'友誼賽 · 分數同鑽石唔變',waitO:'等緊對手…',waitN:'已經通知咗在線騎士',close:'關房',ready:'準備',unready:'取消準備',rdy:'準備好',notRdy:'準備緊',leave:'離開',me:'我',inM:'{n} 入咗房',outM:'{n} 走咗',quick:'快捷訊息 · 㩒一下就送出',gone:'對手走咗，決鬥完咗',lost:'斷咗線',exp:'冇人加入，房已經關咗',again:'返去房間',host:'房主',waitS:'{s} 秒後可以再開房',bothR:'兩邊都準備好就即刻開始',
  p:['你好！','嚟一場！','多多指教！','我準備好','等等我','放馬過嚟！','打得好！','再嚟一場！','多謝！','下次見！']},
 es:{tab:'⚔ En vivo',info:'Lucha 1 contra 1 con un caballero conectado ahora mismo. Es amistoso: no cambia puntos, desafíos ni diamantes.',make:'⚔ Crear sala',rooms:'Salas de duelo abiertas',none:'No hay salas abiertas. Crea una y se avisará a los caballeros conectados.',join:'Unirse',conn:'Conectando al servidor de duelos…',off:'No se pudo conectar al servidor de duelos. Inténtalo más tarde',busy:'El servidor de duelos está ocupado. Inténtalo más tarde',ban:'{n} busca rival para un duelo',banS:'Nv.{l} {c} · Duelo 1 vs 1 en vivo',mute:'No mostrar hoy',full:'Otro caballero ya se unió',fullB:'¡Por poco! Crea tu propia sala o busca otra.',find:'Buscar otra sala',roomT:'Sala de duelo de {n}',friendly:'Duelo amistoso · Sin cambios de puntos ni diamantes',waitO:'Esperando rival…',waitN:'Se avisó a los caballeros conectados',close:'Cerrar sala',ready:'Listo',unready:'Cancelar',rdy:'Listo',notRdy:'Preparando',leave:'Salir',me:'Yo',inM:'{n} entró',outM:'{n} salió',quick:'Frases rápidas · Toca para enviar',gone:'Tu rival se fue. El duelo terminó',lost:'Se perdió la conexión',exp:'Nadie entró, así que la sala se cerró',again:'Volver a la sala',host:'Anfitrión',waitS:'Podrás crear otra sala en {s} s',bothR:'Empieza en cuanto los dos estén listos',
  p:['¡Hola!','¡A luchar!','¡Suerte!','Estoy listo','Un momento','¡Ven aquí!','¡Buena pelea!','¡Otra!','¡Gracias!','¡Hasta luego!']},
 pt:{tab:'⚔ Ao vivo',info:'Duele 1 contra 1 com um cavaleiro online agora. É amistoso: não muda pontos, desafios nem diamantes.',make:'⚔ Criar sala',rooms:'Salas de duelo abertas',none:'Nenhuma sala aberta agora. Crie uma e os cavaleiros online serão avisados.',join:'Entrar',conn:'Conectando ao servidor de duelos…',off:'Não foi possível conectar ao servidor de duelos. Tente mais tarde',busy:'O servidor de duelos está cheio. Tente mais tarde',ban:'{n} procura um oponente para duelar',banS:'Nv.{l} {c} · Duelo 1x1 ao vivo',mute:'Não mostrar hoje',full:'Outro cavaleiro já entrou',fullB:'Quase! Crie sua própria sala ou procure outra.',find:'Procurar outra sala',roomT:'Sala de duelo de {n}',friendly:'Duelo amistoso · Sem mudança de pontos ou diamantes',waitO:'Esperando oponente…',waitN:'Os cavaleiros online foram avisados',close:'Fechar sala',ready:'Pronto',unready:'Cancelar',rdy:'Pronto',notRdy:'Preparando',leave:'Sair',me:'Eu',inM:'{n} entrou',outM:'{n} saiu',quick:'Frases rápidas · Toque para enviar',gone:'Seu oponente saiu. O duelo acabou',lost:'Conexão perdida',exp:'Ninguém entrou, então a sala foi fechada',again:'Voltar à sala',host:'Anfitrião',waitS:'Você pode criar outra sala em {s} s',bothR:'Começa assim que os dois estiverem prontos',
  p:['Olá!','Vamos duelar!','Boa sorte!','Estou pronto','Só um momento','Pode vir!','Boa luta!','Mais uma!','Obrigado!','Até mais!']},
 de:{tab:'⚔ Live',info:'Duelliere dich sofort 1 gegen 1 mit einem Ritter, der gerade online ist. Freundschaftsduell: keine Auswirkung auf Punkte, Herausforderungen oder Diamanten.',make:'⚔ Raum erstellen',rooms:'Offene Duellräume',none:'Gerade ist kein Raum offen. Erstelle einen, dann werden Ritter online benachrichtigt.',join:'Beitreten',conn:'Verbinde mit dem Duellserver…',off:'Keine Verbindung zum Duellserver. Bitte später erneut versuchen',busy:'Der Duellserver ist gerade ausgelastet. Bitte später erneut versuchen',ban:'{n} sucht einen Duellgegner',banS:'Lv.{l} {c} · Live-Duell 1 gegen 1',mute:'Heute nicht mehr zeigen',full:'Ein anderer Ritter ist schon beigetreten',fullB:'Knapp verpasst! Erstelle selbst einen Raum oder suche einen anderen.',find:'Anderen Raum suchen',roomT:'Duellraum von {n}',friendly:'Freundschaftsduell · Punkte und Diamanten bleiben gleich',waitO:'Warte auf einen Gegner…',waitN:'Ritter online wurden benachrichtigt',close:'Raum schließen',ready:'Bereit',unready:'Abbrechen',rdy:'Bereit',notRdy:'Nicht bereit',leave:'Verlassen',me:'Ich',inM:'{n} ist beigetreten',outM:'{n} ist gegangen',quick:'Schnellchat · Tippen zum Senden',gone:'Dein Gegner ist gegangen. Das Duell ist vorbei',lost:'Verbindung verloren',exp:'Niemand ist beigetreten, der Raum wurde geschlossen',again:'Zurück zum Raum',host:'Gastgeber',waitS:'Neuer Raum in {s} s möglich',bothR:'Startet, sobald beide bereit sind',
  p:['Hallo!','Auf ins Duell!','Viel Glück!','Ich bin bereit','Moment mal','Komm nur!','Gutes Spiel!','Noch eine Runde!','Danke!','Bis bald!']},
 fr:{tab:'⚔ En direct',info:'Affronte tout de suite en 1 contre 1 un chevalier connecté. Duel amical : aucun effet sur les points, les défis ou les diamants.',make:'⚔ Créer un salon',rooms:'Salons de duel ouverts',none:'Aucun salon ouvert pour l\'instant. Crées-en un et les chevaliers connectés seront prévenus.',join:'Rejoindre',conn:'Connexion au serveur de duel…',off:'Impossible de joindre le serveur de duel. Réessaie plus tard',busy:'Le serveur de duel est occupé. Réessaie plus tard',ban:'{n} cherche un adversaire en duel',banS:'Niv.{l} {c} · Duel 1 contre 1 en direct',mute:'Ne plus afficher aujourd\'hui',full:'Un autre chevalier a déjà rejoint',fullB:'Raté de peu ! Crée ton propre salon ou cherches-en un autre.',find:'Chercher un autre salon',roomT:'Salon de duel de {n}',friendly:'Duel amical · Points et diamants inchangés',waitO:'En attente d\'un adversaire…',waitN:'Les chevaliers connectés ont été prévenus',close:'Fermer le salon',ready:'Prêt',unready:'Annuler',rdy:'Prêt',notRdy:'Pas prêt',leave:'Quitter',me:'Moi',inM:'{n} est entré',outM:'{n} est parti',quick:'Messages rapides · Touche pour envoyer',gone:'Ton adversaire est parti. Le duel est terminé',lost:'Connexion perdue',exp:'Personne n\'est venu, le salon a été fermé',again:'Retour au salon',host:'Hôte',waitS:'Nouveau salon possible dans {s} s',bothR:'Commence dès que les deux sont prêts',
  p:['Salut !','En garde !','Bonne chance !','Je suis prêt','Une seconde','Viens te battre !','Beau combat !','Encore une !','Merci !','À plus !']},
 it:{tab:'⚔ Dal vivo',info:'Sfida subito 1 contro 1 un cavaliere online adesso. È un duello amichevole: nessun effetto su punti, sfide o diamanti.',make:'⚔ Crea stanza',rooms:'Stanze di duello aperte',none:'Nessuna stanza aperta ora. Creane una e i cavalieri online riceveranno un avviso.',join:'Entra',conn:'Connessione al server dei duelli…',off:'Impossibile connettersi al server dei duelli. Riprova più tardi',busy:'Il server dei duelli è occupato. Riprova più tardi',ban:'{n} cerca un avversario per un duello',banS:'Lv.{l} {c} · Duello 1 contro 1 dal vivo',mute:'Non mostrare oggi',full:'Un altro cavaliere è già entrato',fullB:'Per un soffio! Crea la tua stanza o cercane un\'altra.',find:'Cerca un\'altra stanza',roomT:'Stanza di duello di {n}',friendly:'Duello amichevole · Punti e diamanti invariati',waitO:'In attesa di un avversario…',waitN:'I cavalieri online sono stati avvisati',close:'Chiudi stanza',ready:'Pronto',unready:'Annulla',rdy:'Pronto',notRdy:'Non pronto',leave:'Esci',me:'Io',inM:'{n} è entrato',outM:'{n} è uscito',quick:'Frasi rapide · Tocca per inviare',gone:'L\'avversario è uscito. Il duello è finito',lost:'Connessione persa',exp:'Nessuno è entrato, la stanza è stata chiusa',again:'Torna alla stanza',host:'Host',waitS:'Potrai creare un\'altra stanza tra {s} s',bothR:'Si parte appena siete pronti entrambi',
  p:['Ciao!','Sfidiamoci!','Buona fortuna!','Sono pronto','Un attimo','Fatti sotto!','Bella sfida!','Un\'altra!','Grazie!','Alla prossima!']},
 ru:{tab:'⚔ Онлайн',info:'Сразитесь 1 на 1 с рыцарем, который сейчас в сети. Дружеский бой: очки, попытки и алмазы не меняются.',make:'⚔ Создать комнату',rooms:'Открытые комнаты',none:'Открытых комнат пока нет. Создайте свою — рыцари в сети получат уведомление.',join:'Войти',conn:'Подключение к серверу дуэлей…',off:'Не удалось подключиться к серверу дуэлей. Попробуйте позже',busy:'Сервер дуэлей сейчас перегружен. Попробуйте позже',ban:'{n} ищет соперника для дуэли',banS:'Ур.{l} {c} · Дуэль 1 на 1 онлайн',mute:'Не показывать сегодня',full:'Другой рыцарь уже вошёл',fullB:'Чуть-чуть не успели! Создайте свою комнату или найдите другую.',find:'Найти другую комнату',roomT:'Комната дуэли: {n}',friendly:'Дружеская дуэль · Очки и алмазы не меняются',waitO:'Ждём соперника…',waitN:'Рыцари в сети получили уведомление',close:'Закрыть комнату',ready:'Готов',unready:'Отмена',rdy:'Готов',notRdy:'Не готов',leave:'Выйти',me:'Я',inM:'{n} вошёл',outM:'{n} вышел',quick:'Быстрые фразы · Нажмите, чтобы отправить',gone:'Соперник вышел. Дуэль окончена',lost:'Соединение потеряно',exp:'Никто не вошёл, комната закрыта',again:'Вернуться в комнату',host:'Хозяин',waitS:'Новую комнату можно создать через {s} с',bothR:'Бой начнётся, когда оба будут готовы',
  p:['Привет!','Сразимся!','Удачи!','Я готов','Секунду','Нападай!','Хороший бой!','Ещё раз!','Спасибо!','До встречи!']},
 tr:{tab:'⚔ Canlı',info:'Şu an çevrimiçi bir şövalyeyle hemen 1\'e 1 düello yap. Dostluk maçıdır: puan, meydan okuma hakkı ve elmas değişmez.',make:'⚔ Oda kur',rooms:'Açık düello odaları',none:'Şu an açık oda yok. Oda kurarsan çevrimiçi şövalyelere bildirim gider.',join:'Katıl',conn:'Düello sunucusuna bağlanılıyor…',off:'Düello sunucusuna bağlanılamadı. Lütfen sonra tekrar dene',busy:'Düello sunucusu şu an yoğun. Lütfen sonra tekrar dene',ban:'{n} düello rakibi arıyor',banS:'Sv.{l} {c} · Canlı 1\'e 1 düello',mute:'Bugün gösterme',full:'Başka bir şövalye çoktan katıldı',fullB:'Kıl payı kaçırdın! Kendi odanı kur ya da başka oda bul.',find:'Başka oda bul',roomT:'{n} adlı oyuncunun düello odası',friendly:'Dostluk düellosu · Puan ve elmas değişmez',waitO:'Rakip bekleniyor…',waitN:'Çevrimiçi şövalyelere bildirim gönderildi',close:'Odayı kapat',ready:'Hazır',unready:'İptal',rdy:'Hazır',notRdy:'Hazır değil',leave:'Çık',me:'Ben',inM:'{n} katıldı',outM:'{n} ayrıldı',quick:'Hazır mesajlar · Göndermek için dokun',gone:'Rakibin ayrıldı. Düello bitti',lost:'Bağlantı koptu',exp:'Kimse katılmadığı için oda kapandı',again:'Odaya dön',host:'Oda sahibi',waitS:'{s} sn sonra yeniden oda kurabilirsin',bothR:'İkiniz de hazır olunca hemen başlar',
  p:['Merhaba!','Hadi düello!','Bol şans!','Hazırım','Bir saniye','Gel bakalım!','İyi maçtı!','Bir daha!','Teşekkürler!','Görüşürüz!']},
 id:{tab:'⚔ Langsung',info:'Duel 1 lawan 1 sekarang juga dengan ksatria yang sedang online. Ini duel persahabatan: skor, jatah tantangan, dan berlian tidak berubah.',make:'⚔ Buat ruang',rooms:'Ruang duel terbuka',none:'Belum ada ruang terbuka. Buat ruang dan ksatria yang online akan diberi tahu.',join:'Gabung',conn:'Menghubungkan ke server duel…',off:'Tidak bisa terhubung ke server duel. Coba lagi nanti',busy:'Server duel sedang ramai. Coba lagi nanti',ban:'{n} sedang mencari lawan duel',banS:'Lv.{l} {c} · Duel 1 lawan 1 langsung',mute:'Jangan tampilkan hari ini',full:'Ksatria lain sudah bergabung',fullB:'Sedikit terlambat! Buat ruangmu sendiri atau cari ruang lain.',find:'Cari ruang lain',roomT:'Ruang duel {n}',friendly:'Duel persahabatan · Skor dan berlian tetap',waitO:'Menunggu lawan…',waitN:'Ksatria yang online sudah diberi tahu',close:'Tutup ruang',ready:'Siap',unready:'Batal siap',rdy:'Siap',notRdy:'Belum siap',leave:'Keluar',me:'Aku',inM:'{n} bergabung',outM:'{n} keluar',quick:'Pesan cepat · Ketuk untuk kirim',gone:'Lawan keluar. Duel selesai',lost:'Koneksi terputus',exp:'Tidak ada yang bergabung, ruang ditutup',again:'Kembali ke ruang',host:'Tuan rumah',waitS:'Bisa membuat ruang lagi dalam {s} dtk',bothR:'Langsung mulai saat keduanya siap',
  p:['Halo!','Ayo duel!','Semoga beruntung!','Aku siap','Tunggu sebentar','Maju sini!','Pertarungan bagus!','Sekali lagi!','Terima kasih!','Sampai jumpa!']},
 th:{tab:'⚔ เรียลไทม์',info:'ดวลตัวต่อตัวกับอัศวินที่ออนไลน์อยู่ตอนนี้ได้ทันที เป็นการดวลมิตรภาพ ไม่มีผลกับคะแนน จำนวนท้าดวล และเพชร',make:'⚔ สร้างห้อง',rooms:'ห้องดวลที่เปิดอยู่',none:'ตอนนี้ยังไม่มีห้องเปิด สร้างห้องแล้วอัศวินที่ออนไลน์จะได้รับแจ้งเตือน',join:'เข้าร่วม',conn:'กำลังเชื่อมต่อเซิร์ฟเวอร์ดวล…',off:'เชื่อมต่อเซิร์ฟเวอร์ดวลไม่ได้ ลองใหม่อีกครั้งภายหลัง',busy:'เซิร์ฟเวอร์ดวลกำลังยุ่ง ลองใหม่อีกครั้งภายหลัง',ban:'{n} กำลังหาคู่ดวล',banS:'Lv.{l} {c} · ดวล 1 ต่อ 1 แบบเรียลไทม์',mute:'ไม่ต้องแสดงวันนี้',full:'มีอัศวินคนอื่นเข้าร่วมแล้ว',fullB:'ช้าไปนิดเดียว! สร้างห้องเองหรือหาห้องอื่นดูนะ',find:'หาห้องอื่น',roomT:'ห้องดวลของ {n}',friendly:'ดวลมิตรภาพ · คะแนนและเพชรไม่เปลี่ยน',waitO:'กำลังรอคู่ดวล…',waitN:'แจ้งเตือนอัศวินที่ออนไลน์แล้ว',close:'ปิดห้อง',ready:'พร้อม',unready:'ยกเลิก',rdy:'พร้อมแล้ว',notRdy:'ยังไม่พร้อม',leave:'ออก',me:'ฉัน',inM:'{n} เข้ามาแล้ว',outM:'{n} ออกไปแล้ว',quick:'ข้อความด่วน · แตะเพื่อส่ง',gone:'คู่ดวลออกไปแล้ว การดวลจบลง',lost:'การเชื่อมต่อขาดหาย',exp:'ไม่มีใครเข้ามา จึงปิดห้องแล้ว',again:'กลับไปที่ห้อง',host:'เจ้าของห้อง',waitS:'สร้างห้องใหม่ได้ในอีก {s} วินาที',bothR:'เริ่มทันทีเมื่อทั้งสองฝ่ายพร้อม',
  p:['สวัสดี!','มาดวลกัน!','โชคดีนะ!','พร้อมแล้ว','รอแป๊บนึง','เข้ามาเลย!','สู้ได้ดีมาก!','อีกรอบ!','ขอบคุณ!','แล้วเจอกัน!']},
 vi:{tab:'⚔ Trực tiếp',info:'Đấu tay đôi ngay với hiệp sĩ đang trực tuyến. Đây là trận giao hữu: không ảnh hưởng điểm, lượt khiêu chiến hay kim cương.',make:'⚔ Tạo phòng',rooms:'Phòng đấu đang mở',none:'Hiện chưa có phòng nào. Tạo phòng để báo cho các hiệp sĩ đang trực tuyến.',join:'Tham gia',conn:'Đang kết nối máy chủ đấu…',off:'Không kết nối được máy chủ đấu. Vui lòng thử lại sau',busy:'Máy chủ đấu đang đông. Vui lòng thử lại sau',ban:'{n} đang tìm đối thủ đấu tay đôi',banS:'Lv.{l} {c} · Đấu 1 đối 1 trực tiếp',mute:'Hôm nay không hiện nữa',full:'Đã có hiệp sĩ khác tham gia',fullB:'Chậm mất một chút! Hãy tự tạo phòng hoặc tìm phòng khác.',find:'Tìm phòng khác',roomT:'Phòng đấu của {n}',friendly:'Đấu giao hữu · Điểm và kim cương không đổi',waitO:'Đang chờ đối thủ…',waitN:'Đã báo cho các hiệp sĩ đang trực tuyến',close:'Đóng phòng',ready:'Sẵn sàng',unready:'Hủy',rdy:'Sẵn sàng',notRdy:'Chưa sẵn sàng',leave:'Rời đi',me:'Tôi',inM:'{n} đã vào',outM:'{n} đã rời đi',quick:'Câu nhanh · Chạm để gửi',gone:'Đối thủ đã rời đi. Trận đấu kết thúc',lost:'Mất kết nối',exp:'Không ai vào nên phòng đã đóng',again:'Về phòng',host:'Chủ phòng',waitS:'Có thể tạo phòng lại sau {s} giây',bothR:'Bắt đầu ngay khi cả hai sẵn sàng',
  p:['Xin chào!','Đấu nào!','Chúc may mắn!','Tôi sẵn sàng','Chờ chút','Lại đây!','Trận hay lắm!','Thêm trận nữa!','Cảm ơn!','Hẹn gặp lại!']},
 pl:{tab:'⚔ Na żywo',info:'Stocz pojedynek 1 na 1 z rycerzem, który jest teraz online. To pojedynek towarzyski: punkty, wyzwania i diamenty się nie zmieniają.',make:'⚔ Utwórz pokój',rooms:'Otwarte pokoje pojedynków',none:'Nie ma teraz otwartych pokoi. Utwórz pokój, a rycerze online dostaną powiadomienie.',join:'Dołącz',conn:'Łączenie z serwerem pojedynków…',off:'Nie udało się połączyć z serwerem pojedynków. Spróbuj później',busy:'Serwer pojedynków jest teraz zajęty. Spróbuj później',ban:'{n} szuka przeciwnika do pojedynku',banS:'Poz.{l} {c} · Pojedynek 1 na 1 na żywo',mute:'Nie pokazuj dzisiaj',full:'Inny rycerz już dołączył',fullB:'O włos! Utwórz własny pokój albo znajdź inny.',find:'Znajdź inny pokój',roomT:'Pokój pojedynku: {n}',friendly:'Pojedynek towarzyski · Bez zmian punktów i diamentów',waitO:'Czekam na przeciwnika…',waitN:'Rycerze online dostali powiadomienie',close:'Zamknij pokój',ready:'Gotowy',unready:'Anuluj',rdy:'Gotowy',notRdy:'Nie gotowy',leave:'Wyjdź',me:'Ja',inM:'{n} dołączył',outM:'{n} wyszedł',quick:'Szybkie wiadomości · Dotknij, aby wysłać',gone:'Przeciwnik wyszedł. Pojedynek zakończony',lost:'Utracono połączenie',exp:'Nikt nie dołączył, pokój został zamknięty',again:'Wróć do pokoju',host:'Gospodarz',waitS:'Nowy pokój za {s} s',bothR:'Start, gdy obaj będą gotowi',
  p:['Cześć!','Do walki!','Powodzenia!','Jestem gotowy','Chwileczkę','Dawaj!','Dobra walka!','Jeszcze raz!','Dzięki!','Na razie!']},
 nl:{tab:'⚔ Live',info:'Duelleer meteen 1 tegen 1 met een ridder die nu online is. Vriendschappelijk: geen invloed op score, uitdagingen of diamanten.',make:'⚔ Kamer maken',rooms:'Open duelkamers',none:'Er zijn nu geen open kamers. Maak er een en ridders die online zijn krijgen een melding.',join:'Meedoen',conn:'Verbinden met de duelserver…',off:'Kan geen verbinding maken met de duelserver. Probeer het later opnieuw',busy:'De duelserver is nu druk. Probeer het later opnieuw',ban:'{n} zoekt een duelpartner',banS:'Lv.{l} {c} · Live duel 1 tegen 1',mute:'Vandaag niet meer tonen',full:'Een andere ridder doet al mee',fullB:'Net te laat! Maak zelf een kamer of zoek een andere.',find:'Andere kamer zoeken',roomT:'Duelkamer van {n}',friendly:'Vriendschappelijk duel · Score en diamanten blijven gelijk',waitO:'Wachten op een tegenstander…',waitN:'Ridders die online zijn kregen een melding',close:'Kamer sluiten',ready:'Klaar',unready:'Annuleren',rdy:'Klaar',notRdy:'Niet klaar',leave:'Verlaten',me:'Ik',inM:'{n} doet mee',outM:'{n} is weg',quick:'Snelle berichten · Tik om te sturen',gone:'Je tegenstander is weg. Het duel is voorbij',lost:'Verbinding verbroken',exp:'Niemand deed mee, de kamer is gesloten',again:'Terug naar kamer',host:'Gastheer',waitS:'Over {s} s kun je weer een kamer maken',bothR:'Begint zodra jullie allebei klaar zijn',
  p:['Hallo!','Duel?','Succes!','Ik ben klaar','Even wachten','Kom maar op!','Goed gespeeld!','Nog een keer!','Bedankt!','Tot ziens!']}
 };
 const EMO=['👍','😄','😎','😭','😡','🙏','🔥','💪'];
 const DT=(k,o)=>{const L=DL[LG()]||DL.en;let s=(L[k]!=null?L[k]:(DL.en[k]!=null?DL.en[k]:DL.ko[k]))||k;if(o)for(const x in o)s=s.split('{'+x+'}').join(o[x]);return s;};
 const PHR=i=>i>=20?(EMO[i-20]||''):((DL[LG()]||DL.en).p[i]||DL.en.p[i]||'');
 // ======================= 실시간 결투 (같이하기) — 사용자 2026-12-10 =======================
 // - 누가 방을 만들면, 접속해 있는 다른 기사(레벨 15 이상) 화면 위에 "○○님이 결투 상대를 찾아요 [참가]" 가 8초 떠요.
 // - [참가] → 바로 그 방으로. 늦게 누른 사람은 '이미 다른 기사가 참가했어요' + [방 만들기]/[다른 방 찾기].
 // - 방과 결투 중에는 '정해진 말·이모지'만 보낼 수 있어요(번호만 오가고, 받는 쪽 언어로 보여요).
 // - 친선 결투: 점수·도전 횟수·다이아와 상관없어요. 서버는 server/arena-worker/src/duel.js (무료 한도 막는 장치 포함).
 // - 싸움 맞추기: 내 캐릭터는 내 기기가 움직이고, 상대는 받은 위치로 따라가요. 맞힌 쪽이 피해를 계산해서 보내고,
 //   각자 자기 체력의 주인이에요(0이 되면 'dead'). 시간 끝은 방장이 판정해서 'end' 를 보내요.
 const DUEL_URL=ARENA_URL?ARENA_URL.replace(/^http/,'ws')+'/duel':'';
 const D={ws:null,on:0,room:null,role:null,opp:null,os:null,rooms:[],rdy:0,ordy:0,log:[],tries:0,next:0,busy:0,wait:0,ban:null,banT:null};
 const dOk=()=>!!(DUEL_URL&&P&&(P.lv|0)>=OPEN_LV);
 const dMuted=()=>!!(DB.ar142&&DB.ar142.dmute===dkey127());
 function dSend(o){if(D.ws&&D.ws.readyState===1){try{D.ws.send(JSON.stringify(o));}catch(e){}}}
 function dHi(){dSend({t:'hi',nick:(DB.ar142&&DB.ar142.nick)||'',lv:P.lv|0,cls:P.cls,cp:combatPower(),lang:LG()});}
 function dConnect(force){if(!dOk()||document.hidden)return;if(D.ws&&D.ws.readyState<2)return;if(!force&&dMuted())return;
  const now=Date.now();if(!force&&now<D.next)return;D.tries++;D.next=now+Math.min(300000,4000*Math.pow(2,Math.min(6,D.tries)));
  let ws;try{dev();ws=new WebSocket(DUEL_URL+'?dev='+DB.dev142);}catch(e){return;}D.ws=ws;D.busy=0;
  ws.onopen=()=>{D.tries=0;D.on=1;dHi();dDraw();};
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch(x){return;}try{dMsg(m);}catch(x){console.error(x);}};
  ws.onclose=()=>{if(D.ws!==ws)return;D.ws=null;D.on=0;dLost();};ws.onerror=()=>{};}
 function dClose(){const w=D.ws;D.ws=null;D.on=0;if(w)try{w.close();}catch(e){}dLost();}
 function dLost(){D.rooms=[];banHide();
  if(F&&F.live&&!F.end){msg(DT('lost'),2.2);finish(false,0,'lost');}
  if(D.room||D.wait){D.room=null;D.wait=0;roomHide();toast(DT('lost'),'w');}
  dDraw();}
 // 앱을 내리면 끊고(방·결투도 끝), 다시 열면 이어요
 addEventListener('visibilitychange',()=>{if(document.hidden){if(D.ws)dClose();}else setTimeout(()=>dConnect(),800);});
 {const _sg2=startGame;startGame=function(){const r=_sg2.apply(this,arguments);try{setTimeout(()=>dConnect(),3500);}catch(e){}return r;};}

 function dMsg(m){
  switch(m.t){
  case 'rooms':D.rooms=m.list||[];dDraw();break;
  case 'room+':D.rooms=[m].concat(D.rooms.filter(x=>x.id!==m.id));dDraw();banShow(m);break;
  case 'room-':D.rooms=D.rooms.filter(x=>x.id!==m.id);if(D.ban&&D.ban.id===m.id)banHide();dDraw();break;
  case 'opened':D.wait=1;D.room=m.id;D.role='h';D.opp=null;D.os=null;D.log=[];roomShow();break;
  case 'joined':D.wait=0;D.room=m.id;D.role=m.role;D.opp=m.opp||{};D.os=null;D.rdy=0;D.ordy=0;
   D.log=[{s:1,t:DT('inM',{n:esc(m.role==='h'?D.opp.nick:(DB.ar142.nick||''))})}];dSend({t:'snap',s:snap()});banHide();roomShow();break;
  case 'snap':if(m.s&&m.s.st&&m.s.look){D.os=m.s;roomShow();}break;
  case 'full':banHide();fullShow();break;
  case 'chat':{const t=PHR(m.p|0);if(!t)break;if(F&&F.live){const e=m.me?F.A:F.B;e.say={t,u:performance.now()+2600};}
   D.log.push({who:m.me?'me':'op',t});if(D.log.length>30)D.log.shift();roomShow();break;}
  case 'rdy':D.ordy=m.v?1:0;roomShow();break;
  case 'go':D.rdy=0;D.ordy=0;liveStart();break;
  case 'st':liveSt(m);break;case 'act':liveAct(m);break;case 'hit':liveHit(m);break;
  case 'dead':if(F&&F.live&&!F.end){F.B.hp=0;finish(true,0,'end');}break;
  case 'end':if(F&&F.live&&!F.end)finish(!m.w,1,'end');break;
  case 'gone':if(F&&F.live&&!F.end){msg(DT('gone'),2.4);finish(true,0,'gone');}
   else if(D.room){toast(D.opp?DT('outM',{n:D.opp.nick}):DT('gone'),'w');}
   D.room=null;D.wait=0;D.opp=null;roomHide();dDraw();break;
  case 'expired':D.room=null;D.wait=0;roomHide();toast(DT('exp'),'w');dDraw();break;
  case 'busy':D.busy=1;toast(DT('busy'),'w');dDraw();break;
  case 'wait':toast(DT('waitS',{s:m.s|0}),'w');break;}}

 // ---- 같이하기 알림 (화면 위에 8초) ----
 const ban=document.createElement('div');ban.id='d143Ban';ban.setAttribute('data-noi18n','1');document.body.appendChild(ban);
 function banShow(r){if(!P||F||D.room||D.wait||dMuted()||document.hidden)return;if(typeof talk!=='undefined'&&talk)return;if(ov.style.display==='block')return;
  D.ban=r;H(ban,`<div class="ic">⚔️</div><div class="tx"><b>${DT('ban',{n:esc(r.nick)})}</b><small>${DT('banS',{l:r.lv|0,c:CLSI[r.cls]+' '+clsN(r.cls)})}</small></div>
   <button class="go">${DT('join')}</button><button class="x" title="${DT('mute')}">✕</button><i class="bar"></i>`);
  ban.style.display='flex';ban.classList.remove('in');void ban.offsetWidth;ban.classList.add('in');
  ban.querySelector('.go').onclick=()=>{const id=r.id;banHide();dJoin(id);};
  ban.querySelector('.x').onclick=()=>{banHide();DB.ar142=DB.ar142||{};DB.ar142.dmute=dkey127();try{saveDB();}catch(e){}toast(DT('mute'),'s');};
  clearTimeout(D.banT);D.banT=setTimeout(banHide,8000);}
 function banHide(){clearTimeout(D.banT);D.ban=null;ban.style.display='none';}

 function needNick(then){if(DB.ar142&&DB.ar142.nick){then();return;}askNick(()=>{dHi();then();});}
 function dJoin(id){if(F||D.room)return;needNick(()=>{if(!D.on){toast(DT('off'),'w');return;}dHi();dSend({t:'join',id});});}
 function dOpen(){if(F||D.room)return;if((P.lv|0)<OPEN_LV){toast(T('lock',{n:OPEN_LV}),'w');return;}
  needNick(()=>{if(!D.on){dConnect(1);toast(DT('conn'),'s');return;}dHi();dSend({t:'open'});});}

 // ---- 늦게 누른 사람: 이미 다른 기사가 참가 ----
 function fullShow(){const d=document.createElement('div');d.className='ar-nick';d.id='d143Full';d.setAttribute('data-noi18n','1');
  H(d,`<div class="box"><b>😮 ${DT('full')}</b><p>${DT('fullB')}</p><div class="r2"><button id="dfMk">${DT('make')}</button><button id="dfFind">🔍 ${DT('find')}</button></div><button id="dfX" class="d-x">✕</button></div>`);
  document.body.appendChild(d);$('dfX').onclick=()=>d.remove();
  $('dfMk').onclick=()=>{d.remove();dOpen();};
  $('dfFind').onclick=()=>{d.remove();TAB='d';if(pan.style.display==='flex'){draw();dSend({t:'list'});}else window.openAr142();};}

 // ---- 결투방 ----
 const room=document.createElement('div');room.id='d143Room';room.className='ar-nick';room.setAttribute('data-noi18n','1');room.style.display='none';document.body.appendChild(room);
 function slot(nick,lv,cls,isMe,rd,host,cvId){return `<div class="d-slot${isMe?' me':''}"><canvas id="${cvId}" width="56" height="56"></canvas><div><b>${host?'👑 ':''}${esc(nick||'?')}${isMe?` <small>(${DT('me')})</small>`:''}</b><span>${CLSI[cls]||''} ${clsN(cls)} · Lv.${lv|0}</span></div><em class="${rd?'ok':''}">${rd?'✔ '+DT('rdy'):DT('notRdy')}</em></div>`;}
 function roomShow(){if(!D.room||F){if(!D.room)roomHide();return;}
  const meS={nick:DB.ar142.nick,lv:P.lv,cls:P.cls},op=D.opp,host=D.role==='h';const hn=host?meS.nick:(op&&op.nick);
  let h=`<div class="box d-room"><b>🏰 ${DT('roomT',{n:esc(hn||'')})}</b><small class="d-fr">${DT('friendly')}</small><div class="d-slots">`;
  const mine=slot(meS.nick,meS.lv,meS.cls,1,D.rdy,host,'dCvMe');
  const theirs=op?slot(op.nick,op.lv,op.cls,0,D.ordy,!host,'dCvOp'):`<div class="d-slot wait"><div class="hg">⏳</div><div><b>${DT('waitO')}</b><span>${DT('waitN')}</span></div></div>`;
  h+=host?mine+theirs:theirs+mine;h+='</div>';
  if(op){h+=`<div class="d-log" id="dLog">${D.log.slice(-6).map(x=>x.s?`<i>· ${x.t}</i>`:`<div><b>${esc(x.who==='me'?meS.nick:op.nick)}</b> : ${esc(x.t)}</div>`).join('')}</div>
   <div class="d-q">${[0,1,2,3,4,5].map(i=>`<button data-p="${i}">${esc(PHR(i))}</button>`).join('')}${[20,21,22,23,25].map(i=>`<button class="e" data-p="${i}">${PHR(i)}</button>`).join('')}</div>
   <small class="d-fr">${DT('bothR')}</small>
   <div class="r2"><button id="dLeave">${DT('leave')}</button><button id="dRdy" class="${D.rdy?'':'pri'}">${D.rdy?DT('unready'):'⚔ '+DT('ready')}</button></div>`;}
  else h+=`<div class="r2"><button id="dLeave">${DT('close')}</button></div>`;
  h+='</div>';H(room,h);room.style.display='flex';
  const pm=$('dCvMe');if(pm)portrait(pm,{look:P.look,eq:P.eq});const po=$('dCvOp');if(po&&D.os)portrait(po,D.os);
  room.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>dSend({t:'chat',p:+b.dataset.p}));
  $('dLeave').onclick=()=>{dSend({t:'leave'});D.room=null;D.wait=0;D.opp=null;roomHide();dDraw();};
  const r=$('dRdy');if(r)r.onclick=()=>{if(!D.os){toast(DT('conn'),'s');return;}D.rdy=D.rdy?0:1;dSend({t:'rdy',v:D.rdy});roomShow();};
  const lg=$('dLog');if(lg)lg.scrollTop=lg.scrollHeight;}
 function roomHide(){room.style.display='none';}

 // ---- 투기장 창 '⚔ 실시간' 칸 ----
 function dTab(){let h=`<div class="d-info">🤝 ${DT('info')}</div>`;
  if(!DUEL_URL)return h+`<div class="ar-wait">${DT('off')}</div>`;
  if(!D.on){dConnect(1);return h+`<div class="ar-wait">${D.busy?DT('busy'):DT('conn')}</div>`;}
  h+=`<div class="ar-row"><button id="dMk" class="d-mk">${DT('make')}</button><button id="dRe">🔄</button></div><div class="ar-sub">${DT('rooms')}</div>`;
  if(!D.rooms.length)h+=`<div class="ar-wait">${DT('none')}</div>`;
  else h+='<div class="d-list">'+D.rooms.map(r=>`<div class="d-r"><span>${CLSI[r.cls]||''}</span><b>${esc(r.nick)}</b><small>${clsN(r.cls)} · Lv.${r.lv|0} · ${T('cp')} ${fmt(r.cp|0)}</small><button data-j="${esc(r.id)}">${DT('join')}</button></div>`).join('')+'</div>';
  return h;}
 function dBind(){const m=$('dMk');if(m)m.onclick=dOpen;const re=$('dRe');if(re)re.onclick=()=>dSend({t:'list'});
  $('arB').querySelectorAll('button[data-j]').forEach(b=>b.onclick=()=>dJoin(b.dataset.j));}
 function dDraw(){if(TAB==='d'&&isOpen('pAr142'))draw();}

 // ---- 실시간 결투 ----
 async function liveStart(){if(!D.os||!D.opp||!P)return;roomHide();banHide();
  try{if(typeof setHunt==='function')setHunt(false);}catch(e){}closeAll();pan.style.display='none';
  const host=D.role==='h';
  F={t:-1.6,live:1,A:mkF(snap(),DB.ar142.nick,host?CX-120:CX+120,host?3:1,1),B:mkF(D.os,D.opp.nick,host?CX+120:CX-120,host?1:3,0),
   o:{id:'live',nick:D.opp.nick,snap:D.os},shots:[],fx:[],later:[],end:0,shake:0,last:performance.now(),sT:0,hitT:0};
  F.B.auto=false;F.B.tx=F.B.x;F.B.ty=F.B.y;F.B.rs='idle';
  await setupF();$('arChat').style.display='block';}
 function liveTick(dt){const A=F.A,B=F.B;
  if(B.tx!=null&&!(B.kb>0)){const k=Math.min(1,dt*10);B.x+=(B.tx-B.x)*k;B.y+=(B.ty-B.y)*k;}
  if(B.st_!=='atk'){B.st_=B.rs||'idle';if(B.rd!=null)B.d=B.rd;}
  F.sT-=dt;if(F.sT<=0&&!F.end){F.sT=.12;dSend({t:'st',x:Math.round(A.x),y:Math.round(A.y),d:A.d,s:A.st_==='walk'?1:0,h:Math.ceil(A.hp),z:A.stun>0?1:0});}}
 function liveSt(m){if(!F||!F.live)return;const B=F.B;B.tx=+m.x||B.x;B.ty=+m.y||B.y;B.rd=m.d|0;B.rs=m.s?'walk':'idle';
  const now=performance.now();F.pend=(F.pend||[]).filter(x=>now-x.t<260);const h=Math.max(0,Math.min(B.max,+m.h||0));B.hp=Math.max(0,h-F.pend.reduce((q,x)=>q+x.d,0));B.stun=m.z?.2:0;}
 function liveAct(m){if(!F||!F.live||F.end||F.t<-.5)return;const A=F.A,B=F.B;
  if(m.k==='a'){B.d=dirTo2(B,A);B.st_='atk';B.f=0;B.ft=0;B.done=0;}
  else if(m.k==='s'&&SKBY[m.id]&&((B.s.sk||{})[m.id]|0))cast(B,A,m.id);
  else if(m.k==='p'){B.pot=Math.max(0,B.pot-1);pops(B.x,B.y-58,'🧪','#7fe08a');fxs({k:'ring',x:B.x,y:B.y,r:28,c:'#ff6b8a',l:.4});}}
 function liveHit(m){if(!F||!F.live||F.end)return;const A=F.A,B=F.B;
  if(m.dg){pops(A.x,A.y-50,T('dodge'),'#9fd0ff');return;}
  const d=Math.max(0,Math.min(1e7,m.d|0));A.hp=Math.max(0,A.hp-d);A.hit=.18;const dx=A.x-B.x,dy=A.y-B.y,l=Math.hypot(dx,dy)||1;A.kx=dx/l;A.ky=dy/l;A.kb=m.cr?140:90;
  if(m.z)A.stun=Math.max(A.stun,Math.min(PV.stunMax,+m.z||0));if(m.sl)A.slow=Math.max(A.slow,Math.min(3,+m.sl||0));
  pops(A.x,A.y-48,m.cr?d+'!':d,m.cr?'#ffd34a':'#ff6b6b',m.cr?1.1:.8,m.cr);fxs({k:'hit',x:A.x,y:A.y-24,c:'#fff',l:.18});if(m.cr)F.shake=4;}
 // 결투 중 정해진 말 (💬)
 const qb=document.createElement('div');qb.id='arQB';qb.style.display='none';ov.appendChild(qb);
 const cb=document.createElement('button');cb.id='arChat';cb.textContent='💬';cb.style.display='none';ov.appendChild(cb);
 cb.onclick=()=>{if(qb.style.display==='flex'){qb.style.display='none';return;}
  H(qb,[5,2,4,6,7,8].map(i=>`<button data-p="${i}">${esc(PHR(i))}</button>`).join('')+[20,21,22,23,24,25].map(i=>`<button class="e" data-p="${i}">${PHR(i)}</button>`).join(''));
  qb.style.display='flex';qb.querySelectorAll('button').forEach(b=>b.onclick=()=>{dSend({t:'chat',p:+b.dataset.p});qb.style.display='none';});};
 function liveEnd(win,why){$('arChat').style.display='none';qb.style.display='none';
  setTimeout(()=>{if(!F)return;const e=$('arEnd');
   H(e,`<div class="box ${win?'w':'l'}"><b>${win?'🏆 '+T('win'):T('lose')}</b><span>${esc(F.A.nick)} vs ${esc(F.o.nick)}</span><small class="d-fr">${DT('friendly')}</small>
    <div class="r2">${D.room?`<button id="dAg">${DT('again')}</button>`:''}<button id="arBack">${DT('leave')}</button></div></div>`);
   e.style.display='flex';
   $('arBack').onclick=()=>{if(D.room)dSend({t:'leave'});D.room=null;D.opp=null;gfxEnd();F=null;ov.style.display='none';joy.id=null;joy.x=joy.y=0;TAB='d';pan.style.display='flex';draw();};
   const ag=$('dAg');if(ag)ag.onclick=()=>{gfxEnd();F=null;ov.style.display='none';joy.id=null;joy.x=joy.y=0;roomShow();};},1200);
  try{log('⚔ '+DT('tab').replace('⚔ ','')+': '+(win?T('win'):T('lose'))+' vs '+F.o.nick,win?'g':'s');}catch(e){}}
 function sayDraw(g,e){if(!e.say||performance.now()>e.say.u)return;g.font='bold 11px Galmuri11, sans-serif';g.textAlign='center';
  const w=Math.max(24,g.measureText(e.say.t).width+12),x=e.x,y=e.y-104;g.fillStyle='#fffdf4';g.strokeStyle='#2a1c10';g.lineWidth=1.5;
  g.beginPath();if(g.roundRect)g.roundRect(x-w/2,y-16,w,20,6);else g.rect(x-w/2,y-16,w,20);g.fill();g.stroke();
  g.beginPath();g.moveTo(x-4,y+4);g.lineTo(x,y+9);g.lineTo(x+4,y+4);g.fill();g.stroke();g.fillStyle='#1d1408';g.fillText(e.say.t,x,y-2);}
 window.AR142={snap,API,MOCK,PV,wkKey,tierI,trainees,get F(){return F;},startFight,step,think,D,dMsg,dConnect,DL,banShow,roomShow,fullShow};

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
#arAuto{width:52px;height:52px;border-radius:50%;font-size:10px;white-space:nowrap;padding:0;overflow:hidden;font-weight:700}#arAuto.on{background:#2c6a3a;border-color:#7fe08a;color:#dfffe4}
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
#d143Ban{position:fixed;left:50%;top:calc(58px + env(safe-area-inset-top));transform:translateX(-50%);z-index:290;width:min(460px,calc(100% - 16px));display:none;align-items:center;gap:8px;padding:8px 8px 11px 10px;border-radius:12px;background:linear-gradient(#262033,#17121e);border:2px solid #c9a45c;box-shadow:0 6px 22px #000a}
#d143Ban.in{animation:dIn .35s ease-out}@keyframes dIn{from{transform:translate(-50%,-24px);opacity:0}}
#d143Ban .ic{font-size:22px;flex:none}#d143Ban .tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
#d143Ban .tx b{font-size:13.5px;color:#ffe9b0;overflow-wrap:anywhere;line-height:1.25}#d143Ban .tx small{font-size:11px;color:#bfb3a0}
#d143Ban .go{flex:none;background:linear-gradient(#f0c24b,#c98a1c);color:#2a1606;font-weight:800;font-size:14px;border:0;border-radius:9px;padding:8px 14px;box-shadow:0 2px 0 #6b4210}
#d143Ban .x{flex:none;background:none;border:0;color:#9c8f7a;font-size:15px;padding:4px}
#d143Ban .bar{position:absolute;left:10px;right:10px;bottom:4px;height:3px;border-radius:2px;background:#f0c24b;transform-origin:left;animation:dBar 8s linear forwards}@keyframes dBar{to{transform:scaleX(0)}}
.d-x{position:absolute;right:8px;top:6px;background:none!important;border:0!important;color:#9aa0b8;font-size:15px;padding:2px 6px!important}
#d143Full .box{position:relative}
#d143Room .box.d-room{width:min(560px,calc(100% - 16px));max-height:calc(100% - 16px);overflow:auto;gap:7px}
.d-fr{font-size:10.5px;color:#9aa0b8}
.d-slots{display:flex;gap:8px}.d-slot{flex:1;min-width:0;display:flex;gap:7px;align-items:center;padding:6px;border-radius:8px;background:#151925;border:1px solid #3a4258}
.d-slot.me{border-color:#c9a45c}.d-slot canvas{width:48px;height:48px;image-rendering:pixelated;background:#1d2232;border-radius:6px;flex:none}
.d-slot>div{flex:1;min-width:0;display:flex;flex-direction:column}.d-slot b{font-size:12.5px;color:#f1ead8;overflow-wrap:anywhere}.d-slot b small{color:#9aa0b8;font-weight:400}
.d-slot span{font-size:10.5px;color:#9aa0b8}.d-slot em{font-style:normal;font-size:10.5px;color:#9aa0b8;flex:none;white-space:nowrap}.d-slot em.ok{color:#7fe08a;font-weight:700}
.d-slot.wait .hg{font-size:26px;width:48px;text-align:center}
.d-log{background:#151925;border-radius:8px;padding:6px 8px;font-size:12px;line-height:1.6;max-height:92px;min-height:50px;overflow:auto;color:#cfd3e2}.d-log b{color:#ffe9b0}.d-log i{color:#8fd0ff;font-style:normal}
.d-q,#arQB{display:flex;flex-wrap:wrap;gap:5px}.d-q button,#arQB button{padding:5px 9px;border-radius:14px;font-size:12px;font-weight:700}
.d-q button.e,#arQB button.e{font-size:17px;padding:1px 7px}
#d143Room .r2 button.pri{background:linear-gradient(#f0c24b,#c98a1c);color:#2a1606;border-color:#c98a1c}
.d-info{font-size:11.5px;color:#cfd3e2;line-height:1.5;padding:6px 8px;border-radius:6px;background:rgba(40,46,66,.6)}
.d-mk{font-weight:700;padding:7px 14px!important;font-size:13px!important}
.d-list{display:flex;flex-direction:column;gap:4px}.d-r{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:6px;background:rgba(40,46,66,.7)}
.d-r b{color:#f1ead8;font-size:13px}.d-r small{flex:1;color:#9aa0b8;font-size:10.5px}.d-r button{padding:5px 14px;font-weight:700}
.ar-tabs .dot.g{background:#3fbf5f}
#arChat{position:absolute;left:calc(8px + env(safe-area-inset-left));top:calc(64px + env(safe-area-inset-top));width:44px;height:44px;border-radius:50%;font-size:20px;padding:0}
#arQB{position:absolute;left:calc(58px + env(safe-area-inset-left));top:calc(62px + env(safe-area-inset-top));right:60px;max-width:420px;padding:7px;border-radius:10px;background:#1b1f2bee;border:1px solid #c9a45c;z-index:2}
#arEnd .r2{display:flex;gap:8px;margin-top:6px}#arEnd .r2 button{margin-top:0}
@media (max-height:420px){#ar142 .sks{grid-template-columns:repeat(6,42px)}#ar142 .sks button{width:42px;height:42px}#arAtk{width:64px;height:64px}#arAuto,#arPot{width:46px;height:46px}}
@media (max-width:520px){.ar-r{grid-template-columns:22px 28px 1fr 52px 46px;font-size:10.5px}.ar-r .cp{display:none}.ar-r canvas{width:28px;height:28px}}
`;document.head.appendChild(css);
})();
