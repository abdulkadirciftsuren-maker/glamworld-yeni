// GLOXORG — İLK GİRİŞ TANITIMI (16 Ara 2026). Kullanıcı: "sayfaya giren ne yapacağını, ne işe yaradığını bilmiyor".
// İlk girişte bir kez açılır (localStorage gw_hosgeldin_v1); menüdeki "GLOXORG ne işe yarar?" ile her zaman yeniden açılır.
// 4 büyük kart doğrudan ilgili yere götürür: Gloxoo, Belge tara→PDF, Tebrik kartı, Dokumentem.
// Kurallar: altın/canlı zemin (siyah yok), kare köşeler (tam daire yok), yazı kesilmez (satıra sarılır), marka adı çevrilmez.
import "./HosGeldin.css";
import { DokumentemAmblem } from "./DokumentemSerit";

export const HOSGELDIN_ANAHTAR = "gw_hosgeldin_v1";

const Y = {
  tr: { hos: "Hoş geldin!", vaat: "Cebindeki akıllı yardımcı", alt: "Mektubunu anla, belgeni tara, formunu doldur, kartını hazırla — hepsi tek yerde, kendi dilinde.",
    k: [["Gloxoo'ya sor", "Soru sor ya da Almanca mektubunun fotoğrafını at; sana kendi dilinde, sesli anlatsın."],
        ["Belge tara → PDF", "Kâğıdı çek, köşeleri kendiliğinden kırpılsın; PDF yap, kaydet ya da gönder."],
        ["Tebrik kartı", "Cuma, bayram, doğum günü… Resmi ve duası hazır, tek dokunuşla paylaş."],
        ["Resmî formlar", "Dokumentem: formunu bul, yapay zekâ kendi dilinde sorsun, Almanca doldursun."]],
    gez: "Siteyi gez", not: "Bu ekranı menüden her zaman yeniden açabilirsin.", kart: "Cuma paylaşımı hazırla" },
  en: { hos: "Welcome!", vaat: "The smart helper in your pocket", alt: "Understand your letters, scan documents, fill in forms, make greeting cards — all in one place, in your language.",
    k: [["Ask Gloxoo", "Ask anything or send a photo of a German letter; it explains it in your language, out loud."],
        ["Scan → PDF", "Take a photo of the paper, the corners are cropped automatically; make a PDF, save or send it."],
        ["Greeting card", "Friday, Eid, birthday… Picture and prayer ready, share with one tap."],
        ["Official forms", "Dokumentem: find your form, the AI asks you in your language and fills it in German."]],
    gez: "Explore", not: "You can always open this screen again from the menu.", kart: "Make a Jumu'ah Friday greeting card" },
  de: { hos: "Willkommen!", vaat: "Dein smarter Helfer in der Tasche", alt: "Briefe verstehen, Dokumente scannen, Formulare ausfüllen, Grußkarten erstellen — alles an einem Ort, in deiner Sprache.",
    k: [["Gloxoo fragen", "Stell eine Frage oder schick ein Foto deines Briefes; Gloxoo erklärt ihn in deiner Sprache, auch laut."],
        ["Scannen → PDF", "Papier fotografieren, die Ecken werden automatisch zugeschnitten; PDF erstellen, speichern oder senden."],
        ["Grußkarte", "Freitag, Fest, Geburtstag… Bild und Gebet fertig, mit einem Tipp teilen."],
        ["Behördenformulare", "Dokumentem: Formular finden, die KI fragt in deiner Sprache und füllt es auf Deutsch aus."]],
    gez: "Loslegen", not: "Diesen Bildschirm kannst du jederzeit über das Menü öffnen.", kart: "Freitag Grußkarte erstellen" },
  ar: { hos: "أهلًا بك!", vaat: "مساعدك الذكي في جيبك", alt: "افهم رسائلك، امسح مستنداتك، املأ نماذجك، وجهّز بطاقات التهنئة — كل ذلك في مكان واحد وبلغتك.",
    k: [["اسأل Gloxoo", "اسأل أي شيء أو أرسل صورة رسالتك الألمانية؛ يشرحها لك بلغتك وبالصوت."],
        ["مسح ← PDF", "صوّر الورقة فتُقصّ الزوايا تلقائيًا؛ اصنع PDF واحفظه أو أرسله."],
        ["بطاقة تهنئة", "الجمعة، العيد، عيد الميلاد… الصورة والدعاء جاهزان، شارك بلمسة واحدة."],
        ["النماذج الرسمية", "Dokumentem: ابحث عن نموذجك، يسألك الذكاء الاصطناعي بلغتك ويملؤه بالألمانية."]],
    gez: "ابدأ الجولة", not: "يمكنك فتح هذه الشاشة دائمًا من القائمة.", kart: "جهّز بطاقة جمعة مباركة" },
  ru: { hos: "Добро пожаловать!", vaat: "Умный помощник у вас в кармане", alt: "Понимайте письма, сканируйте документы, заполняйте формы, создавайте открытки — всё в одном месте и на вашем языке.",
    k: [["Спросить Gloxoo", "Задайте вопрос или пришлите фото немецкого письма — объяснит на вашем языке, вслух."],
        ["Скан → PDF", "Сфотографируйте лист, углы обрежутся сами; сделайте PDF, сохраните или отправьте."],
        ["Открытка", "Пятница, праздник, день рождения… Картинка и пожелание готовы, отправьте одним касанием."],
        ["Официальные формы", "Dokumentem: найдите форму, ИИ спросит на вашем языке и заполнит её по-немецки."]],
    gez: "Начать", not: "Этот экран всегда можно открыть снова из меню.", kart: "Make a Jumu'ah Friday greeting card" },
  uk: { hos: "Ласкаво просимо!", vaat: "Розумний помічник у вашій кишені", alt: "Розумійте листи, скануйте документи, заповнюйте форми, створюйте листівки — все в одному місці й вашою мовою.",
    k: [["Запитати Gloxoo", "Поставте питання або надішліть фото німецького листа — пояснить вашою мовою, вголос."],
        ["Скан → PDF", "Сфотографуйте аркуш, кути обріжуться самі; зробіть PDF, збережіть чи надішліть."],
        ["Листівка", "П'ятниця, свято, день народження… Картинка й побажання готові, надішліть одним дотиком."],
        ["Офіційні форми", "Dokumentem: знайдіть форму, ШІ запитає вашою мовою й заповнить її німецькою."]],
    gez: "Почати", not: "Цей екран завжди можна знову відкрити з меню.", kart: "Make a Jumu'ah Friday greeting card" },
  es: { hos: "¡Bienvenido!", vaat: "El asistente inteligente en tu bolsillo", alt: "Entiende tus cartas, escanea documentos, rellena formularios y crea tarjetas — todo en un lugar, en tu idioma.",
    k: [["Pregunta a Gloxoo", "Pregunta lo que quieras o envía la foto de una carta en alemán; te la explica en tu idioma, en voz alta."],
        ["Escanear → PDF", "Fotografía el papel, las esquinas se recortan solas; crea un PDF, guárdalo o envíalo."],
        ["Tarjeta", "Viernes, fiesta, cumpleaños… Imagen y mensaje listos, comparte con un toque."],
        ["Formularios oficiales", "Dokumentem: encuentra tu formulario, la IA te pregunta en tu idioma y lo rellena en alemán."]],
    gez: "Explorar", not: "Puedes volver a abrir esta pantalla desde el menú.", kart: "Make a Jumu'ah Friday greeting card" },
  fr: { hos: "Bienvenue !", vaat: "L'assistant intelligent dans votre poche", alt: "Comprenez vos lettres, scannez vos documents, remplissez vos formulaires, créez des cartes — tout au même endroit, dans votre langue.",
    k: [["Demander à Gloxoo", "Posez une question ou envoyez la photo d'une lettre en allemand ; il l'explique dans votre langue, à voix haute."],
        ["Scanner → PDF", "Photographiez la feuille, les coins sont recadrés automatiquement ; créez un PDF, enregistrez-le ou envoyez-le."],
        ["Carte de vœux", "Vendredi, fête, anniversaire… Image et prière prêtes, partagez d'un geste."],
        ["Formulaires officiels", "Dokumentem : trouvez votre formulaire, l'IA vous interroge dans votre langue et le remplit en allemand."]],
    gez: "Découvrir", not: "Vous pouvez rouvrir cet écran à tout moment depuis le menu.", kart: "Make a Jumu'ah Friday greeting card" },
  it: { hos: "Benvenuto!", vaat: "L'assistente intelligente in tasca", alt: "Capisci le lettere, scansiona i documenti, compila i moduli, crea biglietti — tutto in un posto, nella tua lingua.",
    k: [["Chiedi a Gloxoo", "Fai una domanda o invia la foto di una lettera in tedesco; te la spiega nella tua lingua, ad alta voce."],
        ["Scansiona → PDF", "Fotografa il foglio, gli angoli vengono ritagliati da soli; crea un PDF, salvalo o invialo."],
        ["Biglietto d'auguri", "Venerdì, festa, compleanno… Immagine e preghiera pronte, condividi con un tocco."],
        ["Moduli ufficiali", "Dokumentem: trova il modulo, l'IA ti chiede nella tua lingua e lo compila in tedesco."]],
    gez: "Esplora", not: "Puoi riaprire questa schermata in qualsiasi momento dal menu.", kart: "Make a Jumu'ah Friday greeting card" },
  pt: { hos: "Bem-vindo!", vaat: "O assistente inteligente no seu bolso", alt: "Entenda suas cartas, digitalize documentos, preencha formulários, crie cartões — tudo num só lugar, no seu idioma.",
    k: [["Pergunte ao Gloxoo", "Pergunte o que quiser ou envie a foto de uma carta em alemão; ele explica no seu idioma, em voz alta."],
        ["Digitalizar → PDF", "Fotografe o papel, os cantos são recortados sozinhos; crie um PDF, salve ou envie."],
        ["Cartão", "Sexta, festa, aniversário… Imagem e oração prontas, partilhe com um toque."],
        ["Formulários oficiais", "Dokumentem: encontre o formulário, a IA pergunta no seu idioma e preenche em alemão."]],
    gez: "Explorar", not: "Pode abrir este ecrã novamente a qualquer momento no menu.", kart: "Make a Jumu'ah Friday greeting card" },
  zh: { hos: "欢迎！", vaat: "你口袋里的智能助手", alt: "看懂信件、扫描文件、填写表格、制作贺卡——一站式完成，使用你的语言。",
    k: [["问 Gloxoo", "随便提问，或发送德语信件的照片；它会用你的语言讲给你听。"],
        ["扫描 → PDF", "拍下纸张，自动裁剪四角；生成 PDF，保存或发送。"],
        ["贺卡", "周五、节日、生日……图片和祝福已准备好，一键分享。"],
        ["官方表格", "Dokumentem：找到表格，AI 用你的语言提问并用德语填写。"]],
    gez: "开始浏览", not: "你可以随时从菜单再次打开此页面。", kart: "Make a Jumu'ah Friday greeting card" },
  ja: { hos: "ようこそ！", vaat: "ポケットの中のスマートな助手", alt: "手紙を理解し、書類をスキャンし、書類に記入し、カードを作る——すべてを一か所で、あなたの言語で。",
    k: [["Gloxooに聞く", "何でも質問、またはドイツ語の手紙の写真を送ると、あなたの言語で音声でも説明します。"],
        ["スキャン → PDF", "紙を撮影すると角が自動で切り取られます。PDFにして保存・送信。"],
        ["グリーティングカード", "金曜日、祝日、誕生日…画像と祈りの言葉が完成、ワンタップで共有。"],
        ["公的な書類", "Dokumentem：書類を探すと、AIがあなたの言語で質問しドイツ語で記入します。"]],
    gez: "はじめる", not: "この画面はメニューからいつでも開けます。", kart: "Make a Jumu'ah Friday greeting card" },
  hi: { hos: "स्वागत है!", vaat: "आपकी जेब में स्मार्ट सहायक", alt: "पत्र समझें, दस्तावेज़ स्कैन करें, फ़ॉर्म भरें, शुभकामना कार्ड बनाएँ — सब एक जगह, आपकी भाषा में।",
    k: [["Gloxoo से पूछें", "कुछ भी पूछें या जर्मन पत्र की फ़ोटो भेजें; यह आपकी भाषा में बोलकर समझाएगा।"],
        ["स्कैन → PDF", "काग़ज़ की फ़ोटो लें, कोने अपने-आप कटेंगे; PDF बनाएँ, सहेजें या भेजें।"],
        ["शुभकामना कार्ड", "शुक्रवार, त्योहार, जन्मदिन… चित्र और दुआ तैयार, एक टैप में साझा करें।"],
        ["सरकारी फ़ॉर्म", "Dokumentem: फ़ॉर्म खोजें, AI आपकी भाषा में पूछे और जर्मन में भर दे।"]],
    gez: "शुरू करें", not: "यह स्क्रीन आप मेनू से कभी भी फिर खोल सकते हैं।", kart: "Make a Jumu'ah Friday greeting card" },
};

// Gloxoo'nun küçük mavi yüzü (ana sayfadaki maskota benzer)
function GloxooYuz() {
  return (
    <svg viewBox="0 0 48 48" className="hg-kart-svg" aria-hidden="true">
      <ellipse cx="24" cy="26" rx="17" ry="16" fill="#2f63e0" /><ellipse cx="24" cy="24" rx="15" ry="13" fill="#3d74f0" />
      <circle cx="17.5" cy="22" r="5.2" fill="#fff" /><circle cx="30.5" cy="22" r="5.2" fill="#fff" />
      <circle cx="18.5" cy="22.5" r="2.4" fill="#0d1b3e" /><circle cx="31.5" cy="22.5" r="2.4" fill="#0d1b3e" />
      <ellipse cx="24" cy="31" rx="3" ry="2.2" fill="#0d1b3e" /><rect x="15" y="5" width="18" height="6" rx="3" fill="#e2322b" />
      <text x="24" y="10" textAnchor="middle" fontSize="5" fontWeight="900" fill="#fff" fontFamily="sans-serif">AI</text>
    </svg>
  );
}

// opt: { dil, onKapat, onGloxoo(yazi?), onFotoPdf, onDokumentem }
export default function HosGeldin({ dil, onKapat, onGloxoo, onFotoPdf, onDokumentem }) {
  const d = String(dil || "tr").slice(0, 2).toLowerCase();
  const y = Y[d] || Y.en;
  const kartlar = [
    { r: "hg-mavi", ik: <GloxooYuz />, git: () => onGloxoo("") },
    { r: "hg-turuncu", ik: <span className="hg-kart-emoji">📷</span>, git: onFotoPdf },
    { r: "hg-gul", ik: <span className="hg-kart-emoji">🌙</span>, git: () => onGloxoo(y.kart) },
    { r: "hg-yesil", ik: <DokumentemAmblem />, git: onDokumentem },
  ];
  return (
    <div className="hg-fon" role="dialog" aria-modal="true" dir={d === "ar" ? "rtl" : "ltr"}>
      <div className="hg-kutu">
        <button className="hg-kapat" onClick={onKapat} aria-label="✕" title="✕">✕</button>
        <div className="hg-marka notranslate" translate="no">GLOXORG</div>
        <h2 className="hg-hos">{y.hos}</h2>
        <div className="hg-vaat">{y.vaat}</div>
        <p className="hg-alt">{y.alt}</p>
        <div className="hg-izgara">
          {kartlar.map((k, i) => (
            <button key={i} className={"hg-kart " + k.r} onClick={() => { onKapat(); k.git(); }}>
              <span className="hg-kart-ik">{k.ik}</span>
              <b className="hg-kart-bas">{y.k[i][0]}</b>
              <span className="hg-kart-aci">{y.k[i][1]}</span>
              <span className="hg-kart-ok" aria-hidden="true">{d === "ar" ? "←" : "→"}</span>
            </button>
          ))}
        </div>
        <button className="hg-gez" onClick={onKapat}>{y.gez} ✨</button>
        <div className="hg-not">{y.not}</div>
      </div>
    </div>
  );
}

// Menüdeki düğme yazısı ("GLOXORG ne işe yarar?")
export const HOSGELDIN_MENU = { tr: "GLOXORG ne işe yarar?", en: "What can GLOXORG do?", de: "Was kann GLOXORG?", ar: "ماذا يقدّم GLOXORG؟", ru: "Что умеет GLOXORG?", uk: "Що вміє GLOXORG?", es: "¿Qué hace GLOXORG?", fr: "Que fait GLOXORG ?", it: "Cosa fa GLOXORG?", pt: "O que faz o GLOXORG?", zh: "GLOXORG 能做什么？", ja: "GLOXORGでできること", hi: "GLOXORG क्या करता है?" };
