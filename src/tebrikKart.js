// GLOXORG — TEBRİK KARTI ÇİZİMİ (Cuma / Bayram / Doğum günü / Geçmiş olsun / Yeni yıl).
// Kullanıcı 12 Ara: "insanlar ne güzel paylaşım yapıyor, bizimki hep eksik, duayı güzel yazmıyor". Örneklerdeki fark:
//   dua kartın ASIL kısmı (satır satır, önemli kelimeler eğik ve renkli), başlık EL YAZISI, süslü ayraçlar, ortası yazıya
//   ayrılmış sakin bir zemin (ya ortada açık bir kâğıt + çiçekli kenarlar, ya kenarda kandil + sakin orta).
// Resim üreticisi Türkçe yazıyı bozduğu için arka plan YAZISIZ üretilir; bütün yazıyı BURADA canvas ile basıyoruz.
// TAM EKRAN (kullanıcı 12 Ara: "kâğıt/kutu olmasın, tam ekran resim — bazen cami, bazen çiçek, bazen Kur'an — ve üstüne dua"):
//   yazı DOĞRUDAN resmin üstüne basılır; yazı rengi resmin parlaklığına göre seçilir (açık resimde koyu, koyu resimde açık).
// Satırlardaki *yıldızlı* kelimeler eğik + vurgu renginde yazılır.

// TEKRARSIZ SEÇİM: son seçilenler telefonda hatırlanır; listenin yarısı kadar son seçim tekrar gelmez.
export function tekrarsizSec(anahtar, dizi) {
  if (!dizi || !dizi.length) return undefined;
  let son = [];
  try { son = JSON.parse(localStorage.getItem("gw_tekrarsiz_" + anahtar) || "[]"); } catch (e) {}
  const yasak = new Set(son.slice(-Math.floor(dizi.length / 2)));
  const adaylar = dizi.map((_, i) => i).filter((i) => !yasak.has(i));
  const havuz = adaylar.length ? adaylar : dizi.map((_, j) => j);
  const i = havuz[Math.floor(Math.random() * havuz.length)];
  try { localStorage.setItem("gw_tekrarsiz_" + anahtar, JSON.stringify([...son, i].slice(-12))); } catch (e) {}
  return dizi[i];
}

// Resim üreticisine verilecek TAM EKRAN arka plan isteği. 13 Ara: üretici "ortayı boş bırak"ı dinlemeyip kandili tam ORTAYA
//   koyuyordu, yazı üstüne biniyordu → ana süs AÇIKÇA bir alt köşeye (sol/sağ sırayla) ya da en alta; üstün üçte ikisi BOŞ.
export function tebrikIstem(sahne, renk) {
  const yer = tekrarsizSec("tebrik_yer", ["in the BOTTOM-LEFT corner", "in the BOTTOM-RIGHT corner", "along the very BOTTOM edge"]);
  return `A beautiful full-bleed vertical greeting card background photograph, filling the entire frame (no frame, no card, no border, no mockup). COMPOSITION IS CRUCIAL: the main subject (${sahne}) is SMALL and placed ONLY ${yer}, occupying at most one third of the image. The UPPER TWO THIRDS and the CENTER of the image are EMPTY: a smooth, plain, softly lit background (warm glowing wall, soft gradient sky or gentle blurred bokeh) with NO objects at all, reserved for a long prayer text. Do NOT place anything in the center. Luminous, rich, elegant, photorealistic, high quality. Color palette — ${renk}. IMPORTANT: absolutely NO text, NO letters, NO words, NO numbers, NO writing, NO signature anywhere in the image.`;
}

// Uygulamanın index.html'inde Great Vibes + Playfair Display yüklü; çizmeden önce hazır olmalarını bekle (en çok 3 sn)
async function fontlarHazir() {
  try {
    if (!document.fonts || !document.fonts.load) return;
    await Promise.race([
      Promise.all([
        document.fonts.load('64px "Great Vibes"', "Hayırlı Cumalar ğüşıöç"),
        document.fonts.load('700 40px "Playfair Display"', "Rabbim ğüşıöçİ"),
        document.fonts.load('italic 700 40px "Playfair Display"', "Sabret ğüşıöç"),
      ]),
      new Promise((r) => setTimeout(r, 3000)),
    ]);
  } catch (e) {}
}

const GOVDE = '"Playfair Display", Georgia, serif';
const BASLIK = '"Great Vibes", "Dancing Script", Georgia, serif';

// "*Sabret!* Ben seninleyim." → [{m:"Sabret!", v:true}, {m:" Ben seninleyim.", v:false}]
function parcala(satir) {
  return String(satir).split("*").map((m, i) => ({ m, v: i % 2 === 1 })).filter((p) => p.m);
}
function satirGenislik(x, satir, f) {
  return parcala(satir).reduce((t, p) => { x.font = (p.v ? "italic 700 " : "700 ") + f + "px " + GOVDE; return t + x.measureText(p.m).width; }, 0);
}
// Uzun düz yazıyı genişliğe göre satırlara sar (yıldızları korur)
function sar(x, yazi, f, genislik) {
  const kelimeler = String(yazi || "").split(/\s+/).filter(Boolean), satirlar = [];
  kelimeler.forEach((w) => {
    const dene = satirlar.length ? satirlar[satirlar.length - 1] + " " + w : w;
    if (satirlar.length && satirGenislik(x, dene, f) > genislik) satirlar.push(w);
    else if (satirlar.length) satirlar[satirlar.length - 1] = dene; else satirlar.push(w);
  });
  return satirlar;
}
// ---- SÜSLER (12 Ara: kullanıcı "sade, hiç güzel değil; yazılar renkli, ikonlu olsun") ----
// LALE: üç yapraklı lale + sap (ayraçların ortasında)
function lale(x, cx, cy, s, renk, sap) {
  x.save(); x.fillStyle = renk; x.strokeStyle = sap || renk; x.lineWidth = Math.max(1, s * 0.14);
  x.beginPath(); x.moveTo(cx, cy + s * 0.2); x.lineTo(cx, cy + s * 1.1); x.stroke();
  const yaprak = (dx, egim) => { x.beginPath(); x.moveTo(cx + dx * 0.2, cy + s * 0.3); x.bezierCurveTo(cx + dx * s * 0.9, cy + s * 0.2, cx + dx * s * (0.7 + egim), cy - s * 0.7, cx + dx * s * 0.25, cy - s * 0.55); x.lineTo(cx, cy + s * 0.3); x.closePath(); x.fill(); };
  yaprak(-1, 0); yaprak(1, 0);
  x.beginPath(); x.moveTo(cx, cy + s * 0.3); x.bezierCurveTo(cx - s * 0.45, cy, cx - s * 0.3, cy - s * 0.8, cx, cy - s * 1.0); x.bezierCurveTo(cx + s * 0.3, cy - s * 0.8, cx + s * 0.45, cy, cx, cy + s * 0.3); x.fill();
  x.restore();
}
// Süslü ayraç: ── ❀ ── (ortada lale, uçlarda nokta)
function ayrac(x, cx, y, w, renk, s, laleRenk) {
  x.save(); x.strokeStyle = renk; x.fillStyle = renk; x.lineWidth = Math.max(1, s * 0.12); x.shadowBlur = 0;
  x.beginPath(); x.moveTo(cx - w / 2, y); x.lineTo(cx - s * 1.6, y); x.moveTo(cx + s * 1.6, y); x.lineTo(cx + w / 2, y); x.stroke();
  [-1, 1].forEach((k) => { x.beginPath(); x.arc(cx + k * (w / 2), y, s * 0.3, 0, Math.PI * 2); x.fill(); x.beginPath(); x.arc(cx + k * s * 1.25, y, s * 0.18, 0, Math.PI * 2); x.fill(); });
  x.restore();
  lale(x, cx, y - s * 0.1, s, laleRenk || renk, renk);
}
// HİLAL + YILDIZ (üstte altın amblem)
function hilalYildiz(x, cx, cy, r, renk) {
  const o = document.createElement("canvas"); o.width = o.height = Math.ceil(r * 4); const ox = o.getContext("2d"), m = r * 2;
  ox.fillStyle = renk; ox.beginPath(); ox.arc(m, m, r, 0, Math.PI * 2); ox.fill();
  ox.globalCompositeOperation = "destination-out"; ox.beginPath(); ox.arc(m + r * 0.42, m - r * 0.12, r * 0.86, 0, Math.PI * 2); ox.fill();
  ox.globalCompositeOperation = "source-over"; yildiz(ox, m + r * 0.62, m - r * 0.08, r * 0.32, renk);
  x.save(); x.shadowColor = "rgba(255,210,80,0.7)"; x.shadowBlur = r * 0.6; x.drawImage(o, cx - m, cy - m); x.restore();
}
function yildiz(x, cx, cy, r, renk) {
  x.save(); x.fillStyle = renk; x.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
  x.closePath(); x.fill(); x.restore();
}
// IŞILTI: dört köşeli parıltı
function isilti(x, cx, cy, r, renk) {
  x.save(); x.fillStyle = renk; x.shadowColor = renk; x.shadowBlur = r * 1.2; x.beginPath();
  x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r);
  x.fill(); x.restore();
}
const EMOJI = '"Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji", sans-serif';

// Yazı alanının ortalama parlaklığı (0-255) → açık resimde koyu yazı, koyu resimde açık yazı
function parlaklik(x, a, b, w, h) {
  try {
    const o = document.createElement("canvas"); o.width = 40; o.height = 40; const ox = o.getContext("2d");
    ox.drawImage(x.canvas, a, b, w, h, 0, 0, 40, 40); const d = ox.getImageData(0, 0, 40, 40).data; let t = 0;
    for (let i = 0; i < d.length; i += 4) t += d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114;
    return t / (d.length / 4);
  } catch (e) { return 100; }
}

// ANA ÇİZİM. opt: { satirlar: [..] (yoksa altYazi sarılır), ikonlar: ["🌹","🤲","🌹"] }
export async function tebrikYaziBas(dataUrl, baslik, altYazi, opt = {}) {
  await fontlarHazir();
  return new Promise((resolve) => {
    try {
      const img = new Image(); img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const W = img.naturalWidth || 1024, H = img.naturalHeight || 1024;
          const c = document.createElement("canvas"); c.width = W; c.height = H;
          const x = c.getContext("2d");
          x.drawImage(img, 0, 0, W, H);
          x.textAlign = "left"; x.textBaseline = "middle";
          const ikonlar = opt.ikonlar || ["🌹", "🤲", "🌹"];
          // YAZI ALANI
          const alan = { x: W * 0.05, y: H * 0.04, w: W * 0.9, h: H * 0.92 };
          const ic = 0.9; // satır genişliği alanın bu kadarı (yazı büyük, kartın çoğunu kaplasın)
          // RENKLER — resim AÇIKSA koyu+renkli yazı, KOYUYSA açık+altın yazı; vurgu kelimeleri SIRAYLA farklı renkte
          const acik = parlaklik(x, W * 0.15, H * 0.2, W * 0.7, H * 0.6) > 145;
          const R = acik
            ? { govde: "#2e1608", vurgular: ["#b0172e", "#16704f", "#9a4a00", "#6d2a8c"], baslik: ["#d4145a", "#a3192c", "#7a0f1f"], ayrac: "#a87a10", lale: "#d6336c", amblem: "#b8860b", golge: "rgba(255,255,255,0.95)" }
            : { govde: "#fff6e0", vurgular: ["#ffd36b", "#ffb0a0", "#a6f2e2", "#ffe9a0"], baslik: ["#fff6c8", "#ffcf4d", "#ff9f6e"], ayrac: "#f2c94c", lale: "#ff8fa3", amblem: "#ffd75a", golge: "rgba(20,10,0,0.8)" };
          // SATIRLAR + YAZI BOYUTU: hepsi (amblem + satırlar + ikonlar + başlık) alana sığana kadar küçült (KESİLMEZ)
          let f = Math.round(W * 0.068), satirlar = [], fb = 0, topH = 0;
          for (let deneme = 0; deneme < 30; deneme++) {
            satirlar = (opt.satirlar && opt.satirlar.length) ? opt.satirlar.slice(0, 10) : sar(x, altYazi, f, alan.w * ic);
            const genisSigar = satirlar.every((s) => satirGenislik(x, s, f) <= alan.w * ic);
            fb = Math.round(f * 2.4);
            x.font = fb + "px " + BASLIK;
            while (x.measureText(baslik).width > alan.w * 0.9 && fb > 20) { fb -= 2; x.font = fb + "px " + BASLIK; }
            topH = f * 2.4 + satirlar.length * f * 1.5 + f * 1.8 + fb * 1.2 + f * 2.6;
            if (genisSigar && topH <= alan.h * 0.97) break;
            f = Math.max(14, Math.round(f * 0.93));
          }
          // OKUNURLUK: yazının arkasına yumuşak, kenarsız bir hale (açık resimde beyazımsı, koyu resimde koyu) — kutu YOK
          {
            const cy0 = alan.y + alan.h / 2;
            const g = x.createRadialGradient(W / 2, cy0, W * 0.05, W / 2, cy0, W * 0.8);
            if (acik) { g.addColorStop(0, "rgba(255,252,245,0.75)"); g.addColorStop(0.7, "rgba(255,252,245,0.35)"); g.addColorStop(1, "rgba(255,252,245,0)"); }
            else { g.addColorStop(0, "rgba(30,15,0,0.62)"); g.addColorStop(0.7, "rgba(30,15,0,0.3)"); g.addColorStop(1, "rgba(30,15,0,0)"); }
            x.fillStyle = g; x.fillRect(0, 0, W, H);
          }
          // DİKEY ORTALA
          let y = alan.y + (alan.h - topH) / 2;
          // ÜSTTE: hilal + yıldız amblemi
          hilalYildiz(x, W / 2, y + f * 1.0, f * 0.85, R.amblem); y += f * 2.4;
          // DUA SATIRLARI (vurgular sırayla farklı renk)
          x.shadowColor = R.golge; x.shadowBlur = W * 0.012; x.shadowOffsetY = acik ? 0 : 2;
          let vi = 0;
          satirlar.forEach((s) => {
            const gen = satirGenislik(x, s, f); let sx = W / 2 - gen / 2;
            parcala(s).forEach((p) => {
              x.font = (p.v ? "italic 700 " : "700 ") + f + "px " + GOVDE;
              x.fillStyle = p.v ? R.vurgular[vi++ % R.vurgular.length] : R.govde;
              x.fillText(p.m, sx, y + f * 0.75); sx += x.measureText(p.m).width;
            });
            y += f * 1.5;
          });
          x.shadowBlur = 0; x.shadowOffsetY = 0;
          y += f * 0.9; ayrac(x, W / 2, y, alan.w * 0.55, R.ayrac, f * 0.42, R.lale); y += f * 0.9 + fb * 0.6;
          // BAŞLIK — el yazısı, renk geçişli, ince kontur + parıltılar
          x.textAlign = "center"; x.font = fb + "px " + BASLIK;
          const bw = x.measureText(baslik).width;
          const yg = x.createLinearGradient(W / 2 - bw / 2, 0, W / 2 + bw / 2, 0); yg.addColorStop(0, R.baslik[0]); yg.addColorStop(0.5, R.baslik[1]); yg.addColorStop(1, R.baslik[2]);
          x.save(); x.shadowColor = acik ? "rgba(255,255,255,0.95)" : "rgba(255,200,80,0.55)"; x.shadowBlur = fb * 0.25;
          if (!acik) { x.lineWidth = Math.max(1, fb * 0.035); x.strokeStyle = "rgba(90,45,0,0.7)"; x.strokeText(baslik, W / 2, y); }
          x.fillStyle = yg; x.fillText(baslik, W / 2, y); x.restore();
          const pr = acik ? "#d4a020" : "#fff3b0";
          isilti(x, W / 2 - bw / 2 - f * 0.5, y - fb * 0.35, f * 0.38, pr); isilti(x, W / 2 + bw / 2 + f * 0.4, y - fb * 0.1, f * 0.3, pr); isilti(x, W / 2 + bw / 2 + f * 0.05, y + fb * 0.45, f * 0.22, pr);
          y += fb * 0.6 + f * 0.9;
          // RENKLİ İKONLAR (🌹 🤲 🌹)
          x.font = Math.round(f * 1.15) + "px " + EMOJI; x.fillText(ikonlar.join("  "), W / 2, y + f * 0.4);
          resolve(c.toDataURL("image/jpeg", 0.92));
        } catch (e) { resolve(dataUrl); }
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    } catch (e) { resolve(dataUrl); }
  });
}
