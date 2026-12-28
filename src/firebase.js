// GLOXORG — Firebase bağlantısı (gerçek arka yüz: veritabanı + giriş)
// Bu dosya sitenin "beyni"dir: Üye Ol → veriler buraya kaydedilir,
// Giriş Yap → buradan doğrulanır. Anahtar genel web kimliğidir (gizli şifre değil).
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signInWithCredential } from "firebase/auth";
import { getFirestore, initializeFirestore, persistentLocalCache, persistentMultipleTabManager, memoryLocalCache, collection, query, where, limit, getDocsFromServer } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getMessaging, getToken, isSupported } from "firebase/messaging";
import { getAI, getGenerativeModel, GoogleAIBackend, VertexAIBackend, ResponseModality } from "firebase/ai";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";

const firebaseConfig = {
  apiKey: "AIzaSyBMMMMcHl5IGsUc7k6n5vLvSn_vNruKspw",
  // ✅ GIRIS KAPISI AYNI-ADRESTE (B395): uygulama gloxorg.com, giris kapisi auth.gloxorg.com -> AYNI site ->
  //   TWA/WebView'de 3rd-party storage engeli YOK -> Google ILK dokunusta acilir. Kurulum TAM: CNAME (auth->
  //   glamworld2.web.app), SSL (handler 200), Auth yetkili alan adlari, VE Google OAuth istemcisine
  //   https://auth.gloxorg.com/__/auth/handler yetkili yonlendirme URI'si eklendi (redirect_uri_mismatch yok -
  //   dogrulandi). B394 te bu URI eksik oldugu icin geri almistik; artik eklendi. GERI ALMA: "glamworld2.firebaseapp.com".
  authDomain: "auth.gloxorg.com",
  projectId: "glamworld2",
  storageBucket: "glamworld2.firebasestorage.app",
  messagingSenderId: "656498925104",
  appId: "1:656498925104:web:2b684fa8f2eafab97b57f5",
  measurementId: "G-PT7KC15D51",
};

const app = initializeApp(firebaseConfig);

// 🛡️ APP CHECK (23 Ara 2026): Google, Firebase AI Logic'te (Gloxoo doğal sesi, Gloxoo resimleri, "Üstümde Dene") App Check
//   kilidini 21 OCAK 2027'de OTOMATİK yeniden açacak; App Check kurulu değilse o istekler REDDEDİLİR (5 Kas'ta yaşandı:
//   "Firebase App Check token is invalid"). Burada site, isteklerine reCAPTCHA Enterprise ile "gerçek GLOXORG sitesi" kanıtı ekler.
//   Telefon uygulaması da sayfayı gloxorg.com'dan açtığı için AYNI anahtar orada da çalışır.
//   ANAHTAR: Google Cloud → reCAPTCHA → "site anahtarı" (gizli DEĞİL, herkese açık kimlik). Boşsa App Check hiç başlatılmaz
//   (bugünkü gibi çalışır). Anahtar girilince Firebase → App Check'te istekler "doğrulandı" görünmeli; ondan sonra kilit açılabilir.
const APP_CHECK_ANAHTAR = "6LfjWE8uAAAAAPEO-HTeSAiDGFhBVMfGZ28EYdsU"; // Google Cloud → Fraud Defense → "GLOXORG web" (23 Ara 2026)
// 28 Ara 2026 (B510): Firebase ölçümü → AI Logic %0 onaylı: %72 "güncelliğini yitirmiş istemci" (App Check geç
//   başlıyordu: ayrı dosyadan sonradan yükleniyordu) + %28 "yeniden kullanılan belirteç" (tekrar koruması aynı bileti
//   ikinci kez kabul etmiyor). App Check artık sayfa açılır açılmaz (statik) başlıyor.
//   ⛔ B516: B510'daki TEK KULLANIMLIK bilet (useLimitedUseAppCheckTokens) KALDIRILDI — Google bilet vermeyince (403) o yol
//   isteği TAMAMEN durduruyordu ("Resim üretilemedi … appCheck/throttled", 24 saat kilit). Normal bilet yolunda bilet
//   alınamazsa istek yine gider (kilit 21 Ocak'a kadar izleme modunda). Tekrar AÇMA; önce 403'ün sebebi çözülmeli.
if (APP_CHECK_ANAHTAR) {
  try { initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(APP_CHECK_ANAHTAR), isTokenAutoRefreshEnabled: true }); } catch (e) {}
}

// Oturum KALICI: tarayıcı kapanıp açılsa / sayfa yenilense / arka plandan dönülse bile site seni hatırlar.
// getAuth ZATEN kalıcı (IndexedDB) oturumla başlar. ⛔ Eskiden buraya EK bir setPersistence(browserLocalPersistence)
// konmuştu; bu async çağrı, sayfa YENİLENİRKEN (her güncelleme sonrası) oturumu bir an "yok" gösterip kullanıcıyı
// giriş ekranına atıyordu (kendiliğinden çıkış). O çağrı KALDIRILDI → yenilemede oturum korunur, tekrar giriş istemez.
export const auth = getAuth(app);
// VERİTABANI — TELEFONDA KALICI ÖNBELLEK (B423, kullanıcı: "Facebook'ta arka pencereden dönünce sayfa ANINDA geliyor,
//   bizde her seferinde parça parça yükleniyor"). Eskiden veriler sadece hafızadaydı → telefon uygulamayı arka planda
//   kapatınca her şey İNTERNETTEN baştan iniyordu. Artık son görülen gönderiler/profiller telefonda (IndexedDB) saklanır:
//   açılışta ÖNCE telefondaki içerik ANINDA gösterilir, yenileri internetten gelince sessizce eklenir.
//   Birden fazla sekme/pencere aynı anda açık olabilir (persistentMultipleTabManager). Kurulamazsa eski usule düşer.
// 🩺 BOZUK ÖNBELLEK KENDİNİ ONARIR (B453 — kullanıcı: Oppo'da Play uygulamasında HİÇBİR veri gelmiyor; aynı telefonun
//   Chrome'unda bağlantı testi 6/6 geçti, WebView güncel). Telefondaki kalıcı veritabanı önbelleği bozulup takılınca her okuma
//   sonsuza kadar bekliyordu. Açılışta küçük bir deneme okuması yapılır; 12 sn'de cevap yoksa (internet varken) önbellek
//   SİLİNİR ve sayfa BİR KEZ yenilenir (günde en çok 1 kez — döngü olmaz). Onarım açılışında önbelleksiz (hafızada) çalışılır.
const FS_ONAR = "gwFsOnar";
let _onarimAcilisi = false;
try { _onarimAcilisi = localStorage.getItem(FS_ONAR) === "sil"; } catch (e) {}
let _db;
try {
  _db = _onarimAcilisi
    ? initializeFirestore(app, { localCache: memoryLocalCache() })
    : initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
} catch (e) {
  _db = getFirestore(app);
}
export const db = _db;
if (_onarimAcilisi) {
  // Eski bozuk önbellek veritabanlarını sil (Firestore bu açılışta onlara dokunmuyor)
  try {
    const sil = (ad) => new Promise((ok) => { try { const r = indexedDB.deleteDatabase(ad); r.onsuccess = r.onerror = r.onblocked = () => ok(); } catch (e) { ok(); } });
    const adlar = ["firestore/[DEFAULT]/" + firebaseConfig.projectId + "/main", "firestore_clients", "firestore_mutations"];
    const liste = indexedDB.databases ? indexedDB.databases().then((d) => (d || []).map((x) => x.name).filter((n) => n && n.indexOf("firestore") === 0)).catch(() => adlar) : Promise.resolve(adlar);
    liste.then((l) => Promise.all([...new Set([...l, ...adlar])].map(sil))).then(() => { try { localStorage.setItem(FS_ONAR, "tamam:" + Date.now()); } catch (e) {} });
  } catch (e) {}
} else {
  setTimeout(() => {
    let cevap = false;
    getDocsFromServer(query(collection(_db, "pazarUrunleri"), where("reklam", "==", true), limit(1)))
      .then(() => { cevap = true; }).catch(() => { cevap = true; }); // hata da bir cevaptır (takılma değil)
    setTimeout(() => {
      if (cevap || (typeof navigator !== "undefined" && navigator.onLine === false)) return;
      try {
        const son = Number((localStorage.getItem(FS_ONAR) || "").split(":")[1] || 0);
        if (Date.now() - son < 24 * 3600 * 1000) return; // son 24 saatte onarıldıysa tekrar deneme
        localStorage.setItem(FS_ONAR, "sil");
        window.location.reload();
      } catch (e) {}
    }, 12000);
  }, 3000);
}
// VİDEO/büyük dosya deposu (Firestore 1MB sınırına takılmadan video yüklenir)
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();
// Google'a basınca DÜZ "e-posta gir" değil, HESAP SEÇME penceresi çıksın:
// kullanıcı kendi Google hesabını görür/seçer (veya "başka hesap"). Eskiden olduğu gibi.
googleProvider.setCustomParameters({ prompt: "select_account" });

// ── SOSYAL GİRİŞ — ANDROID UYGULAMASI (TWA) UYUMLU ──
// SORUN (kullanıcılar aylarca "sarı perde / giriş açılmıyor" dedi): Android uygulamasının (TWA, com.gloxorg.twa)
//   içinde signInWithPopup ÇALIŞMAZ. Açılır pencere ana sayfaya geri konuşamaz → "Google ile giriş yapılıyor…"
//   (Iniciando sesión con Google…) ekranı SONSUZA KADAR döner, kullanıcı giremez ve uygulamayı siler.
// ÇÖZÜM: Android uygulaması içindeysek signInWithRedirect kullan → sayfa Google'a gider, giriş yapılır, GERİ DÖNER;
//   dönüşte App.js içindeki getRedirectResult + onAuthStateChanged oturumu açar. NORMAL TARAYICIDA hiçbir şey
//   değişmez — eskisi gibi hızlı popup. (En kötü ihtimalde TWA kullanıcısı giriş kartına döner, ASILI KALMAZ.)
export function twaIcinde() {
  try {
    // TWA açılışta document.referrer = "android-app://com.gloxorg.twa" olur ve tek sayfa (SPA) boyunca korunur.
    if (typeof document !== "undefined" && (document.referrer || "").indexOf("android-app://") === 0) return true;
    // YENİ native uygulama (com.gloxorg.app): kimliğine (User-Agent) "GloxorgApp" ekliyor → burada yakalanır.
    // Böylece native WebView içinde de popup YERİNE redirect kullanılır (popup WebView'de geri konuşamaz → sarı ekran).
    if (typeof navigator !== "undefined" && (navigator.userAgent || "").indexOf("GloxorgApp") !== -1) return true;
  } catch (e) {}
  return false;
}
// ⛔ OTOMATİK 2. DENEME KALDIRILDI (B392): kullanıcı test etti, iki otomatik deneme de başarısız oldu (hatta daha kötü:
//   iki boş tur). KANITLANDI (Firebase resmi dokümanı + test): ilk denemenin başarısızlığı authDomain'in cross-origin
//   olmasından (uygulama gloxorg.com, giriş kapısı glamworld2.firebaseapp.com); telefon/WebView bu iki FARKLI adres arası
//   giriş sonucunu KULLANICI DOKUNUŞU olmadan okutmaz → otomatik (dokunuşsuz) tekrar işe yaramaz. GERÇEK çözüm /__/auth/'ı
//   gloxorg.com'da sunmak (aynı-origin). O hosting işi ayrıca yapılacak. girisDenemeTemizle App.js'te eski bayrağı
//   temizlemek için duruyor (zararsız).
const GIRIS_DENEME_ANAHTAR = "gwGirisDeneme";
export function girisDenemeTemizle() { try { localStorage.removeItem(GIRIS_DENEME_ANAHTAR); } catch (e) {} }
// ── NATIVE UYGULAMA (com.gloxorg.app) GOOGLE GİRİŞİ ──
// Uygulamanın WebView'i içinde Google girişi (popup da redirect de) ÇALIŞMIYOR: popup geri konuşamıyor, redirect
// dönüşte "missing initial state" veriyor (WebView sessionStorage'ı kaybediyor). ÇÖZÜM: giriş, Chrome'un kendi
// penceresinde (Custom Tab) gloxorg.com/glox-google.html sayfasında yapılır (Chrome'da Google girişi sorunsuz),
// oradan çıkan Google kimlik anahtarı (idToken) uygulamaya geri verilir, uygulama da burada signInWithCredential
// ile oturumu açar. window.AndroidGlox köprüsünü SADECE native uygulama ekler → normal tarayıcı/TWA ETKİLENMEZ.
function nativeGoogleVar() {
  try { return typeof window !== "undefined" && window.AndroidGlox && typeof window.AndroidGlox.googleGiris === "function"; } catch (e) { return false; }
}
if (typeof window !== "undefined") {
  // Uygulama, Chrome'dan dönen anahtarı buraya verir (bekleyen giriş yoksa da oturumu açar → App.js yönlendirir).
  window.gloxNativeGoogle = async (idToken) => {
    const b = window.__gloxGoogleBekle; window.__gloxGoogleBekle = null;
    try {
      const cred = await signInWithCredential(auth, GoogleAuthProvider.credential(idToken));
      if (b) b.resolve({ cred });
    } catch (e) { if (b) b.reject(e); }
  };
  // Kullanıcı Chrome penceresinde vazgeçti → bekleyen giriş "kapatıldı" olarak biter (hata yazısı çıkmaz).
  window.gloxNativeGoogleIptal = () => {
    const b = window.__gloxGoogleBekle; window.__gloxGoogleBekle = null;
    if (b) b.reject({ code: "auth/popup-closed-by-user" });
  };
}
export async function saglayiciIleGir(saglayici) {
  // Native uygulama + Google → giriş Chrome penceresinde yapılır, anahtar geri gelince burada oturum açılır.
  if (nativeGoogleVar() && saglayici && saglayici.providerId === "google.com") {
    return new Promise((resolve, reject) => {
      window.__gloxGoogleBekle = { resolve, reject };
      try { window.AndroidGlox.googleGiris(); } catch (e) { window.__gloxGoogleBekle = null; reject(e); }
    });
  }
  // Android uygulaması → popup asılı kalıyor → doğrudan yönlendirme (redirect).
  if (twaIcinde()) {
    await signInWithRedirect(auth, saglayici); return { yonlendirildi: true };
  }
  try {
    const cred = await signInWithPopup(auth, saglayici);
    return { cred };
  } catch (e) {
    const k = (e && e.code) || "";
    // Popup bu ortamda hiç desteklenmiyor/engellendi (TWA dışı ama sorunlu tarayıcı) → redirect'e düş.
    // NOT: kullanıcının kendi iptali (popup-closed-by-user / cancelled-popup-request) redirect'e DÜŞMEZ.
    if (k === "auth/popup-blocked" || k === "auth/operation-not-supported-in-this-environment" || k === "auth/web-storage-unsupported") {
      await signInWithRedirect(auth, saglayici); return { yonlendirildi: true };
    }
    throw e;
  }
}

// PUSH BİLDİRİM (FCM) — site KAPALIYKEN bile mesaj/beğeni/arama bildirimi almak için telefon "anahtarı" (token) alır.
// vapidKey = Firebase Console > Proje Ayarları > Cloud Messaging > "Web Push sertifikaları" anahtarı.
// Boş/desteklenmiyorsa sessizce "" döner (uygulama etkilenmez).
// AYRINTILI: telefon anahtarını al AMA nerede takıldıysa SEBEBİNİ de döndür ({ token, sebep }).
// Böylece kullanıcı bildirimi açınca ekranda TAM sebebi görür (sunucu logu / bilgisayar gerekmez).
export async function fcmDurumAl(vapidKey) {
  try {
    if (!vapidKey) return { token: "", sebep: "anahtar-yok" };
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return { token: "", sebep: "servis-calisani-yok" };
    let destek = false; try { destek = await isSupported(); } catch (e) {}
    if (!destek) return { token: "", sebep: "tarayici-desteklemiyor" };
    if (typeof Notification !== "undefined" && Notification.permission !== "granted") return { token: "", sebep: "izin-verilmedi" };
    const messaging = getMessaging(app);
    // ÖNEMLİ DEĞİŞİKLİK: Ayrı firebase-messaging-sw.js + gstatic importScripts KULLANMA
    // (o telefonda "ServiceWorker script evaluation failed" veriyordu — dışarıdan kütüphane çekemiyor).
    // Sitenin KENDİ sw.js'i (zaten kayıtlı, çalışıyor, dışa bağımlılığı yok) FCM push'u alacak.
    let reg;
    try { reg = await navigator.serviceWorker.ready; } catch (e) { reg = undefined; }
    let token = "";
    try {
      token = await getToken(messaging, reg ? { vapidKey, serviceWorkerRegistration: reg } : { vapidKey });
    } catch (e) { return { token: "", sebep: "token-hatasi: " + ((e && (e.code || e.message || e.name)) || e) }; }
    if (!token) return { token: "", sebep: "token-bos" };
    return { token, sebep: "ok" };
  } catch (e) { return { token: "", sebep: "genel-hata: " + ((e && (e.message || e.name)) || e) }; }
}

// ── FIREBASE AI LOGIC (Gemini) — Gloxoo'nun GERÇEK (fotoğraf gibi) resim üretmesi için ──
// Google'ın Gemini "Nano Banana" resim modeli. Kurulum: Firebase Console > AI Logic > Gemini Developer API (etkin).
// Resim üretimi için Blaze planı gerekebilir; hata olursa SEBEBİ döner → ekranda görünür, kolay teşhis.
// İKİ KATMAN: ÖNCE Vertex AI (Firebase'in ZATEN AÇIK Blaze/Cloud faturasını kullanır), OLMAZSA Gemini Developer API.
// Hangisi açık/çalışıyorsa ondan resim gelir; ikisi de olmazsa iki sebep birden döner (ekranda görünür, teşhis kolay).
function _hataMetni(e) {
  const parca = [];
  try { if (e && e.code) parca.push("kod=" + e.code); } catch (x) {}
  try { if (e && e.message) parca.push(String(e.message)); } catch (x) {}
  try { if (e && !e.code && !e.message && e.name) parca.push(e.name); } catch (x) {}
  try { if (e && e.customErrorData) parca.push("veri=" + JSON.stringify(e.customErrorData)); } catch (x) {}
  try { if (e && e.cause && e.cause.message) parca.push("neden=" + e.cause.message); } catch (x) {}
  return parca.join(" | ") || "bilinmeyen hata";
}
// FİLİGRAN — üretilen HER resmin SAĞ ALT köşesine "GLOXORG" markası basılır (her zaman görünür, marka korunur).
// Tarayıcıda canvas ile eklenir (model yazıyı yanlış yazamaz → marka HER SEFERİNDE net ve doğru çıkar).
// Dışarıdan filigran ekleme (Sanal Ayna 2. aşama başarısız olursa 1. aşamaya GLOXORG filigranı ekleyebilmek için)
export async function filigranEkle(dataUrl) { try { return await _filigranEkle(dataUrl); } catch (e) { return dataUrl; } }
function _filigranEkle(dataUrl) {
  return new Promise((cz) => {
    try {
      if (typeof document === "undefined" || !dataUrl) return cz(dataUrl);
      const img = new Image();
      img.onload = () => {
        try {
          const g = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
          if (!g || !h) return cz(dataUrl);
          const c = document.createElement("canvas"); c.width = g; c.height = h;
          const x = c.getContext("2d");
          x.drawImage(img, 0, 0, g, h);
          // ⛔ ZARİF DAMGA (kullanıcı: "aynadaki eski ÇİRKİN/zeminli damgayı kaldır; paylaşımdaki gibi ZARİF olsun"):
          //   Paylaşım filigranı (Anasayfa fotoFiligranla) ile BİREBİR AYNI stil → koyu ZEMİN KUTUSU YOK, ince SERİF,
          //   "◈ GLOXORG", yumuşak gölge + altın. Böylece ayna, indir/kaydet ve tüm üretilen resimler paylaşımdaki gibi zarif çıkar.
          const yazi = "◈ GLOXORG";
          const fs = Math.max(15, Math.round(Math.min(g, h) * 0.045));
          const pay = Math.round(fs * 0.7);
          x.font = "700 " + fs + "px Georgia, 'Times New Roman', serif";
          x.textAlign = "right"; x.textBaseline = "bottom";
          x.shadowColor = "rgba(0,0,0,.75)"; x.shadowBlur = Math.round(fs * 0.35); x.shadowOffsetY = 1;
          x.lineWidth = Math.max(2, fs * 0.14); x.strokeStyle = "rgba(0,0,0,.55)";
          x.strokeText(yazi, g - pay, h - pay);
          x.shadowColor = "transparent";
          x.fillStyle = "rgba(255,215,0,.95)"; // altın
          x.fillText(yazi, g - pay, h - pay);
          cz(c.toDataURL("image/png"));
        } catch (e) { cz(dataUrl); }
      };
      img.onerror = () => cz(dataUrl);
      img.src = dataUrl;
    } catch (e) { cz(dataUrl); }
  });
}
// girdiResim: kullanıcının verdiği fotoğraf {base64, mediaType} — VARSA modele girdi olur (o resmi işler/düzenler,
// örn. kişinin YÜZÜNÜ koruyarak istenen sahneyi kurar). YOKSA yalnız metinden yeni resim üretir.
// girdiResim2: İKİNCİ referans görsel (örn. reklamdaki ELBİSE) — varsa modele 2. resim olarak verilir
// → "1. fotoğraftaki kişiye 2. fotoğraftaki ürünü giydir" gibi. (Sanal Ayna'da reklamdaki ürünü üstünde deneme.)
// oran: "3:4" gibi resim oranı (B515, kullanıcı: "resim kare olmasın, normal doğal fotoğraf gibi dikey olsun").
//   Verilmezse model kendi seçer (eskisi gibi). Oran ayarı reddedilirse aşağıda bir kez ORANSIZ tekrar denenir → resim asla gelmez olmaz.
async function _resimDene(backend, istem, girdiResim, girdiResim2, oran) {
  const ai = getAI(app, { backend });
  const genCfg = { responseModalities: [ResponseModality.TEXT, ResponseModality.IMAGE] };
  if (oran) genCfg.imageConfig = { aspectRatio: oran };
  const model = getGenerativeModel(ai, { model: "gemini-2.5-flash-image", generationConfig: genCfg });
  const metin = (istem || "").toString().slice(0, 1200);
  let girisi;
  if (girdiResim && girdiResim.base64) {
    // Çok parçalı istek: ÖNCE kullanıcının fotoğrafı (varsa 2. ürün fotoğrafı), SONRA ne yapılacağı → model bunları kullanır
    girisi = [{ inlineData: { mimeType: girdiResim.mediaType || "image/jpeg", data: girdiResim.base64 } }];
    if (girdiResim2 && girdiResim2.base64) girisi.push({ inlineData: { mimeType: girdiResim2.mediaType || "image/jpeg", data: girdiResim2.base64 } });
    girisi.push({ text: metin });
  } else {
    girisi = metin;
  }
  // ⏱️ ZAMAN AŞIMI: yapay zekâ 60 sn içinde cevap vermezse BEKLEMEYİ BIRAK (yoksa internet takılınca "hazırlıyor" sonsuza kadar kalıyordu).
  // Not: alttaki istek arka planda bitebilir ama biz beklemeyiz → kullanıcı ekranda takılı kalmaz, "tekrar dene" görür.
  let sonuc;
  try {
    sonuc = await Promise.race([
      model.generateContent(girisi),
      new Promise((_, ret) => setTimeout(() => ret(new Error("timeout: cevap 55 sn icinde gelmedi")), 55000)),
    ]);
  } catch (e) {
    // Oran ayarı yüzünden reddedildiyse (zaman aşımı değilse) bir kez ORANSIZ dene
    if (oran && !/timeout/i.test(String((e && e.message) || ""))) return _resimDene(backend, istem, girdiResim, girdiResim2, "");
    throw e;
  }
  const resp = sonuc && sonuc.response;
  let parcalar = [];
  try { parcalar = (resp && resp.candidates && resp.candidates[0] && resp.candidates[0].content && resp.candidates[0].content.parts) || []; } catch (e) {}
  for (const p of parcalar) {
    if (p && p.inlineData && p.inlineData.data) return "data:" + (p.inlineData.mimeType || "image/png") + ";base64," + p.inlineData.data;
  }
  // Resim yoksa NEDENİNİ oku (çoğu zaman içerik güvenlik filtresi = iç çamaşırı gibi görselleri reddeder) → kullanıcıya anlaşılır hata dön.
  let neden = "";
  try {
    const c0 = resp && resp.candidates && resp.candidates[0];
    const fr = (c0 && c0.finishReason) || (resp && resp.promptFeedback && resp.promptFeedback.blockReason) || "";
    if (fr && String(fr).toUpperCase().indexOf("SAFETY") !== -1 || String(fr).toUpperCase().indexOf("BLOCK") !== -1 || String(fr).toUpperCase().indexOf("PROHIBIT") !== -1) neden = "guvenlik";
  } catch (e) {}
  throw new Error(neden === "guvenlik" ? "GUVENLIK: bu icerik yapay zeka tarafindan reddedildi" : "Resim gelmedi (modelin cevabinda gorsel yok)");
}
export async function gloxooResimUret(istem, girdiResim, girdiResim2, filigransiz, yaziSerbest, oran) {
  // ÖNCE Gemini Developer API (kullanıcının kurduğu + kredi ekleyeceği yer), OLMAZSA Vertex AI.
  // filigransiz=true → ARA adım (örn. Sanal Ayna 2 aşamalı giydirme: 1. gövde+elbise) → filigran EKLENMEZ;
  // son adımda (yüz yerleştirme) filigran eklenir → çift filigran olmaz.
  const yollar = [{ ad: "Gemini", yap: () => new GoogleAIBackend() }, { ad: "Vertex", yap: () => new VertexAIBackend() }];
  const hatalar = [];
  // GEÇİCİ hata mı? (503/overloaded/500) → sunucu meşgul → HIZLI 1 kez tekrar dener.
  // NOT: "timeout" (bizim 55 sn sınırımız) ARTIK geçici sayılmaz → tekrar tekrar 55 sn beklemez, hemen diğer yola/hataya geçer (kullanıcı 5-6 dk bekliyordu).
  const geciciMi = (e) => { const m = (_hataMetni(e) || "").toLowerCase(); return m.indexOf("503") !== -1 || m.indexOf("overload") !== -1 || m.indexOf("unavailable") !== -1 || m.indexOf("500") !== -1 || m.indexOf("try again") !== -1; };
  // ⛔ ÇİFT GLOXORG ÖNLE (kullanıcı: "foto zaten GLOXORG'luysa yapay zekâ bir tane daha koyuyor, üst üste biniyor"):
  //   Girdi fotoğrafında GLOXORG varsa model onu KOPYALIYOR, sonra biz (_filigranEkle) bir tane daha ekleyince ÇİFT oluyordu.
  //   Modele HER ZAMAN: hiç watermark/logo/GLOXORG EKLEME + girdideki MEVCUDU TEMİZLE. Damgayı hep BİZ ekleriz → tek GLOXORG kalır.
  // yaziSerbest=true → LOGO/amblem üretimi: iş yeri ismini YAZMASINA izin ver (ama yine de GLOXORG filigranı EKLEME/kopyalama).
  const istemTemiz = String(istem || "") + (yaziSerbest
    ? " WATERMARK RULE: Do NOT add any 'GLOXORG' watermark, logo or brand mark. If the source image already has a 'GLOXORG' watermark (often bottom-right), ERASE and paint over it completely. You MAY render ONLY the business name text that the prompt explicitly asks for (spelled exactly as given); do NOT add any other text, caption or sticker."
    : " CRITICAL WATERMARK RULE: The output image MUST be completely CLEAN — NO watermark, NO logo, NO brand mark, NO caption, NO sticker and NO text of any kind, especially the word 'GLOXORG'. VERY IMPORTANT: the provided/source image very often ALREADY has a 'GLOXORG' watermark or logo in the BOTTOM-RIGHT corner (sometimes gold text, sometimes on a dark rounded box). You MUST completely ERASE and PAINT OVER that whole corner with the surrounding clean background so that absolutely NO trace of any watermark, box or 'GLOXORG' text remains. NEVER copy, keep or recreate any existing watermark or logo from the source image.");
  for (const y of yollar) {
    let bk; try { bk = y.yap(); } catch (e) { hatalar.push(y.ad + ":kurulamadi"); continue; }
    // Her yol için EN FAZLA 2 deneme; SADECE gerçek geçici hatada (503/500/overload) 1 kez hızlı tekrar dener.
    for (let deneme = 0; deneme < 2; deneme++) {
      try {
        const url = await _resimDene(bk, istemTemiz, girdiResim, girdiResim2, oran);
        if (url) { if (filigransiz) return { dataUrl: url }; let fil; try { fil = await _filigranEkle(url); } catch (e) { fil = url; } return { dataUrl: fil || url }; }
        break; // resim gelmedi ama hata da yok → sonraki yola geç
      } catch (e) {
        if (geciciMi(e) && deneme < 1) { await new Promise((r) => setTimeout(r, 1500)); continue; } // 1.5s bekle, 1 kez tekrar
        hatalar.push(y.ad + ": " + _hataMetni(e)); break;
      }
    }
  }
  return { hata: (hatalar.join("  ||  ") || "bilinmeyen hata").slice(0, 500) };
}

// ── GLOXOO GERÇEK İNSAN SESİ (Google/Gemini TTS) ──
// Sesi, resim üretimiyle AYNI Google/Gemini kurulumundan üretir → ayrı hesap/anahtar GEREKMEZ,
// kullanıcının resim için eklediği Google kredisini kullanır. İki katman: önce Gemini Developer API,
// olmazsa Vertex AI (resimdeki gibi). Dönen ses ham PCM'dir → tarayıcıda çalması için WAV'a sarılır.
// Ses gelmezse { hata } döner → uygulama eski tarayıcı sesine düşer (Gloxoo asla susmaz).
function _pcmToWav(base64Pcm, mimeType) {
  try {
    let rate = 24000; // Gemini TTS varsayılanı 24kHz, 16-bit, mono
    const m = /rate=(\d+)/i.exec(mimeType || ""); if (m) rate = parseInt(m[1], 10) || 24000;
    const bin = atob(base64Pcm);
    // 🔇 SESSİZ KUYRUK (B517, kullanıcı: "Hemen çiziyorum sana — sondaki her ikon için silah gibi ses"): ikonlar hep cümle
    //   sonunda → tık, ses parçasının BİTTİĞİ anda oluşuyor (Gloxoo'yu yavaşlatan 0.9 hız ayarı parça sonunda sesi aniden
    //   kesiyor; B513'te ses başka yoldan geçince bu tık silah sesine dönmüştü). Her parçanın BAŞINA 40 ms, SONUNA 150 ms
    //   gerçek sessizlik eklenir → yavaşlatma sessizlikte biter, hoparlör sessizlikte kapanır; cümleler arası doğal kısa duraklama.
    const basBos = Math.floor(rate * 0.04) * 2, sonBos = Math.floor(rate * 0.15) * 2;
    const hamLen = bin.length - (bin.length % 2);
    const len = basBos + hamLen + sonBos;
    const numCh = 1, bits = 16, blockAlign = numCh * bits / 8, byteRate = rate * blockAlign;
    const buf = new ArrayBuffer(44 + len);
    const dv = new DataView(buf);
    const yaz = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
    yaz(0, "RIFF"); dv.setUint32(4, 36 + len, true); yaz(8, "WAVE");
    yaz(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, numCh, true);
    dv.setUint32(24, rate, true); dv.setUint32(28, byteRate, true); dv.setUint16(32, blockAlign, true); dv.setUint16(34, bits, true);
    yaz(36, "data"); dv.setUint32(40, len, true);
    const pcm = new Uint8Array(buf, 44);
    for (let i = 0; i < hamLen; i++) pcm[basBos + i] = bin.charCodeAt(i); // baş/son sessizlik zaten 0
    // 🔇 TIK SESİ YOK (B511, kullanıcı: "konuşurken ikonların üstüne gelince tak tak ses çıkarıyor"): ses parçaları
    //   (cümleler) aniden başlayıp aniden bittiği için her parça geçişinde hoparlörde "tak" sesi oluyordu. Her parçanın
    //   başına ve sonuna 20 ms yumuşak açılış/kapanış (fade) uygulanır → geçişler sessiz ve pürüzsüz.
    try {
      const ornekSay = Math.floor(hamLen / 2), fade = Math.min(Math.floor(rate * 0.02), Math.floor(ornekSay / 2));
      const sv = new DataView(buf, 44 + basBos, ornekSay * 2);
      for (let k = 0; k < fade; k++) {
        const g = k / fade;
        sv.setInt16(k * 2, Math.round(sv.getInt16(k * 2, true) * g), true);
        const j = (ornekSay - 1 - k) * 2;
        sv.setInt16(j, Math.round(sv.getInt16(j, true) * g), true);
      }
    } catch (e) {}
    let out = ""; const bytes = new Uint8Array(buf), yigin = 0x8000;
    for (let i = 0; i < bytes.length; i += yigin) out += String.fromCharCode.apply(null, bytes.subarray(i, i + yigin));
    return "data:audio/wav;base64," + btoa(out);
  } catch (e) { return ""; }
}
// SES MODELİ: Google eski "gemini-2.5-flash-preview-tts"i 18 Aralık 2026'da KAPATTI → 19 Ara'da listeden SİLİNDİ.
// Gloxoo'nun sesi artık sadece "gemini-3.8-flash-tts" (Google'ın önerdiği yeni model).
const SES_MODELLERI = ["gemini-3.8-flash-tts"];
async function _sesDene(backend, metin, sesAdi, modelAdi) {
  const ai = getAI(app, { backend });
  const model = getGenerativeModel(ai, {
    model: modelAdi,
    generationConfig: {
      responseModalities: [ResponseModality.AUDIO],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: sesAdi || "Aoede" } } },
    },
  });
  const sonuc = await model.generateContent(String(metin || "").slice(0, 1500));
  const resp = sonuc && sonuc.response;
  let parcalar = [];
  try { parcalar = (resp && resp.candidates && resp.candidates[0] && resp.candidates[0].content && resp.candidates[0].content.parts) || []; } catch (e) {}
  for (const p of parcalar) {
    if (p && p.inlineData && p.inlineData.data) {
      const wav = _pcmToWav(p.inlineData.data, p.inlineData.mimeType);
      if (wav) return wav;
    }
  }
  throw new Error("ses gelmedi (cevapta ses yok)");
}
export async function gloxooSesUret(metin, dil, sesAdi) {
  if (!metin || !String(metin).trim()) return { hata: "bos metin" };
  const yollar = [{ ad: "Gemini", yap: () => new GoogleAIBackend() }, { ad: "Vertex", yap: () => new VertexAIBackend() }];
  const hatalar = [];
  // Son ÇALIŞAN model önce denenir (telefonda hatırlanır) → her seferinde boşuna bekleme olmaz
  let calisan = ""; try { calisan = localStorage.getItem("gw_ses_model") || ""; } catch (e) {}
  const modeller = SES_MODELLERI.includes(calisan) ? [calisan, ...SES_MODELLERI.filter((m) => m !== calisan)] : SES_MODELLERI;
  for (const modelAdi of modeller) {
    for (const y of yollar) {
      try {
        let bk; try { bk = y.yap(); } catch (e) { hatalar.push(y.ad + ":kurulamadi"); continue; }
        const url = await _sesDene(bk, metin, sesAdi, modelAdi);
        if (url) { try { localStorage.setItem("gw_ses_model", modelAdi); } catch (e) {} return { dataUrl: url, model: modelAdi }; }
      } catch (e) { hatalar.push(modelAdi + "/" + y.ad + ": " + _hataMetni(e)); }
    }
  }
  return { hata: (hatalar.join("  ||  ") || "bilinmeyen hata").slice(0, 500) };
}

// ── GLOXOO ŞARKI TANIMA (dinle → hangi şarkı çalıyor) ──
// Mikrofondan alınan kısa ses kaydını Google/Gemini'ye verir, çalan müziği/şarkıyı TAHMİN ettirir.
// Not: Shazam gibi kesin PARMAK-İZİ değildir; yapay zekâ tanıdığı şarkıları bilir, bilmediğinde tahmin eder.
// Resim/ses ile AYNI Google kurulumunu kullanır (ayrı hesap/anahtar gerekmez).
async function _sesTaniDene(backend, base64Ses, mimeType) {
  const ai = getAI(app, { backend });
  const model = getGenerativeModel(ai, { model: "gemini-2.5-flash" });
  const soru = "Bu bir ses kaydidir. Icinde CALAN MUZIGI/SARKIYI tanimaya calis. Cevabini SADECE Turkce ver, kisa ve net. Taniyabiliyorsan tam su bicimde yaz: Sarki: <ad> — Sanatci: <isim>. Altina TEK cumle ekle (turu/ruh hali). Emin degilsen en olasi tahmini soyle ve sonuna (kesin degil) yaz. Icinde muzik yoksa sadece 'Muzik duyamadim, sesi biraz acip tekrar dene.' yaz.";
  const girisi = [{ inlineData: { data: base64Ses, mimeType: mimeType || "audio/webm" } }, { text: soru }];
  const sonuc = await model.generateContent(girisi);
  const resp = sonuc && sonuc.response;
  let parcalar = [];
  try { parcalar = (resp && resp.candidates && resp.candidates[0] && resp.candidates[0].content && resp.candidates[0].content.parts) || []; } catch (e) {}
  let metin = "";
  for (const p of parcalar) { if (p && typeof p.text === "string") metin += p.text; }
  if (!metin) { try { metin = resp.text(); } catch (e) {} }
  if (metin && metin.trim()) return metin.trim();
  throw new Error("cevap yok");
}
export async function gloxooSesTani(base64Ses, mimeType) {
  if (!base64Ses) return { hata: "ses yok" };
  const yollar = [{ ad: "Gemini", yap: () => new GoogleAIBackend() }, { ad: "Vertex", yap: () => new VertexAIBackend() }];
  const hatalar = [];
  for (const y of yollar) {
    try {
      let bk; try { bk = y.yap(); } catch (e) { hatalar.push(y.ad + ":kurulamadi"); continue; }
      const m = await _sesTaniDene(bk, base64Ses, mimeType);
      if (m) return { metin: m };
    } catch (e) { hatalar.push(y.ad + ": " + _hataMetni(e)); }
  }
  return { hata: (hatalar.join("  ||  ") || "bilinmeyen hata").slice(0, 500) };
}

// Basit sürüm (sessiz; girişte otomatik kayıt için) — sadece token döndürür.
export async function fcmTokenAl(vapidKey) {
  try { const d = await fcmDurumAl(vapidKey); return d.token || ""; } catch (e) { return ""; }
}

export default app;
