# 겨울 축제 선물 편지 2통(크리스마스·새해)을 mail.json에 더해요 (이미 있으면 바꿔요)
#   python3 tools/fest144/make_gift_mail.py <지금 mail.json> <출력 mail.json>
# 날짜는 기기 날짜 기준(date~until 하루 단위). 옛 버전 앱 사용자도 받아요.
import json, sys
REWARD = {"dia": 100, "scroll": 5, "box": 1, "rv": 2}
G = [
 ("fest-xmas-2026", "2026-12-24", "2026-12-31",
  {"ko":"🎄 메리 크리스마스 선물","en":"🎄 Merry Christmas Gift","ja":"🎄 メリークリスマスのプレゼント","zh-TW":"🎄 聖誕快樂禮物","zh-HK":"🎄 聖誕快樂禮物","es":"🎄 Regalo de Feliz Navidad","pt":"🎄 Presente de Feliz Natal","de":"🎄 Frohe-Weihnachten-Geschenk","fr":"🎄 Cadeau de Joyeux Noël","it":"🎄 Regalo di Buon Natale","ru":"🎄 Подарок к Рождеству","tr":"🎄 Mutlu Noeller Hediyesi","id":"🎄 Hadiah Selamat Natal","th":"🎄 ของขวัญสุขสันต์วันคริสต์มาส","vi":"🎄 Quà Giáng sinh vui vẻ","pl":"🎄 Prezent na Wesołych Świąt","nl":"🎄 Vrolijk Kerstfeest-cadeau"},
  {"ko":"기사님, 메리 크리스마스!\n겨울 축제를 맞아 기사단이 선물을 보내요.\n샘빛 마을 광장의 트리와 눈꽃 요정도 만나 보세요.\n받을 수 있는 날: 12/24 ~ 12/31",
   "en":"Merry Christmas, Knight!\nThe Knights send you a gift for the Winter Festival.\nVisit the tree and the Snowflake Fairy in the Springlight Village square, too.\nClaim by: 12/24 ~ 12/31",
   "ja":"騎士様、メリークリスマス!\n冬祭りに合わせて騎士団からプレゼントです。\n春光村の広場のツリーと雪の妖精にも会いに行ってね。\n受け取り期間: 12/24 ~ 12/31",
   "zh-TW":"騎士大人,聖誕快樂!\n騎士團為冬日慶典送上禮物。\n也去春光村廣場看看聖誕樹和雪花精靈吧。\n可領取期間:12/24 ~ 12/31",
   "zh-HK":"騎士大人,聖誕快樂!\n騎士團為冬日慶典送上禮物。\n都去春光村廣場睇吓聖誕樹同雪花精靈啦。\n可領取期間:12/24 ~ 12/31",
   "es":"¡Feliz Navidad, caballero!\nLa orden te envía un regalo por el Festival de Invierno.\nVisita también el árbol y al Hada de las Nieves en la plaza.\nPuedes reclamarlo: 12/24 ~ 12/31",
   "pt":"Feliz Natal, cavaleiro!\nA ordem envia um presente pelo Festival de Inverno.\nVisite também a árvore e a Fada da Neve na praça.\nResgate entre: 12/24 ~ 12/31",
   "de":"Frohe Weihnachten, Ritter!\nDer Orden schickt dir ein Geschenk zum Winterfest.\nBesuch auch den Baum und die Schneeflockenfee auf dem Dorfplatz.\nAbholbar: 12/24 ~ 12/31",
   "fr":"Joyeux Noël, chevalier !\nL'ordre t'envoie un cadeau pour la Fête d'hiver.\nVa voir aussi le sapin et la Fée des flocons sur la place.\nÀ récupérer : 12/24 ~ 12/31",
   "it":"Buon Natale, cavaliere!\nL'ordine ti invia un regalo per la Festa d'Inverno.\nVisita anche l'albero e la Fata della Neve in piazza.\nDa riscuotere: 12/24 ~ 12/31",
   "ru":"С Рождеством, рыцарь!\nОрден дарит вам подарок к Зимнему фестивалю.\nЗагляните к ёлке и фее снежинок на площади.\nЗабрать можно: 12/24 ~ 12/31",
   "tr":"Mutlu Noeller, şövalye!\nTarikat Kış Festivali için sana hediye gönderdi.\nMeydandaki ağacı ve Kar Perisi'ni de ziyaret et.\nAlma tarihi: 12/24 ~ 12/31",
   "id":"Selamat Natal, Ksatria!\nOrdo mengirim hadiah untuk Festival Musim Dingin.\nKunjungi juga pohon dan Peri Salju di alun-alun.\nBisa diklaim: 12/24 ~ 12/31",
   "th":"สุขสันต์วันคริสต์มาส อัศวิน!\nอัศวินส่งของขวัญเทศกาลฤดูหนาวมาให้\nแวะไปดูต้นไม้และภูตเกล็ดหิมะที่ลานหมู่บ้านด้วยนะ\nรับได้: 12/24 ~ 12/31",
   "vi":"Giáng sinh vui vẻ, Kỵ sĩ!\nĐoàn kỵ sĩ gửi quà mừng Lễ hội mùa đông.\nHãy ghé cây thông và Tiên Bông Tuyết ở quảng trường nhé.\nThời hạn nhận: 12/24 ~ 12/31",
   "pl":"Wesołych Świąt, rycerzu!\nZakon przesyła prezent na Zimowy festiwal.\nOdwiedź też choinkę i Śnieżną wróżkę na placu.\nOdbierz do: 12/24 ~ 12/31",
   "nl":"Vrolijk Kerstfeest, ridder!\nDe orde stuurt je een cadeau voor het Winterfeest.\nBezoek ook de boom en de Sneeuwvlokfee op het plein.\nOphalen: 12/24 ~ 12/31"}),
 ("fest-newyear-2027", "2027-01-01", "2027-01-07",
  {"ko":"🎍 새해 복 많이 받으세요","en":"🎍 Happy New Year Gift","ja":"🎍 新年のプレゼント","zh-TW":"🎍 新年快樂禮物","zh-HK":"🎍 新年快樂禮物","es":"🎍 Regalo de Año Nuevo","pt":"🎍 Presente de Ano Novo","de":"🎍 Neujahrsgeschenk","fr":"🎍 Cadeau du Nouvel An","it":"🎍 Regalo di Capodanno","ru":"🎍 Новогодний подарок","tr":"🎍 Yeni Yıl Hediyesi","id":"🎍 Hadiah Tahun Baru","th":"🎍 ของขวัญปีใหม่","vi":"🎍 Quà mừng năm mới","pl":"🎍 Prezent noworoczny","nl":"🎍 Nieuwjaarscadeau"},
  {"ko":"기사님, 새해 복 많이 받으세요!\n올해도 봉인 기사단과 함께해 주셔서 고마워요.\n겨울 축제는 1월 7일 밤 10시까지예요. 눈꽃 도장도 잊지 마세요!\n받을 수 있는 날: 1/1 ~ 1/7",
   "en":"Happy New Year, Knight!\nThank you for riding with the Knights this year too.\nThe Winter Festival runs until Jan 7. Don't forget your snowflake stamps!\nClaim by: 1/1 ~ 1/7",
   "ja":"騎士様、あけましておめでとうございます!\n今年もよろしくお願いします。\n冬祭りは1月7日まで。雪のスタンプもお忘れなく!\n受け取り期間: 1/1 ~ 1/7",
   "zh-TW":"騎士大人,新年快樂!\n今年也請多多指教。\n冬日慶典到1月7日為止,別忘了雪花集章喔!\n可領取期間:1/1 ~ 1/7",
   "zh-HK":"騎士大人,新年快樂!\n今年都請多多指教。\n冬日慶典到1月7日為止,唔好唔記得雪花集印呀!\n可領取期間:1/1 ~ 1/7",
   "es":"¡Feliz Año Nuevo, caballero!\nGracias por seguir con la orden este año.\nEl Festival de Invierno dura hasta el 7 de enero. ¡No olvides tus sellos!\nPuedes reclamarlo: 1/1 ~ 1/7",
   "pt":"Feliz Ano Novo, cavaleiro!\nObrigado por continuar com a ordem este ano.\nO Festival de Inverno vai até 7 de janeiro. Não esqueça os carimbos!\nResgate entre: 1/1 ~ 1/7",
   "de":"Frohes neues Jahr, Ritter!\nDanke, dass du auch dieses Jahr beim Orden bist.\nDas Winterfest läuft bis zum 7. Januar. Vergiss deine Stempel nicht!\nAbholbar: 1/1 ~ 1/7",
   "fr":"Bonne année, chevalier !\nMerci de rester avec l'ordre cette année encore.\nLa Fête d'hiver dure jusqu'au 7 janvier. N'oublie pas tes tampons !\nÀ récupérer : 1/1 ~ 1/7",
   "it":"Buon anno, cavaliere!\nGrazie per restare con l'ordine anche quest'anno.\nLa Festa d'Inverno dura fino al 7 gennaio. Non dimenticare i timbri!\nDa riscuotere: 1/1 ~ 1/7",
   "ru":"С Новым годом, рыцарь!\nСпасибо, что и в этом году вы с орденом.\nЗимний фестиваль идёт до 7 января. Не забудьте про печати!\nЗабрать можно: 1/1 ~ 1/7",
   "tr":"Mutlu yıllar, şövalye!\nBu yıl da tarikatla olduğun için teşekkürler.\nKış Festivali 7 Ocak'a kadar sürüyor. Damgalarını unutma!\nAlma tarihi: 1/1 ~ 1/7",
   "id":"Selamat Tahun Baru, Ksatria!\nTerima kasih tetap bersama ordo tahun ini.\nFestival Musim Dingin berlangsung sampai 7 Januari. Jangan lupa cap saljumu!\nBisa diklaim: 1/1 ~ 1/7",
   "th":"สวัสดีปีใหม่ อัศวิน!\nขอบคุณที่อยู่กับอัศวินในปีนี้ด้วย\nเทศกาลฤดูหนาวมีถึง 7 ม.ค. อย่าลืมสะสมตรานะ!\nรับได้: 1/1 ~ 1/7",
   "vi":"Chúc mừng năm mới, Kỵ sĩ!\nCảm ơn bạn tiếp tục đồng hành cùng đoàn kỵ sĩ.\nLễ hội mùa đông kéo dài đến 7/1. Đừng quên con dấu nhé!\nThời hạn nhận: 1/1 ~ 1/7",
   "pl":"Szczęśliwego Nowego Roku, rycerzu!\nDzięki, że i w tym roku jesteś z zakonem.\nZimowy festiwal trwa do 7 stycznia. Nie zapomnij o pieczątkach!\nOdbierz do: 1/1 ~ 1/7",
   "nl":"Gelukkig nieuwjaar, ridder!\nBedankt dat je ook dit jaar bij de orde blijft.\nHet Winterfeest loopt tot 7 januari. Vergeet je stempels niet!\nOphalen: 1/1 ~ 1/7"}),
]
d = json.load(open(sys.argv[1], encoding="utf8"))
ids = {g[0] for g in G}
L = [m for m in d.get("mail", []) if m.get("id") not in ids]
for i, a, b, t, body in G:
    assert len(t) == 17 and len(body) == 17
    L.append({"id": i, "date": a, "until": b, "title": t, "body": body, "reward": REWARD})
d["mail"] = L
json.dump(d, open(sys.argv[2], "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(len(L), "mails")
