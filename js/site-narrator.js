/* ═══════════════════════════════════════════════════════════════════
   QUANTRO — SİTE TURU & ETKİLEŞİMLİ TANITICI
   Advin Ajans (Driver.js) esintili sinematik tasarım:
     · Tam ekran animasyonlu SVG spotlight maskesi (hedef öğe net, geri kalanı karartılmış)
     · Hedef öğenin hemen yanında ok uçlu, cam efektli yüzen anlatım kartı (popover)
     · Sol altta minimalist "Site Turu" kapsülü + dairesel kaydırma halkası (↑)
     · İlk ziyarette zarif gecikmeli karşılama kartı (teaser)
     · İsteğe bağlı Türkçe/İngilizce Web Speech API sesli anlatım & otomatik ilerleme
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  if (document.getElementById("qtr-tour-root")) return;

  const SEEN_KEY = "qtr_tour_teaser_seen_v2";

  function detectLang() {
    const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    const saved = (localStorage.getItem("qlang") || "").toLowerCase();
    const l = saved || htmlLang || "tr";
    return l.startsWith("en") ? "en" : "tr";
  }

  function currentPage() {
    const p = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    return p === "" ? "index.html" : p;
  }

  const TOURS = {
    "index.html": {
      tr: [
        {
          sel: "nav .nl, header a, nav",
          badge: "QUANTRO · AR-GE MERKEZİ",
          title: "Türkiye'nin İlk Halka Açık Kuantum Paketi",
          text: "Quantro, Kayseri merkezli bağımsız bir Kuantum Mekaniği ve Astrofizik AR-GE platformudur. Tüm simülatörler, Python/JS paketleri ve bilimsel araçlar MIT lisansıyla herkese açıktır.",
        },
        {
          sel: "nav, header",
          badge: "ANA MENÜ",
          title: "Tek Çatı Altında Kuantum Ekosistemi",
          text: "Üst menüden 13 derin modüllü Kuantum Lab'a, dağıtık hesaplama ağı Quantro GRID'e, Bilim Sözlüğü'ne, 8 dilli Blog'a ve API dokümantasyonuna anında geçebilirsiniz.",
        },
        {
          sel: "#hero, .hero, main section:first-of-type",
          badge: "CANLI VAKUM TELEMETRİSİ",
          title: "Gerçek Kuantum Rastgelelik & Canlı Kübit",
          text: "Sayfa, Avustralya Ulusal Üniversitesi'nin (ANU) fiziksel kuantum vakum dalgalanmalarından canlı entropi akışı çeker ve tarayıcı içinde gerçek zamanlı kübit manipülasyonu sunar.",
        },
        {
          sel: "a[href*='quantro-lab'], .bento, main section:nth-of-type(2)",
          badge: "QUANTRO LAB · 13 MODÜL",
          title: "30+ Dakikalık Bilimsel Çalışma İstasyonu",
          text: "Lab bölümünde her biri senaryo motoru, 250 noktalı parametre tarayıcı, 5 doğrulanabilir görev, teori hesaplayıcı ve deney defteri içeren 13 derin fizik modülü sizi bekliyor.",
          cta: { label: "Quantro Lab'ı Aç →", href: "quantro-lab.html" },
        },
        {
          sel: "a[href*='quantro-grid'], main section:nth-of-type(3), footer",
          badge: "QUANTRO GRID",
          title: "Tarayıcı Tabanlı Dağıtık Bilim Ağı",
          text: "Quantro GRID ile bilgisayarınızın boş işlem gücünü Web Worker'lar üzerinden açık kaynak astrofizik ve kuantum deneylerine bağlayabilirsiniz.",
          cta: { label: "GRID Ağına Katıl →", href: "quantro-grid.html" },
        },
        {
          sel: "#qtr-chat .qtr-btn, #qtr-chat",
          badge: "HER SAYFADAN ERİŞİM",
          title: "ZENAI Araştırma Asistanı",
          text: "Sağ alttaki ZENAI düğmesine tıklayarak kuantum fiziği, Quantro Python/JS SDK kullanımı ve platform hakkında dilediğiniz soruyu sorabilirsiniz.",
        },
      ],
      en: [
        {
          sel: "nav .nl, header a, nav",
          badge: "QUANTRO · R&D CENTER",
          title: "Turkey's First Public Quantum Package",
          text: "Quantro is an independent Quantum Mechanics & Astrophysics R&D platform. Every simulator, Python/JS library, and research tool is open-source under MIT.",
        },
        {
          sel: "#hero, .hero, main section:first-of-type",
          badge: "LIVE VACUUM TELEMETRY",
          title: "Real Quantum Entropy & Interactive Qubit",
          text: "Streams live quantum vacuum fluctuations from ANU and lets you apply real quantum gates directly in the browser.",
        },
        {
          sel: "a[href*='quantro-lab'], .bento, main section:nth-of-type(2)",
          badge: "QUANTRO LAB · 13 MODULES",
          title: "30+ Minute Research Workbenches",
          text: "Open Quantro Lab to run 250-point parameter sweeps, complete 65 verified physics missions, and export full Markdown research reports.",
          cta: { label: "Open Quantro Lab →", href: "quantro-lab.html" },
        },
      ],
    },
    "quantro-lab.html": {
      tr: [
        {
          sel: ".qlab-flagship-ribbon, #hero .hc",
          badge: "QUANTRO LAB · v1.8",
          title: "Türkiye'nin İlk Halka Açık Kuantum Laboratuvarı",
          text: "Klasik basit demolar yerine profesyonel bir kuantum araştırma kokpitine hoş geldiniz. Her modülde 30 dakikadan uzun bilimsel deneyler yürütebilirsiniz.",
        },
        {
          sel: "#qlab-sdk-bar",
          badge: "AÇIK KAYNAK PAKET · MIT",
          title: "Tek Komutla Python & JavaScript SDK",
          text: "Tarayıcıda tasarladığınız devreleri ve analizleri pip install quantro veya npm install quantro-js ile kendi yerel projelerinizde birebir çalıştırabilirsiniz.",
        },
        {
          sel: "#qlab-sidebar",
          badge: "13 ENSTRÜMAN · 4 DİSİPLİN",
          title: "Kuantum Modül Kokpiti",
          text: "Sol panelden Kuantum Bilişim, Kriptografi, Dalga Mekaniği ve Astrofizik kategorilerine göre filtreleyin; her modülün görev ilerlemesini canlı takip edin.",
        },
        {
          sel: "#qlab-stage",
          badge: "ANA DENEY SAHNESİ",
          title: "Canlı Simülatör & 5 Sekmeli Çalışma İstasyonu",
          text: "Seçtiğiniz modül burada tam genişlikte açılır. Üstte canlı fizik simülatörü, hemen altında ise 5 sekmeli derin araştırma motoru yer alır.",
        },
        {
          sel: ".qwb-tabs, .qwb-shell",
          badge: "30+ DK ARAŞTIRMA MOTORU",
          title: "Parametre Tarayıcı, 65 Görev ve Raporlama",
          text: "Faz diyagramları çizin, CSV indirin, sayısal doğrulamalı görevleri tamamlayın, teorik hesaplayıcıyı kullanın ve tüm oturumu Markdown (.md) raporu olarak dışa aktarın.",
        },
      ],
      en: [
        {
          sel: "#hero .hc, #hero",
          badge: "QUANTRO LAB · v1.8",
          title: "Turkey's First Public Quantum Package",
          text: "Welcome to the Quantro Quantum Research Cockpit — 13 deep interactive workbenches engineered for 30+ minutes of hands-on exploration each.",
        },
        {
          sel: "#qlab-sidebar",
          badge: "13 INSTRUMENTS",
          title: "Filterable Quantum Module Dock",
          text: "Switch instantly across Quantum Computing, Cryptography, Wave Mechanics, and Astrophysics while tracking your live mission progress.",
        },
        {
          sel: ".qwb-tabs, .qwb-shell",
          badge: "5-TAB WORKBENCH",
          title: "Sweeps, Verified Missions & Reports",
          text: "Run 250-point numerical sweeps, verify physical predictions, copy live Python SDK code, and download full Markdown lab reports.",
        },
      ],
    },
    default: {
      tr: [
        {
          sel: "nav, header",
          badge: "QUANTRO EKOSİSTEMİ",
          title: "Hızlı Gezinme Menüsü",
          text: "Üst menüden Quantro Lab (13 derin modül), Quantro GRID, Araştırma, Bilim Sözlüğü, 8 dilli Blog ve API dokümantasyonuna geçiş yapabilirsiniz.",
        },
        {
          sel: "main, section, footer",
          badge: "QUANTRO LAB",
          title: "13 Derin Kuantum & Astrofizik Modülü",
          text: "Tarayıcıda gerçek ANU kuantum rastgeleliği, devre simülasyonu, BB84 kriptografi ve Kerr kara delik analizleri yapmak için Lab'a geçin.",
          cta: { label: "Quantro Lab'ı Aç →", href: "quantro-lab.html" },
        },
      ],
      en: [
        {
          sel: "nav, header",
          badge: "QUANTRO ECOSYSTEM",
          title: "Quick Navigation",
          text: "Explore the 13-module Quantum Lab, Quantro GRID, Research, Glossary, Blog, and SDK Docs from the top bar.",
          cta: { label: "Open Quantro Lab →", href: "quantro-lab.html" },
        },
      ],
    },
  };

  const CSS = `
/* ── Floating Pill Trigger + Scroll Progress Ring (Bottom-Left, Advin Style) ── */
#qtr-tour-dock{position:fixed;left:22px;bottom:22px;z-index:10050;display:flex;align-items:center;gap:10px;
font-family:var(--fb,'IBM Plex Sans',sans-serif)}
.qt-pill{display:inline-flex;align-items:center;gap:9px;height:42px;padding:0 16px;border-radius:999px;
border:1px solid rgba(224,179,84,.42);background:rgba(10,12,16,.86);backdrop-filter:blur(14px);
-webkit-backdrop-filter:blur(14px);color:#f2ede4;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.55);
font-family:var(--fm,'IBM Plex Mono',monospace);font-size:11px;letter-spacing:1.1px;text-transform:uppercase;
transition:transform .22s cubic-bezier(.16,1,.3,1),border-color .2s,background .2s,box-shadow .2s}
.qt-pill:hover{transform:translateY(-2px);border-color:#e0b354;background:rgba(18,21,28,.96);
box-shadow:0 14px 34px rgba(0,0,0,.65),0 0 20px rgba(224,179,84,.18)}
.qt-pill-ic{width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;
background:linear-gradient(135deg,#e0b354,#00d4ff);color:#07090d;font-size:11px;font-weight:700}

.qt-top{width:42px;height:42px;border-radius:50%;border:1px solid rgba(236,231,221,.16);
background:rgba(10,12,16,.86);backdrop-filter:blur(14px);color:#ece7dd;cursor:pointer;position:relative;
display:inline-flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;
transform:translateY(8px) scale(.92);transition:opacity .25s,transform .25s,border-color .2s}
.qt-top.show{opacity:1;pointer-events:auto;transform:translateY(0) scale(1)}
.qt-top:hover{border-color:#e0b354;color:#e0b354}
.qt-top svg{position:absolute;inset:-1px;width:42px;height:42px;transform:rotate(-90deg);pointer-events:none}
.qt-top circle{fill:none;stroke-width:2}
.qt-top .qt-ring-bg{stroke:rgba(236,231,221,.1)}
.qt-top .qt-ring-fg{stroke:#e0b354;stroke-linecap:round;transition:stroke-dashoffset .12s linear}

/* ── Delayed Teaser Card (Advin Style) ── */
.qt-teaser{position:fixed;left:22px;bottom:76px;z-index:9995;width:min(300px,calc(100vw - 44px));
background:rgba(12,15,21,.96);backdrop-filter:blur(18px);border:1px solid rgba(224,179,84,.48);
border-left:3px solid #e0b354;border-radius:12px;padding:13px 15px;box-shadow:0 18px 46px rgba(0,0,0,.72);
animation:qt-in .48s cubic-bezier(.16,1,.3,1);display:none}
.qt-teaser.show{display:block}
@keyframes qt-in{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}
.qt-teaser-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px}
.qt-teaser-tag{font-family:var(--fm,monospace);font-size:9.5px;letter-spacing:1.3px;text-transform:uppercase;color:#00d4ff}
.qt-teaser-x{background:none;border:0;color:#8f897e;cursor:pointer;font-size:16px;line-height:1;padding:0 4px}
.qt-teaser-x:hover{color:#fff}
.qt-teaser p{margin:0 0 10px;font-size:12.5px;line-height:1.5;color:#e2ddd3}
.qt-teaser-go{width:100%;padding:8px 12px;border-radius:8px;border:0;cursor:pointer;
background:linear-gradient(90deg,#e0b354,#f0cb78);color:#080a0e;font-family:var(--fm,monospace);
font-size:11px;font-weight:600;letter-spacing:.8px;text-transform:uppercase;transition:filter .2s}
.qt-teaser-go:hover{filter:brightness(1.08)}

/* ── Full-Screen SVG Spotlight Overlay (Driver.js Style) ── */
#qtr-tour-overlay{position:fixed;inset:0;z-index:10000;pointer-events:none;opacity:0;
transition:opacity .28s ease}
#qtr-tour-overlay.active{opacity:1;pointer-events:auto}
#qtr-tour-svg{position:fixed;inset:0;width:100vw;height:100vh;display:block}
#qtr-tour-ring{position:fixed;z-index:10001;pointer-events:none;border-radius:12px;
border:1.5px solid rgba(224,179,84,.9);box-shadow:0 0 0 4px rgba(224,179,84,.16),0 0 36px rgba(0,212,255,.28);
transition:top .34s cubic-bezier(.16,1,.3,1),left .34s cubic-bezier(.16,1,.3,1),width .34s cubic-bezier(.16,1,.3,1),height .34s cubic-bezier(.16,1,.3,1),opacity .25s;
opacity:0}
#qtr-tour-ring.active{opacity:1}

/* ── Floating Anchored Popover Card ── */
#qtr-tour-pop{position:fixed;z-index:10002;width:min(370px,calc(100vw - 28px));
background:rgba(11,14,20,.96);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);
border:1px solid rgba(224,179,84,.36);border-radius:16px;padding:18px 20px;
box-shadow:0 24px 64px rgba(0,0,0,.82),0 0 0 1px rgba(255,255,255,.04) inset;
color:#ece7dd;opacity:0;pointer-events:none;
transform:translateY(8px) scale(.97);
transition:top .32s cubic-bezier(.16,1,.3,1),left .32s cubic-bezier(.16,1,.3,1),opacity .25s ease,transform .28s cubic-bezier(.16,1,.3,1)}
#qtr-tour-pop.active{opacity:1;pointer-events:auto;transform:translateY(0) scale(1)}

.qtp-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.qtp-badge{font-family:var(--fm,monospace);font-size:9.5px;letter-spacing:1.4px;text-transform:uppercase;
color:#00d4ff;background:rgba(0,212,255,.09);border:1px solid rgba(0,212,255,.24);padding:3px 8px;border-radius:999px}
.qtp-close{background:none;border:0;color:#8f897e;font-size:19px;cursor:pointer;line-height:1;padding:2px 6px;border-radius:6px}
.qtp-close:hover{color:#fff;background:rgba(255,255,255,.06)}
.qtp-title{font-family:var(--fd,'Newsreader',Georgia,serif);font-size:20px;font-weight:500;color:#fff;margin:0 0 7px;line-height:1.28}
.qtp-desc{font-size:13.5px;line-height:1.6;color:#c2bcb0;margin:0 0 14px}
.qtp-cta{display:inline-flex;align-items:center;gap:6px;margin-bottom:14px;padding:7px 13px;border-radius:8px;
background:rgba(0,212,255,.1);border:1px solid rgba(0,212,255,.35);color:#00d4ff;text-decoration:none;
font-family:var(--fm,monospace);font-size:11px;transition:background .2s}
.qtp-cta:hover{background:rgba(0,212,255,.2)}

.qtp-dots{display:flex;gap:5px;margin-bottom:14px}
.qtp-dot{height:3px;flex:1;border-radius:99px;background:rgba(236,231,221,.14);transition:background .25s}
.qtp-dot.done{background:rgba(224,179,84,.5)}
.qtp-dot.now{background:#e0b354;box-shadow:0 0 10px rgba(224,179,84,.65)}

.qtp-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:10px;
border-top:1px solid rgba(236,231,221,.08)}
.qtp-count{font-family:var(--fm,monospace);font-size:11px;color:#9e988c}
.qtp-btns{display:flex;align-items:center;gap:6px}
.qtp-btn{padding:7px 12px;border-radius:8px;border:1px solid rgba(236,231,221,.16);background:rgba(255,255,255,.04);
color:#ece7dd;font-family:var(--fm,monospace);font-size:11px;cursor:pointer;transition:border-color .2s,background .2s}
.qtp-btn:hover{border-color:#e0b354;color:#e0b354}
.qtp-btn.primary{background:#e0b354;border-color:#e0b354;color:#080a0e;font-weight:600}
.qtp-btn.primary:hover{filter:brightness(1.08);color:#080a0e}
.qtp-btn.voice-on{border-color:#00d4ff;color:#00d4ff;background:rgba(0,212,255,.1)}
@media (max-width:600px){#qtr-tour-dock{left:14px;bottom:14px}.qt-teaser{left:14px;bottom:68px}}`;

  const st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);

  // Build DOM
  const root = document.createElement("div");
  root.id = "qtr-tour-root";
  root.innerHTML = `
    <div class="qt-teaser" id="qt-teaser" role="status">
      <div class="qt-teaser-top">
        <span class="qt-teaser-tag">✦ QUANTRO REHBER TURU</span>
        <button type="button" class="qt-teaser-x" id="qt-teaser-x" aria-label="Kapat">×</button>
      </div>
      <p>Türkiye'nin ilk halka açık kuantum paketini 60 saniyelik etkileşimli turla keşfedin.</p>
      <button type="button" class="qt-teaser-go" id="qt-teaser-go">Site Turunu Başlat →</button>
    </div>

    <div id="qtr-tour-dock">
      <button type="button" class="qt-pill" id="qt-start" aria-label="Site tanıtım turunu başlat">
        <span class="qt-pill-ic" aria-hidden="true">✦</span>
        <span>Site Turu</span>
      </button>
      <button type="button" class="qt-top" id="qt-top" aria-label="Başa dön">
        <svg viewBox="0 0 42 42" aria-hidden="true">
          <circle class="qt-ring-bg" cx="21" cy="21" r="19"></circle>
          <circle class="qt-ring-fg" id="qt-ring-fg" cx="21" cy="21" r="19" stroke-dasharray="119.38" stroke-dashoffset="119.38"></circle>
        </svg>
        <span style="font-size:14px;line-height:1">↑</span>
      </button>
    </div>

    <div id="qtr-tour-overlay" aria-hidden="true">
      <svg id="qtr-tour-svg" preserveAspectRatio="none">
        <path id="qtr-tour-mask" fill="rgba(5, 7, 11, 0.72)" fill-rule="evenodd"></path>
      </svg>
    </div>
    <div id="qtr-tour-ring" aria-hidden="true"></div>
    <div id="qtr-tour-pop" role="dialog" aria-modal="true" aria-label="Quantro Site Turu">
      <div class="qtp-head">
        <span class="qtp-badge" id="qtp-badge">QUANTRO</span>
        <button type="button" class="qtp-close" id="qtp-close" aria-label="Turu kapat">×</button>
      </div>
      <h4 class="qtp-title" id="qtp-title">—</h4>
      <p class="qtp-desc" id="qtp-desc">—</p>
      <div id="qtp-cta-slot"></div>
      <div class="qtp-dots" id="qtp-dots"></div>
      <div class="qtp-foot">
        <span class="qtp-count" id="qtp-count">1 / 1</span>
        <div class="qtp-btns">
          <button type="button" class="qtp-btn" id="qtp-voice" title="Sesli Anlatım">🔊</button>
          <button type="button" class="qtp-btn" id="qtp-prev">Geri</button>
          <button type="button" class="qtp-btn primary" id="qtp-next">İleri →</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const overlay = root.querySelector("#qtr-tour-overlay");
  const maskPath = root.querySelector("#qtr-tour-mask");
  const ring = root.querySelector("#qtr-tour-ring");
  const pop = root.querySelector("#qtr-tour-pop");
  const badgeEl = root.querySelector("#qtp-badge");
  const titleEl = root.querySelector("#qtp-title");
  const descEl = root.querySelector("#qtp-desc");
  const ctaSlot = root.querySelector("#qtp-cta-slot");
  const dotsEl = root.querySelector("#qtp-dots");
  const countEl = root.querySelector("#qtp-count");
  const prevBtn = root.querySelector("#qtp-prev");
  const nextBtn = root.querySelector("#qtp-next");
  const voiceBtn = root.querySelector("#qtp-voice");
  const teaser = root.querySelector("#qt-teaser");
  const topBtn = root.querySelector("#qt-top");
  const ringFg = root.querySelector("#qt-ring-fg");

  let active = false;
  let stepIdx = 0;
  let voiceOn = false;
  let currentTarget = null;

  function getSteps() {
    const page = currentPage();
    const lang = detectLang();
    const pack = TOURS[page] || TOURS.default;
    const raw = pack[lang] || pack.tr || TOURS.default.tr;
    return raw.filter((s) => !s.sel || document.querySelector(s.sel));
  }

  function stopSpeech() {
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speak(text) {
    stopSpeech();
    if (!voiceOn || !window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = detectLang() === "en" ? "en-US" : "tr-TR";
      u.rate = 1.02;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function buildCutoutPath(r) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const outer = `M 0 0 H ${W} V ${H} H 0 Z`;
    if (!r) return outer;
    const pad = 10;
    const rad = 12;
    const x = Math.max(4, r.left - pad);
    const y = Math.max(4, r.top - pad);
    const w = Math.min(W - 8, r.width + pad * 2);
    const h = Math.min(H - 8, r.height + pad * 2);
    const rx = Math.min(rad, w / 2, h / 2);
    const inner = `M ${x + rx} ${y} H ${x + w - rx} Q ${x + w} ${y} ${x + w} ${y + rx} V ${y + h - rx} Q ${x + w} ${y + h} ${x + w - rx} ${y + h} H ${x + rx} Q ${x} ${y + h} ${x} ${y + h - rx} V ${y + rx} Q ${x} ${y} ${x + rx} ${y} Z`;
    return outer + " " + inner;
  }

  function positionPopover(rect) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const pw = pop.offsetWidth || 360;
    const ph = pop.offsetHeight || 220;
    const gap = 18;

    if (!rect) {
      pop.style.left = Math.max(14, (W - pw) / 2) + "px";
      pop.style.top = Math.max(14, (H - ph) / 2) + "px";
      return;
    }

    // Prefer below, then above, then right/left, fallback centered bottom
    let top = rect.bottom + gap;
    let left = rect.left + rect.width / 2 - pw / 2;

    if (top + ph > H - 16) {
      top = rect.top - ph - gap;
    }
    if (top < 16) {
      top = Math.min(H - ph - 16, Math.max(16, rect.top + 12));
      if (rect.right + pw + gap < W) left = rect.right + gap;
      else if (rect.left - pw - gap > 12) left = rect.left - pw - gap;
    }
    left = Math.max(14, Math.min(W - pw - 14, left));
    top = Math.max(14, Math.min(H - ph - 14, top));

    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }

  function updateGeometry() {
    if (!active) return;
    if (!currentTarget) {
      maskPath.setAttribute("d", buildCutoutPath(null));
      ring.classList.remove("active");
      positionPopover(null);
      return;
    }
    const r = currentTarget.getBoundingClientRect();
    const clamped = {
      left: Math.max(6, r.left),
      top: Math.max(6, r.top),
      width: Math.min(window.innerWidth - 12, r.width),
      height: Math.min(window.innerHeight - 12, Math.min(r.height, window.innerHeight * 0.72)),
      right: Math.min(window.innerWidth - 6, r.right),
      bottom: Math.min(window.innerHeight - 6, r.top + Math.min(r.height, window.innerHeight * 0.72)),
    };
    maskPath.setAttribute("d", buildCutoutPath(clamped));
    ring.style.left = Math.max(4, clamped.left - 10) + "px";
    ring.style.top = Math.max(4, clamped.top - 10) + "px";
    ring.style.width = clamped.width + 20 + "px";
    ring.style.height = clamped.height + 20 + "px";
    ring.classList.add("active");
    positionPopover(clamped);
  }

  function showStep(idx) {
    const steps = getSteps();
    if (!steps.length) return;
    stepIdx = Math.max(0, Math.min(steps.length - 1, idx));
    const s = steps[stepIdx];

    badgeEl.textContent = s.badge || "QUANTRO";
    titleEl.textContent = s.title;
    descEl.textContent = s.text;
    ctaSlot.innerHTML = s.cta
      ? `<a class="qtp-cta" href="${s.cta.href}">${s.cta.label}</a>`
      : "";
    countEl.textContent = `${stepIdx + 1} / ${steps.length}`;
    prevBtn.style.display = stepIdx === 0 ? "none" : "";
    nextBtn.textContent = stepIdx === steps.length - 1 ? "Tamamla ✓" : "İleri →";

    dotsEl.innerHTML = steps
      .map(
        (_, i) =>
          `<span class="qtp-dot ${i < stepIdx ? "done" : i === stepIdx ? "now" : ""}"></span>`,
      )
      .join("");

    currentTarget = s.sel ? document.querySelector(s.sel) : null;
    if (currentTarget) {
      currentTarget.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(updateGeometry, 60);
    setTimeout(updateGeometry, 360);
    if (voiceOn) speak(s.title + ". " + s.text);
  }

  function startTour() {
    teaser.classList.remove("show");
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch (e) {}
    active = true;
    overlay.classList.add("active");
    pop.classList.add("active");
    showStep(0);
  }

  function endTour() {
    active = false;
    stopSpeech();
    overlay.classList.remove("active");
    ring.classList.remove("active");
    pop.classList.remove("active");
    currentTarget = null;
  }

  root.querySelector("#qt-start").addEventListener("click", startTour);
  root.querySelector("#qt-teaser-go").addEventListener("click", startTour);
  root.querySelector("#qt-teaser-x").addEventListener("click", () => {
    teaser.classList.remove("show");
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch (e) {}
  });
  root.querySelector("#qtp-close").addEventListener("click", endTour);
  overlay.addEventListener("click", endTour);

  prevBtn.addEventListener("click", () => showStep(stepIdx - 1));
  nextBtn.addEventListener("click", () => {
    const steps = getSteps();
    if (stepIdx >= steps.length - 1) endTour();
    else showStep(stepIdx + 1);
  });

  voiceBtn.addEventListener("click", () => {
    voiceOn = !voiceOn;
    voiceBtn.classList.toggle("voice-on", voiceOn);
    voiceBtn.textContent = voiceOn ? "🔇" : "🔊";
    if (voiceOn) {
      const s = getSteps()[stepIdx];
      if (s) speak(s.title + ". " + s.text);
    } else {
      stopSpeech();
    }
  });

  window.addEventListener("resize", updateGeometry, { passive: true });
  window.addEventListener(
    "scroll",
    () => {
      if (active) updateGeometry();
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(1, Math.max(0, window.scrollY / docH));
      const C = 119.38;
      if (ringFg) ringFg.style.strokeDashoffset = String(C * (1 - pct));
      topBtn.classList.toggle("show", window.scrollY > 280);
    },
    { passive: true },
  );

  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.addEventListener("keydown", (e) => {
    if (!active) return;
    if (e.key === "Escape") endTour();
    else if (e.key === "ArrowRight") nextBtn.click();
    else if (e.key === "ArrowLeft" && stepIdx > 0) prevBtn.click();
  });

  // Delayed subtle teaser card for first-time visitors (just like Advin Ajans)
  try {
    if (!localStorage.getItem(SEEN_KEY)) {
      setTimeout(() => {
        if (!active) teaser.classList.add("show");
      }, 3800);
    }
  } catch (e) {}

  window.QuantroNarrator = { open: startTour, close: endTour };
})();
