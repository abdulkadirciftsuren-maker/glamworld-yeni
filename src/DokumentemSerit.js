// GLOXORG akışında DOKUMENTEM reklam şeridi (13 Ara 2026, kullanıcı: "öncelik Dokumentem; GLOXORG'dan bağlantı/reklam şeridi").
// Bilgiler Dokumentem Code'dan (12 Ara): adres https://dokumentem.com/<dil>/ ; diller tr de uk ru ar en es pt fr hi zh id ;
// dil yoksa İngilizce. GLOXORG'dan gelen ziyaretçi sayılsın diye ?kaynak=gloxorg eklenir, rel="noreferrer" KONMAZ.
// Kurallar: kare köşeler (tam daire yok), siyah zemin yok, yazı kesilmez (satıra sarılır), marka adları çevrilmez.
import "./DokumentemSerit.css";

const DK_DILLER = ["tr", "de", "uk", "ru", "ar", "en", "es", "pt", "fr", "hi", "zh", "id"];

// Başlık + açıklama (tr/de/en Dokumentem'in önerdiği metin) + 3 kısa özellik + düğme
const Y = {
  tr: { b: "Resmî formlar artık kendi dilinde", a: "Formunu bul, yapay zekâ sana kendi dilinde sorsun ve Almanca doldursun — şimdilik ücretsiz.", o: ["📝 Form doldur", "🔐 Belge kasası", "🇩🇪 Almanca kursu"], d: "Hemen dene" },
  de: { b: "Behördenformulare – endlich in deiner Sprache", a: "Formular finden, die KI fragt dich in deiner Sprache und füllt es auf Deutsch aus – derzeit kostenlos.", o: ["📝 Formular ausfüllen", "🔐 Dokumententresor", "🇩🇪 Deutschkurs"], d: "Jetzt testen" },
  en: { b: "Official forms, finally in your language", a: "Find the form, the AI asks you in your language and fills it in German – free for now.", o: ["📝 Fill in forms", "🔐 Document vault", "🇩🇪 German course"], d: "Try it now" },
  uk: { b: "Офіційні форми — нарешті вашою мовою", a: "Знайдіть форму, ШІ запитає вашою мовою й заповнить її німецькою — поки що безкоштовно.", o: ["📝 Заповнити форму", "🔐 Сейф документів", "🇩🇪 Курс німецької"], d: "Спробувати" },
  ru: { b: "Официальные формы — наконец на вашем языке", a: "Найдите форму, ИИ спросит вас на вашем языке и заполнит её по-немецки — пока бесплатно.", o: ["📝 Заполнить форму", "🔐 Сейф документов", "🇩🇪 Курс немецкого"], d: "Попробовать" },
  ar: { b: "النماذج الرسمية أخيرًا بلغتك", a: "ابحث عن النموذج، والذكاء الاصطناعي يسألك بلغتك ويملؤه بالألمانية — مجانًا حاليًا.", o: ["📝 املأ النماذج", "🔐 خزنة المستندات", "🇩🇪 دورة ألمانية"], d: "جرّب الآن" },
  es: { b: "Formularios oficiales, por fin en tu idioma", a: "Encuentra el formulario, la IA te pregunta en tu idioma y lo rellena en alemán — gratis por ahora.", o: ["📝 Rellenar formularios", "🔐 Caja de documentos", "🇩🇪 Curso de alemán"], d: "Probar ahora" },
  pt: { b: "Formulários oficiais, finalmente no seu idioma", a: "Encontre o formulário, a IA pergunta no seu idioma e preenche em alemão — grátis por enquanto.", o: ["📝 Preencher formulários", "🔐 Cofre de documentos", "🇩🇪 Curso de alemão"], d: "Experimentar" },
  fr: { b: "Les formulaires officiels, enfin dans votre langue", a: "Trouvez le formulaire, l'IA vous pose les questions dans votre langue et le remplit en allemand — gratuit pour l'instant.", o: ["📝 Remplir des formulaires", "🔐 Coffre à documents", "🇩🇪 Cours d'allemand"], d: "Essayer" },
  it: { b: "Moduli ufficiali, finalmente nella tua lingua", a: "Trova il modulo, l'IA ti fa le domande nella tua lingua e lo compila in tedesco — per ora gratis.", o: ["📝 Compila moduli", "🔐 Cassaforte documenti", "🇩🇪 Corso di tedesco"], d: "Prova ora" },
  hi: { b: "सरकारी फ़ॉर्म, अब आपकी भाषा में", a: "फ़ॉर्म खोजें, AI आपकी भाषा में पूछे और जर्मन में भर दे — अभी मुफ़्त।", o: ["📝 फ़ॉर्म भरें", "🔐 दस्तावेज़ तिजोरी", "🇩🇪 जर्मन कोर्स"], d: "अभी आज़माएँ" },
  zh: { b: "官方表格，终于有你的语言", a: "找到表格，AI 用你的语言提问并用德语填写——目前免费。", o: ["📝 填写表格", "🔐 文件保险箱", "🇩🇪 德语课程"], d: "立即试用" },
  ja: { b: "公的な書類を、あなたの言語で", a: "書類を探すと、AIがあなたの言語で質問し、ドイツ語で記入します。今なら無料。", o: ["📝 書類を記入", "🔐 書類の金庫", "🇩🇪 ドイツ語講座"], d: "今すぐ試す" },
};

export default function DokumentemSerit({ dil }) {
  const d = String(dil || "tr").slice(0, 2).toLowerCase();
  const y = Y[d] || Y.en;
  const dkDil = DK_DILLER.includes(d) ? d : "en"; // Dokumentem'de olmayan dil (it, ja) → İngilizce
  const adres = "https://dokumentem.com/" + dkDil + "/?kaynak=gloxorg";
  return (
    <a className="dks" href={adres} target="_blank" rel="noopener" dir={d === "ar" ? "rtl" : "ltr"}>
      <span className="dks-ust">
        <span className="dks-ikon" aria-hidden="true">📄</span>
        <span className="dks-marka notranslate" translate="no">DOKUMENTEM</span>
        <span className="dks-rozet">AI</span>
      </span>
      <b className="dks-baslik">{y.b}</b>
      <span className="dks-aciklama">{y.a}</span>
      <span className="dks-ozellikler">{y.o.map((o) => <span key={o} className="dks-ozellik">{o}</span>)}</span>
      <span className="dks-dugme">{y.d} →<span className="dks-adres notranslate" translate="no">dokumentem.com</span></span>
    </a>
  );
}
