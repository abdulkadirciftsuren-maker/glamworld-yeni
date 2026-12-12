// GLOXORG — TEBRİK KARTI ÇİZİMİ (Cuma / Bayram / Doğum günü / Geçmiş olsun / Yeni yıl).
// Kullanıcı 12 Ara: "insanlar ne güzel paylaşım yapıyor, bizimki hep eksik, duayı güzel yazmıyor". Örneklerdeki fark:
//   dua kartın ASIL kısmı (satır satır, önemli kelimeler eğik ve renkli), başlık EL YAZISI, süslü ayraçlar, ortası yazıya
//   ayrılmış sakin bir zemin (ya ortada açık bir kâğıt + çiçekli kenarlar, ya kenarda kandil + sakin orta).
// Resim üreticisi Türkçe yazıyı bozduğu için arka plan YAZISIZ üretilir; bütün yazıyı BURADA canvas ile basıyoruz.
// İki düzen: "kagit" (ortada açık renkli kâğıt paneli, koyu yazı) ve "kandil" (panel yok, ışıklı açık renk yazı).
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

// Düzene göre resim üreticisine verilecek ARKA PLAN isteği (yazısız; ortası yazıya boş bırakılır)
export function tebrikIstem(sablon, sahne, renk) {
  const yazisiz = "IMPORTANT: absolutely NO text, NO letters, NO words, NO numbers, NO writing, NO signature anywhere in the image.";
  if (sablon === "kagit") {
    return `An elegant, beautiful vertical greeting card BACKGROUND, full-bleed. Decorative elements ONLY along the edges and corners, framing the image: lush fresh flowers (orchids, roses, tulips, baby's breath) and a small motif inspired by: ${sahne}. The large CENTER area (about 70% of the image) is a plain, smooth, very light, soft cream or pastel surface with NO objects and NO patterns — reserved for text. Bright, fresh, delicate, high quality, photorealistic, soft natural light. Color palette — ${renk}. ${yazisiz}`;
  }
  return `A rich, warm, elegant vertical greeting card BACKGROUND, full-bleed. The decorative main object (for example an ornate glowing lantern, prayer beads, flowers or a mosque silhouette — inspired by: ${sahne}) is placed ONLY at the LEFT or RIGHT edge and along the bottom. The CENTER and UPPER-MIDDLE of the image (about 60%) is a smooth, calm, softly glowing plain surface (warm wall, soft sky or gentle blurred bokeh) with NO objects — reserved for text. Warm glowing light, luxurious, photorealistic, high quality. Color palette — ${renk}. ${yazisiz}`;
}

// Uygulamanın index.html'inde Great Vibes + Playfair Display yüklü; çizmeden önce hazır olmalarını bekle (en çok 3 sn)
async function fontlarHazir() {
  try {
    if (!document.fonts || !document.fonts.load) return;
    await Promise.race([
      Promise.all([
        document.fonts.load('64px "Great Vibes"', "Hayırlı Cumalar ğüşıöç"),
        document.fonts.load('600 40px "Playfair Display"', "Rabbim ğüşıöçİ"),
        document.fonts.load('italic 600 40px "Playfair Display"', "Sabret ğüşıöç"),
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
  return parcala(satir).reduce((t, p) => { x.font = (p.v ? "italic 600 " : "600 ") + f + "px " + GOVDE; return t + x.measureText(p.m).width; }, 0);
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
function yuvarlakDortgen(x, a, b, w, h, r) {
  x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath();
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
// KÖŞE SÜSÜ (kâğıt panelin dört köşesinde altın kıvrım + yaprak)
function koseSusu(x, ax, ay, s, sx, sy, renk) {
  x.save(); x.strokeStyle = renk; x.fillStyle = renk; x.lineWidth = Math.max(1, s * 0.06);
  x.beginPath(); x.moveTo(ax, ay + sy * s * 1.6); x.quadraticCurveTo(ax, ay, ax + sx * s * 1.6, ay); x.stroke();
  x.beginPath(); x.moveTo(ax + sx * s * 0.35, ay + sy * s * 1.1); x.quadraticCurveTo(ax + sx * s * 0.35, ay + sy * s * 0.35, ax + sx * s * 1.1, ay + sy * s * 0.35); x.stroke();
  x.beginPath(); x.arc(ax + sx * s * 0.42, ay + sy * s * 0.42, s * 0.16, 0, Math.PI * 2); x.fill();
  [[1.6, 0], [0, 1.6]].forEach(([a, b]) => { x.beginPath(); x.arc(ax + sx * s * a, ay + sy * s * b, s * 0.12, 0, Math.PI * 2); x.fill(); });
  x.restore();
}
const EMOJI = '"Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji", sans-serif';

// ANA ÇİZİM. opt: { sablon: "kagit"|"kandil", satirlar: [..] (yoksa altYazi sarılır), ikonlar: ["🌹","🤲","🌹"] }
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
          const kagit = opt.sablon === "kagit";
          const ikonlar = opt.ikonlar || ["🌹", "🤲", "🌹"];
          // YAZI ALANI
          const alan = kagit ? { x: W * 0.11, y: H * 0.11, w: W * 0.78, h: H * 0.78 } : { x: W * 0.08, y: H * 0.06, w: W * 0.84, h: H * 0.88 };
          const ic = kagit ? 0.8 : 0.8; // satır genişliği alanın bu kadarı (kenar süslerine taşmasın)
          // RENKLER — vurgu kelimeleri SIRAYLA farklı renkte (renkli yazı)
          const R = kagit
            ? { govde: "#3b2614", vurgular: ["#b0172e", "#1f7a5c", "#a35a00", "#7b2d9a"], baslik: ["#d4145a", "#a3192c", "#7a0f1f"], ayrac: "#b8860b", lale: "#d6336c", amblem: "#c9971c", golge: "rgba(255,255,255,0)" }
            : { govde: "#fff6e0", vurgular: ["#ffd36b", "#ffb0a0", "#a6f2e2", "#ffe9a0"], baslik: ["#fff6c8", "#ffcf4d", "#ff9f6e"], ayrac: "#f2c94c", lale: "#ff8fa3", amblem: "#ffd75a", golge: "rgba(20,10,0,0.8)" };
          // SATIRLAR + YAZI BOYUTU: hepsi (amblem + satırlar + ikonlar + başlık) alana sığana kadar küçült (KESİLMEZ)
          let f = Math.round(W * 0.052), satirlar = [], fb = 0, topH = 0;
          for (let deneme = 0; deneme < 30; deneme++) {
            satirlar = (opt.satirlar && opt.satirlar.length) ? opt.satirlar.slice(0, 10) : sar(x, altYazi, f, alan.w * ic);
            const genisSigar = satirlar.every((s) => satirGenislik(x, s, f) <= alan.w * ic);
            fb = Math.round(f * 2.4);
            x.font = fb + "px " + BASLIK;
            while (x.measureText(baslik).width > alan.w * 0.9 && fb > 20) { fb -= 2; x.font = fb + "px " + BASLIK; }
            topH = f * 2.4 + satirlar.length * f * 1.5 + f * 1.8 + fb * 1.2 + f * 2.6;
            if (genisSigar && topH <= alan.h * 0.92) break;
            f = Math.max(14, Math.round(f * 0.93));
          }
          // ZEMİN
          if (kagit) {
            x.save(); x.shadowColor = "rgba(90,60,20,0.3)"; x.shadowBlur = W * 0.04; x.shadowOffsetY = W * 0.012;
            yuvarlakDortgen(x, alan.x, alan.y, alan.w, alan.h, W * 0.035);
            const pg = x.createLinearGradient(0, alan.y, 0, alan.y + alan.h); pg.addColorStop(0, "rgba(255,252,242,0.97)"); pg.addColorStop(1, "rgba(255,243,228,0.97)");
            x.fillStyle = pg; x.fill(); x.restore();
            const p1 = W * 0.016, p2 = W * 0.026;
            [[p1, 0.75, W * 0.004], [p2, 0.45, W * 0.0022]].forEach(([p, a, lw]) => { x.save(); yuvarlakDortgen(x, alan.x + p, alan.y + p, alan.w - p * 2, alan.h - p * 2, W * 0.025); x.strokeStyle = "rgba(184,134,11," + a + ")"; x.lineWidth = Math.max(1, lw); x.stroke(); x.restore(); });
            const ks = W * 0.05, kp = W * 0.04;
            koseSusu(x, alan.x + kp, alan.y + kp, ks, 1, 1, R.ayrac); koseSusu(x, alan.x + alan.w - kp, alan.y + kp, ks, -1, 1, R.ayrac);
            koseSusu(x, alan.x + kp, alan.y + alan.h - kp, ks, 1, -1, R.ayrac); koseSusu(x, alan.x + alan.w - kp, alan.y + alan.h - kp, ks, -1, -1, R.ayrac);
          } else {
            const cy0 = alan.y + alan.h / 2;
            const g = x.createRadialGradient(W / 2, cy0, W * 0.05, W / 2, cy0, W * 0.66);
            g.addColorStop(0, "rgba(30,15,0,0.5)"); g.addColorStop(1, "rgba(30,15,0,0)");
            x.fillStyle = g; x.fillRect(0, 0, W, H);
          }
          // DİKEY ORTALA
          let y = alan.y + (alan.h - topH) / 2;
          // ÜSTTE: hilal + yıldız amblemi
          hilalYildiz(x, W / 2, y + f * 1.0, f * 0.85, R.amblem); y += f * 2.4;
          // DUA SATIRLARI (vurgular sırayla farklı renk)
          x.shadowColor = R.golge; x.shadowBlur = kagit ? 0 : W * 0.012; x.shadowOffsetY = kagit ? 0 : 2;
          let vi = 0;
          satirlar.forEach((s) => {
            const gen = satirGenislik(x, s, f); let sx = W / 2 - gen / 2;
            parcala(s).forEach((p) => {
              x.font = (p.v ? "italic 600 " : "600 ") + f + "px " + GOVDE;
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
          x.save(); x.shadowColor = kagit ? "rgba(160,20,40,0.25)" : "rgba(255,200,80,0.55)"; x.shadowBlur = fb * 0.25;
          if (!kagit) { x.lineWidth = Math.max(1, fb * 0.035); x.strokeStyle = "rgba(90,45,0,0.7)"; x.strokeText(baslik, W / 2, y); }
          x.fillStyle = yg; x.fillText(baslik, W / 2, y); x.restore();
          const pr = kagit ? "#e0b040" : "#fff3b0";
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
