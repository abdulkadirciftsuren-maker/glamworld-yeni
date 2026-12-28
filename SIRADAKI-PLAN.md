# ⚡ YENİ OTURUM — ÖNCE BUNU OKU (kullanıcı: "her yeni Code sayfayı bilmiyor, bozuyor, sıfırdan anlattırıyor")

> Bu bölüm, oturumlar arası **süreklilik** için. Yeni gelen Code, sayfayı buradan TANIYARAK başlar; kullanıcıya
> sıfırdan anlattırmaz ve düzeltilenleri bozmaz. **En güncel tam kayıt: `src/buildGecmisi.js` (en üstteki maddeler).**

---

> ✅ **20 Kas 2026 — KAMERA ONAYLANDI:** Telefon uygulamasında "Kamerayla çek" artık kamerayı açıyor (MainActivity onShowFileChooser capture → ACTION_IMAGE/VIDEO_CAPTURE + FileProvider `${applicationId}.dosyalar`). DOKUNMA.
> ✅ **13 Ara 2026 — TEBRİK KARTI ONAYLANDI (B499), DOKUNMA:** `src/tebrikKart.js` tam ekran resim (süs alt köşede/altta, üst boş) + satır satır uzun dua (sadece `s` listeli dualar), renkli italik vurgular, Great Vibes başlık, hilal/lale/ışıltı/ikon. Kullanıcı: "tamam burada bırak". Kâğıt/panel düzeni İSTENMEDİ (silindi).
> ✅ **13 Ara 2026 — DOKUMENTEM ŞERİDİ ONAYLANDI (B500–B503), DOKUNMA:** `src/DokumentemSerit.js` (amblem SVG, 13 dil, dokumentem.com/<dil>/?kaynak=gloxorg, it/ja→en). Uygulamada `AndroidGlox.disSekmeAc` → üstte Custom Tab (?kaynak=gloxorg-app), Dokumentem'in sabit "← GLOXORG'a dön" düğmesi `gloxorg://geri` → GLOXORG olduğu yerden, YENİLENMEDEN. Tarayıcıda yeni sekme. Dış dönüşte otomatik sürüm yenilemesi 3 saat kapalı (gwDisDonus). rel=noreferrer KOYMA (Dokumentem sayımı). Kullanıcı: "denedim oldu güzel".
> 📌 **SIRADAKİ: İLK GİRİŞ TANITIMI** — siteye ilk girene "bu site ne işe yarar": bir cümle vaat + 3–4 büyük düğme (Gloxoo'ya sor, Belge tara/PDF, Kart hazırla, Dokumentem). Önce resimle göster, onay al.
> 🧷 **GENEL KURAL (kullanıcı 21 Kas, HER YERDE):** Hiçbir şey KENDİLİĞİNDEN silinmez. Sayfa yenilenince, Android geri tuşunda, uygulamadan çıkınca yazılan/çekilen her şey hafızada (IndexedDB/localStorage) kalır ve açıldığı yerden devam eder. SİLME her yerde İKİ ADIMLI (önce "silinsin mi?" sorusu). Küçük resme dokunmak AÇAR, asla silmez. ✅ Foto→PDF (B493) yapıldı. ⏳ Sırayla kontrol edilecek: Ayarlar, Glome sohbet taslakları, Gloxoo, Sanal Ayna, diğer Belgeler editörleri.
> 🧾 **B491–B493 Foto→PDF + belge kamerası** (onay bekliyor): `src/BelgeTarayici.js` (çerçeveli kamera, köşe bulma, düzleştirme, pdf-lib ile PDF). Yayın adımında `node scripts/apkKoru.js` UNUTMA.
> ✅ **4 Ara 2026 B497: Gloxoo ses modeli** `gemini-3.8-flash-tts` yapıldı (src/firebase.js SES_MODELLERI); eski `gemini-2.5-flash-preview-tts` 18 Aralık'a kadar yedek. ✅ 19 Ara: eski ad listeden SİLİNDİ (B506), sadece `gemini-3.8-flash-tts` kaldı. Gloxoo susarsa: bu modelin erişimi/adı kontrol edilir.
> 🧾 **20 Kas 2026 — B490 Muhasebe PDF/Excel/Yazdır (onay bekliyor):** ortak `src/dosyaVer.js` (uygulamada AndroidGlox.dosyaVer → İndirilenler/GLOXORG + Aç/Gönder; AndroidGlox.yazdir → PrintManager). Muhasebe/Belgeler tüm dosya çıkışları bu yoldan. Yeni dosya indirme kodu yazarken `dosyaVer` KULLAN (blob indirme uygulamada çalışmaz).

> **28 Ara 2026 notu (B510–B516):** Gloxoo resimleri 3:4 dikey (B515) — kullanıcı denedi, resim geldi ✅. ⛔ App Check'te `useLimitedUseAppCheckTokens` AÇMA: 403 alınca resim/sesi tamamen durdurdu (B516'da kaldırıldı); 403'ün sebebi 21 Ocak 2027'den önce çözülmeli (31 Ara hatırlatması). Gloxoo ses "tak" sesi: B511 yumuşak açılış duruyor; B513 tek ses hattı (AudioContext) Samsung'da patlama yaptı → geri alındı, TEKRAR DENEME. Kalan hafif tak: KÖK SEBEP = telefon her <audio> parçasını kapatırken tık (2 sesli kayıtla kanıtlandı). B513 (MediaElementSource) ve B519 (tek AudioContext + WSOLA) İKİSİ DE BOZDU (patlama arttı / ses doğal değil, cümleler iki kez okundu) → geri alındı. ⛔ Kullanıcı açıkça istemedikçe bu konuya DOKUNMA. Paylaş açılınca ve 40 sn sessizlikte canlı dinleme kapanır (B512, onay bekliyor).

## 📌 8 Kas 2026 — kullanıcının notları (SONRA konuşulacak)
- ✅ Videolardaki siyah/gri perde B459+B460 ile ÇÖZÜLDÜ, kullanıcı onayladı ("normaldir şimdi"). **DOKUNMA:** `kapakIyi`, `src/videoKapak.js`, kapak onarımı.
- 📞 **ARAMA — 8 Kas gece son durum:** Kapalı ekranda arama izin açılınca ÇALIŞTI (bilgisayar→S25). Sonra "bazen çalıyor bazen çalmıyor, telefonu açınca çalmaya başlıyor" (zil haberi uyuyan telefona GEÇ ulaşıyor). Yapılanlar: (1) B464 arama zamanı sunucu saatinden; (2) sunucu: 'arama-bitti' haberleri normal öncelik (Google, bildirimsiz acil haberleri görünce uygulamanın acil haberlerini geciktiriyor). Kullanıcıya: S25 → Ayarlar → Uygulamalar → Gloxorg → Pil → **Kısıtlamasız**. **SIRADAKİ:** yarın tekrar denensin; hâlâ gecikirse uygulamaya "pil kısıtlamasını kaldır" (REQUEST_IGNORE_BATTERY_OPTIMIZATIONS) Türkçe sorusu + Play'de tam ekran amacı beyanı.
- 📵 **REDDET (8 Kas gece):** S25 kapalıyken artık çalıyor (kullanıcı doğruladı). Bildirimdeki Reddet sadece zili susturuyordu → 2.0.23 + B465: Reddet uygulamayı açıp aramayı 'red' yapar, arayan 'reddetti' görür. Kullanıcı 2.0.23'ü gloxorg.com/GLOXORG-kurulum.apk'tan kuracak ve deneyecek. **SONRAKİ BÜYÜK ADIM:** yeni AAB'yi Play'e yükle (+ tam ekran amacı beyanı) → Oppo ve müşterilerde de kapalıyken zil çalar (Oppo'da Play 2.0.15 var, zil özelliği yok).
- 📞 **9 Kas:** Reddet ÇALIŞIYOR (kullanıcı doğruladı, 2.0.23). Kalan: uzun süre sonra İLK arama S25'e geç geliyor (zaman aşımından sonra), sonrakiler normal. Yapılan: 2.0.24 — uygulama açıkken gelen arama haberinde sessiz 2 sn bildirim (Google 'bildirimsiz acil haber' cezası vermesin). Kullanıcıya: Pil → Kısıtlanmamış + Samsung Pil → Arka plan kullanım sınırları → Gloxorg'u uyuyan/derin uyku listesinden çıkar, 'Hiç uyumayan uygulamalar'a ekle. Hâlâ gecikirse: uygulamaya REQUEST_IGNORE_BATTERY_OPTIMIZATIONS Türkçe sorusu.
- ✅ **S25 AYARLARI YAPILDI — TEKRAR SORMA (kullanıcı 9 Kas: "bazı şeyleri unutuyorsun, bu ayarları beraber yaptık"):** Gloxorg → Pil = **Kısıtlanmamış** ✔ (ekran görüntüsüyle doğrulandı); Özel erişim → **Tam ekran uyarıları** = Gloxorg AÇIK ✔. Uyku modundaki: 0. 'Hiç oto. uykuya geçirilmeyen' listesinde Gloxorg YOK ve eklenemiyor (Samsung, Kısıtlanmamış uygulamaları o listede göstermiyor) → AYAR TARAFI TAMAM, kullanıcıyı bir daha menülerde dolaştırma. Kalan: 2.0.24 ile ilk arama testi; hâlâ geç gelirse KOD tarafında çözüm ara (ör. arama haberinde FCM 'notification' + yüksek öncelik birlikte, ya da CallStyle için foreground service).
- ⚠️ **TEST APK GÜNCELLEYİNCE 'Tam ekran uyarıları' İZNİ SIFIRLANIYOR (9 Kas, teşhis kutusu YOK gösterdi):** kapalı ekranda pencere açılmıyorsa ÖNCE teşhis kutusundaki 'Kilit ekranında arama izni' satırına bak → YOK ise altın 'İZİN VER' düğmesi. Play sürümünde tam ekran amacı beyanıyla otomatik gelir. (Fikir: sürüm değişince uygulama izni hemen tekrar sorsun.) Ayrıca 9 Kas: 'arama-bitti' tekrar acil yapıldı (normalde zil durmuyordu).
- 🎬 **10 Kas — VİDEO BİÇİMİ SORUNU (Redmi'de sarı perde, oynamıyor; S25 geç açıyor):** 'mantar' videosu (nqTgxLsSFDNUZCYuW3fY) ve 'Sonbahar hasadı' (4bJlXRb2Qfiydxdq51Vj, 99 MB) **HEVC Main10 10-bit 1080p** → zayıf telefon tarayıcısı çözemiyor. 7 Kas videoları H.264 (sorunsuz). ✅ YAPILDI (kullanıcı ONAY verdi 10 Kas): sunucuda **videoCevir** (functions/index.js, onDocumentWritten gonderiler, ffmpeg-static, HDR→ton eşleme, H.264 720p, orijinal `videoOrijinal`'de kalır, `videoKontrol` işareti). Yeni paylaşımlar otomatik çevrilir. Eski 35 videolu paylaşım `.github/workflows/video-cevir-eski.yml` ile dakikada bir dürtüldü (10 Kas sabah). Örnek: v6fG5cT6 → H.264 720p 6,9 MB. **SONUÇ (10 Kas öğlen): 35 videolu paylaşımın 27'si çevrildi, 8'i zaten uygundu, bitmeyen 0** (Ayna webm klipleri tek sayılı boyut düzeltmesiyle çevrildi). NOT: hikâye ve mesaj videoları henüz çevrilmiyor (sadece gonderiler.video).
- 📞 **10 Kas öğlen — uygulama 2.0.25:** kilitte ANINDA açılan kendi arama ekranı (AramaEkraniActivity: altın zemin, kare foto, kayan ad, Reddet/Cevapla) — eskiden önce sayfa yükleniyordu. ✅ Kullanıcı: 'artık açılıyor'. Redmi→S25 Reddet çalışıyor; bilgisayar→S25 Reddet'te bilgisayar aramaya devam ediyordu → B473 (arayan taraf durumu hemen dinler) — ✅ ONAYLANDI (bilgisayardan da Reddet çalışıyor). ✅ Redmi'de çevrilmiş video AÇILIYOR (video çevirici onaylandı). DOKUNMA.
- 📞 **10 Kas sabah:** S25 kapalıyken yine zil var ama pencere yok. Teşhis: izin VAR. Üst çubukta ☾ (Samsung Uyku modu / Rahatsız etmeyin) → Gloxorg 'Rahatsız etme açıkken izin verilen uygulamalar'a EKLENDİ. **İLERİDE (Play'den sonra) EN SAĞLAM ÇÖZÜM:** Android Telecom **ConnectionService (self-managed)** — WhatsApp/Messenger gibi aramalar telefonun kendi arama sistemine kaydolur, uyku/rahatsız etme ayarlarından etkilenmez.
- ✅ B472: foto ve video gezinme sıraları AYRI (kullanıcı istedi).
- 🚀 **PLAY'E GÖNDERİLDİ (10 Kas 2026 ~15:15):** Üretim 125 (2.0.25) tam sunum + **Tam ekran intent beyanı** ('Arama yapma ve alma', yüklemede önceden izin: EVET) → 'İncelenmekte olan değişiklikler'. İnceleme birkaç saat – 2-3 gün. Onaylanınca Oppo/müşterilerde kapalıyken zil + anında arama ekranı. Uyarı: kod gösterme (R8) dosyası yok — önemsiz. Onaydan sonra: Play sürümünde teşhis kutusunda 'Kilit ekranında arama izni' VAR mı kontrol et.
- 📅 **YARIN (10 Kas) — kullanıcının sırası:** (1) uzun süre sonra İLK aramayı tekrar dene (2.0.24 kurulu, tam ekran izni VAR); (2) sonra yeni AAB'yi **Play Store'a yükle** (+ tam ekran amacı beyanı). ✅ B469/B470 tam ekran foto gezinme (yukarı/aşağı + sağa/sola kaydırma, küçük kaybolan ‹ › düğmeleri) kullanıcı ONAYLADI ("güzel oldu") — DOKUNMA. B471 (gece): videolar da sıraya eklendi — kullanıcı yarın deneyecek.
- ✅ **ONAYLANDI (9 Kas):** B467 — emoji panelinde kalbin üstünde 'Kopyala' artık çıkmıyor (panel user-select:none; balon yazısı seçilebilir kaldı, kısmi kopyalama için). **DOKUNMA.**
- ✅ **ONAYLANDI (9 Kas akşam):** Kapalı ekranda arama penceresi AÇILIYOR, arayan kapatınca zil HEMEN duruyor. **Kalan küçük iş:** uzun süre sonra ilk arama biraz geç gidiyor.
- ✅ **ONAYLANDI (9 Kas):** Sohbetteki arama kayıtlarını silme (B466, basılı tut → 🗑️, gizliAramalar) — kullanıcı denedi, çalışıyor. **DOKUNMA.**
- ✅ **YAPILDI (9 Kas, B468):** Sanal Ayna model seçeneklerinin TAMAMI 12 dile çevrildi (src/ceviriAyna2.js); Ayna taraması eksik 0, genel t() taraması eksik 0.
- 🧷 **SAYFA KAYDIRMA KURALI (B488) — BOZMA:** kaydirBas'ta `yanaKayanSeritMi()` — kendi içinde yana kayan HER şeritte (overflow-x auto/scroll — B489'dan beri TAŞMASA da; tek istisna .kayan-dis yalnız taşıyorsa) parmakla kaydırınca sayfa DEĞİŞMEZ. ✅ KULLANICI ONAYLADI (11 Kas, B489: telefon + bilgisayarda şerit sayfayı değiştirmiyor). Yeni şerit eklerken ayrıca listeye yazmaya gerek yok (kullanıcı: "bu hatayı hep yapıyorsun").
- ✅ **CANLI DERS ÇALIŞIYOR — KULLANICI ONAYLADI (11 Kas, B480) — DOKUNMA:** telefon→bilgisayar ve bilgisayar→telefon yayın açılıyor, yorum + kalp + bitirme özeti + Geçmiş yayınlarım çalışıyor.
  KRİTİK (bozma): (1) izleyici ve yayıncıda `adaptiveStream:false, dynacast:false` (telefon uygulamasında açıkken görüntü gelmiyordu);
  (2) yayıncı 1.5/4/8 sn'de izlerin sunucuya gittiğini kontrol edip gitmeyeni YENİDEN yayınlar (bilgisayarda ilk görüntü yayını sessizce
  başarısız oluyordu — asıl sebep buydu; Glome B440 ile aynı); (3) izleyici 2 sn'de bir görüntü yayınını yoklar, abone değilse ister.
  Bekleme ekranındaki teşhis satırı (1/3-3/3, Yayıncı/Görüntü yayını/Görüntü/Ses) + "Yeniden dene" kalsın (sorun olursa kullanıcı foto atar).
  Sunucu testi: `.github/workflows/canli-yayin-testi.yml` (GitHub'da sahte kameralı yayıncı + izleyici; dosyaya dokunup push'layınca çalışır).
  B481: "kim kalp attı" isim isim eklendi (canliYayinlar/{id}/kalpler/{uid}) — firestore.rules'a kalpler kuralı eklendi; kullanıcı 11 Kas'ta Firebase'e yapıştırıp yayınladı (kalpler okuma 200 doğrulandı). KULLANICI ONAYLADI (Geçmiş'te 'Abdulkadir Ciftsüren ♥3' göründü). B482: bilgisayar yayıncı bazen GÖRÜNTÜYÜ HİÇ göndermiyordu (izleyici teşhisi Görüntü yayını ✗) → yayıncı kontrolü 2. denemeden itibaren kamerayı sıfırdan açıp yeniden yayınlar + yayıncı ekranında Görüntü/Ses ✓✗ + hata satırı. B483: ASIL SEBEP simulcast (bilgisayar 'Görüntü ✓' derken telefon 'Görüntü yayını ✗') → yayıncıda simulcast:false (Glome gibi tek kopya) + gönderilen bayt ölçümü; KATMANLI YAYINI GERİ AÇMA. B484 sayıları: bilgisayarın VP8 kodlayıcısı 0 kare üretiyordu → B485 H.264 de olmadı (yine 0 KB). B486: yayıncı kamera+yayın GLOME İLE BİREBİR AYNI (getUserMedia 640x480 ideal, ham iz LocalVideoTrack'e sarılır, oda sadece adaptiveStream/dynacast kapalı, yayında ek ayar yok). Kullanıcı denemesi bekleniyor. B486 de olmadı (yine 0 KB) → KULLANICI YORULDU, DENEME DÖNGÜSÜ DURDURULDU (B487): deneme yazıları kaldırıldı, sayfa sade; o bilgisayarda yayıncıya 'Telefondan yayın açmayı dene' uyarısı. AÇIK SORU (ileride, kullanıcı isterse): aynı Windows tabletten Glome GÖRÜNTÜLÜ arama şu an telefona görüntü gönderiyor mu? Gönderiyorsa fark canlı yayına özgü (ör. hazırlık önizlemesi/oda bağlanma sırası) → Glome'daki gibi önce odaya bağlanıp SONRA kamera açmayı dene; göndermiyorsa sorun o bilgisayarın kamera/sürücüsü. Telefondan yayın sorunsuz. CEVAP (11 Kas): kullanıcı aynı Windows tabletten telefonu Glome GÖRÜNTÜLÜ aradı → telefonda bilgisayarın görüntüsü YOK (bilgisayar telefonu görüyor). Yani sorun o BİLGİSAYARDA (görüntü gönderemiyor), canlı yayın/Glome kodunda DEĞİL → koda dokunma. Kullanıcıya önerilen: bilgisayarı yeniden başlat, tarayıcıda 'Grafik hızlandırma'yı kapat (donanım kodlayıcısı kare üretmiyor olabilir), sonra tekrar dene. ✅ ÇÖZÜLDÜ: kullanıcı Chrome'da grafik hızlandırmayı KAPATTI → Glome ve canlı yayında bilgisayar görüntüsü telefona gidiyor. Başka bir kullanıcının bilgisayarında 'görüntü gitmiyor' olursa İLK ÖNERİ bu ayar (chrome://settings/system veya edge://settings/system). Yayıncıda kırmızı yazılı 'Yayını bitir' düğmesi. (kullanıcı denemesi bekleniyor) Sıradaki olası iş: video kaydı (Aşama 3).
- ✅ **CANLI DERS KURALLARI YAYINDA (11 Kas):** kullanıcı firestore.rules'u Firebase Console'a yapıştırıp yayınladı (canliYayinlar okuma 200 doğrulandı). Otomatik kural yükleme YOK (GitHub hesabının yetkisi yok) → kural değişirse kullanıcıya GitHub'daki firestore.rules'u kopyala-yapıştır yaptır (Rules sekmesi Chrome çevirisinde "Düzenlemek" görünür). SIRADA: telefonla canlı yayın aç + başka telefondan izle/yorum/kalp testi.
- 🎓 **CANLI AKIŞ YERİNE: CANLI DERS VE DANIŞMANLIK (10 Kas)** — plan: **`CANLI-DERS-PLAN.md`** (kullanıcı kararları bekleniyor: kim yayın açar, Aşama 1 ücretsiz mi, oranlar). AI Danışma Ofisi ayrı konuşmada yürüyor (oturum: 'AI Danışma Ofisi — yeni bağımsız proje').
- 📑 **YENİ BÜYÜK PROJE (10 Kas): AI DANIŞMA OFİSİ** — Canlı Akış'ın yerine, GLOXORG'dan BAĞIMSIZ, Google'da çıkan form bulma/doldurma/indirme sitesi. Ayrıntılı plan: **`AI-DANISMA-OFISI-PLAN.md`** (her oturumda oku). Kullanıcı kararları bekleniyor (marka/alan adı, Stripe, ilk ülkeler, fiyat). Karar gelmeden KOD YAZMA; Canlı Akış sayfasına DOKUNMA.
- 🎬 **Canlı Akış sayfası** (Kısa Videolar + Canlı yayın): kullanıcı "çok basit kalıyor, videoların hepsi görünmüyor; TikTok gibi düşündük ama olmadı" dedi → sayfayı başka bir şeye çevirmeyi **kullanıcıyla SONRA konuşacağız**. Kendiliğinden değiştirme.
- 🐢 Başka telefonlarda hâlâ S25 kadar hızlı değil (kullanıcı yoruldu, şimdilik bekliyor). Asıl çözüm: gönderilerdeki base64 resimleri Storage'a taşımak (kullanıcı onayı gerekli).
- 📞 **ARAMA ÇÖZÜMÜ (8 Kas gece):** Teşhis (B461) S25'te zincirin HER halkasını sağlam gösterdi. Kullanıcı: telefon AÇIKKEN arama çalışıyor; KAPALIYKEN zil var ama ekran siyah. Sebep: Samsung Ayarlar → Uygulamalar → ⋮ → Özel erişim → **"Tam ekran uyarıları"** (+ **"Ekranı aç"**) listesinde Gloxorg KAPALI idi (uygulama izni ömür boyu 1 kez soruyordu). Uygulama 2.0.22: 3 günde bir tekrar sorar + teşhiste VAR/YOK + İzin ver düğmesi. **MÜŞTERİLER İÇİN:** Play Console'da "Tam ekran amacı (USE_FULL_SCREEN_INTENT)" beyanı → arama uygulaması olarak işaretle → izin otomatik gelir. Yeni AAB Play'e yüklenirken YAPILACAK.
- 📞 **Aramalar hiç çalışmıyor + bildirimler bozuk** (8 Kas akşamı): sunucu/bilet/LiveKit GitHub'dan kontrol edildi → SAĞLAM. Kodda 5 Kas'tan beri arama değişikliği yok. B461 teşhis kutusuna ARAMA TESTİ eklendi → kullanıcının fotoğrafı bekleniyor; kırmızı satır bozuk halkayı gösterecek.

## 🟢 6–7 KAS 2026 — ZAYIF TELEFON / IPHONE HIZI + OPPO VERİ SORUNU (B448–B453) ✅ kullanıcı onayladı: "Oppo'da Elit Pazar'da ürünler geldi"
- B448: siyah ekran → AltinCerceve.css html/body altın. B452'de #root ŞEFFAF + index.html #gw-arka z-index:0 (logolu yükleniyor görünür).
- B449: süs resimleri 1024px→256px (çerçeve border-image kesimleri yarıya). B450: harita ön-indirmesi kalktı, ElitePazar/Konum/Adres/Akademi/
  SanalAyna/Muhasebe React.lazy (tembel()), sayaç şeridi (50K/195/4.9/Çevrimiçi) KALDIRILDI, ARA zilin solunda büyüteç, arama TÜM üyelerde (tumKullanicilar 600).
- B451: ⚠️ ÇEVİRİLER DİL BAŞINA AYRI DOSYA: src/dilKaynaklari.js + scripts/dilleriAyir.js → public/diller/<dil>.<özet>.json; ÇEVİRİ DEĞİŞİNCE
  derlemeden önce `node scripts/dilleriAyir.js` (CLAUDE.md'de). main.js 4.2 MB → 2.4 MB. 59 ölü tanım silindi.
- B452: tam ekran video ilk kareye kadar gizli (siyah değil), Vitrin reklamları sadece reklam:true (reklamlariOku), yüklenirken "Yükleniyor".
  public/tani.html = telefon bağlantı testi (gloxorg.com/tani.html).
- B453: OPPO KÖK SEBEP: Play uygulamasının kalıcı Firestore önbelleği bozulup takılıyordu → firebase.js 12 sn cevap yoksa önbelleği siler, 1 kez yeniler.
SIRADAKİ: (1) arama: telefonda karşının görüntüsü + kilitliyken ekran (2.0.20 test edilmedi), cevaplayınca görüntü 7–20 sn geç, Reddet gerçek red;
(2) Play'e yeni AAB (tam ekran bildirim beyanı = arama uygulaması); (3) gerekirse Anasayfa (805 KB) parçalara bölme; Anasayfa.css 632 KB inceltme.

## 🔴🔴 KALDIĞIMIZ YER — 5 KAS 2026 GECE (kullanıcı: "yarın unutma, eksiksiz kaldığımız yerden devam edelim")
**Konu: KAPALIYKEN ARAMA (WhatsApp gibi) — web B447, test uygulaması 2.0.20 (derleme 5 Kas 21:36 UTC başladı).**
Yapılanlar (bugün):
- B445: sunucu `aramaZili/aramaZiliSustur/aramaZiliSilindi` (functions/index.js) → arama başlayınca SADECE `kullanicilar/{uid}.fcmTokensArama`
  (yeni uygulama anahtarları) "arama-gelen" push; web'e GİTMEZ (B170 kuralı). Uygulama: AramaZili.kt (CallStyle Cevapla/Reddet, sürekli zil,
  kilitliyken tam ekran), Cevapla → sayfa `gloxAramaCevapla` ile otomatik açar. Reddet = şimdilik SADECE zili susturur.
- Sunucu yükleme artık OTOMATİK: `.github/workflows/firebase-functions.yml` (functions/** değişince). GitHub secret FIREBASE_SA (kullanıcı 5 Kas ekledi;
  firebase-adminsdk-fbsvc hesabına "Dienstkontonutzer"+"Cloud Functions-Admin" rolleri verildi). Node 22. Eklenti kontrolü yamalı (403 oluyordu).
- B446: telefon gelen aramayı GÖRMÜYORDU (300 kayıt sınırı, "kabul" kayıtları birikmişti) → sorgu `durum=="calliyor"` + eskiAramalariTemizle. ✅ kullanıcı: "artık arıyor".
- 2.0.19: Android 14+ tam ekran izni penceresi ("📞 Aramalar ekrana gelsin"). ✅ kullanıcı: kilitliyken ekran açılıyor.
- B447 + 2.0.20: (1) telefonda karşının (bilgisayarın) GÖRÜNTÜSÜ yoktu → her yeni izde yeni MediaStream. (2) kilitliyken ZİL yoktu + kullanıcı
  "telefonun kendi zil sesi" istiyor → `AndroidGlox.telefonZili(true/false)` (RingtoneManager varsayılan zil + titreşim).
YARIN İLK İŞ:
1. ✅ 2.0.20 derlemesi BAŞARILI (5 Kas 21:39 UTC), sitede GLOXORG-kurulum.apk güncel. Kullanıcıya kur + dene adımları ver:
   (a) kilitliyken ara → ekran açılsın + TELEFON ZİLİ çalsın, (b) uygulama açıkken ara → telefon zili, (c) cevaplayınca telefonda bilgisayarın görüntüsü geliyor mu.
2. SONRAKİ İŞ: cevapladıktan sonra görüntünün 7–20 sn geç gelmesi (ölç + hızlandır; arayan "kabul"den SONRA kamera açıp yayınlıyor — erken hazırlık düşün).
3. Sonra: Reddet düğmesi gerçekten reddetsin (şu an sadece zili susturuyor, arayan 30 sn bekliyor).
4. Sonra: B444 geçici "🔎 Doğal ses hatası" teşhisini SİL (App Check zorunluluğu 5 Kas kaldırıldı; kullanıcı doğal sesi henüz onaylamadı — sor).
5. Hepsi onaylanınca Play'e yeni AAB (GLOXORG-play.aab) yükle — Play "tam ekran bildirim (USE_FULL_SCREEN_INTENT)" beyanı soracak → "arama uygulaması".
6. 7 Aralık hatırlatması kurulu: App Check kurulumu (21 Ocak 2027'de Google yeniden zorunlu yapacak).

## ✅ PLAY'E GÖNDERİLDİ — 1 KAS 2026 — GOOGLE İNCELEMESİ BEKLENİYOR (yeni oturum ÖNCE BUNU OKU)
- Yükleme anahtarı sıfırlaması ONAYLANDI (yeni anahtar SHA1 11:90:52:6A… 28 Eki 19:07 UTC'den beri geçerli).
- Native uygulama Play'deki MEVCUT uygulamanın (com.gloxorg.twa) GÜNCELLEMESİ olarak Üretim'e gönderildi:
  sürüm 115 (2.0.15), targetSdk 36 (Play Ağu 2026'dan beri 36 istiyor — 35 REDDEDİLDİ), 178 ülke + dünyanın geri kalanı,
  tam kullanıma sunma, yönetilen yayınlama KAPALI (onaylanınca kendiliğinden yayınlanır). Üretim erişimi zaten verilmişti.
- Derleme: CI (android-release.yml) her çalışmada İKİ çıktı verir: test APK (com.gloxorg.app, GLOXORG-kurulum.apk) +
  Play AAB (GLOX_PAKET=com.gloxorg.twa, sürüm kodu 100+çalışma no, GLOXORG-play.aab). Hepsi gh-pages'e konur.
  ⚠️ Web deploy'unda (gh-pages -d build) bu 3 dosyayı build/'e kopyala yoksa siteden silinir.
- Android 16: geri tuşu OnBackInvokedCallback ile (geriBas: canGoBack→goBack, yoksa moveTaskToBack). Kullanıcı test etti, çalışıyor.
- Kalan uyarı: "kod gösterme dosyası yok" (minify kapalı) — önemsiz.
- Play'de yakında doldurulacak: Satıcı (tüccar) durumu beyanı (Kas 2026) + ACCESS_FINE_LOCATION beyanı (27 Oca 2027'ye kadar).
- SIRADAKİ İŞLER: (1) diğer telefonlarda (iPhone/zayıf Android) takılma-donma ölçüp hafifletme, (2) uygulama kapalıyken
  Glome araması gelince ZİL çalması (WhatsApp gibi; tip=arama bildirimi + native tam ekran arama bildirimi).

## (ESKİ) PLAY'E YÜKLEME — 26 EKİ 2026 — GOOGLE ONAYI BEKLENİYOR
- **KARAR:** Native sürüm, Play'deki MEVCUT uygulamanın (paket `com.gloxorg.twa`, kapalı test 'alpha', son sürüm **versionCode 4 (4.0.0.0)**, 4 Eyl) GÜNCELLEMESİ olarak yüklenecek. Yeni paket (com.gloxorg.app) ayrı yüklenirse Google 12 testçi/14 gün testi TEKRAR ister → YAPMA. Üretim izni süresiz.
- **YÜKLEME ANAHTARI SIFIRLAMA TALEBİ GÖNDERİLDİ (26 Eki 20:08):** Play Console > Uygulama imzalama > 'Sıfırlama talep edin' + `upload_certificate.pem` (bizim CI anahtarı: SHA-1 `11:90:52:6A:A3:2C:9F:4A:ED:94:B2:6B:98:57:93:87:D2:5C:B8:2F`, SHA-256 `68:00:72:FD:...:DE:0C`). Google 1-2 günde e-posta ile onaylar. Onaydan sonra CI anahtarıyla imzalı AAB yüklenebilir. (PWABuilder'ın 6 paket klasöründeki eski anahtarlar KULLANILMIYOR.)
- **Play uygulama imzalama anahtarı (Google'ınki):** SHA-1 `2A:11:3D:1A:9A:AB:92:84:CD:72:A7:70:A6:AF:53:C2:89:AD:19:09`, SHA-256 `29:70:93:DF:C5:C5:2A:5E:FD:72:...:5A:5B`.
- **FIREBASE (glamworld2) Android uygulamaları KAYITLI:** (1) `com.gloxorg.app` (GLOXORG, test) — SHA-1 11:90:52...; (2) `com.gloxorg.twa` (GLOXORG Play) — SHA-1 2A:11:3D... (Play) + 11:90:52... (bizim). Halka açık isim = GLOXORG. Web client ID `656498925104-45kvtat6gar0b57ei9jbs88c4oplrv6v.apps.googleusercontent.com`.
- **GOOGLE GİRİŞİ (native):** telefon hesabıyla (Credential Manager) ÇALIŞIYOR — kullanıcı doğruladı (GLOXORG logolu hesap seçici). Chrome Custom Tab yolu sadece yedek.
- **ONAY GELİNCE YAPILACAKLAR:** (a) applicationId'yi Play derlemesi için `com.gloxorg.twa` yap (test derlemesi com.gloxorg.app kalsın — kullanıcının telefonunda Play'den TWA kurulu, aynı paketi farklı imzayla üstüne kuramaz); (b) versionCode ≥ 10; (c) MainActivity'deki TEST teşhis penceresini (AlertDialog 'Google girişi') kaldır, yedeğe sessiz geç; (d) AAB üret, kullanıcıya ver, Play Console'da Üretim > yeni sürüm ekran ekran. NOT: TWA→native geçişinde kullanıcılar bir kere yeniden giriş yapar (Chrome verisi WebView'e taşınmaz).
- **B426:** arka plana atınca video/Gloxoo susar (Glome araması sürer) — kullanıcı test ediyor.
- **SIRADAKİ (onay beklerken):** sayfanın parça parça değil tek seferde açılması; bekleyen eski işler (Firma Reklamı açıklama alanı, ürün foto sırası).

---
## 📱 NATIVE UYGULAMA (com.gloxorg.app) — 24 EKİ 2026 — KULLANICI YARINA KADAR TEST EDİYOR
- **NEDEN:** Play'deki TWA (com.gloxorg.twa) arka planda telefon motoru öldürünce SARI PERDE'de kalıyordu (web tarafında çözülemez). Native WebView kabuğu `android/` (MainActivity.kt) `onRenderProcessGone` ile kendini diriltir. Kullanıcı e-posta hesabıyla 3 saat sonra açtı → **sarı perde ÇÖZÜLDÜ**.
- **GOOGLE GİRİŞİ (B422):** WebView içinde Google girişi ÇALIŞMAZ (popup geri konuşamıyor, redirect "missing initial state"). Çözüm: `window.AndroidGlox.googleGiris()` → Chrome Custom Tab'de `public/glox-google.html` (signInWithRedirect) → idToken `intent://giris?t=...;package=com.gloxorg.app` ile uygulamaya → `window.gloxNativeGoogle` → signInWithCredential. Firebase/SHA-1 ayarı GEREKMEZ. Telefonda HENÜZ DOĞRULANMADI.
- **B423:** native 30 dk zorla yenileme KALDIRILDI; Firestore `persistentLocalCache` (içerik telefonda, anında açılış). **B424:** sw.js ana sayfa kabuğu (index.html + açılış JS/CSS) saklanır → internet yokken bile açılır (net::ERR_FAILED bitti); native `onReceivedError` → logolu örtü + otomatik tekrar.
- **İMZA:** CI (`.github/workflows/android-release.yml`) bir önceki başarılı derlemenin artifact'ındaki anahtarı yeniden kullanır → aynı imza (SHA-256 `68:00:72:FD:...:DE:0C`), kullanıcı SİLMEDEN üstüne kurar. Şifre gloxorg2026, alias gloxorg; .jks kullanıcıya verildi. Artifact 90 gün tutulur — Play'e yüklemeden önce `KEYSTORE_B64` GitHub secret'ı kalıcı yapılmalı (Code secret yazamıyor, kullanıcıya yaptırılacak). APK/AAB: gh-pages `GLOXORG-kurulum.apk` / `GLOXORG.aab`.
- **SIRADAKİ:** Kullanıcı yarın sonucu söyleyecek (arka plandan dönüş + Google girişi). Sorunsuzsa → AAB'yi Play'e yükleme (yeni uygulama, ekran ekran rehberlik).
- **⛔ KULLANICI KARARI:** Açılış animasyonunun (intro) SİYAH zemini KALSIN, ELLEME (24 Eki).

---
## 🔐 GOOGLE GİRİŞİ — AYNI-ADRES (same-origin) KURULUMU — 16 EKİ 2026 — ⛔ SAKIN BOZMA
- **ÇÖZÜLDÜ (kullanıcı telefonla doğruladı, A13.B395):** Google ile giriş artık Android uygulamasında (TWA) **İLK dokunuşta** açılıyor. 1,5 yıllık "Google ilk seferde girmiyor, 2. seferde giriyor / sarı perde" derdi KÖKTEN bitti.
- **NASIL:** `src/firebase.js` → `authDomain: "auth.gloxorg.com"` (ESKİ: `glamworld2.firebaseapp.com`). Uygulama gloxorg.com, giriş kapısı auth.gloxorg.com → AYNI site → TWA/WebView'de 3rd-party storage engeli YOK → ilk dokunuşta girer. (Firebase resmi çözümü: "redirect-best-practices".)
- **KURULUM (hepsi yapıldı, KALICI — tekrar yapmaya gerek yok):** (1) Firebase Hosting'de `glamworld2` sitesine `auth.gloxorg.com` özel alan adı bağlı. (2) Namecheap DNS: host `auth` → CNAME → `glamworld2.web.app`. (3) Google SSL sertifikası hazır (https://auth.gloxorg.com/__/auth/handler → 200). (4) Firebase Auth yetkili alan adlarında `auth.gloxorg.com` var. (5) Google Cloud OAuth istemcisi ("Web client auto created by Google Service") → **Yetkili yönlendirme URI:** `https://auth.gloxorg.com/__/auth/handler` + **JS kaynak:** `https://auth.gloxorg.com`.
- **⛔ SAKIN authDomain'i geri `glamworld2.firebaseapp.com` YAPMA** (ilk-dokunuş bozulur, 2. dokunuşa döner). Başka adrese çevireceksen ÖNCE o adres için yukarıdaki 5 adımı (özellikle OAuth redirect URI) yap, yoksa Google "Hata 400: redirect_uri_mismatch" → HİÇ giriş olmaz (bunu bir kez yaşadık, B393→B394 geri aldık).
- **GERİ ALMA (acil, bir şey bozulursa):** `src/firebase.js` → authDomain = `"glamworld2.firebaseapp.com"` → yayınla → 2. dokunuşla çalışan eski hale döner (daha kötü değil).
- **Kurulum dosyaları (repoda duruyor, ZARARSIZ):** `.github/workflows/firebase-hosting-auth.yml` + `authgate/` + `firebase.authgate.json` — bir kerelik kurulum içindi; normal app deploy'da tetiklenmez (GitHub secret `FIREBASE_SA` silindi, hizmet hesabı anahtarı iptal edildi). İstenirse silinebilir, şart değil. Yeniden kurulum gerekirse yeni anahtar + secret lazım.
- **YENİ GOOGLE KULLANICISI:** App.js onAuthStateChanged → profil yoksa Google bilgisiyle (isim/soyisim/eposta/foto) OTOMATİK `musteri` profili oluşturur (kullanicilar koleksiyonu); form çıkmaz, direkt ana sayfa. (B385'ten beri, korunuyor.)

---
## 📌 BEKLEYEN İŞ — TAM EKRAN (TWA assetlinks) — 8 EKİ 2026 (UNUTMA, kullanıcıyı TEKRAR GEZDİRME)
- **SORUN:** Play Store'dan kurulu uygulama (TWA, paket `com.gloxorg.twa`) üstte **"gloxorg.com" çubuğu** gösteriyor, TAM EKRAN değil (üst saat + alt Android şeridi gizlenmiyor). Kaldır-kur DENENDİ, düzelmedi.
- **SİTE TARAFI DOĞRU (DOĞRULANDI):** `gloxorg.com/.well-known/assetlinks.json` sunuluyor; Google Digital Asset Links API ile kontrol edildi (8 Eki) → dosya okunuyor, paket `com.gloxorg.twa`, **2 SHA-256** var: `0D:B0:B7:22:...:1B:91` ve `34:29:6F:16:...:C6:98`. manifest.json `display:fullscreen` DE DOĞRU.
- **EKSİK OLAN TEK ŞEY:** Bu 2 anahtardan hiçbiri Google'ın uygulamayı imzaladığı **Play App Signing** anahtarı DEĞİL → o 3. SHA-256 `assetlinks.json`'a eklenmeli (public + build, sonra deploy + kullanıcı kaldır-kur).
- **O ANAHTAR NEREDE:** Play Console → GLOXORG → **App signing / Uygulama imzalama** ("App signing key certificate" → SHA-256). Google bu sayfayı TAŞIMIŞ (app-list'e geri atıyor). Bir dahaki sefere üstteki ARAMA'ya "imzalama"/"app signing" yaz. **Kullanıcıyı uzun uzun gezdirme — ya doğrudan yolu bul ya da üretimden sonraya bırak.**
- **ÇOK ÖNEMLİ:** KOZMETİK — **Google Play testini ETKİLEMEZ** (testçiler çubukla da kullanır). Üretimden SONRA bile yapılabilir. Acelesi YOK.

---
## 🟢 GÜNCEL DURUM — 21 EYL 2026 (yeni oturum ÖNCE BUNU OKU)
- **Glome araması KENDİ sunucumuzdan (LiveKit) çalışıyor** — Metered tamamen bırakıldı. 1'e1 sesli+görüntülü ÇALIŞIYOR (kullanıcı iki telefonda test etti, "her şey normal" dedi). Sürüm **A13.B281**.
- **BİTENLER (bugün):** (1) Anasayfa.js arama kodu ham WebRTC→`livekit-client` (livekitBaglan/livekitYayinla; oda adı=arama id; Firebase sadece zil/durum). (2) ZİL: gerçek gömülü WAV, gelen (melodik `ZIL_GELEN`) ≠ giden (ringback `ZIL_GIDEN`) — `src/zilSesi.js`. (3) adaptiveStream/dynacast KAPALI (siyah perde/donma çözüldü). (4) baglaUzakMedya her seferinde yeniden bağlar (video render). (5) Arayan odaya erkenden mikrofonsuz bağlanır, kabulde yayınlar. (6) aramaKapat başında zilDurdur (reddedince/kapatınca zil susar). (7) Görüşmede CANLI SÜRE SAYACI (dk:sn) — `aramaSayacBicim`. (8) Kabulde medyaAl‖livekitBaglan paralel.
- **⚠️ KALAN SORUN (yarın İLK İŞ):** Gelen aramayı KABUL edince konuşma hâlâ **~6-7 sn geç açılıyor** (kullanıcı net söyledi). Paralel yapmak yetmedi. **YARIN DENENECEK fikirler:** (a) ARANAN tarafı da gelen çağrı gelir gelmez (gelenArama set olunca) odaya MİKROFONSUZ ERKENDEN bağla (token+WS ısınsın), kabulde sadece medyaAl+yayınla → kabul anı ~anında olur; reddedince bağlantıyı kapat. (b) Token'ı önceden al/önbellekle. (c) LiveKit sunucu bölgesi/TURN gecikmesi mi? `docker logs` + latency bak. (d) medyaAl kısıtlarını (video 640x480) düşürüp ilk kareyi hızlandır. (e) Belki asıl gecikme ARAYANIN kabulden sonra medyaAl+publish yapması → arayan da erkenden (sessiz) yayına hazır olsun ya da kabul sinyalini beklemeden publish etsin. Ölç, sonra uygula.
- **✅ FAZ 3 İLK SÜRÜM YAYINLANDI (22 Eyl, A13.B284):** 10 kişilik GRUP görüşmesi. Glome "Gruplar" sekmesi = grup arama başlatma (çok-seçim). Ortak oda + herkese davet (aramaOlustur oda alanı) + izgara UI (GrupKare modül bileşeni, LiveKit track attach). 1'e1 BOZULMADI. ⚠️ Henüz gerçek 3+ kişi ile test EDİLMEDİ — kullanıcı test edecek; aksaklık gelirse düzeltilecek. İlgili: grupAramaBaslat/grupKatil/grupLivekitBaglan/grupAramaKapat, GrupKare (Anasayfa.js), aramaOlustur oda (veri.js), .grup-* + .mm-grup-* (Anasayfa.css).
- **B285 (22 Eyl akşam) düzeltmeler:** grup DONMA sebebi = adaptiveStream/dynacast grupta KAPALIYDI → AÇILDI (akıcı). "Aranıyor…" göstergesi + ringback + davetli isimleri eklendi. Kullanıcı henüz gerçek kişiyle test edemedi (akşam, yalnız).

## 🔴 GRUP ARAMASI DÜZELTMELERİ (kullanıcı 22 Eyl gece)
1. **✅ AYNA (B286):** grup-kare-ben video `ayna` class + CSS scaleX(-1). Kendi karen aynalı, uzak kareler değil. YAPILDI.
2. **✅ HER KATILIMCININ SÜRESİ (B286):** _sureBicim + GrupKare mount sayacı + grupSaniye (self) → her karede dk:sn rozet. YAPILDI.
3. **🔴 ÇOK GECİKME (KRİTİK — test bekliyor):** Hareket karşıda 20-25 sn sonra. ANORMAL. Kullanıcı B285 ÖNCESİ (adaptiveStream KAPALI) test etti → B285/B286'da AÇIK → tekrar test edilecek. Hâlâ 20-25 sn ise: LiveKit sunucu bölgesi/kaynak (Nürnberg; kullanıcı Ukrayna — yakın, sorun olmamalı), publish kalite/simulcast, TURN zorlaması araştır. GERÇEK kişi/2 sekme ile ölç.

## 🟣🟣 SIRADAKI BÜYÜK İŞ — GERÇEK/KALICI GRUP (kullanıcı 22 Eyl net istedi: "dandik yapma")
Kullanıcı sadece anlık grup ARAMASI değil, **WhatsApp gibi kalıcı GRUP** istiyor:
- **Grup KALICI olacak** (kurunca hafızada kalır, listede durur) — Firestore yeni `gruplar` koleksiyonu: {id, ad, foto?, uyeler:[uid], olusturan, olusturmaMs}.
- **Grubun bir İSMİ olacak** (kurarken isim verilir; foto da eklenebilir).
- **Grup SOHBETİ:** grup içinde mesaj + FOTO + VIDEO gönderilebilir (grup mesajları — mevcut 1'e1 mesaj sistemi aliciUid ile; grup için `grupId`li mesaj gerek: ya mesajlar'a grupId alanı + grup sorgusu, ya `grupMesajlar` alt koleksiyonu). Medya yükleme mevcut (gorselYukle/videoYukle) reuse.
- **Grup GÖRÜŞMESİ:** grubun içinden "Görüntülü ara" → tüm üyelere davet (mevcut grupAramaBaslat/oda mantığı reuse; davetliler = grup üyeleri).
- **Glome "Gruplar" sekmesi:** grup LİSTESİ (kurulmuş gruplar) + "Yeni grup kur" (isim + üye seç). Gruba dokun → grup sohbeti açılır (üstte "Görüntülü ara" düğmesi).
- **In-call "kişi davet et" düğmesi** (kullanıcı istedi: arama sırasında başkasını çağır) → grupKisiDavet(oda).
- ⚠️ BÜYÜK ama çoğu YALNIZ test edilebilir (grup kur, isim ver, mesaj/foto at, kapat-aç kalıcı mı bak). Arama kısmı için kişi gerekir.
- ⚠️ Ayrıca kullanıcı gözlemi: grup aramada gelen tarafta çağrı GEÇ/GÖRÜNMÜYOR olabildi (Firestore listener gecikmesi?) — grup üyelerine davet + bildirim yolunu sağlamlaştır.
- **⛔ NATIVE ZİL/HOPARLÖR:** Web uygulaması Android sistem zilini/hoparlör yönlendirmesini ZORLAYAMAZ (native'e özel). "Beni ararken ses ahizeden geliyor" = Android bir kez mikrofon kullanınca sesi ahizeye kilitliyor, web geri çeviremez → tam çözüm NATIVE uygulama (planda). Kullanıcıya dürüst söylendi.

## 🔑🔑 PARLAMA — 22 EYL 2026 DERİN TEŞHİS (kullanıcının kendi kanıtlarıyla)
- **KANITLAR:** (a) PİL TASARRUFU modunda parlama DURUYOR, (b) EKRAN KAYDI yaparken YOK, (c) BİLGİSAYARDA YOK. Telefon = **Samsung S25 Ultra, ekran QHD+ (3120x1440), Pürüzsüz hareket=Adaptif (120Hz).**
- **60 Hz TEK BAŞINA DÜZELTMEDİ** (kullanıcı elle "Standart/60Hz" yaptı, parlama sürdü) → sebep sadece yenileme hızı DEĞİL.
- **GÜÇLÜ TEORİ = GPU YÜKÜ / ÇÖZÜNÜRLÜK:** QHD+ (3120x1440) devasa; WebView bu çözünürlükte kaydırırken fotoğrafları/tile'ları yeniden çizmeye yetişemiyor → bir an SARI zemin sonra foto = parlama; avatarlar titriyor. Pil tasarrufu SADECE Hz'i değil ÇÖZÜNÜRLÜĞÜ de (QHD+→FHD+) düşürdüğü için parlamayı durdurdu; ekran kaydı da düşük-res/farklı kompozisyon yolu kullanıyor. Bu yüzden 60Hz tek başına yetmedi (çözünürlük hâlâ QHD+).
- **✅✅ KANITLANDI (22 Eyl):** Kullanıcı FHD+ (2340x1080) yaptı → **PARLAMA TAMAMEN GİTTİ.** Kök sebep KESİN: QHD+ (3120x1440) GPU rasterizasyon yükü, WebView yetişemiyor. Çözüm (kullanıcı cihazı): FHD+. Kod tarafında ÇÖZÜLEMEZ (web/WebView sınırı).
- **ÖNEMLİ NETLİK (kullanıcıya söylendi):** Play Store'daki uygulama NATIVE DEĞİL — TWA (web sitesini WebView'de açan kılıf). O yüzden parlama kılıfta da var. QHD+'da bile pürüzsüz = GERÇEK NATIVE uygulama gerekir (planda). Çoğu telefon FHD → sorun yok/az; S25 Ultra bile fabrika FHD+ gelir → azınlık uç durum. **Parlama için web tarafında ARTIK UĞRAŞMA (çözülmez, kullanıcıyı yorar).**
- **BELİRTİ NETLEŞTİ (kullanıcı):** parlama özellikle GÖRSELLERDE — Işıltını Göster şerit kapakları (kaybolup gelince sarı→foto) + akış paylaşımlarında GÖNDEREN AVATARI titriyor. = mobil WebView'in belleği azınca ekran-dışı çözülmüş görselleri ATIP geri gelince yeniden çözmesi (image decode eviction). Bilgisayarda bol RAM → olmuyor.
- **KOD TARAFI ⛔:** Geçmiş kod denemeleri (translateZ/GPU B253/263, native scroll B265, DOM-ref B267) HEP DAHA KÖTÜ yaptı; körlemesine DENEME. Tek "zararsız" yön = görselleri KÜÇÜK servis etmek (B270 resimKucult, Cloudinary) → avatar + şerit kapaklarına da uygulanabilir (bellek baskısını azaltır, riski yok) AMA kökten çözmez. Kalıcı çözüm = NATIVE uygulama.

## 🗺️ ALTYAPI HARİTASI (nerede ne var — Code bunu bilsin, kullanıcıya sormasın; kullanıcı: "bunları bir yere kaydet")
- **Domain: gloxorg.com** → **Namecheap**'te kayıtlı (registrar: NameCheap). DNS de Namecheap'te (İsim sunucuları: `dns1.registrar-servers.com` / `dns2.registrar-servers.com` = Namecheap BasicDNS). Oluşturuldu 4 Tem 2026, bitiş 4 Tem 2027. → **DNS kaydı eklenecek yer = Namecheap → Domain List → gloxorg.com → Manage → Advanced DNS.**
- **Site (web):** GitHub Pages (gloxorg.com A kaydı 185.199.10x.153'e bakıyor; gh-pages ile deploy). ⛔ Namecheap'teki GitHub A kayıtlarına DOKUNMA.
- **Cloudflare:** Hesap var ama SADECE **Workers** (gloxorg-ai = Gloxoo yapay zekâ köprüsü, `gloxorg-ai.abdulkadirciftsuren.workers.dev`; ayrıca gloxorg-adres, groxorg-ai vb.). Domain DNS'i Cloudflare'de DEĞİL. (LiveKit token uç noktası buraya, Workers'a eklenebilir.)
- **Hetzner (canlı görüşme sunucusu):** Sunucu **ubuntu-4gb-nbg1-1**, tip **CPX22** (2 vCPU/4GB/80GB), Nürnberg, **IPv4: 2.28.231.103** (kullanıcı teyit edecek), Ubuntu 24.04. Hesap bakiyesi 25€ (~1 ay, ~€23,79/ay). Root şifresi kullanıcının Gmail'inde. LiveKit BURAYA kurulacak.
- **LiveKit alt alan adı (planlanan):** **canli.gloxorg.com** → A kaydı **2.28.231.103** (Namecheap Advanced DNS'te, TTL Automatic). Namecheap'te "proxy" kavramı yok, düz A kaydı.
- **Firebase:** proje glamworld2 / gen-lang-client-0534452347 (Gloxoo resim = Google Gemini, ön ödeme). Cloudinary: cloud `dqtclc035` (video/resim). (Detay buildGecmisi.)

---
## 📌 GELECEK — KESİN YAPILACAK (kullanıcı 19 Eyl'de "bir yere yaz, sonra kesinlikle yapılacak" dedi)
### 1) NATIVE UYGULAMA (Android/iOS) — parlama/akıcılık KÖK ÇÖZÜM
- Şu an GLOXORG bir **web sitesi + Android kılıfı (TWA)**. Web kılıfı, fotoğrafları ekran dışına çıkınca hafızadan atıp geri gelince yeniden çiziyor → **fotoğraf paylaşımı parlaması** (video parlamıyor çünkü ayrı katmanda). Bu, web kılıfının **temel sınırı**; CSS/tahmin ile çözülmüyor (B253/254/263/265/267/270/272/273 hepsi denendi, çözmedi).
- **Kusursuz akıcılık (TikTok/Instagram gibi) = gerçek NATIVE uygulama.** Sıfırdan ayrı yazılım (Ayna/Gloxoo/akış/mesaj/profil hepsi baştan). Büyük, uzun, maliyetli → profesyonel ekip. **NE ZAMAN:** uygulama büyüyünce/kullanıcı+gelir olunca. Kullanıcı: "kesinlikle yapılacak, unutma."
- Ara adım: Code'un giriş sonrası ana sayfayı **test edebileceği bir düzenek** kurulursa, parlama GÖREREK azaltılabilir (native'e göre küçük iş).

### 2) 🟢🟢 KENDİ CANLI GÖRÜŞME SİSTEMİMİZ = LiveKit (1'e1 + 10 KİŞİLİK GRUP)

> ## ✅✅ FAZ 1 TAMAMLANDI — 20 EYL 2026: LiveKit SUNUCUSU KURULDU ve ÇALIŞIYOR (KANITLANDI)
> - **Sunucu (Hetzner):** ubuntu-4gb-nbg1-1, CPX22 (2vCPU/4GB/80GB), Nürnberg, **IPv4: 2.28.231.103**, Ubuntu 24.04. Root şifresi DEĞİŞTİRİLDİ (yeni şifre kullanıcının notunda; depoya YAZILMADI).
> - **Kurulum:** Docker + `docker compose` ile `~/canli.gloxorg.com/` klasöründe çalışıyor (3 kap: **livekit-server**, **caddy** [otomatik TLS], **redis**). `docker compose up -d` ile ayakta. Yeniden başlatma: aynı klasörde `docker compose up -d`; durum: `docker compose ps`.
> - **Adresler:** signaling/wss = **`wss://canli.gloxorg.com`** ; TURN = **turn.gloxorg.com** (ikisi de A kaydı → 2.28.231.103, Namecheap Advanced DNS).
> - **TLS:** Caddy Let's Encrypt sertifikasını OTOMATİK aldı. **Test KANITI:** sunucuda `curl https://canli.gloxorg.com` → **`OK`** döndü (DNS + sertifika + LiveKit üçü de çalışıyor).
> - **API anahtarları:** Server URL `wss://canli.gloxorg.com`, **API Key `APIyVSD9mLtAPMv`**. ⚠️ **API SECRET depoya YAZILMADI** (GitHub public olabilir) — secret sunucuda `~/canli.gloxorg.com/livekit.yaml` içinde + kullanıcının notunda. Token üretiminde Cloudflare Worker'a **secret olarak** (koda gömmeden) eklenecek.
> - **Portlar:** 443/80 TCP (wss+ACME, Caddy), 7881 TCP, 3478 UDP (TURN), 50000-60000 UDP (medya). Hetzner Cloud firewall varsayılan KAPALI (hepsi açık); ufw kurulu değil.
> - **SIRADAKİ = FAZ 2** (aşağıda): Worker'a token uç noktası + `livekit-client` ile 1'e1 aramayı LiveKit'e taşı.

> ## ✅✅ FAZ 2 — SUNUCU/KÖPRÜ TARAFI TAMAMLANDI — 20 EYL 2026: LiveKit BİLET UÇU YAYINDA (KANITLANDI)
> - **Cloudflare Worker `gloxorg-ai`** güncellendi: eski 5 iş (sohbet/ses→yazı/yazı→ses/görsel/web arama) KORUNDU + **6. iş = LiveKit bileti** eklendi. Kaynak: **`worker/gloxorg-ai.js`** (repo artık canlı sürümle EŞİT; eski `kopru/` kopyası KULLANILMIYOR).
> - **Bilet isteği:** site `POST {livekitOda, kimlik, ad}` gönderir → Worker `{token, url, kimlik}` döner. Bilet HS256/JWT, `video` grant (roomJoin/canPublish/canSubscribe). Test: `curl -X POST .../gloxorg-ai... -d '{"livekitOda":"test","kimlik":"deneme"}'` → geçerli token döndü ✅. Yapay zekâ testi de çalıştı (secret'lar korunmuş) ✅.
> - **Cloudflare env (Settings > Variables and Secrets):** `LIVEKIT_API_KEY`=APIyVSD9mLtAPMv (Değişken), `LIVEKIT_URL`=wss://canli.gloxorg.com (Değişken), `LIVEKIT_API_SECRET` (Gizli/secret) + eski ANTHROPIC_API_KEY, OPENAI_API_KEY (Gizli). `wrangler deploy` secret'lara DOKUNMAZ.
> - **⚠️ YÜKLEME YÖNTEMİ (ÖNEMLİ — Code bunu bilsin):** Cloudflare **web editörü SALT-OKUNUR** (worker daha önce wrangler ile yüklendiği için) → panodan yapıştırma/silme ÇALIŞMAZ. Ayrıca bu ortamdan (Code) api.cloudflare.com ENGELLİ. **Yükleme = kullanıcının Hetzner sunucusundan wrangler ile:** repo public → sunucuda `~/glox`e `worker/gloxorg-ai.js` + `worker/wrangler.toml` indir (raw.githubusercontent `refs/heads/<dal>` formu), sonra Docker'la: `read -rp ... CFTOKEN; export CLOUDFLARE_API_TOKEN CLOUDFLARE_ACCOUNT_ID=787a12ea4af675265db62625b103a5d7; docker run --rm -e CLOUDFLARE_API_TOKEN -e CLOUDFLARE_ACCOUNT_ID -v "$PWD":/w -w /w node:20-slim sh -c "npx --yes wrangler@4 deploy"`. **CLOUDFLARE_ACCOUNT_ID=787a12ea4af675265db62625b103a5d7.** API token = kullanıcı Cloudflare → Profil → API Tokens → "Edit Cloudflare Workers" şablonu ile üretir (`cfut_...`). Kullanıcının cihazında tablet klavyesiyle web editörü/kopyala-yapıştır zor → hep bu yol.
> - **SIRADAKİ = FAZ 2 ÖN YÜZ + FAZ 3:** `livekit-client` ile Glome aramasını LiveKit'e taşı (aşağıda), sonra 10 kişilik grup UI.

#### (ARŞİV — Faz 1 planı, kullanıcı 19 Eyl'de "bir yere yaz, sonra kesinlikle yapılacak" dedi)
- **KARAR (19 Eyl, kullanıcı):** Metered.ca (ücretsiz TURN, kota doldu → aramalar kesildi) BIRAKILACAK. Cloudflare de reddedildi ("büyüyünce yine kullanıma göre para"). Kullanıcı KENDİ sistemimizi istedi. + Müşteri **GRUP görüşmesi** istiyor → **en fazla 10 kişilik grup** (kullanıcı net söyledi).
- **⚠️ KRİTİK KARAR — coturn DEĞİL, LiveKit:** coturn sadece 1'e1 relay yapar; GRUP görüşmesi YAPAMAZ (grup için SFU=medya sunucusu şart). Bu yüzden coturn kurup sonra atmak yerine DOĞRUDAN **LiveKit** (açık kaynak, self-host SFU) kuruyoruz → hem 1'e1 (Metered'i tamamen bırakır) hem 10 kişilik grubu yapar, KENDİ sunucumuzda, SABİT aylık ücret.
- **GEREKENLER:** (a) VPS — Hetzner **CPX31 (4 vCPU/8GB, ~€15/ay)** öneri (10 kişilik grup + birkaç eşzamanlı oda için; başlangıçta CPX21 ~€8/ay da denenebilir), Ubuntu 24.04, ~20TB bant dahil. (b) Alt alan adı: **canli.gloxorg.com** (DNS Cloudflare'de → A kaydı VPS IP'sine; turน/wss için). (c) TLS (Let's Encrypt; LiveKit'in kendi generate + Caddy'si halleder). (d) LiveKit API key/secret (kurulumda üretilir).
- **PORTLAR (VPS güvenlik duvarı):** 443 TCP (wss/signaling, Caddy), 7881 TCP, 50000-60000 UDP (medya) — veya LiveKit tek-port UDP modu. Kurulum dokümanına göre ayarla.
- **TOKEN (ÖNEMLİ):** LiveKit odaya girişte JWT "access token" ister; secret SUNUCU tarafında olmalı (client'ta OLMAZ). Kullanıcının ZATEN Cloudflare Worker'ı var (`gloxorg-ai.abdulkadirciftsuren.workers.dev`) → token üretimini oraya (veya ayrı küçük uç) ekle.
- **KOD TARAFI (Code'un işi, BÜYÜK):** Glome araması şu an HAM WebRTC 1'e1 (Anasayfa.js: ICE_SUNUCULAR ~3677, pcOlustur, aramaBaslat/KabulEt, gelenAramalariDinle vb.). Bunu **LiveKit JS SDK (livekit-client)** ile YENİDEN yazmak gerekir. ⚠️ ÇALIŞAN 1'e1 aramayı bozmadan, dikkatli, AŞAMALI: 
  - **Faz 1:** VPS + LiveKit + TLS kur, LiveKit'in kendi demo/test sayfasıyla sunucu çalışıyor mu doğrula.
  - **Faz 2:** Worker'a token uç noktası + `livekit-client` ile GLOXORG'da 1'e1 aramayı LiveKit'e taşı, iki cihazda (farklı ağ) test. Metered'i bırak.
  - **Faz 3:** 10 kişilik GRUP görüşmesi UI'si (Glome'da) + test.
- **MALİYET:** 1 VPS (~€8-15/ay sabit), domain zaten var, Worker zaten var (ücretsiz kota). Kullanıcı: "büyüyünce kullanıma göre para vermek istemiyorum" → sabit VPS bunu karşılar (büyürse daha güçlü VPS'e geçilir).
- **KULLANICININ YARIN HAZIR EDECEĞİ:** ödeme kartı (VPS kiralamak için). Gerisini Code adım adım yönetecek (hangi VPS, hangi komutlar copy-paste, DNS kaydı, kod). Kullanıcı teknik değil → komutlar TEK TEK, sade, Türkçe açıklamayla verilecek; mümkünse VPS'in TARAYICI konsolu (SSH uygulaması gerekmesin) kullanılacak.
- **DÜRÜST BEKLENTİ:** Bu 1 seansta bitmez, muhtemelen 1-2 gün/birkaç seans. Aceleye getirme; her fazı kullanıcı test edip onaylasın. Çalışan 1'e1 aramayı yeni sistem test edilene kadar BOZMA.

---
## ⚠️⚠️ 19 Eyl 2026 — NATIVE SCROLL DENENDİ ve GERİ ALINDI (SAYFAYI KAYDIRTMADI). TEKRAR DENEMEDEN OKU!
> **B265'te denendi → SAYFA HİÇ KAYMADI** (kullanıcı: "sayfa sabit, aşağı-yukarı gitmiyor"). B266'da GERİ ALINDI, sayfa yine kayıyor (fixed iç-scroll'a döndü). 
> **NEDEN KAYMADI (çözülemedi):** `.ana-kok` `position:relative; min-height:100vh` yapılınca gövde uzamadı/kaymadı. App render ağacı: `#root → HashRouter → <Anasayfa> (.ana-kok)`; arada height/overflow kısıtlayan sarıcı GÖRÜNMÜYOR (App.js, AltinCerceve.css #root{min-height:100vh}, index.css'te dikey overflow kilidi yok). Yani blocker net BULUNAMADI.
> **⛔ EN KRİTİK ENGEL:** Bu değişiklik BURADAN (Code tarafı) TEST EDİLEMİYOR — `.ana-kok` sadece GİRİŞ YAPILDIKTAN sonra (Anasayfa) render oluyor; giriş kartı (Giris) ayrı ve kısa (kaydırma yok). Yani native scroll'u kanıtlayamadan deploy = kullanıcının canlı sayfasında KUMAR. Bir kez bozdu.
> **BİR DAHA DENEMEDEN ÖNCE ŞART:** (a) gövdenin gerçekten kaydığını kanıtlayacak bir yol kur (ör. geçici test rotası / giriş sonrası bir demo) VEYA (b) kullanıcı bilgisayarda/başka yolla doğrulayabilsin. Kanıtlanmadan DEPLOY ETME.
> **DURUM (kullanıcıya söylendi):** Parlama fonksiyonu bozmuyor (sadece görsel). Native scroll doğru çözüm ama test edilemediği için riskli. Öneri: bu görsel flash'ı ŞİMDİLİK bırak, uygulamayı ileri taşıyan işlere (yayın/testçi/özellik) odaklan; kusursuz pürüzsüzlük en sonunda native uygulamayla gelir. Kullanıcı "yine de çöz" derse önce TEST YOLU kurulacak.

--- (aşağısı 18 Eyl gecesi yazılan orijinal plan; artık yukarıdaki not geçerli) ---
## 🔴🔴 (ESKİ/GÜNCELLENDİ) SAYFA KAYDIRMASINI NATIVE'E ÇEVİR
> Kullanıcı 18 Eyl gecesi ONAYLADI ama 19 Eyl'de denendi ve geri alındı (yukarıdaki nota bak). Kullanıcı çok yoruldu — DİKKATLİ, TEK İŞ, adım adım göster.

**KALAN TEK SORUN (18 Eyl gecesi netleşti):** Sayfayı biraz aşağı-yukarı kaydırınca **üst kısım (özellikle "Işıltını Göster" / hik-serit) bir an SİLİNİP yeniden çiziliyor** (boş/altın görünüp doluyor) = parlama. Kullanıcı net dedi: "yüklenmiş bir şey kaydırınca siliniyor sonra gene yükleniyor." → Bu **ağdan indirme DEĞİL** (B262 resim önbelleği işe yaramadı, kanıt), **yeniden ÇİZİM (repaint)**.

**KÖK SEBEP:** `.ana-kok` şu an `position:fixed; inset:0; overflow-y:auto` = "SAHTE KAYDIRMA" (sabit çerçeve, içerik içeride kayıyor). Android WebView bu yöntemde ekran dışına çıkan bölgeyi çizmeyi bırakıp geri gelince yeniden boyuyor → silinip-gelme. Native uygulamalar (TikTok/FB) native/gövde kaydırma kullandığı için bu yok.

**⛔ YAPMA (KANITLI — HEPSİ DAHA KÖTÜ YAPTI):** `.hik-serit`/medya vb.'ye `transform:translateZ(0)` / `will-change` / `perspective` / maske gibi GPU-katman/CSS repaint hack'leri. B253, B254, B263 — ÜÇÜ DE parlamayı ARTIRDI, geri alındı. Bir daha DENEME.

**YARIN YAPILACAK İŞ (native scroll'a geçiş) — dikkatli, adım adım:**
1. `Anasayfa.css` `.ana-kok`: `position:fixed; inset:0; overflow-y:auto` → normal akış (ör. `position:relative; min-height:100vh; overflow:visible`). `overscroll-behavior:none` KALSIN (çekince-yenile kapalı kalsın). `html, body`'nin normal kayması sağlanacak (gövde scroll).
2. `Anasayfa.js` scroll koduna dokun: satır ~8317-8340 `onKaydir` `el.scrollTop` (kokRef) yerine `window.scrollY` / `document.scrollingElement`; `basaDon` (~8342) `window.scrollTo`; scroll dinleyici `window`'a taşınmalı. IntersectionObserver'lar (feed sonsuz kaydırma ~8064) root'suz (viewport) çalışacak şekilde kontrol et.
3. Sabit üst öğeler: `.ana-serit-sar position:sticky top:0` gövde scroll'da DAHA İYİ çalışır (dokunma gerekmeyebilir). `.ana-header` kontrol et. `.ana-nav` üstte (kullanıcı fotosunda üstte, altta DEĞİL).
4. `--gercek-vh` / `--gercek-ust` (`.ana-arka-foto`, `.tamfoto-fon`) fixed yükseklikleri gövde-scroll ile uyumlu mu kontrol et.
5. `position:fixed` açılır pencereler (menü/profil/tam ekran gösterici) viewport'a göre → gövde scroll'da da doğru kalır ama TEST ET.
6. **DEPLOY ÖNCESİ:** build + Playwright ile aç, konsol hatası + düzen bozulmadı doğrula. Riskli değişiklik → yanlış giderse HEMEN geri al.

**Alternatif dürüst gerçek (kullanıcıya söylendi):** WebView kılıfı hiçbir zaman %100 native kadar pürüzsüz olmaz; en pürüzsüz hâl gerçek native uygulama. Ama önce native-scroll denenecek.

**Güncel iyi durum:** **A13.B264** (B263 GPU denemesi geri alındı; B259 video-kapatma parlaması + B261 çekince-yenile kapatma + B260 alt cam şerit blur kaldırma DURUYOR ve iyi). Detay: `src/buildGecmisi.js` en üst (B259-B264).

---
## 🟢 PARLAMA — 17 Eyl AKŞAMI BÜYÜK İLERLEME (kullanıcı: "çok az parlama kaldı, bu sefer çok fark etti; yarın gene kontrol edip söylerim")
- **B252 ANA ÇÖZÜM:** Sohbet (`.sohbet-akis`) kaydırma alanındaki GPU zorlaması (translateZ/will-change) alanı saydam ayrı katman yapıp kaydırınca ALTINI (liste/siyah) gösteriyordu = "parça parça / üst üste binme". → GPU zorlaması SİLİNDİ + opak düz zemin (#d4e6b6) verildi. Kullanıcı "çok fark etti" dedi. ✅
- Yan düzeltmeler: B251 tam ekran gösterici (.oniz-fon/.tamfoto-fon) backdrop-filter kaldırıldı (Android'de altını siyah gösteriyordu). B250 profil paylaşım video küçük resmi poster (img).
- **⚠️ AKIŞTA (ana sayfa) VİDEO PARLAMIYOR — kullanıcı net söyledi, ORAYA DOKUNMA.**
- **KALAN (kullanıcı yarın bakacak):** çok az parlama kaldı — yeri netleşince (kullanıcı gösterecek) oraya bak. Muhtemel yerler: video mesajı OYNARKEN donanım overlay (hole-punch) anlık siyah; ya da başka bir saydam+GPU-katmanlı kaydırma alanı (aynı .sohbet-akis kalıbı). Aynı çözüm: o alana opak düz zemin + gereksiz translateZ/will-change kaldır.

## 🔴 (ESKİ NOT) PARLAMA — kök yaklaşım (kullanıcı: "hep yalan/tutarsa deneme yapma; sebebi bul")
- Kullanıcı erteledigi PARLAMA sorununa geri dönmek istiyor. **AŞAĞIDAKİ "PARLAMA — ÇÖZÜLEN SEBEPLER (B221–B235) + KALAN" bölümünü OKU** — çözülenleri BOZMA.
- **KALAN (asıl hedef):** içerik İLK YÜKLENİRKEN/kaydırınca bir anlık parlama/parça-parça (üst şeritler, reklam/vitrin, foto/video ekrana ilk gelirken = tarayıcı checkerboarding/paint yükü). Tek efekt değil; sayfanın çizim yükünü azaltmak gerek (gölge/blur/efekt/gereksiz re-render). 
- **KULLANICININ KESİN TEŞHİSİ (unutma):** EKRAN KAYDI açıkken parlama YOK → telefonun GPU/çizim katmanı meselesi. Kurulu uygulamada deniyor; her deploy 1 kez guvenliYenile ile yeniler (o da parlama gibi görünebilir).
- **⛔ Bir daha video'ya GPU hack'i (transform/translate3d/perspective/will-change) EKLEME** (B225 videoyu bozmuştu, B234'te geri alındı).
- Yaklaşım: tek tek kök sebep bul (kullanıcı "hep yalan/tutarsa deneme yapıyorsun" dedi → rastgele deneme YOK). Deploy'dan önce Playwright ile kendin dene.

## 💳 YAPAY ZEKÂ (GLOXOO RESİM) MALİYETİ — 18 Eyl 2026 (ÖNEMLİ, tekrar sorulursa)
- Gloxoo "Üstümde Dene" resimlerini **Google Gemini** (gemini-2.5-flash-image) üretiyor → GERÇEK para (resim başına ~birkaç sent; **canlı manken = 6 resim = 6 kat!**). Anthropic/Claude hesabıyla KARIŞTIRMA (o ayrı, kodlama asistanı tarafı).
- Faturalandırma: **Google AI Studio → Gemini API → Faturalama** (aistudio.google.com/apikey → proje gen-lang-client-0534452347 → Firebase Ödemesi, **Cloud Prepay** 010D7B-8C323B-9C98CE). **ÖN ÖDEME (prepay)** modeli.
- **Otomatik yükleme KAPALI** (böyle KALSIN) → bakiye bitince API durur, sürpriz fatura YOK. Bittiğinde "Guthaben erwerben / Kredi satın al" ile küçük (10-20€) yükle. 18 Eyl'de 20€ yüklendi, Gloxoo tekrar çalışıyor. ✅
- Cloud'da **15€/ay bütçe uyarısı** var (glamworld2, %50/90/100).
- **⏳ YAYINDAN ÖNCE ŞART:** uygulamaya **kullanım sınırı + para modeli** ekle (kullanıcı 18 Eyl'de "şimdilik sadece açıkla" dedi → sonra yapılacak): her üyeye günde 3-5 bedava deneme → sonrası jeton/reklam; ileride **satıcı-öder (B2B)**. Yoksa çok üye = büyük fatura. Kullanıcı "hadi o sınırı koy" deyince ekle.

## 🚀 ÜRETİM (PRODUCTION) BAŞVURUSU YAPILDI — 16 Eyl 2026, 13:04
- Kapalı test bitti (14 gün + 12 testçi şartları TAMAM). Kullanıcı 16 Eyl'de **"Üretime başvur" formunu doldurup GÖNDERDİ** (hedef kitle, değer, testte öğrenilenler vb. — cevapları Code birlikte yazdı).
- Google formu **inceliyor**; sonucu hesap sahibine **e-posta** ile bildirecek (abdulkadirciftsuren@gmail.com). Genelde **≤7 gün**, bazen daha uzun.
- **SONRAKİ ADIM (onay gelince):** Üretim (production) sürümünü yayınla → uygulama herkese açık olur. Onay/ret e-postası gelince kullanıcıya sor.
- 💡 Üretime geçince **TWA tam-ekran çubuğu da düzelebilir** (aşağıdaki nota bak).

## ⏰ HATIRLATMA — 21 Eyl 2026'DAN SONRA BAK: TWA TAM EKRAN (üstteki tarayıcı çubuğu) — kullanıcı ricası "not al, bir hafta sonra bak"
- **Sorun:** Play Store'dan kurulu uygulama (com.gloxorg.twa) ana ekran simgesinden açılınca ÜSTTE tarayıcı çubuğu (`✕ gloxorg.com ⤴ ⋮`) çıkıyor; üst saat + alt Android düğmeleri GİZLENMİYOR (tam ekran/immersive olmuyor). ~7-14 Eyl'de bozuldu; ÖNCEDEN çalışıyordu (kullanıcı: "saat ve Android düğmeleri kayboluyordu").
- **KANITLANDI — site tarafı %100 DOĞRU:** Google Digital Asset Links API (`https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://gloxorg.com&relation=delegate_permission/common.handle_all_urls`) İKİ parmak izini de (`0D:B0:B7:22...` + `34:29:6F:16...`) com.gloxorg.twa için GEÇERLİ döndürüyor. assetlinks.json doğru, CNAME gloxorg.com, manifest display:fullscreen. Yeni sürüm YÜKLENMEDİ → imza anahtarı değişmedi. **Yani kod/dosya değil.**
- **Kalan şüphe:** telefon/Chrome tarafı — Chrome/Android güncellemesi (~1 hafta önce) doğrulama ezberini bozmuş olabilir; ya da Android 15 / SDK 35 edge-to-edge (Play Console uyarısı vardı) ya da closed-test → production geçince düzelebilir. Denenenler: kaldır-kur, güçlü WiFi, Chrome güncelle/varsayılan yap, Chrome önbellek temizle → çözmedi.
- **⚠️ 15 EYL 2026 = KAPALI TESTİN SON GÜNÜ** (kullanıcı 14 Eyl akşamı söyledi). Test bitip PRODUCTION'a geçince TWA tam-ekran çubuğu KENDİLİĞİNDEN düzelebilir → 15 Eyl'den sonra İLK İŞ bunu kontrol et/sor.
- **1 hafta sonra BAK:** (a) test → yayına (production) geçildi mi, geçtiyse düzeldi mi? (b) Play Console → App signing SHA-256 hâlâ bu 2 numara mı (değiştiyse 3.'yü ekle)? (c) Chrome/Android güncel mi? (d) gerekirse bubblewrap TWA'yı `fallbackType`/immersive için yeniden build (Android projesi bu repoda YOK). **Kullanıcıyı yorma — çoğu telefon tarafı; kendiliğinden düzelebilir.**

---
## 🟢 GÜNCEL DURUM — 12 Eyl 2026 (parlama ADIM ADIM çözüldü; kullanıcı "parlama işi kalsın, AYNA'ya geç" dedi)

### 1) PARLAMA — ÇÖZÜLEN SEBEPLER (B221–B235) + KALAN (kullanıcı erteledi)
Kullanıcının KESİN teşhisi: EKRAN KAYDI açıkken parlama YOK → telefonun video/çizim (GPU) katmanı meselesi (renk değil).
**ÇÖZÜLENLER (gerçek sebepler, tek tek bulundu):**
- B221: en alt zemin KOYU MAVİ (#294a7d/#37455d, index.html html/body/#root + #gw-yuk + .ana-kok + manifest) → ALTIN. (mavi parça parça gitti — kullanıcı onayladı)
- B222/B227: medya kutu arkaları koyu → altın; letterbox altın.
- B226: story izleyicide VİDEO iki kez açılıyordu (biri blur'lu arka) → ikinci video SİLİNDİ.
- **B232 (ANAHTAR): story İLERLEME ÇUBUĞU (hik-ilerle) foto'da ~60/sn, video'da onlarca/sn `setHikayeIlerle` ile TÜM sayfayı yeniden çizdiriyordu → şimdi DOM ref (`hikIlerleBarRef`) ile güncelleniyor, re-render YOK.** (kullanıcı "daha iyi oldu" dedi)
- **B235: story FOTOĞRAFINDA sürekli yakınlaştırma (Ken Burns, `.hik-foto-canli` scale 1.04→1.18 7.2sn) → KALDIRILDI (foto durağan).** (kullanıcı "foto artık parlamıyor" dedi ✅)
- B234: ⚠️ B225'te tüm videolara zorla uygulanan `transform:translate3d+perspective+will-change` + arka renk, BAZI telefonlarda videoyu SARI/BOŞ gösteriyordu (sadece ses) → global `video{}` kuralı ve o hack'ler KALDIRILDI, `.tamfoto-video` transparent. Video normal oynuyor. **(Bir daha video'ya bu GPU hack'lerini EKLEME!)**
- B229 (akış tek-video) DENENDİ ama YANLIŞ hedefti (akışı kötüleştirdi) → B230'da GERİ ALINDI. Asıl parlama akışta değil, Işıltını Göster (story) idi.
**KALAN (kullanıcı "şimdilik kalsın" dedi):** içerik İLK YÜKLENİRKEN/kaydırınca bir anlık parlama (üst şeritler/reklam/foto/video ekrana ilk gelirken = tarayıcı checkerboarding/paint). Tek efekt/hata değil; sayfanın çizim yükünü azaltmak (gölge/efekt/eleman) gerekir — büyük optimizasyon, yayından sonra. Not: kullanıcı KURULU uygulamada deniyor; her deploy 1 kez guvenliYenile ile yenileniyor (o da parlama gibi).

### 2) 🔵 ŞİMDİ AKTİF: SANAL AYNA ("Üstümde Dene") DÜZENİ — kullanıcının ÇİZDİĞİ
> ✅ 12 Eyl AKŞAMI YAPILDI (B236–B241, kullanıcı adım adım onayladı): (B236) fotoğraf satırı = 3 ince düğme (Modellerim/Çek/Galeri) SOLDA alt alta + foto sağda büyük; "Kim için" SABİT ızgara; kategoriler 1. sayfada → sihirbaz 2 adım (adım1 foto+kim+kategori, adım2 model). (B237) 2. sayfa model+renk şeritleri de SABİT. (B238) "🌄 Arka planımı koru" düğmesi (arkaKoru state) + YÜZ koruma istemi güçlendirildi (yuzNot). (B239) ÇOKLU KIYAFET: Kıyafet kategorisinde birkaç parça seç + HER BİRİNE AYRI renk (parcalar state, sadece elbise). (B240) CANLI MANKEN de arkaKoru açıkken doğadaki fonu korur (acilarDoga). (B241) öneri listeleri çok zenginleşti (kıyafet ~36, saç ~20, hepsi arttı).
> ⏳ KULLANICI YARIN DENEYECEK (çoklu kıyafet + tüm seçenekler) → geri bildirim bekle.
> ⏳ KALAN KÜÇÜK EKSİKLER (kullanıcı "1-2'de küçük eksikler var sonra bakarız" dedi — arkaKoru + yüz benzerliği; yüz AI modeline bağlı). Sordukça netleşecek.
> Sonra: **sonuç ekranı** (satın al + paylaş) + **PAYLAŞ sayfası** sadeleştirme.

### 3) DAHA SONRA
- İlk-yükleme parlaması optimizasyonu (yukarıda). Para kazanma (dene→satın al komisyon→paylaş + kredi + satıcı B2B). Play Store: 12 Gmail testçi + mağaza girişi. Kamera ayna (selfie ters) düzeltmesi.
---

## 📱 PLAY STORE (Android uygulaması) — DEVAM EDİYOR (19 Ağu 2026, kullanıcıyla adım adım)
> Kullanıcı sayfayı Google Play'e uygulama olarak koymak istedi. PWABuilder (TWA) yolu seçildi. **BUGÜN YAPILANLAR:**
> - ✅ **Manifest/hazırlık** (B185-B189): manifest link eklendi, .ico çıkarıldı, description İngilizce, açılış/şerit rengi mavi (#294a7d).
> - ✅ **PWABuilder** → gloxorg.com paketlendi → **`Gloxorg.aab` + imza anahtarı (signing.keystore) + assetlinks İNDİ** (kullanıcının bilgisayarında, Downloads). Package ID: **com.gloxorg.twa**.
> - ✅ **assetlinks.json** siteye eklendi (`public/.well-known/assetlinks.json`, sha256 parmak izi 34:29:6F...C6:98) → uygulama tam ekran açılır. (deploy --dotfiles ile gider.)
> - ✅ **Google Play geliştirici hesabı AÇILDI** — 25$ ödendi. Hesap adı "GLOXORG", Kişisel hesap, Hesap Kimliği 6524637860521605101, e-posta abdulkadirciftsuren@gmail.com. Geliştirici adı: GLOXORG.
> - ✅ **KİMLİK + ADRES DOĞRULAMASI ONAYLANDI** (20 Ağu, aynı gün "Kimliğiniz doğrulandı"). Kimlik = Türk pasaportu. Adres = ÖNCE oturum kartı reddedildi ("belge türü desteklenmiyor") → SONRA **PrivatBank hesap özeti (Виписка по картці, Privat24 → Довідки → Виписка)** kabul edildi: üzerinde adı + kayıtlı adresi (вул. Ігоря Бедзая 215Г кв.14, Миколаїв, 54003) + tarih var. NOT gelecekte: yurt dışı Türk vatandaşı + Ukrayna adresi → adres belgesi olarak **PrivatBank Виписка** çalışıyor (oturum kartı/реквізити ÇALIŞMIYOR — реквізити'de adres yok).
> **UYGULAMA OLUŞTURULDU (20 Ağu):** Play Console'da app yaratıldı. **Package ID `com.gloxorg.twa`** (.aab ile aynı, DEĞİŞMEZ). Uygulama/Ücretsiz. TÜM doğrulamalar (kimlik + Android cihaz + telefon) BİTTİ, hesap kurulumu tamam.
> **KURULUM GÖREVLERİ (11 tane) — 11/11 BİTTİ (22 Ağu gece)! Kurulum tamamen bitti.** Artık YAYIN/TEST aşamasındayız.
> **🚀 KAPALI TEST (Alpha) — DEVAM EDİYOR (22 Ağu gece):**
> - ✅ **.aab yüklendi:** Kapalı test → Alpha kanalı → sürüm oluşturuldu. `Gloxorg.aab`, Sürüm **1 (1.0.0)**, API 23+, Hedef SDK 36. Play App Signing AÇIK ("Google Play tarafından imzalandı"). Sürüm notu: "First release of GLOXORG." (.aab kullanıcının Google Drive'ında, bilgisayardan yüklendi — telefonda .aab AÇILMAZ, sadece yüklenir.)
> - ✅ **Ülkeler:** TÜM 177 ülke "Hedeflenenler" (dünya geneli).
> - ⏳ **TEST KULLANICILARI — YARIM:** "GLOXORG Test" e-posta listesi oluşturuldu ama **KAYDEDİLEMEDİ** ("Değişiklikleriniz kaydedilemedi", her satırda kırmızı). Sebep: test kişileri **Google hesabı (Gmail)** olmalı; listede @hotmail/@gloxorg.com vardı → biri geçersizse HEPSİ kaydolmuyor. **YAPILACAK:** 12 gerçek **@gmail.com** adresi topla → topluca ekle → Kaydet. (Google şartı: ≥12 kişi × 14 gün.) Kullanıcı 5 adres denemişti (aliozgisi@gloxorg.com, felix4747@hotmail.com, hannabulhakova@gloxorg.com, kadirciftsuren@hotmail.com, rabbanigani@gmail.com) — bunların çoğu Gmail değil.
> - **SIRA:** 12 Gmail topla → test listesi kaydet → geri bildirim e-postası abdulkadirciftsuren@gmail.com → alttaki ana "Kaydet" → sonra "Sürümü incelenmek üzere Google'a gönder" → 14 gün test → "Üretime başvur". ⚠️ Play App Signing sonrası assetlinks.json'a Google'ın 2. SHA-256 parmak izini ekle.
>
> **📸 KAMERA AYNA DÜZELTMESİ — KULLANICI İSTEDİ, YAPILACAK (ayrı, dikkatli, test edilmiş):** Ön kamera selfie'de foto/video/canlı aramada SOL-SAĞ TERS (ayna). Kullanıcı: "fotoğraf çektiğim gibi çıksın, video göründüğüm gibi olsun." SEBEP (bulundu): önizleme `.kamera-self-vid.ayna` ile aynalı (`Anasayfa.css:3612 scaleX(-1)`) AMA foto çekerken canvas'a aynasız çiziliyor (`Anasayfa.js` fotoCek ~3970-3989, `drawImage(v,...)` flip YOK) → kaydedilen foto önizlemenin TERSİ. ÇÖZÜM: ön kamerada (kameraYon==="user") capture canvas'ını yatay çevir (ctx.scale(-1,1)+translate) → foto/video önizlemeyle AYNI (aynalı) çıksın. Video/klip capture noktaları ve canlı arama (WebRTC yerel/uzak) için de kontrol et. ⚠️ Çalışan kamerayı/aramayı BOZMADAN, build+test, kullanıcı telefonda onaylasın (giriş-içi ekran buradan görünmez).
> - ✅ **Gizlilik politikası** → `https://gloxorg.com/gizlilik.html` (`public/gizlilik.html`, B190'da deploy edildi, CANLI — TR+EN).
> - ✅ **Oturum açma bilgileri (App access)** → Google denetçisine TEST HESABI verildi: **`gloxtest2026@gloxorg.com` / `Gloxorg2026test`** (uygulamada Üye Ol ile açıldı; "tam erişim" kutusu işaretli).
> - ✅ **Reklam** → Hayır. ✅ **İçerik derecelendirme** → IARC anketi tamam (Sosyal/İletişim, hepsi Hayır, sonuç 12+/13+/USK16+). engelle/şikayet YOK dedik.
> - ✅ **Hedef kitle** → 18+ seçildi (21 Ağu). ✅ **Hesap silme sayfası** yayında (`gloxorg.com/hesap-sil.html`, B191).
> - ✅ **VERİ GÜVENLİĞİ (Data Safety) — TAMAMEN BİTTİ (21 Ağu gece).** Adım 3 + Adım 4 hepsi yeşil, önizleme "üçüncü tarafla paylaşım yok" + hesap-sil.html linki, Kaydet'e basıldı. (Cevap anahtarı aşağıda arşiv olarak duruyor.)
> - ✅ **Resmi kurum→Hayır · Finans→"finans özelliği sağlanmıyor" · Sağlık→Hayır** (21 Ağu, hepsi yeşil).
> - ✅ **Kategori + iletişim (Mağaza ayarları)** → Kategori=**Sosyal**, Uygulama/oyun=**Uygulama**, E-posta=abdulkadirciftsuren@gmail.com, Web sitesi=**https://gloxorg.com**, Harici pazarlama=açık. Kaydedildi.
> - ⏳ **KALAN — SADECE "Mağaza girişinizi oluşturun" (11. görev):** Uygulama adı (GLOXORG) + Kısa açıklama (≤80) + Tam açıklama + **512x512 logo (temiz mavi-elmas G)** + öne çıkan görsel (1024x500) + **ekran görüntüleri (≥2, kullanıcıdan)**. Açıklama yazılarını Code hazırlayacak (kullanıcı yarın devam istedi). Store listing açılınca varsayılan dile bak (TR mi EN mi) → çeviriler sonra.
>
> **🔑 VERİ GÜVENLİĞİ TAM CEVAP ANAHTARI (yarım kaldı, buradan devam):**
> - **Adım 2:** Veri topluyor→Evet · Şifreleniyor→Evet · Hesap oluşturma→"Kullanıcı adı ve şifre"+"OAuth" · Hesap silme URL→`https://gloxorg.com/hesap-sil.html` · Kısmi silme→Hayır · Ek rozetler→boş.
> - **Adım 3 (Veri türleri SEÇ):** Konum(Yaklaşık+Tam) · Kişisel(Ad,E-posta,Kullanıcı kimlikleri,Adres,Telefon,Diğer bilgiler=6/9) · Mesajlar(Uygulama içi=1/3) · Fotoğraf+Video(2/2) · Uygulama etkinliği(Kullanıcı içeriği=1/5) · Cihaz kimlikleri. DİĞER HEPSİ BOŞ (Finansal, Sağlık, Ses, Dosya, Takvim, Kişiler, Web, Uyg.bilgi/performans).
> - **Adım 4 (Veri kullanımı — HER tür):** Toplandı✅ · Paylaşıldı❌ · Kısa süreli→**Hayır** · Amaç→**Uygulama işlevselliği**. ZORUNLU olanlar: Ad/E-posta/Kullanıcı kimlikleri (+bunlarda **Hesap yönetimi** de) ve Cihaz kimlikleri (Hesap yönetimi YOK). İSTEĞE BAĞLI ("Kullanıcılar seçebilir"): Adres,Telefon,Diğer bilgiler,Konum(2),Mesajlar,Fotoğraf,Video,Kullanıcı içeriği.
> - **NOT:** Adım 4'te bir türde "Uygulama işlevselliği" işaretli ama Kaydet gri kaldıysa = UI takılması; sayfa yenileyince (F5) taslak seçimler KALIR ama Adım 4 usage sıfırlanabilir — dikkatli. Diğer amaç kutularını (Analiz/Reklam/Hesap yönetimi hariç gereken) ASLA ekleme.
> - **HÂLÂ EKSİK (Code yapacak, yayından önce):** kullanıcı **engelle+şikayet** düğmeleri (UGC), in-app **hesabımı sil** düğmesi (şimdilik e-posta ile), **temiz logo**, **mağaza açıklaması** (TR/EN çok dilli).
> **⚠️ ENGELLE + ŞİKAYET (UGC politikası — ÖNEMLİ):** Sosyal uygulama olduğu için Google kullanıcı "**engelle (block)**" + "**şikayet et (report)**" düğmesi İSTER; GLOXORG'da YOK (sadece sahip yönetim paneli var, o kullanıcı-block değil). **Yayından ÖNCE Code bunları KODA EKLEYECEK** → sonra içerik derecelendirmede Evet yapılır. SÖZ verildi.
> **HAZIRLANACAK (Code, mağaza girişi için):** kısa+uzun açıklama (TR/EN + çok dil), **TEMİZ LOGO/simge** (kullanıcı yeni mavi-elmas "G" logo verdi — tüm harfler içeride, siyah köşe yok, 512x512; eskisi ana ekranda kesiliyordu). Ekran görüntülerini kullanıcı verecek.
> **SONRA:** setup bitince **KAPALI TEST** açılır → **≥12 testçi 14 gün** → production başvuru. **Play App Signing** sonrası assetlinks.json'a **Google'ın 2. parmak izini** ekle (Play Console → Uygulama imzalama sertifikası SHA-256) yoksa TWA tam ekran açılmaz.
> **NOT:** İmza dosyaları (signing.keystore + signing-key-info) kullanıcıda; kaybederse güncelleme zorlaşır. Bu oturumda yerel repo birkaç kez b70fbc6'ya düştü (konteyner); origin SAĞLAM, her seferinde `git reset --hard origin` ile geri alındı, iş kaybı YOK.

## 🎨 YAPILACAK — ÜYELİK SEVİYESİNE GÖRE RENK (kullanıcı 19 Ağu B189'da hatırlattı, UNUTMA)
> Renk kullanıcının üyelik seviyesine göre değişmeli — **GLOXORG marka yazısı + üst şerit (theme-color) + Gloxoo konuşma
> sayfası zemini + Glome zemini** HEPSİ aynı seviye rengini kullanacak. Mantık `Anasayfa.js:2879` `uyeTasAd`:
> **altın üyelik → yeşil (Max)**, **pro → mavi (Pro)**, **diğer → kırmızı (ücretsiz)**.
> ŞU AN: theme-color sabit **mavi (#294a7d)** yapıldı (B189, kullanıcı parlak sarıyı reddetti). Sabit mavi = "Pro" rengi.
> YAPILACAK (ayrı, dikkatli, TEK task — Gloxoo/Glome'yi BOZMADAN): giriş yapan kullanıcının seviyesine göre `<meta name="theme-color">`'ı
> ÇALIŞMA ANINDA JS ile güncelle (kırmızı/mavi/yeşil) + Gloxoo ve Glome zemin rengini de aynı seviyeye bağla. Önce tier hex renklerini
> CSS'ten bul (c-kirmizi/kart-kirmizi vb.), her seviyeyi tek tek test et, sonra yayınla. Play Store işi bitince ya da kullanıcı isteyince yap.

## 🟡 GLOXOO MASRAF KONTROLÜ — İLERLİYOR (19 Ağu 2026, B183). Kullanıcı: "her sefer 20$ ekliyorum bir ay yetmiyor, akıllı yapı lazım".
> **YAPILDI:**
> 1. ✅ **Kredi eklendi** — kullanıcı $20 yatırdı, Gloxoo yazı+fotoğraf yine çalışıyor (DOĞRULANDI, fotoğraf değerlendirdi).
> 2. ✅ **UCUZ MODEL (Haiku)** — Cloudflare `gloxorg-ai` worker → `SOHBET_MODELLERI[0] = "claude-haiku-4-5-20251001"` (kullanıcı panelden
>    "Kodu düzenle"→18. satır→Dağıt ile yaptı, DOĞRULANDI). Sonnet'e göre ~10x, Opus'a göre ~30x ucuz. (Worker'daki 19/20. satır yedekleri
>    hâlâ opus-4-8/3-5-sonnet — ANLIK Haiku hatasında pahalıya düşebilir; SIRADA onları da Haiku yedeğine çekmek var.)
> 3. ✅ **KOD İSRAFI KESİLDİ (B183, Anasayfa.js yardimciGonder):** eskiden her mesajda TÜM geçmiş + TÜM eski fotoğraflar base64 yeniden
>    gidiyordu. Artık yapay zekâya SADECE son 16 mesaj (`AI_GECMIS=16`, `aiListe`) + yalnız EN SON fotoğraf (`aiSonFotoIdx`) resim olarak
>    gider; eski fotoğraflar yazı notuna döner. Ekranda konuşma tam durur, hafıza bozulmaz. (Kişi-başı günlük limit ZATEN vardı: ücretsiz 20/gün,
>    üye sınırsız — `Anasayfa.js:~5608`.)
> **SIRADA (kullanıcıyla, adım adım):**
> - **(a) Anthropic aylık harcama TAVANI** (console.anthropic.com → Settings/Limits) → sürpriz fatura olmasın. ⚠️ **AUTO-RELOAD (otomatik
>   yükleme) AÇMA** — kullanıcı elle sabit miktar eklesin. NOT: ön-ödemeli kredi zaten doğal tavan; auto-reload kapalıyken bitince durur.
> - **(b) Worker'da PROMPT ÖNBELLEK (cache_control)** — ~4000 tokenlik dev sistem metni her mesajda tam ücretleniyor; Anthropic prompt
>   caching ile tekrar-ücreti ~%90 düşer (en büyük kalan kazanç). Ama worker düzeni + sistem metnini statik-önek/dinamik-son diye ayırmak
>   gerekir; DİKKATLİ yap, tek seferde.
> - **(c) Worker yedek modelleri** (SOHBET_MODELLERI 19/20) da Haiku/ucuz yap.
> **NOT:** Arama (farklı ağ/metered TURN) ve iPhone Gloxoo KONUŞMASI (B181/B182) ÇALIŞIYOR — dokunma.

## ✅ ARAMA "POSTACISI" (TURN relay) ÇALIŞIYOR — metered.ca (18 Ağu 2026, B178 — KULLANICI DOĞRULADI "şimdi çalıştı"). ⛔ DOKUNMA.
> **DURUM:** Farklı ağda (biri WiFi biri mobil veri, iPhone dahil) arama ARTIK BAĞLANIYOR. Uzun TURN sağası bitti.
> **AÇIK KALAN (SIRADA — ses/gesture, iPhone):** (1) iPhone'da GELEN aramada ZİL SESİ çıkmıyor. (2) Gloxoo balon yazısı çıkıyor ama
> KONUŞMUYOR. İkisi de büyük ihtimalle iOS'un "kullanıcı ekrana dokunmadan ses/TTS çalmaz" (autoplay/gesture) kısıtı → çözüm: ilk
> dokunuşta global AudioContext + speechSynthesis'i "aç" (B155'te benzeri vardı, B167 revert'inde gitti). ÖNCE kullanıcıyla cihaz/Android
> karşılaştırması netleştir, çalışan aramayı/okumayı bozmadan yap.
> **DURUM:** Aynı WiFi'de arama zaten çalışıyordu; farklı ağda (iPhone mobil veri) medya akmıyordu (relay yoktu; eski openrelay ölü).
> Kullanıcıyla birlikte **metered.ca ÜCRETSİZ** hesabı açıldı (`gloxorg` app, 500MB/ay ücretsiz plan, KART YOK).
> **KURULUM DERSİ (ÖNEMLİ — tekrar gerekirse):** TURN kimlik endpoint'i `gloxorg.metered.live/...?apiKey=SECRET` DEĞİL (o "Invalid API
> Key" verir). DOĞRUSU: metered dashboard → TURN Server → "Kimlik Bilgisi Ekle" → oluşan satırda **"Share ICE Servers Array"** → hazır
> `iceServers` bloğu (KALICI username/password) → doğrudan koda. TURN sunucuları `global.relay.metered.ca` (80/443, turns:443=TLS).
> **KOD (`Anasayfa.js` `ICE_SUNUCULAR` ~3625):** Google STUN + `stun.relay.metered.ca` + `turn/turns:global.relay.metered.ca` (username
> `de30a9edca0d3007045ca1b9`). `turns:443` TLS → iPhone mobil veri/katı güvenlik duvarı geçer. Çalışma-anındaki fetch YOK (statik, CORS
> derdi yok). Güvenlik: TURN user/pass client'ta görünür (WebRTC'de NORMAL, gizli anahtar değil).
> **KOTA/BÜYÜME:** 500MB/ay ücretsiz. Dolunca → metered ücretli VEYA kendi `coturn` (~$5-10/ay VPS). Aramaların çoğu TURN kullanmaz.
> **NATIVE/Play Store:** TURN ihtiyacını KALDIRMAZ (WhatsApp bile kendi TURN'ünü çalıştırır); bu postacı native'de de aynen çalışır.

## ✅ ARAMA (GLOME sesli/görüntülü) — TIKANMA ÇÖZÜLDÜ, ÇALIŞIYOR (17 Ağu 2026, B171). ⛔ BOZMA.
> **KULLANICI KANITI (B171):** Üst üste bağlanan aramalar — Sesli 8 sn, Görüntülü 9 sn, Sesli 6 sn, Görüntülü 46 sn. İki taraftan da arayabildi.
- **KÖK SEBEP (bulundu):** `src/veri.js` `gelenAramalariDinle` sorgusu `fsLimit(20)` idi ve ZAMAN sıralaması yoktu. Günlerce biriken
  "aramalar" dokümanları 20'yi geçince, Firestore rastgele 20 kaydı getiriyor, YENİ "calliyor" çağrı o 20'nin DIŞINDA kalıyordu →
  aranan taraf çağrıyı HİÇ görmüyor (arayan yazabildiği için cevapsız push yine gidiyor → "arıyorum ama beni arayamıyorlar"). İlk
  arama azken çalışıyor, sonra tıkanıyordu. (Eski "3. arama gelmiyor" şikâyetinin de gerçek sebebi buydu — B168 istemci-sort ÇÖZMEDİ.)
- **ÇÖZÜM (B171) — DOKUNMA:** (1) `fsLimit(20)→fsLimit(300)` (iki kişilik uygulamada dolmaz, en yeni GARANTİ gelir). (2) OTOMATİK
  TEMİZLİK: her snapshot'ta `bitti`/`red` ve 90 sn'den eski takılı `calliyor` dokümanları `deleteDoc` ile silinir — **AKTİF çağrıya
  dokunulmaz** (taze `calliyor` ve `kabul`=konuşulan ASLA silinmez). (3) yeni `aramaSil(id)` + `Anasayfa.aramaKapat` arama bitince
  dokümanı anında siler. Firestore kuralı zaten izin veriyor (arananUid siler — `firestore.rules` satır ~174).
- **B172'DE YAPILDI (kullanıcı testi bekleniyor) — DOKUNMA:**
  1. **Kapatınca karşı taraf DONMASI:** `Anasayfa.js pcOlustur` içine WebRTC bağlantı-durumu yedek yolu eklendi — `onconnectionstatechange`/
     `oniceconnectionstatechange` "failed" → `aramaKapat(false)`; "disconnected" → 5 sn bekle, hâlâ kopuksa kapat (geçici titremede
     erken kapatma yok). `pcRef.current===pc` guard → eski aramanın timer'ı yeni aramayı kapatmaz. Sağlıklı aramada "failed" olmaz →
     çalışan akış bozulmaz. **B171 sinyal yolu (Firestore "bitti"/silme) AYNEN duruyor; bu sadece YEDEK.**
  2. **Zil sesi:** `Anasayfa.js zilBaslat` klasik telefon ziline çevrildi — 440+480 Hz çift ton, DynamicsCompressor + master gain 0.95
     (yüksek/dolgun); gelen çağrı "rrring-rrring", arayan tek uzun ringback. **Not:** tarayıcı autoplay kısıtı → gelen tarafta zil,
     kullanıcı sayfada dokunmuşsa (AudioContext resume) duyulur; hiç dokunulmadıysa sessiz olabilir (bilinen web sınırı).
- **NOT:** Kullanıcı **iPhone** ile karşılıklı arama testi yapacak. Giriş-içi arama ekranını Code buradan göremez → ekran görüntüsü iste.

## ✅ SAYFA TAM YÜKLENSİN — YENİ SÜRÜM ÖNCE İNDİRİLİR SONRA YENİLENİR (18 Ağu 2026, B173). ⛔ DOKUNMA.
> **KULLANICI TESPİTİ (çok değerli):** "Sayfa parça parça yükleniyor, bölümler eksik kalıyor, Profilim yarım dk sonra yüklüyor,
> güncelleme yarım geliyor → arama İLK denemede tutmuyor, ikincide (yenileyip bekleyince) çalışıyor." Yani arama kodu (B171/B172)
> sağlam; sorun sayfanın TAM güncellenmemesiydi.
- **KÖK SEBEP:** `build/static/js/main.<hash>.js` **~6.8MB** (çok büyük). Yeni sürüm bulununca `guvenliYenile` HEMEN
  `window.location.reload()` yapıyordu → tarayıcı 6.8MB'ı yeniden indirirken sayfa parça parça açılıyor, bölümler eksik kalıyordu.
- **ÇÖZÜM (B173, `Anasayfa.js` guvenliYenile) — DOKUNMA:** reload'dan ÖNCE sunucu `index.html`'inden yeni `main.<hash>.js` +
  `main.<hash>.css` yolları okunur, arka planda `fetch` ile TAM indirilir (SW `/static` önbelleği dolar); ancak indikten SONRA
  reload → yenileme ANINDA + TAM. İndirme başarısız/uzarsa en fazla 15 sn bekleyip yine reload (takılma yok). Tüm reload yolları
  (25 sn sürüm kontrolü, SW mesajı, SW updatefound) aynı `guvenliYenile`'den geçtiği için hepsi bu korumayı alır.
- **DAHA DERİN (sonra, isterse):** 6.8MB `main.js`'i code-splitting ile küçültmek İLK açılışı da hızlandırır ama BÜYÜK/riskli refactor —
  kullanıcı net isterse, tek tek, çalışanı bozmadan. Şimdilik B173 (önce-indir-sonra-yenile) güncellemeyi zaten TAM yapıyor.
- **⏸️ GÜNLÜK YAVAŞLIK — KULLANICI ŞİMDİLİK ERTELEDİ (18 Ağu 2026):** Kullanıcı asıl "sayfa teker teker/geç yükleniyor, Profilim'i
  açınca paylaştıklarım 5-10 sn sonra geliyor" diyor. SEBEP (teşhis edildi): (a) 6.8MB `main.js` (ilk açılış), (b) `gonderilerimOku`
  Profilim açılınca **60 gönderiyi birden** çekiyor (`Anasayfa.js:~4436`, `veri.js:664` `adet=60`) → 5-10 sn. Medya Storage'da URL
  (base64 değil), o iyi. **GÜVENLİ HIZLI ÇÖZÜM (kullanıcı onaylayınca):** Profilim ilk açılışta 60 yerine ~12 çek, gerisi kaydırınca.
  Kullanıcı "şimdilik dokunma" dedi → ERTELENDİ; sonra istediğinde yap. **NOT:** Arama (aynı WiFi'de) ÇALIŞIYOR (kullanıcı doğruladı).

## ✅ iPhone REKLAM ŞERİDİ ARTIK YÜRÜYOR (18 Ağu 2026, B174 — kullanıcı testi bekleniyor). ⛔ DOKUNMA.
- **KÖK SEBEP:** Şerit CSS animasyonu DEĞİL, JS ile `el.scrollLeft += 0.65` (Reklam.js `adim()` RAF döngüsü). iOS Safari scrollLeft'i
  HER OKUYUŞTA tam sayıya yuvarlıyor → 0.65'ler birikmiyor, şerit ilerlemiyordu (Android kesri koruyor → orada yürüyordu).
- **ÇÖZÜM (B174):** (1) `Reklam.js`: konum artık FLOAT `poz` değişkeninde tutulur; her kare `poz += 0.65` → `el.scrollLeft = poz`
  (poz büyüdüğü için iOS floor gösterse de yürür). Parmakla kaydırınca `poz = el.scrollLeft` senkron. Sonsuz döngü sarması korundu.
  (2) `Anasayfa.css .reklam-akis`: `-webkit-overflow-scrolling:touch` KALDIRILDI (iOS programlı kaydırmayı bozuyordu). Android etkilenmez.

## ✅ SESLİ OKUMA + İMLEÇ — ÇALIŞIYOR (12 Ağu 2026, B143). ⛔⛔ BU BÖLÜMÜ OKU, BURAYA DOKUNMA — bozarsan kullanıcı yıkılır (günlerce acı çekti, sonunda düzeldi).
> **KULLANICI SÖZÜ (ders):** "Eskiyi sildiğin zaman her şey düzeliyor." → **KURAL: TEK uygulama, eskiyi SİL (yorumla/yedekte bırakma), üstüne yama yapma. Yeni bir "iyileştirme" EKLEME — çalışıyor.**
- **NEREDE:** `src/Anasayfa.js` → `sesliOkuTarayici` (okuma) + `renkliCumleler` (ekranda cümle vurgusu/imleç) + `okunanCumle`/`teleCumle`/`maskotKaydirCumle`.
- **ÇALIŞAN YAPI (B140-B143) — DEĞİŞTİRME:**
  1. Okuma **cümle cümle**: her cümle ayrı `SpeechSynthesisUtterance`; `u.onend/onerror → oku(idx+1)`. Samsung ilk cümleden sonra "bittim" (onend) sinyali GÖNDERİYOR, o yüzden zincir sonuna kadar ilerler. **`cancel()` YOK (cümle yutulur), `speaking` tabanlı kontrol YOK (Samsung okurken bile speaking=false diyor → erken keser), tahmin zamanlayıcı YOK.** Sadece onend + onend hiç gelmezse cömert emniyet (`c.length*120+3500`).
  2. **İMLEÇ KAYMASIN (B143 kök çözüm):** cümleler `metin` (HAM) üstünden `renkliCumleler` ile **AYNI regex** (`/[^.!?…\n]+[.!?…]*/g`) bölünür (`hamCumleler`). `onCumle(idx)` = ekrandaki `data-ci=idx`. Her cümle okumadan önce `cumleTemizle()` ile temizlenir; temizlenince boş kalan (◆/emoji) cümle konuşulmaz ama **HAM indeks korunur** → imleç ekrandaki cümleyle birebir. **Okuma ve imleç AYNI kaynaktan sayar; iki ayrı bölme = imleç kayar (eski hata).**
- **SİLİNDİ, GERİ EKLEME:** Gemini/gerçek-ses okuma yolu (`gercekSesOku` çağrılmıyor, `gercekSesKapaliRef` hep true), tek-parça(onboundary) okuma, `temiz`-metin bölmesi, `cumleBas/cumleBul/runDili/scriptTip/_sesCache`, çok-utterance guard'ları, `cancel()`-arası, Duraklat/Devam, kelime imleci (`okunanKelime`) sohbette. **Bunları geri getirme = bozma.**
- **TAKAS (bilerek):** okuma TEK sesle (dil ayrımı yok — karışık dilde tek ses). Kullanıcı önceliği: SONUNA KADAR + imleç senkron. Erkek/kadın telefonun TTS'inde O dilde ses varsa değişir (kod değiştiremez).
- **AÇIK KALAN (kullanıcı sonra isterse, TEK TEK bak, dokunmadan):** canlı sohbette mikrofonun erken açılması / Gloxoo'nun kendi sesini dinlemesi (echo).

## 🚨 (ESKİ NOTLAR — çözüm süreci, B133) SESLİ OKUMA ACISI
- **KÖK SEBEP (nihayet bulundu, B133):** Kullanıcı Gloxoo Sesi menüsünden ses seçince `gercekSesKapaliRef=false` oluyordu → okuma
  ARTIK çalışan tarayıcı yolundan (`sesliOkuTarayici`) DEĞİL, eski **BOZUK "gerçek ses (Gemini)" yolundan** (`gercekSesOku`)
  gidiyordu; o yol İLK CÜMLEDEN (kırmızı cümle) sonra ağ/kota/parça-zinciri yüzünden KESİLİYORDU. Kullanıcının "ses örneği
  çalışıyor ama mesaj kesiliyor" gözlemi bunu doğruladı (örnek kısa=1 parça, mesaj uzun=zincir kesilir).
- **ÇÖZÜM (B133):** `sesliOku` ARTIK HER ZAMAN `sesliOkuTarayici` çağırır. Ses seçici `gercekSesKapaliRef`'i false YAPMAZ.
  `gercekSesOku` artık HİÇ çağrılmıyor (ölü kod, çalışamaz). **⛔ SAKIN Gemini/gerçek-ses yolunu geri açma — kesilmenin sebebi oydu.**
- **Duraklat/Devam KALDIRILDI (B132):** Okuma ikonu tek başına oku↔durdur (play/pause). Ayrı Duraklat YOK. Geri ekleme.
- **Erkek ses:** Telefonun TTS motorunda O DİLDE erkek ses yüklüyse gelir (kullanıcının Samsung TTS'inde Türkçe TEK ses=Kadın; Rusça 2 ses). Kod bunu değiştiremez — dürüstçe söyle.
- **KULLANICI GERİ BİLDİRİMİ (aynen, saygıyla):** "Sen 'bir şeyler yaptım' diyorsun ama inanmıyorum, daha çok yer bozdun diye düşünüyorum. Gloxoo çok fazla şişirilmiş/bozuk yazılım içeriyor; eskiyi silmezsen gene ona dönüyor." → **DERS: konuşma değil SONUÇ. Bozuk/yedek yolları YORUMLA bırakma, ÇAĞRILMAZ hale getir/SİL. Tek iş yap, doğrula, kullanıcı denesin.**

## 🧭 SAYFA HARİTASI (yeni gelen HEMEN bilsin)
- **Ana sayfa ÜST ikon şeridi (`ana-nav`):** 🪞 Ayna · 🏠 Ana Sayfa · 💎 (Pro/Elite) · 👥 Topluluk · 📹 Video · 📍 Konum · 🎓 Akademi · Profil. **Hepsi buradan açılıyor ve ÇALIŞIYOR.** (Topluluk=Tanış sayfası, Akademi=eğitim+sertifika — ikisi de hazır.)
- **Alt tab bar:** Keşfet · Ara · Makara (Reels) · Konum · Glome · Profil.
- **AI asistan = "Gloxoo".** Sesli okuma VARSAYILAN olarak **telefonun kendi sesi** (tarayıcı TTS); internet/worker "gerçek ses" güvenilmez → kapalı (`gercekSesKapaliRef=true`).
- **Ben (Code) giriş yapmış sayfayı buradan GÖREMEM** (sadece açılış/giriş ekranı). Giriş-içi bir şeyi tam anlamak için kullanıcıdan **ekran görüntüsü** iste; körlemesine tahmin etme.

## 🛠️ ÇALIŞMA DİSİPLİNİ (kırılmayı önleyen kurallar — HARFİYEN)
1. **Deploy'dan ÖNCE KENDİN dene:** `CI=false npx react-scripts build`, sonra Playwright ile `build/`'i yerelde aç (chromium: `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`, `--no-sandbox`, localhost'ta proxy YOK) → sayfa render oluyor mu + konsol hatası var mı bak. Kullanıcıya **bozuk verme.**
2. **Eskiyi SİL, yorumla bırakma:** bir şeyi düzeltince eski bozuk yolu tamamen kaldır (yedekte kalırsa iş kayınca ona düşüp yine bozulur — kullanıcının en büyük şikâyeti bu).
3. **TEK seferde TEK iş:** yap → yayınla → kullanıcı denesin → onay → sonrakine geç. Toplu/çoklu değişiklik yapma.
4. **Onaylanmış/çalışan şeyi ASLA geri bozma.** Emin değilsen `buildGecmisi.js`'i oku.
5. **Kullanıcı çok yoruldu ve kırıldı.** Sakin, Türkçe, adım adım, tahminsiz. Söz verdiğini yap, olmayanı "oldu" deme.
6. **Deploy:** `CI=false npx react-scripts build` → `npx gh-pages -d build --dotfiles`. HER deploy: `public/sw.js`'de `SW_SURUM` +1 **ve** `src/buildGecmisi.js`'e en üste Türkçe kayıt.

## ✅ SON DÜZELTMELER (B105→B114 — BOZMA, geri alma)
- **B106–B109 · Sesli okuma:** cümleler SIRAYLA okunur (Android "ilk cümleden sonra susma" düzeldi) + keepalive (`resume`) + imleç senkron (parça gerçek konumu `indexOf`) + Gloxoo artık "sesli okuyamıyorum/ses motoru" DEMEZ (sistem promptu).
- **B110 · Canlı sohbet:** son cümlenin kesilmesi + dinleme kilidi düzeldi (`canliDevam` gloxKonusuyor + ~1.2sn kesintisiz sessizlik). **Barge-in:** Gloxoo konuşurken/düşünürken YEŞİL düğme (o an ALTIN olur) = durdur + yeniden dinle (`canliKes`, `aiTurRef`). Mola 3.5sn.
- **B111–B112 · Arka plandan dönünce ZORLA yeniden yükleme KALDIRILDI.** `guvenliYenile`'ye kilit: `sonGorunurMs` — dönüşten 12sn içinde reload YOK. Otomatik güncelleme KORUNDU (60sn interval + temiz açılış). Dönüşte reload'un tek kapısı burası; kilit orada.
- **B113 · Akışta yazı YERİNDE açılır:** yazıya dokun → tam ekran değil, fotoğrafın ALTINDA aç/kapa (`yaziAcikSet`; 2 satır + "devamını oku"/"gizle"). Foto tıklama hâlâ tam ekran. Başlık sınırsız (maxLength 20000). Açık yazı ekrandan çıkınca IntersectionObserver ile otomatik kapanır (`data-pid`).
- **B114 · Menü sadeleşti:** gereksiz "Ana Sayfa / Topluluk·Çok yakında / Akademi·Çok yakında" düğmeleri silindi (üst şeritte zaten var).

## ⏳ AÇIK / DOKUNMA (kullanıcı izni olmadan)
- **Android GERİ tuşu, ana sayfada 2 kez basınca** sayfanın bir kısmını yeniden yüklüyor. Kullanıcı şimdilik **"B — dokunma"** dedi. Burası sayfanın **EN kırılgan yeri** (buildGecmisi'de defalarca eklenip sökülmüş: pushState koruma kaydı + popstate). Düzeltmeye ancak kullanıcı "başla" derse, KÜÇÜK ve denenmiş şekilde gir.

---

# 🌙 SIRADAKİ PLAN — kullanıcının "WhatsApp gibi GLOME" hayali

> Bu dosya, kullanıcı çok yorulup gece bıraktığında yazıldı (2026-07-14, ~01:00).
> Kullanıcı "yarın hepsini unutacaksın" diye endişelendi — **unutmayalım diye burada.**
> Kullanıcı WhatsApp'ı örnek gösterdi (ekran görüntüsü); GLOME'un öyle olmasını istiyor.
> KURAL: Yeni sorun aramak yerine **bu listeden** git. TEK TEK yap, her birini bitirince
> kullanıcıya göster + onay al, öyle devam et. Her şey Türkçe, adım adım.

## 🎓 AKADEMİ — kullanıcının tam vizyonu (2026-08-03, UNUTMA)

> Akademi sayfası kuruldu (B253). Kullanıcı vizyonu netleştirdi. YAPILDI + SIRADA:
- ✅ **İki katmanlı eğitim:** (a) TEMEL eğitim (meslek genel), (b) ÇEŞİTLER — her tür TEK TEK
  ölçüsü + yapılışı ile (hamurcu: her hamur ne kadar tuz/su/maya, nasıl yoğrulur/şekil verilir;
  kuaför: her kesim nasıl; tırnak: her model nasıl). B254'te yapıldı.
- ✅ **Sınav CİDDİ:** "çocuk oyuncağı" sorular gitti; profesyonel, zor, anlatılan içerikten;
  geçme ≥%70. Sertifika bu ciddi sınavdan gelir. B254.
- ✅ **Yazı KESİLMEZ:** her ders/konu tamamlanır, yarım cümle kalmaz (bölüm bölüm + "tamamla" talimatı). B254.
- ⏳ **GÖRSELLİ/VİDEOLU EĞİTİM (SIRADA — görsel yapay zekâ, PARALI):** her saç kesimi/tırnak/hamur
  şeklinin FOTOĞRAFI + nasıl yapıldığının VİDEOSU. Metin var; gerçek görsel için görsel-üreten
  yapay zekâ (paralı) gerekir — canlı yayın gibi ertelendi.
- ⏳ **MÜŞTERİ "KENDİ FOTOĞRAFINDA DENE" (SIRADA, EĞİTİMİN DIŞINDA, PARALI görsel YZ):** müşteri saç
  modelini/tırnağı KENDİ fotoğrafı üzerinde dener, kaydeder/indirir, kuaförüne gönderir. Bu, eğitim
  DEĞİL; kuaförün profili/randevu akışında ayrı bir bölüm olacak (kullanıcı böyle istedi).
- ⏳ **Uluslararası geçerli sertifika:** ancak resmî akreditasyon kurumu anlaşmasıyla (para/anlaşma).

## 🏗️ BÜYÜK YENİDEN TASARIM (2026-07-14 — kullanıcı onayladı, SIRAYLA yap, UNUTMA)

> Kullanıcı bilgisayar/tablet düzeni + tema için net karar verdi. TEK TEK yap, göster, onayla.

- **A) TEMA (B82 — YAPILDI, kullanıcı onayı bekleniyor):** Zemin AÇIK GECE MAVİSİ (derin radial, düz boya değil).
  İsim RESİM değil YAZI oldu (Playfair/serif altın, 4 no tasarım), geniş ekranda büyür. İsim altında
  KİŞİYE ÖZEL ince şerit (uid'den renk, herkes farklı). theme-color + yükleme ekranları da mavi.
- **B) BÖLÜMLER (sıradaki):** Yakındaki Profesyoneller (gerçek üyeler) / İş İlanları (tur=is postlar) /
  Trend (paylaşım #etiketleri). HEM bilgisayarda HEM telefonda görünecek. Telefonda akışı BOZMADAN
  yatay şerit(ler) olarak (hikâye şeridi gibi) araya girecek.
- **C) BİLGİSAYAR YATAY ŞERİT DÜZENİ (sıradaki):** Akış AŞAĞI değil SOLA kayan yatay şerit (makara gibi);
  altına Profesyoneller/İlanlar/Trend yatay şeritleri (Netflix gibi, aşağı indikçe). Üstte isim BÜYÜK +
  ikonlar görünür + isim şeridi tüm eni kaplamaz, yanına şeyler gelir. Boş yer kalmayacak. Postlar YATAY/geniş.
  Referans mock: scratchpad/masaustu-taslak3.png (kullanıcıya gösterildi, beğendi).
- ⚠️ Bilgisayar düzeni CANLI önizlenemiyor (giriş+veri lazım) → mock ile göster, ONAYLA, sonra kur.
  B80'de çok-sütun yaptım → kullanıcı çok kızdı, geri alındı (B81). Bir daha körlemesine yayınlama.

## 🆕 GLOXOO YETENEK EKLEME (2026-07-27 — kullanıcı 4'ünü de istedi, SIRAYLA)

> Kredi (Anthropic yazı beyni) düzeldikten sonra kullanıcı "Gloxoo'ya ne ekleyebiliriz" dedi;
> 4 yetenek seçildi: (1) gerçek insan sesi (2) fotoğrafa baksın (3) belge/PDF okusun (4) resim üretmeyi aç.
- ✅ **(1) GERÇEK İNSAN SESİ — B165 BİTTİ, KULLANICI ONAYLADI ("ses doğal geldi, harika oldu").**
  Google/Gemini TTS (gemini-2.5-flash-preview-tts, ses "Aoede"); resimle AYNI Google kredisi, worker
  gerekmez. firebase.js gloxooSesUret + Anasayfa gercekSesOku (tek parça <audio> → uzun cevap kesilmez).
  Gelmezse eski tarayıcı sesine düşer. NOT: worker'da B164'te eklenen /seslendir (OpenAI) KULLANILMIYOR
  ama zararsız duruyor — kullanıcı OpenAI kredisi eklemek istemedi, Google'ı seçti.
- ✅ **(2) FOTOĞRAFA BAKSIN — BİTTİ, KULLANICI ONAYLADI** ("gördü doğru anlattı"). Zaten vardı (ataç→foto→Claude vision); kredi açılınca çalıştı.
- ✅ **(3) BELGE/PDF OKUSUN — BİTTİ, KULLANICI ONAYLADI** ("PDF'i de gördü"). Ataç→Dosya→Claude document bloğu.
- ✅ **(4) RESİM ÜRETSİN — BİTTİ, KULLANICI ONAYLADI** ("resim de geldi"). Google/Gemini; kredi açık.

## ✅ 2026-07-27 GECE BİTENLER (moral — kullanıcıya hatırlat)
- **Gerçek insan sesi (Google TTS)** B165–B166: hemen başlar (cümle cümle), kelime imleci balonda yürür, ses seçimi (B168).
- **Sayfa hızlandırıldı** B167: sw.js /static JS/CSS önbelleğe alıyor → tekrar açılışlar hızlı.
- **Foto/konu hafızası** B168–B169: Gloxoo yenilemeden sonra da fotoğrafı/konuyu hatırlar; yüz düzenlemede son fotoğrafı otomatik kullanır.
- **ELİTE PAZAR (1. parça) B170 KURULDU** (kullanıcı mockup onayladı + firestore.rules YAYINLADI + ilk ilanı verdi).
  src/ElitePazar.js(+css). Renkli kategoriler, ilan verme (foto/video/fiyat/etiket), Gloxoo ilan yazma+fiyat önerisi,
  favori, detay, Satıcıya Yaz (Glome). **Kullanıcı ekran fotoğrafı GÖSTEREMEDİ (internet zayıf) → yarın görünümü kontrol et.**

## 🛒 ELİTE PAZAR — SIRADAKİ PARÇALAR (yarın)
1. **Kullanıcıdan ekran görüntüsü al**, görünüm/hizalama düzelt (gerçek app'te canlı önizlenemiyor, foto şart).
2. Alıcıya **"bu fiyat uygun mu?"** (Gloxoo değerlendirir) + **pazarlık mesajı önerisi** (Satıcıya Yaz'da).
3. **Akıllı arama:** "20 bin altı temiz telefon bul" → Gloxoo filtreler.
4. Şüpheli ilan **güvenlik uyarısı**; ilanlarım/favorilerim sekmesi; (ileride) ödeme.
5. Diğer boş sayfalar da sırayla doldurulacak (kullanıcı: "sayfa sayfa dolduralım").

## 🎯 YAPILACAKLAR (öncelik sırası — kullanıcının istediği gibi)

1. ✅ **(B73 BİTTİ) GLOME kişi listesi (WhatsApp gibi):** Bütün kişiler alt alta, **fotoğraflı**,
   isim + önizleme; üstte arama çubuğu; aşağı kaydırmalı. Arama boşken önce "Sohbetler" sonra
   "Kişiler" bölümü herkesi listeliyor (glomeDigerKisiler memo). **Kullanıcı onayı bekleniyor.**

2. ✅ **(B73 BİTTİ) Asılı (floating) arama düğmesi:** Arama düğmeleri sohbet başlığından kaldırıldı,
   sağ **ALTTA** yuvarlatılmış "asılı" altın düğmeye alındı; basınca Görüntülü/Sesli menüsü açılıyor
   (.sohbet-arama-fab). **Kullanıcı onayı bekleniyor.**

3. ✅ **(A13.B5 BİTTİ) Bildirimde GÖNDERENİN fotoğrafı:** KÖK SEBEP BULUNDU — `benimFotoGetir()`
   (mesaj/beğeni/yorum/takip bildirimlerinde gonderenFoto kaynağı) `foto||isFoto` yani BASE64
   "data:" döndürüyordu; sunucu (functions) 4KB sınırı için "data:" alanları SİLİYOR → foto boş
   → logo çıkıyordu. Aramalar zaten `bildirimFotoUrl` (kısa http Storage URL) kullanıyordu, o yüzden
   aramalarda foto görünüyordu. DÜZELTME: `benimFotoGetir()` artık önce `bildirimFotoUrl`'ü (kısa
   http URL) döndürüyor → tüm bildirimlerde gönderenin fotoğrafı görünür. functions redeploy GEREKMEZ.
   **Kullanıcı testi bekleniyor** (başka hesaptan mesaj/beğeni gelsin, foto çıkmalı).

4. ✅ **(B125 BİTTİ) Sayfa AÇIKKEN pencere-içi bildirim:** Uygulama açıkken mesaj/beğeni/yorum/
   tepki/takip gelince üstten altın şerit iniyor (gönderenin KARE fotoğrafı + Türkçe metin + ✕),
   5 sn sonra kapanıyor, dokununca ilgili yere gidiyor (mesaj→Glome, diğerleri→bildirimler);
   Glome zaten açıkken mesaj şeridi gösterilmiyor. (pencereBildirimGoster/pencereBildirim)
   **Kullanıcı onayı bekleniyor.**

## 🔧 AÇIK / TEŞHİS BEKLEYEN

- Arama: "telefon açıkken sadece GLOME'de arama geliyor" — gelen dinleyici global (deps [u],
  satır ~3026) + arayüz global render (satır ~7186). Kullanıcı hâlâ yaşıyorsa **ekran kaydı** iste.
- Arama: "ben kapatınca karşı taraf kapanmıyor" — firestore.rules **YAYINLANDI** (kullanıcı
  deploy etti); tekrar test edilsin. Hâlâ olursa aramaKapat/aramaDinle "bitti" akışına bak.
- Büyük ekran (desktop) düzeni bozuk (başlık/amblem/isim/ikonlar geniş ekranda) — ayrı iş.
- "Ayarlar güncellemede sıfırlanıyor" — hangi ayar net değil; kullanıcıya sor.

## ✅ BUGÜN BİTENLER (kullanıcıya hatırlat — moral)

- **Kapalıyken bildirim ÇALIŞIYOR** (FCM; ayrı firebase-messaging-sw.js gstatic'ten yüklenemiyordu
  → sitenin kendi sw.js'i FCM push alıyor, B66). Kök çözüm.
- Zil sesi zarif çan + cevapsız arama 30sn (B68); aramaya hoparlör/ses düğmesi (B71).
- gloxorg.com şeridi kalktı + paylaşımda "yazıma gloxorg.com ekle" (B62); yazıda link tıklanır.
- Beğeni gerçek sayı + tepkiler (firestore.rules **YAYINLANDI** — kullanıcı deploy etti).
- Tepki simgesi GLOME üstünde seçilebilir/gizlenebilir (B70).
- functions (bildirim + gönderen fotoğrafı) kullanıcı tarafından YÜKLENDİ.

---
*Kullanıcı teknik değil, İngilizce bilmez, çok yoruldu. Sabırlı, Türkçe, adım adım, TEK TEK, onayla.*
