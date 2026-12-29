// GLOXORG — 2027 YENİ YIL KUTLAMASI (29 Ara 2026, kullanıcı: "yeni yıl için sayfada kutlama, tebrik, canlı patlamalar yap;
//   Dokumentem için yaptık"). Dokumentem'deki açılışın GLOXORG hâli: tam ekran, CANLI havai fişekler (dokunulan yerde de patlar),
//   rakamları teker teker düşen ALTIN "2027", saniye saniye geri sayım (gece yarısı "2027 geldi!" + büyük patlamalar),
//   4 dilek kartı, "Haydi başlayalım" düğmesi. 26 Aralık – 10 Ocak arası GÜNDE BİR KEZ açılır, sonra kendiliğinden kapanır.
// Kurallar: siyah zemin YOK (canlı pembe-mor-kırmızı), kare köşeler (tam daire yok), yazı kesilmez (satıra sarılır),
//   marka adı çevrilmez, bilgisayarda yazılar telefondan küçük değil.
import { useEffect, useRef, useState } from "react";
import "./YeniYil.css";

const HEDEF_YIL = 2027;
const ANAHTAR = "gw_yeniyil_" + HEDEF_YIL + "_";

// Bugün kutlama gösterilmeli mi? (26 Ara – 10 Oca, günde bir kez)
export function yeniYilGosterilsinMi() {
  try {
    const s = new Date();
    const icinde = (s.getFullYear() === HEDEF_YIL - 1 && s.getMonth() === 11 && s.getDate() >= 26) || (s.getFullYear() === HEDEF_YIL && s.getMonth() === 0 && s.getDate() <= 10);
    if (!icinde) return false;
    return !localStorage.getItem(ANAHTAR + s.toDateString());
  } catch (e) { return false; }
}
function bugunKaydet() { try { localStorage.setItem(ANAHTAR + new Date().toDateString(), "1"); } catch (e) {} }

const Y = {
  tr: { bas: "Mutlu Yıllar!", alt: "GLOXORG ailesi olarak yeni yılını en içten dileklerle kutlarız.", kalan: "Yeni yıla kalan", geldi: "2027 geldi! 🥂", b: ["gün", "saat", "dk", "sn"],
    d: ["Sağlık ve huzur dolu bir yıl", "Bütün işlerin kolay gelsin", "Sevdiklerinle mutlu günler", "Bütün dileklerin gerçek olsun"], btn: "Haydi başlayalım", dokun: "Ekrana dokun, fişek patlat!" },
  en: { bas: "Happy New Year!", alt: "From the whole GLOXORG family, our warmest wishes for the new year.", kalan: "Time to the new year", geldi: "2027 is here! 🥂", b: ["days", "hrs", "min", "sec"],
    d: ["A year full of health and peace", "May all your work go smoothly", "Happy days with your loved ones", "May all your wishes come true"], btn: "Let's get started", dokun: "Tap the screen to launch fireworks!" },
  de: { bas: "Frohes neues Jahr!", alt: "Die ganze GLOXORG-Familie wünscht dir von Herzen ein gutes neues Jahr.", kalan: "Noch bis zum neuen Jahr", geldi: "2027 ist da! 🥂", b: ["Tage", "Std", "Min", "Sek"],
    d: ["Ein Jahr voller Gesundheit und Frieden", "Möge dir alles leicht gelingen", "Glückliche Tage mit deinen Liebsten", "Mögen all deine Wünsche wahr werden"], btn: "Los geht's", dokun: "Tippe auf den Bildschirm für ein Feuerwerk!" },
  ar: { bas: "سنة سعيدة!", alt: "تتمنى لك عائلة GLOXORG بأكملها عامًا جديدًا سعيدًا من القلب.", kalan: "المتبقي على العام الجديد", geldi: "وصل 2027! 🥂", b: ["يوم", "ساعة", "دقيقة", "ثانية"],
    d: ["عام مليء بالصحة والسكينة", "أتمنى أن تتيسر كل أعمالك", "أيام سعيدة مع أحبائك", "أتمنى أن تتحقق كل أمنياتك"], btn: "هيا نبدأ", dokun: "المس الشاشة لإطلاق الألعاب النارية!" },
  ru: { bas: "С Новым годом!", alt: "Вся семья GLOXORG от всей души поздравляет вас с Новым годом.", kalan: "До Нового года", geldi: "2027 наступил! 🥂", b: ["дн", "ч", "мин", "сек"],
    d: ["Год, полный здоровья и покоя", "Пусть все дела идут легко", "Счастливых дней с близкими", "Пусть сбудутся все желания"], btn: "Начнём", dokun: "Коснитесь экрана — запустите салют!" },
  uk: { bas: "З Новим роком!", alt: "Уся родина GLOXORG щиро вітає вас із Новим роком.", kalan: "До Нового року", geldi: "2027 настав! 🥂", b: ["дн", "год", "хв", "сек"],
    d: ["Рік, сповнений здоров'я і спокою", "Нехай усі справи йдуть легко", "Щасливих днів із рідними", "Нехай здійсняться всі бажання"], btn: "Почнімо", dokun: "Торкніться екрана — запустіть салют!" },
  es: { bas: "¡Feliz Año Nuevo!", alt: "Toda la familia GLOXORG te desea de corazón un feliz año nuevo.", kalan: "Falta para el año nuevo", geldi: "¡Llegó 2027! 🥂", b: ["días", "h", "min", "s"],
    d: ["Un año lleno de salud y paz", "Que todo te salga fácil", "Días felices con tus seres queridos", "Que se cumplan todos tus deseos"], btn: "Empecemos", dokun: "¡Toca la pantalla y lanza fuegos artificiales!" },
  fr: { bas: "Bonne année !", alt: "Toute la famille GLOXORG vous souhaite de tout cœur une belle nouvelle année.", kalan: "Avant la nouvelle année", geldi: "2027 est là ! 🥂", b: ["j", "h", "min", "s"],
    d: ["Une année pleine de santé et de paix", "Que tout vous réussisse facilement", "De beaux jours avec vos proches", "Que tous vos vœux se réalisent"], btn: "C'est parti", dokun: "Touchez l'écran pour lancer un feu d'artifice !" },
  it: { bas: "Buon Anno!", alt: "Tutta la famiglia GLOXORG ti augura di cuore un felice anno nuovo.", kalan: "Al nuovo anno mancano", geldi: "È arrivato il 2027! 🥂", b: ["gg", "ore", "min", "sec"],
    d: ["Un anno pieno di salute e serenità", "Che tutto ti riesca facile", "Giorni felici con i tuoi cari", "Che ogni tuo desiderio si avveri"], btn: "Iniziamo", dokun: "Tocca lo schermo per i fuochi d'artificio!" },
  pt: { bas: "Feliz Ano Novo!", alt: "Toda a família GLOXORG deseja-lhe de coração um feliz ano novo.", kalan: "Falta para o ano novo", geldi: "Chegou 2027! 🥂", b: ["dias", "h", "min", "s"],
    d: ["Um ano cheio de saúde e paz", "Que tudo corra bem para você", "Dias felizes com quem você ama", "Que todos os seus desejos se realizem"], btn: "Vamos começar", dokun: "Toque na tela para soltar fogos!" },
  zh: { bas: "新年快乐！", alt: "GLOXORG 全家衷心祝你新年快乐。", kalan: "距离新年还有", geldi: "2027 来了！🥂", b: ["天", "时", "分", "秒"],
    d: ["健康平安的一年", "万事顺利", "与家人共度幸福时光", "心想事成"], btn: "开始吧", dokun: "点击屏幕放烟花！" },
  ja: { bas: "あけましておめでとう！", alt: "GLOXORG一同、心より新年のお祝いを申し上げます。", kalan: "新年まであと", geldi: "2027年がやってきた！🥂", b: ["日", "時間", "分", "秒"],
    d: ["健康で穏やかな一年に", "すべてが順調に進みますように", "大切な人と幸せな日々を", "すべての願いが叶いますように"], btn: "はじめよう", dokun: "画面をタップして花火を打ち上げよう！" },
  hi: { bas: "नया साल मुबारक!", alt: "पूरे GLOXORG परिवार की ओर से नए साल की हार्दिक शुभकामनाएँ।", kalan: "नए साल में बाकी", geldi: "2027 आ गया! 🥂", b: ["दिन", "घंटे", "मिनट", "सेकंड"],
    d: ["सेहत और सुकून भरा साल", "आपके सारे काम आसान हों", "अपनों के साथ खुशियों भरे दिन", "आपकी हर इच्छा पूरी हो"], btn: "चलिए शुरू करें", dokun: "स्क्रीन छुएँ, आतिशबाज़ी छोड़ें!" },
};
const DILEK_IK = ["💚", "⭐", "👨‍👩‍👧", "🌟"];
const DILEK_RENK = ["yy-yesil", "yy-mavi", "yy-turuncu", "yy-mor"];
const RENKLER = ["#FFD700", "#FFF3B0", "#FF6B9D", "#7CF7FF", "#B98CFF", "#7CFF9B", "#FFA94D", "#FFFFFF"];

// Kalan süre (yerel saatle 1 Ocak 00:00'a)
function kalanHesap() {
  const ms = new Date(HEDEF_YIL, 0, 1, 0, 0, 0).getTime() - Date.now();
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

export default function YeniYil({ dil, onKapat }) {
  const d = String(dil || "tr").slice(0, 2).toLowerCase();
  const y = Y[d] || Y.en;
  const tuvalRef = useRef(null);
  const patlatRef = useRef(null);
  const [kalan, setKalan] = useState(kalanHesap);
  const oncekiKalanRef = useRef(kalan);

  // Açılınca bugünü kaydet → aynı gün bir daha açılmaz
  useEffect(() => { bugunKaydet(); }, []);

  // Geri sayım (saniyede bir). Gece yarısı geçince büyük patlama dizisi.
  useEffect(() => {
    const iv = setInterval(() => {
      const k = kalanHesap();
      if (oncekiKalanRef.current && !k && patlatRef.current) {
        for (let i = 0; i < 14; i++) setTimeout(() => { try { patlatRef.current(null, null, 1.6); } catch (e) {} }, i * 260);
      }
      oncekiKalanRef.current = k; setKalan(k);
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  // HAVAİ FİŞEK motoru (tuval): roketler yükselir, tepede renkli kıvılcımlara patlar; izler yavaşça söner.
  useEffect(() => {
    const cv = tuvalRef.current; if (!cv) return undefined;
    const ctx = cv.getContext("2d"); if (!ctx) return undefined;
    let W = 0, H = 0, dpr = 1, calisiyor = true, raf = 0, son = performance.now(), sonRoket = 0;
    const roketler = [], kivilcimlar = [];
    const boyut = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    boyut(); window.addEventListener("resize", boyut);
    const rastgele = (a, b) => a + Math.random() * (b - a);
    const patla = (x, yk, buyuk) => {
      const renk = RENKLER[Math.floor(Math.random() * RENKLER.length)], renk2 = RENKLER[Math.floor(Math.random() * RENKLER.length)];
      const say = Math.round((W < 560 ? 60 : 85) * (buyuk || 1)), hiz = rastgele(2.2, 3.6) * (buyuk || 1) * (W < 560 ? 0.9 : 1.15);
      const halka = Math.random() < 0.3;
      for (let i = 0; i < say && kivilcimlar.length < 1400; i++) {
        const a = (Math.PI * 2 * i) / say + rastgele(-0.05, 0.05), v = halka ? hiz : hiz * Math.sqrt(Math.random());
        kivilcimlar.push({ x, y: yk, vx: Math.cos(a) * v, vy: Math.sin(a) * v, omur: rastgele(55, 85), yas: 0, renk: i % 3 === 0 ? renk2 : renk, r: rastgele(2, 3.4), parilti: Math.random() < 0.25 });
      }
    };
    const roketAt = (hx, hy, buyuk) => {
      const x = hx != null ? hx : rastgele(W * 0.12, W * 0.88);
      const hedefY = hy != null ? hy : rastgele(H * 0.12, H * 0.42);
      roketler.push({ x, y: H + 6, vx: rastgele(-0.5, 0.5), vy: -Math.sqrt(2 * 0.05 * Math.max(40, H + 6 - hedefY)), hedefY, buyuk: buyuk || 1 });
    };
    patlatRef.current = (x, yk, buyuk) => { if (x == null) roketAt(null, null, buyuk); else patla(x, yk, buyuk || 1.1); };
    const kare = (simdi) => {
      if (!calisiyor) return;
      const dt = Math.min(3, (simdi - son) / 16.67); son = simdi;
      // İzleri söndür (şeffaf tuval → arkadaki renkli zemin görünür kalır)
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,0.18)"; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      if (simdi - sonRoket > (W < 560 ? 700 : 520) && !document.hidden) { sonRoket = simdi; roketAt(); if (Math.random() < 0.35) roketAt(); }
      for (let i = roketler.length - 1; i >= 0; i--) {
        const r = roketler[i]; r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.05 * dt;
        ctx.fillStyle = "#FFF3B0"; ctx.fillRect(r.x - 1.2, r.y - 1.2, 2.4, 6);
        if (r.vy >= -0.4 || r.y <= r.hedefY) { patla(r.x, r.y, r.buyuk); roketler.splice(i, 1); }
      }
      for (let i = kivilcimlar.length - 1; i >= 0; i--) {
        const k = kivilcimlar[i]; k.yas += dt; k.vx *= Math.pow(0.975, dt); k.vy = k.vy * Math.pow(0.975, dt) + 0.035 * dt; k.x += k.vx * dt; k.y += k.vy * dt;
        const kalanO = 1 - k.yas / k.omur; if (kalanO <= 0) { kivilcimlar.splice(i, 1); continue; }
        ctx.globalAlpha = k.parilti ? kalanO * (0.5 + 0.5 * Math.sin(k.yas * 0.9)) : kalanO;
        ctx.fillStyle = k.renk; ctx.fillRect(k.x - k.r / 2, k.y - k.r / 2, k.r, k.r);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(kare);
    };
    raf = requestAnimationFrame(kare);
    // Açılışta hemen 3 fişek
    [0, 250, 520].forEach((t) => setTimeout(() => { if (calisiyor) roketAt(); }, t));
    return () => { calisiyor = false; cancelAnimationFrame(raf); window.removeEventListener("resize", boyut); patlatRef.current = null; };
  }, []);

  // Ekrana dokununca o noktada fişek (düğmelere basınca değil)
  const dokun = (e) => {
    if (e.target && e.target.closest && e.target.closest("button")) return;
    const cv = tuvalRef.current; if (!cv || !patlatRef.current) return;
    const r = cv.getBoundingClientRect();
    patlatRef.current(e.clientX - r.left, e.clientY - r.top, 1.15);
  };

  const kapat = () => { bugunKaydet(); onKapat && onKapat(); };

  return (
    <div className="yy-fon" role="dialog" aria-modal="true" dir={d === "ar" ? "rtl" : "ltr"} onPointerDown={dokun}>
      <canvas ref={tuvalRef} className="yy-tuval" aria-hidden="true" />
      <div className="yy-kutu">
        <button className="yy-kapat" onClick={kapat} aria-label="✕" title="✕">✕</button>
        <div className="yy-marka notranslate" translate="no">GLOXORG</div>
        <div className="yy-yil notranslate" translate="no" dir="ltr" aria-label={String(HEDEF_YIL)}>
          {String(HEDEF_YIL).split("").map((c, i) => <span key={i} className="yy-rakam" style={{ animationDelay: (0.15 + i * 0.22) + "s" }}>{c}</span>)}
        </div>
        <h2 className="yy-bas">{y.bas}</h2>
        <p className="yy-alt">{y.alt}</p>
        {kalan ? (
          <div className="yy-sayac">
            <div className="yy-sayac-bas">{y.kalan}</div>
            <div className="yy-sayac-kutular" dir="ltr">
              {kalan.map((v, i) => (
                <div key={i} className="yy-sayac-kutu"><b>{String(v).padStart(2, "0")}</b><span>{y.b[i]}</span></div>
              ))}
            </div>
          </div>
        ) : (
          <div className="yy-geldi">{y.geldi}</div>
        )}
        <div className="yy-dilekler">
          {y.d.map((t, i) => (
            <div key={i} className={"yy-dilek " + DILEK_RENK[i]} style={{ animationDelay: (1.1 + i * 0.15) + "s" }}>
              <span className="yy-dilek-ik" aria-hidden="true">{DILEK_IK[i]}</span><span>{t}</span>
            </div>
          ))}
        </div>
        <button className="yy-btn" onClick={kapat}>🚀 {y.btn}</button>
        <div className="yy-dokun">✨ {y.dokun}</div>
      </div>
    </div>
  );
}
