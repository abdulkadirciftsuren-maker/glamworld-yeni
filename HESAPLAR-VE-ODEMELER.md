# 💳 GLOXORG — HESAPLAR, ÖDEMELER VE HATIRLATMALAR

> **Code her oturumda bu dosyayı okur** (CLAUDE.md'de yazılı). Bir şey "çalışmıyor" denince ÖNCE buraya bak:
> çoğu zaman sebep **bir bakiyenin/aboneliğin bitmesidir**. ⛔ Bu dosyaya **ŞİFRE, API ANAHTARI, KART NUMARASI YAZILMAZ**
> (depo herkese açık olabilir). Sadece "nerede, ne işe yarar, ne kadar, ne zaman" yazılır.
>
> Son güncelleme: **5 Kasım 2026**

---

## 🔴 BİR ŞEY BOZULURSA — HANGİ HESABA BAKILIR

| Belirti | Büyük ihtimalle sebep | Bakılacak yer |
|---|---|---|
| **Glome aramaları açılmıyor / bağlanmıyor** | Hetzner sunucusunun bakiyesi bitti → sunucu kapandı | Hetzner (aşağıda #1) |
| **Gloxoo cevap vermiyor / yazmıyor** | Anthropic kredisi bitti | Anthropic (#2) |
| **Gloxoo konuşmuyor (sesi yok / robot ses)** veya **"Üstümde Dene" resim üretmiyor** | Google Gemini ön ödemesi bitti **ya da Firebase App Check kilidi zorunlu** (aşağıda #4) | Google AI Studio (#3), Firebase App Check (#4) |
| **Adres bulma çalışmıyor** | HERE kotası/kartı | HERE (#7) |
| **Site hiç açılmıyor (gloxorg.com)** | Alan adı süresi doldu | Namecheap (#5) |
| **Play'de uygulama kaldırıldı / güncelleme gönderilemiyor** | Play beyanları eksik | Play Console (#6) |

---

## 💰 PARALI HİZMETLER (bitince bir şey DURUR)

### 1. Hetzner — Canlı görüşme sunucusu (Glome aramaları, LiveKit)
- **Ne işe yarar:** Bütün Glome sesli/görüntülü aramaları ve 10 kişilik grup görüşmeleri bu sunucudan geçer. **Kapanırsa aramalar çalışmaz.**
- **Nereden girilir:** console.hetzner.cloud (Gmail ile kayıtlı; sunucu şifresi Gmail'de)
- **Sunucu:** `ubuntu-4gb-nbg1-1`, tip CPX22 (2 işlemci / 4 GB), Nürnberg. Adres: `canli.gloxorg.com`
- **Fiyat:** notlara göre **~24 € / ay**
- **Ödeme şekli:** Hesaba **ön ödemeli bakiye** (Eylül'de 25 € yüklendi). ⚠️ Düzeltme (8 Kas): Hetzner arama sayısına göre DEĞİL, sunucunun açık kaldığı süreye göre (saatlik, ay sonunda fatura) keser. CPX22 için aylık birkaç € (kesin tutar Hetzner fiyat/fatura sayfasında). Yani 25 € büyük ihtimalle birkaç ay yeter; '~1 ay' tahmini yanlıştı. 8 Kas'ta sunucu çalışıyordu (GitHub'dan kontrol: canli.gloxorg.com OK + bilet kabul). Kalan bakiye için: accounts.hetzner.com → Faturalar.
- **✅ Durum (5 Kas 2026):** Kullanıcı kontrol etti: sunucu **çalışıyor (yeşil)**, `canli.gloxorg.com` → **OK**. Fatura sayfası (accounts.hetzner.com/invoice) henüz kontrol edilmedi.
- **💶 Bakiye (9 Kas 2026):** **15,41 €** kaldı (Eylül'de 25 € yüklenmişti → ~2 ayda ~9,6 € harcandı, ayda ~5 €). (⚠️ Bu tahmin yanlıştı — 27 Ara faturasına bak: ~24 €/ay, karttan otomatik.)
- **🧾 FATURA (27 Ara 2026):** Fatura no 084001402304 — **23,79 €**, kredi kartından OTOMATİK çekiliyor. Hetzner GERİYE DÖNÜK fatura keser (bu fatura önceki ayın kullanımı). ⚠️ DÜZELTME: "ayda ~5 €, bakiye Şubat'a yeter" tahmini YANLIŞTI — gerçek maliyet **~24 €/ay** (sunucu 24 saat açık); ön ödeme bitti, artık her ay karttan çekiliyor. Elle yükleme gerekmez. İleride az kullanıcı varken daha küçük sunucuya geçiş ölçülerek değerlendirilebilir.
- **💡 TASARRUF PLANI (27 Ara 2026):** Rescale listesinde (Cost-Optimized x86) **CX33 = 4 işlemci / 8 GB / 80 GB, 10,10 €/ay** (CPX22 23,19 €/ay → ~13 €/ay, ~157 €/yıl tasarruf; disk aynı 80 GB olduğu için Rescale ile geçilebilir, IP/DNS değişmez). 27 Ara'da CX türleri Nürnberg'de "Nicht verfügbar" → yapılamadı; sunucu kapatılıp açıldı, **LiveKit kendiliğinden başladı (canli.gloxorg.com OK)** → ileride rescale için şifre gerekmez. Adımlar: Aktionen → Herunterfahren → Rescale → Cost-Optimized x86 → CX33, "Nur CPU und RAM" işaretli → AN → OK kontrolü. ⏰ 30 Ara'da tekrar denenecek. Not: CPX12 (40 GB disk) ve daha küçük diskli türlere Rescale ile geçilemez. Sunucu root şifresi kullanıcı notunda bulunamadı; gerekirse Rescue → Root-Passwort zurücksetzen.
- **🔐 Güvenlik (9 Kas 2026):** Hetzner hesabında **iki faktörlü doğrulama AÇIK** (Google Authenticator, telefonda). Kurtarma anahtarı kullanıcıda KÂĞITTA (buraya YAZILMAZ). Girişte şifreden sonra Authenticator'daki 6 haneli sayı istenir. Telefon değişirse kurtarma anahtarı gerekir.
- **Hızlı test:** tarayıcıda `https://canli.gloxorg.com` (noktalı **i**!) → "OK" yazıyorsa arama sunucusu çalışıyor.
- **Kontrol:** Hetzner → sol üstte **Billing / Faturalar** → bakiye ve ödenmemiş fatura var mı? Sunucu listesinde sunucu **"Running" (çalışıyor)** mu?
- **İpucu:** Her ay elle yüklemek yerine karta bağlı **otomatik aylık ödeme** açılabilir (sabit ~24 €, sürpriz yok).

### 2. Anthropic — Gloxoo'nun "yazı beyni" (sohbet)
- **Ne işe yarar:** Gloxoo ile yazışma/konuşma cevapları buradan gelir. **Kredi biterse Gloxoo cevap veremez.**
- **Nereden girilir:** console.anthropic.com → **Plans & Billing / Faturalandırma**
- **Ödeme şekli:** **Ön ödemeli kredi.** Otomatik yükleme (auto-reload) **KAPALI tutulsun** → bitince durur, sürpriz fatura olmaz.
- **⚠️ Temmuz 2026'da bir kez bitmişti.** Şimdi Gloxoo susuyorsa ilk bakılacak yerlerden biri.
- **Not:** Bu, Claude Code (bu kodlama asistanı) aboneliğinden AYRI bir hesaptır.

### 3. Google AI Studio / Gemini — Gloxoo'nun sesi + resim üretme
- **Ne işe yarar:** Gloxoo'nun doğal insan sesi (konuşması) ve "Üstümde Dene" resimleri.
- **Nereden girilir:** aistudio.google.com/apikey → proje `gen-lang-client-0534452347` → Faturalama
- **Ödeme şekli:** **Ön ödeme (Cloud Prepay).** Otomatik yükleme **KAPALI** (böyle kalsın).
- **Son yükleme:** 18 Eylül 2026 → **20 €**. Bitince "Kredi satın al" ile 10-20 € yüklenir.
- **Bütçe uyarısı:** Google Cloud'da 15 €/ay uyarısı var (e-posta gelir).
- **⏰ SES MODELİ KAPANIYOR (20 Kas 2026 Google e-postası):** Gloxoo'nun sesi `gemini-2.5-flash-preview-tts` modelini kullanıyor (src/firebase.js `_sesDene`). Bu model **18 Aralık 2026'da kapanıyor** → yerine `gemini-3.8-flash-tts` (Google önerisi). ✅ 4 Ara B497'de yeni modele geçildi; 19 Ara B506'da eski model koddan tamamen silindi. 18 Aralık'tan sonra Gloxoo susarsa: yeni model adı/erişimi kontrol edilir.
- **⚠️ Not:** Telefon uygulamasında (Android) tarayıcının yedek "robot sesi" YOK → Gemini bakiyesi biterse Gloxoo uygulamada **hiç** konuşamaz.

### 4. Google Cloud / Firebase (proje `glamworld2`)
- **⚠️ APP CHECK (5 Kas 2026):** Firebase → App Check → API'ler → **Firebase AI Logic** "Basic – erzwungen" (zorunlu) idi → Gloxoo doğal sesi ve "Üstümde Dene" isteklerini REDDEDİYORDU ("Firebase App Check token is invalid", 401; uygulamada "fetch-error"). Sitemizde App Check hiç kurulu değil. Kullanıcıyla **"Nicht erzwungen (nur Monitoring)"** yapıldı → tekrar çalışıyor.
  - **✅ 23 Ara 2026 KURULDU (B509):** Google Cloud'da reCAPTCHA Enterprise API açıldı, site anahtarı "GLOXORG web" (`6LfjWE8uAAAAAPEO-HTeSAiDGFhBVMfGZ28EYdsU`, Web, gloxorg.com + auth.gloxorg.com) oluşturuldu, Firebase → App Check → Uygulamalar → web uygulamasına bağlandı (token 1 saat). Kod: src/firebase.js `APP_CHECK_ANAHTAR`. İlk ölçüm: Firestore onaylı %5. ⏰ 28 Ara'da AI Logic oranı yeniden kontrol edilecek. ⛔ "Erzwingen"e basılmadı — Google 21 Ocak'ta kendisi zorunlu yapacak. reCAPTCHA ayda 10.000 kontrole kadar ücretsiz.
  - **⏰ GOOGLE 21 OCAK 2027'DE KİLİDİ OTOMATİK YENİDEN AÇACAK.** O güne kadar App Check kurulmalı: web = reCAPTCHA Enterprise (Firebase'de web uygulamasını kaydet + site anahtarı + `initializeAppCheck` firebase.js), Android = Play Integrity (com.gloxorg.twa + com.gloxorg.app kaydı + uygulamaya App Check SDK). Hatırlatma: 7 Aralık 2026.
- **Ne işe yarar:** Üyelik/giriş, veritabanı (gönderiler, mesajlar, profiller), fotoğraf depolama, bildirim gönderen sunucu programı.
- **🎬 Video çevirici (10 Kas 2026):** Sunucu programı (videoCevir) videoları H.264 720p'ye çeviriyor (2 GB bellek, video başına ~10–60 sn). Firebase faturasına küçük bir ek getirir. Orijinal videolar silinmediği için depolama biraz büyür.
- **Nereden girilir:** console.firebase.google.com → glamworld2
- **Ödeme:** Kullandıkça öde (Blaze). Şu an küçük kullanımda ücret çok düşük veya sıfır. Ödeme profili: **4526-1126-8343 (Almanya, Kyreinstraße 7)**.

### 5. Namecheap — Alan adı `gloxorg.com`
- **Ne işe yarar:** gloxorg.com adresinin sahibi biziz. **Süresi dolarsa site açılmaz.**
- **Nereden girilir:** namecheap.com → Domain List
- **Bitiş tarihi:** **4 Temmuz 2027** → ⏰ **Haziran 2027'de yenile** (hatırlatma kurulu).
- **Adres:** Kyreinstraße 7'ye güncellendi (Kasım 2026). DNS de burada (Advanced DNS). ⛔ GitHub A kayıtlarına dokunma.

### 6. Google Play Console — Uygulama mağazası
- **Hesap:** Kişisel hesap, kimlik 6524637860521605101. Tek seferlik ücret ödenmiş, **yıllık ücret YOK.**
- **Uygulama:** GLOXORG (`com.gloxorg.twa`). **2 Kasım 2026'dan beri YAYINDA** (115 / 2.0.15, %100, herkese). Eski uygulamayı kullananlara güncelleme olarak gitti.
  - ⚠️ Not: yeni uygulamanın belleği ayrı → eski (Chrome tabanlı) uygulamada telefonda tutulan Gloxoo konuşmaları yeni uygulamaya geçmedi.
  - Play'in "bir sonraki yayın için" önerileri (uçtan uca ekran + eski komutlar) bir sonraki sürümde düzeltildi (Kasım 2026).
- **Yasal adres:** Ukrayna adresi (doğrulanmış; inceleme bitene kadar değiştirmiyoruz). İletişim tel: Ukrayna numarası (kullanıcıda).
- **⏰ YAPILACAK BEYANLAR (yapılmazsa uygulama Play'den KALDIRILIR):**
  - **✅ Satıcı (tüccar) durumu beyanı — 23 Ara 2026 YAPILDI: "Tacir olmayan" (satıcı değil).** Onay e-postası geldi. Hesap başına bir kez; GLOXORG + ileride Bebelumo vb. hepsini kapsar. Herkese açık: ad + ülke (Ukrayna) + geliştirici e-postası; adres/telefon GÖRÜNMEZ.
    ⚠️ Herhangi bir uygulamadan Play üzerinden para kazanılmaya başlanmadan ÖNCE "Satıcıyım"a çevrilmeli (Hesap ayrıntıları → Satıcı durumunu güncelle; telefon + adres açık olur, şirket/vergi kaydı gerekir).
    ⚠️ GLOXORG'daki "Kırmızı Pırlanta Üyelik 10€/ay" ekranı (ProfesyonelForm.js odemeAltSistem: PayPal/kart) gerçek ödeme ALMIYOR (onaylayınca parasız açılıyor). Gerçek ödeme açılacaksa Play uygulamasında dijital üyelik SADECE Google Play Billing ile satılabilir (PayPal/kart Play politikasına aykırı).
  - **✅ Tam konum (ACCESS_FINE_LOCATION) beyanı — 23 Ara 2026 GÖNDERİLDİ** (son gün 28 Oca 2027). İşaretlenenler: Yakın çevrede ara, Tek seferlik konum paylaşımı, Kullanıcı tarafından konum etiketleme, Navigasyon. Gerekçe İngilizce (yakındaki profesyoneller haritada mesafeye göre + yol tarifi; paylaşıma/sohbete tam yer; arka planda toplanmaz). Durum: Yayın özeti → "İncelenmekte". Google sorun bildirirse e-posta gelir.

### 7. HERE — Adres bulma (harita adres servisi)
- **Ne işe yarar:** "Adres bul ve kopyala" özelliği. Karta bağlı (ücretsiz kota içinde kullanılıyor).
- **Anahtar:** Cloudflare `gloxorg-adres` köprüsünde gizli duruyor (sitede yok).

---

## 🆓 ÜCRETSİZ HİZMETLER (şimdilik para yok)

| Hizmet | Ne işe yarar | Not |
|---|---|---|
| **GitHub** (abdulkadirciftsuren-maker/glamworld-yeni) | Kodlar + site yayını (GitHub Pages) | Ücretsiz. Uygulama dosyalarını (APK/AAB) da derler. |
| **Cloudflare Workers** | Gloxoo köprüsü (`gloxorg-ai`), adres köprüsü (`gloxorg-adres`) | Ücretsiz plan. Aralık 2026 kayıt (log) fiyat değişikliği bizi etkilemez. |
| **Cloudinary** (cloud `dqtclc035`) | Video/resim saklama ve küçültme | Ücretsiz plan (kota dolarsa e-posta gelir). |
| **OpenStreetMap, Photon, OSRM** | Harita görüntüsü, yer arama, yol tarifi | Ücretsiz, hesap yok. |
| **flagcdn, döviz/kripto servisleri** | Bayraklar, kurlar | Ücretsiz. |
| ~~Metered.ca~~ | Eski arama aktarıcısı | **BIRAKILDI** (Eylül 2026, yerine Hetzner+LiveKit). |

---

## ⏰ HATIRLATMA TAKVİMİ (Code bunları zamanı gelince kullanıcıya hatırlatır)

| Ne zaman | Ne yapılacak |
|---|---|
| **Her ayın 1'i** | Hetzner bakiyesi + Anthropic kredisi + Gemini bakiyesi kontrol |
| **28 Aralık 2026** | App Check: Firebase AI Logic "onaylanmış talepler" oranını kontrol et (kurulum 23 Ara'da yapıldı) |
| **10 Kas 2026** | Play'e 2.0.25 + tam ekran intent beyanı gönderildi (inceleme bekleniyor) |
| ~~10 Ocak 2027~~ | ✅ Play satıcı beyanı (Tacir olmayan) + konum beyanı 23 Ara'da yapıldı |
| **1 Haziran 2027** | Namecheap: **gloxorg.com yenile** (bitiş 4 Temmuz 2027) |

---

## 📒 YAPILANLAR GÜNLÜĞÜ (önemli hesap işlemleri)
- **26 Eki 2026:** Play yükleme anahtarı sıfırlama talebi → 28 Eki onaylandı.
- **1 Kas 2026:** Native uygulama Play üretimine gönderildi (115 / 2.0.15, Android 16 hedefli). 178 ülke + dünyanın geri kalanı.
- **3 Kas 2026:** Taşınma → Kyreinstraße 7, 83646 Bad Tölz. Namecheap ✅, Google ödeme profili ✅, eski adresler silindi ✅, Visa 8979 fatura adresi ✅. Play geliştirici adresi Ukrayna'da bırakıldı.
- **3 Kas 2026:** ABD vergi formu (W-8BEN) Google tarafından onaylandı.
- **2 Kas 2026:** Native uygulama Play'de yayınlandı (115 / 2.0.15).
- **5 Kas 2026:** Gloxoo doğal ses yok → sebep Firebase App Check (AI Logic zorunlu). Zorunluluk kaldırıldı (21 Oca 2027'ye kadar).
- **5 Kas 2026:** Aramalar + Gloxoo durdu → kontrol: Hetzner sunucusu çalışıyor, LiveKit OK, Cloudflare köprüsü OK. Arama sorunu PARA DEĞİL: telefon uygulamasında karşının görüntüsü duraklıyordu (izin penceresi) → B437 ile düzeltildi. Anthropic/Gemini bakiyesi henüz kontrol edilmedi.
- **Hızlı test (Gloxoo köprüsü):** tarayıcıda `https://gloxorg-ai.abdulkadirciftsuren.workers.dev` → `{"metin":"","hata":"Sadece POST"}` yazıyorsa köprü çalışıyor; "Error 1027" çıkarsa Cloudflare günlük sınırı dolmuş.

- **4 Ara 2026:** Google Play e-postası — 1 Ocak 2027'den itibaren uygulama içi satışlar için yeni vergi kategorileri (PTC: SAAS_IAP, GAMES_*; sadece ABD satışları). **Bizi etkilemiyor:** GLOXORG Play'de ücretsiz, Play üzerinden satılan ürün/abonelik YOK. İleride ücretli ders/hediye/üyelik Play'de satılırsa ürünlerin vergi kategorisi Play Console'da seçilir (vergi danışmanına sorulur).

- **23 Ara 2026:** Dokumentem (Firebase dokumentem-2d80f) App Check/AI Logic kontrol edildi: App Check hiç kurulmamış, Firebase AI Logic KULLANILMIYOR → 21 Ocak zorunluluğu Dokumentem'i etkilemez. Fincanla ve Dokumentem web sitesi; Play beyanları onları ilgilendirmez.

## 🌐 Dokumenten.com (11 Kas 2026)
- Kullanıcı AI Danışma Ofisi projesi için **Dokumenten.com** alan adını aldı.
- **Kullanıcının BÜTÜN alan adları Namecheap'te** (11 Kas 2026, kullanıcı söyledi): Dokumenten.com, fincanla.com, bebelumo.com vb. Yenileme tarihleri Namecheap hesabında (Domain List) görünür — tarihler henüz buraya yazılmadı; kart/şifre bilgisi YAZILMAZ.
- Alan adları genelde **yıllık yenilenir** → yenileme tarihinden 1 ay önce hatırlat.
