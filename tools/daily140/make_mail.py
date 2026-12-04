# 우편함 주간 보급품 편지 8주치 → mail.json (main 가지 맨 위에 올리면 앱 우편함에 보여요)
#   python3 tools/daily140/make_mail.py <출력 경로>
import json, sys, datetime as dt
START = dt.date(2026, 12, 3)   # 첫 편지 날짜 (목요일), 7일마다
WEEKS = 8
REWARD = {"dia": 30, "scroll": 3}
TITLE = {"ko":"기사단 주간 보급품","en":"Knights' Weekly Supplies","ja":"騎士団の週間補給品","zh-TW":"騎士團每週補給","zh-HK":"騎士團每週補給","es":"Suministros semanales de la orden","pt":"Suprimentos semanais da ordem","de":"Wöchentlicher Nachschub des Ordens","fr":"Ravitaillement hebdomadaire de l'ordre","it":"Rifornimenti settimanali dell'ordine","ru":"Еженедельные припасы ордена","tr":"Tarikatın haftalık erzakı","id":"Pasokan mingguan ordo","th":"เสบียงประจำสัปดาห์ของอัศวิน","vi":"Tiếp tế hằng tuần của đoàn kỵ sĩ","pl":"Cotygodniowe zaopatrzenie zakonu","nl":"Wekelijkse voorraad van de orde"}
BODY = {
 "ko":"기사님, 이번 주도 수고 많아요!\n기사단이 보급품을 보내 드려요.\n받을 수 있는 날: {a} ~ {b}\n다음 주에도 새 보급품이 와요.",
 "en":"Thanks for your hard work this week, Knight!\nThe Knights have sent you supplies.\nClaim by: {a} ~ {b}\nNew supplies arrive next week too.",
 "ja":"騎士様、今週もお疲れさまです！\n騎士団から補給品をお届けします。\n受け取り期間: {a} ~ {b}\n来週も新しい補給品が届きます。",
 "zh-TW":"騎士大人,這週也辛苦了！\n騎士團送來了補給品。\n可領取期間:{a} ~ {b}\n下週也會送來新的補給品。",
 "zh-HK":"騎士大人,這星期也辛苦了！\n騎士團送來了補給品。\n可領取期間:{a} ~ {b}\n下星期也會送來新的補給品。",
 "es":"¡Gracias por tu esfuerzo esta semana, caballero!\nLa orden te envía suministros.\nPuedes reclamarlos: {a} ~ {b}\nLa próxima semana llegarán más.",
 "pt":"Obrigado pelo esforço esta semana, cavaleiro!\nA ordem enviou suprimentos.\nResgate entre: {a} ~ {b}\nNa próxima semana chegam novos suprimentos.",
 "de":"Danke für deinen Einsatz diese Woche, Ritter!\nDer Orden schickt dir Nachschub.\nAbholbar: {a} ~ {b}\nNächste Woche kommt neuer Nachschub.",
 "fr":"Merci pour tes efforts cette semaine, chevalier !\nL'ordre t'envoie du ravitaillement.\nÀ récupérer : {a} ~ {b}\nDu nouveau ravitaillement arrive la semaine prochaine.",
 "it":"Grazie per l'impegno di questa settimana, cavaliere!\nL'ordine ti invia dei rifornimenti.\nDa riscuotere: {a} ~ {b}\nLa prossima settimana ne arriveranno di nuovi.",
 "ru":"Спасибо за труды на этой неделе, рыцарь!\nОрден прислал вам припасы.\nЗабрать можно: {a} ~ {b}\nНа следующей неделе придут новые.",
 "tr":"Bu haftaki emeğin için teşekkürler, şövalye!\nTarikat sana erzak gönderdi.\nAlma tarihi: {a} ~ {b}\nGelecek hafta yeni erzak gelecek.",
 "id":"Terima kasih atas kerja kerasmu minggu ini, Ksatria!\nOrdo mengirimkan pasokan.\nBisa diklaim: {a} ~ {b}\nMinggu depan pasokan baru datang lagi.",
 "th":"ขอบคุณสำหรับความพยายามสัปดาห์นี้ อัศวิน!\nอัศวินส่งเสบียงมาให้คุณแล้ว\nรับได้: {a} ~ {b}\nสัปดาห์หน้าจะมีเสบียงใหม่มาอีก",
 "vi":"Cảm ơn bạn đã vất vả tuần này, Kỵ sĩ!\nĐoàn kỵ sĩ gửi tiếp tế cho bạn.\nThời hạn nhận: {a} ~ {b}\nTuần sau sẽ có tiếp tế mới.",
 "pl":"Dzięki za trud w tym tygodniu, rycerzu!\nZakon przesyła ci zaopatrzenie.\nOdbierz do: {a} ~ {b}\nW przyszłym tygodniu przyjdzie nowe.",
 "nl":"Bedankt voor je inzet deze week, ridder!\nDe orde stuurt je voorraad.\nOphalen: {a} ~ {b}\nVolgende week komt er nieuwe voorraad."}
mail = []
for w in range(WEEKS):
    a = START + dt.timedelta(days=7 * w); b = a + dt.timedelta(days=6)
    mail.append({"id": "weekly-" + a.isoformat(), "date": a.isoformat(), "until": b.isoformat(),
                 "title": TITLE, "body": {k: v.format(a=a.strftime('%m/%d'), b=b.strftime('%m/%d')) for k, v in BODY.items()},
                 "reward": REWARD})
json.dump({"mail": mail}, open(sys.argv[1], "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(len(mail), mail[0]["date"], "~", mail[-1]["until"])
