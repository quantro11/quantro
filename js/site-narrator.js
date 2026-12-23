/* ═══════════════════════════════════════════════════════════════════
   QUANTRO — SİTE TURU (EDİTORYAL SPOTLIGHT REHBERİ)
   Advin Ajans (Driver.js) SVG cutout mimarisi + Quantro mat bakır dili:
     · Sıfır emoji (1.5px stroke monokrom SVG ikonlar)
     · Sıfır neon glow / sıfır gradient — mat obsidyen (#0e0f12) & bakır (#d1925c)
     · KVKK çerez bandı (#qc-banner) açıkken otomatik yukarı kayar, asla çakışmaz
     · İsteğe bağlı Türkçe/İngilizce Web Speech API sesli anlatım
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  if (document.getElementById("qtr-tour-root")) return;

  const IC_COMPASS =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" width="14" height="14" aria-hidden="true"><circle cx="8" cy="8" r="6"/><polygon points="10.5,5.5 9,9 5.5,10.5 7,7" fill="currentColor" stroke="none"/></svg>';
  const IC_VOL_ON =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" width="14" height="14" aria-hidden="true"><path d="M2.5 6v4h2.8l3.2 2.5v-9L5.3 6H2.5z"/><path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.8a6 6 0 0 1 0 8.4"/></svg>';
  const IC_VOL_OFF =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" width="14" height="14" aria-hidden="true"><path d="M2.5 6v4h2.8l3.2 2.5v-9L5.3 6H2.5z"/><path d="M11 6l3.5 4M14.5 6L11 10"/></svg>';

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
          text: "Quantro, Kayseri merkezli bağımsız bir Kuantum Mekaniği ve Astrofizik AR-GE platformudur. Tüm simülatörler ve Python/JS paketleri MIT lisansıyla açık kaynaktır.",
        },
        {
          sel: "nav, header",
          badge: "ANA MENÜ",
          title: "Tek Çatı Altında Kuantum Ekosistemi",
          text: "Üst menüden 13 derin modüllü Kuantum Lab'a, dağıtık hesaplama ağı Quantro GRID'e, Bilim Sözlüğü'ne, 8 dilli Blog'a ve API dokümantasyonuna geçebilirsiniz.",
        },
        {
          sel: "#hero, .hero, main section:first-of-type",
          badge: "CANLI VAKUM TELEMETRİSİ",
          title: "Gerçek Kuantum Rastgelelik & Canlı Kübit",
          text: "Ana sayfa, Avustralya Ulusal Üniversitesi'nin (ANU) fiziksel kuantum vakum dalgalanmalarından canlı entropi akışı çeker ve tarayıcı içinde gerçek zamanlı kübit kontrolü sunar.",
        },
        {
          sel: "a[href*='quantro-lab'], .bento, main section:nth-of-type(2)",
          badge: "QUANTRO LAB · 13 ENSTRÜMAN",
          title: "30+ Dakikalık Bilimsel Çalışma İstasyonu",
          text: "Lab bölümünde her biri senaryo motoru, 250 noktalı parametre tarayıcı, 5 doğrulanabilir görev, teori hesaplayıcı ve deney defteri içeren 13 derin fizik modülü yer alır.",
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
          badge: "ARAŞTIRMA ASİSTANI",
          title: "ZENAI Araştırma Asistanı",
          text: "Sağ alttaki ZENAI düğmesine tıklayarak kuantum fiziği, Quantro Python/JS SDK kullanımı ve platform hakkında soru sorabilirsiniz.",
        },
      ],
      en: [
        {
          sel: "nav .nl, header a, nav",
          badge: "QUANTRO · R&D CENTER",
          title: "Turkey's First Public Quantum Package",
          text: "Quantro is an independent Quantum Mechanics & Astrophysics R&D platform. Every simulator and Python/JS library is open-source under MIT.",
        },
        {
          sel: "#hero, .hero, main section:first-of-type",
          badge: "LIVE VACUUM TELEMETRY",
          title: "Real Quantum Entropy & Interactive Qubit",
          text: "Streams live quantum vacuum fluctuations from ANU and lets you manipulate a live qubit directly in the browser.",
        },
        {
          sel: "a[href*='quantro-lab'], .bento, main section:nth-of-type(2)",
          badge: "QUANTRO LAB · 13 INSTRUMENTS",
          title: "30+ Minute Research Workbenches",
          text: "Open Quantro Lab to run 250-point parameter sweeps, complete 65 verified physics missions, and export Markdown research reports.",
          cta: { label: "Open Quantro Lab →", href: "quantro-lab.html" },
        },
      ],
    },
    "quantro-lab.html": {
      tr: [
        {
          sel: ".qlab-flagship-ribbon, #hero .hc",
          badge: "QUANTRO LAB · v1.8",
          title: "Türkiye'nin İlk Halka Açık Kuantum Paketi",
          text: "13 derin enstrümanı tek bir bilimsel kokpitte birleştiren açık kaynak (MIT) kuantum ve astrofizik laboratuvarına hoş geldiniz.",
        },
        {
          sel: "#qlab-sdk-bar",
          badge: "PYTHON & NODE SDK",
          title: "Tek Komutla Yerel Kurulum",
          text: "Tarayıcıda tasarladığınız devreleri ve analizleri pip install quantro veya npm install quantro-js ile kendi projelerinizde birebir çalıştırabilirsiniz.",
        },
        {
          sel: "#qlab-sidebar",
          badge: "13 ENSTRÜMAN · 4 DİSİPLİN",
          title: "Enstrüman Kataloğu",
          text: "Sol panelden Kuantum, Kripto, Dalga ve Astrofizik kategorilerine göre filtreleyin; her modülün görev ilerlemesini canlı takip edin.",
        },
        {
          sel: "#qlab-stage",
          badge: "ANA DENEY SAHNESİ",
          title: "Canlı Simülatör & 5 Sekmeli Protokol",
          text: "Seçtiğiniz enstrüman tam genişlikte açılır. Üstte canlı fizik simülatörü, hemen altında ise 30+ dakikalık derin araştırma sekmeleri yer alır.",
        },
        {
          sel: ".qwb-tabs, .qwb-shell",
          badge: "ARAŞTIRMA MOTORU",
          title: "Parametre Tarayıcı, 65 Görev ve Rapor",
          text: "Faz diyagramları çizin, CSV indirin, sayısal doğrulamalı görevleri tamamlayın ve oturumunuzu Markdown (.md) araştırma raporu olarak dışa aktarın.",
        },
      ],
      en: [
        {
          sel: ".qlab-flagship-ribbon, #hero .hc",
          badge: "QUANTRO LAB · v1.8",
          title: "Turkey's First Public Quantum Package",
          text: "Welcome to the Quantro Research Cockpit — 13 open-source scientific workbenches built for deep interactive experimentation.",
        },
        {
          sel: "#qlab-sidebar",
          badge: "13 INSTRUMENTS",
          title: "Filterable Instrument Catalog",
          text: "Filter across Quantum, Cryptography, Wave Mechanics, and Astrophysics while tracking live mission completion.",
        },
        {
          sel: ".qwb-tabs, .qwb-shell",
          badge: "RESEARCH ENGINE",
          title: "Sweeps, Verified Missions & Reports",
          text: "Run 250-point sweeps, verify physical predictions, copy Python SDK code, and export Markdown reports.",
        },
      ],
    },
    default: {
      tr: [
        {
          sel: "nav, header",
          badge: "QUANTRO EKOSİSTEMİ",
          title: "Hızlı Gezinme Menüsü",
          text: "Üst menüden Quantro Lab (13 derin enstrüman), Quantro GRID, Araştırma, Bilim Sözlüğü, 8 dilli Blog ve API dokümantasyonuna geçebilirsiniz.",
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
/* ── Matte Editorial Floating Dock (Zero Glow, Zero Overlap) ── */
#qtr-tour-dock{position:fixed;left:22px;bottom:22px;z-index:10050;display:flex;align-items:center;gap:8px;
font-family:var(--fb,'Inter','IBM Plex Sans',sans-serif);transition:bottom .22s ease}
#qtr-tour-dock.above-cookie{bottom:86px}

.qt-pill{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px;border-radius:3px;
border:1px solid rgba(209,146,92,.45);background:#0e0f12;color:#ece7dd;cursor:pointer;
font-family:var(--fm,'JetBrains Mono',monospace);font-size:10.5px;letter-spacing:1.1px;text-transform:uppercase;
transition:border-color .15s,color .15s,background .15s}
.qt-pill:hover{border-color:#d1925c;color:#d1925c;background:#14151a}
.qt-pill:focus-visible,.qt-top:focus-visible,.qtp-btn:focus-visible,.qtp-close:focus-visible{outline:2px solid #d1925c;outline-offset:2px}
.qt-pill-ic{color:#d1925c;display:inline-flex;align-items:center}

.qt-top{width:38px;height:38px;border-radius:3px;border:1px solid rgba(236,231,221,.16);
background:#0e0f12;color:#ece7dd;cursor:pointer;position:relative;
display:inline-flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;
transform:translateY(6px);transition:opacity .2s,transform .2s,border-color .15s}
.qt-top.show{opacity:1;pointer-events:auto;transform:translateY(0)}
.qt-top:hover{border-color:#d1925c;color:#d1925c}
.qt-top svg{position:absolute;inset:2px;width:32px;height:32px;transform:rotate(-90deg);pointer-events:none}
.qt-top circle{fill:none;stroke-width:1.5}
.qt-top .qt-ring-bg{stroke:rgba(236,231,221,.1)}
.qt-top .qt-ring-fg{stroke:#d1925c;stroke-linecap:butt;transition:stroke-dashoffset .12s linear}

/* ── Full-Screen SVG Spotlight Overlay ── */
#qtr-tour-overlay{position:fixed;inset:0;z-index:10060;pointer-events:none;opacity:0;transition:opacity .24s ease}
#qtr-tour-overlay.active{opacity:1;pointer-events:auto}
#qtr-tour-svg{position:fixed;inset:0;width:100vw;height:100vh;display:block}
#qtr-tour-ring{position:fixed;z-index:10061;pointer-events:none;border-radius:4px;
border:1.5px solid #d1925c;
transition:top .28s cubic-bezier(.16,1,.3,1),left .28s cubic-bezier(.16,1,.3,1),width .28s cubic-bezier(.16,1,.3,1),height .28s cubic-bezier(.16,1,.3,1),opacity .2s;
opacity:0}
#qtr-tour-ring.active{opacity:1}

/* ── Architectural Matte Popover ── */
#qtr-tour-pop{position:fixed;z-index:10062;width:min(368px,calc(100vw - 28px));
background:#0e0f12;border:1px solid rgba(209,146,92,.45);border-top:2px solid #d1925c;
border-radius:4px;padding:18px 20px;box-shadow:0 20px 50px rgba(0,0,0,.78);
color:#ece7dd;opacity:0;pointer-events:none;transform:translateY(6px);
transition:top .28s cubic-bezier(.16,1,.3,1),left .28s cubic-bezier(.16,1,.3,1),opacity .2s ease,transform .22s ease}
#qtr-tour-pop.active{opacity:1;pointer-events:auto;transform:translateY(0)}

.qtp-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.qtp-badge{font-family:var(--fm,'JetBrains Mono',monospace);font-size:9.5px;letter-spacing:1.4px;text-transform:uppercase;color:#d1925c}
.qtp-close{background:none;border:0;color:#a6a095;font-size:18px;cursor:pointer;line-height:1;padding:2px 6px}
.qtp-close:hover{color:#ece7dd}
.qtp-title{font-family:var(--fd,'Inter',Georgia,serif);font-size:18px;font-weight:500;color:#ece7dd;margin:0 0 7px;line-height:1.3}
.qtp-desc{font-size:13px;line-height:1.6;color:#a6a095;margin:0 0 14px}
.qtp-cta{display:inline-flex;align-items:center;gap:6px;margin-bottom:14px;padding:6px 11px;border-radius:2px;
border:1px solid rgba(209,146,92,.45);color:#d1925c;text-decoration:none;
font-family:var(--fm,monospace);font-size:10.5px;letter-spacing:.6px;text-transform:uppercase}
.qtp-cta:hover{background:#d1925c;color:#09090b}

.qtp-dots{display:flex;gap:4px;margin-bottom:14px}
.qtp-dot{height:2px;flex:1;background:rgba(236,231,221,.14);transition:background .2s}
.qtp-dot.done{background:rgba(209,146,92,.45)}
.qtp-dot.now{background:#d1925c}

.qtp-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:10px;
border-top:1px solid rgba(236,231,221,.09)}
.qtp-count{font-family:var(--fm,monospace);font-size:10.5px;font-variant-numeric:tabular-nums;color:#a6a095}
.qtp-btns{display:flex;align-items:center;gap:6px}
.qtp-btn{padding:6px 11px;border-radius:2px;border:1px solid rgba(236,231,221,.17);background:#14151a;
color:#ece7dd;font-family:var(--fm,monospace);font-size:10.5px;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
.qtp-btn:hover{border-color:#d1925c;color:#d1925c}
.qtp-btn.primary{background:#d1925c;border-color:#d1925c;color:#09090b;font-weight:600}
.qtp-btn.primary:hover{filter:brightness(1.06);color:#09090b}
.qtp-btn.voice-on{border-color:#d1925c;color:#d1925c}
.qtp-voice-row{display:none;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;
padding:7px 9px;background:#14151a;border:1px solid rgba(236,231,221,.09);border-radius:2px}
.qtp-voice-row.show{display:flex}
.qtp-voice-lbl{font-family:var(--fm,monospace);font-size:9.5px;letter-spacing:.9px;text-transform:uppercase;color:#a6a095;white-space:nowrap}
.qtp-voice-sel{flex:1;min-width:0;background:#0e0f12;color:#ece7dd;border:1px solid rgba(236,231,221,.16);
font-family:var(--fm,monospace);font-size:10.5px;padding:4px 6px;border-radius:2px}
@media (max-width:600px){#qtr-tour-dock{left:14px;bottom:14px}#qtr-tour-dock.above-cookie{bottom:104px}}`;

  const st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);

  const root = document.createElement("div");
  root.id = "qtr-tour-root";
  root.innerHTML = `
    <div id="qtr-tour-dock">
      <button type="button" class="qt-pill" id="qt-start" aria-label="Site tanıtım turunu başlat">
        <span class="qt-pill-ic">${IC_COMPASS}</span>
        <span>Site Turu</span>
      </button>
      <button type="button" class="qt-top" id="qt-top" aria-label="Başa dön">
        <svg viewBox="0 0 36 36" aria-hidden="true">
          <circle class="qt-ring-bg" cx="18" cy="18" r="16"></circle>
          <circle class="qt-ring-fg" id="qt-ring-fg" cx="18" cy="18" r="16" stroke-dasharray="100.53" stroke-dashoffset="100.53"></circle>
        </svg>
        <span style="font-size:13px;line-height:1">↑</span>
      </button>
    </div>

    <div id="qtr-tour-overlay" aria-hidden="true">
      <svg id="qtr-tour-svg" preserveAspectRatio="none">
        <path id="qtr-tour-mask" fill="rgba(5, 6, 9, 0.74)" fill-rule="evenodd"></path>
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
      <div class="qtp-voice-row" id="qtp-voice-row">
        <span class="qtp-voice-lbl">Anlatıcı</span>
        <select class="qtp-voice-sel" id="qtp-voice-sel" aria-label="Anlatıcı sesi seç"></select>
      </div>
      <div class="qtp-dots" id="qtp-dots"></div>
      <div class="qtp-foot">
        <span class="qtp-count" id="qtp-count">1 / 1</span>
        <div class="qtp-btns">
          <button type="button" class="qtp-btn" id="qtp-voice" title="Sesli Anlatım" aria-label="Sesli Anlatım">${IC_VOL_OFF}</button>
          <button type="button" class="qtp-btn" id="qtp-prev">Geri</button>
          <button type="button" class="qtp-btn primary" id="qtp-next">İleri →</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(root);

  const dock = root.querySelector("#qtr-tour-dock");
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
  const voiceRow = root.querySelector("#qtp-voice-row");
  const voiceSel = root.querySelector("#qtp-voice-sel");
  const topBtn = root.querySelector("#qt-top");
  const ringFg = root.querySelector("#qt-ring-fg");

  const VOICE_STORE_KEY = "qtr_narrator_voice_v1";
  let active = false;
  let stepIdx = 0;
  let voiceOn = false;
  let currentTarget = null;
  let speechQueueTimer = null;
  let selectedVoiceURI = "";
  try {
    selectedVoiceURI = localStorage.getItem(VOICE_STORE_KEY) || "";
  } catch (e) {}

  // Automatically avoid KVKK cookie banner overlap
  function syncCookieOffset() {
    const cb = document.getElementById("qc-banner");
    dock.classList.toggle("above-cookie", !!(cb && cb.classList.contains("show")));
  }
  syncCookieOffset();
  const obs = new MutationObserver(syncCookieOffset);
  obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

  function getSteps() {
    const page = currentPage();
    const lang = detectLang();
    const pack = TOURS[page] || TOURS.default;
    const raw = pack[lang] || pack.tr || TOURS.default.tr;
    return raw.filter((s) => !s.sel || document.querySelector(s.sel));
  }

  function scoreVoice(v, lang) {
    const name = (v.name || "").toLowerCase();
    const vl = (v.lang || "").toLowerCase();
    const want = lang === "en" ? "en" : "tr";
    if (!vl.startsWith(want)) return -1000;
    let s = 10;
    if (/natural|neural|online/.test(name)) s += 120;
    if (/enhanced|premium|siri|studio/.test(name)) s += 95;
    if (want === "tr") {
      if (/\bahmet\b/.test(name)) s += 70; // Microsoft Ahmet Online (Natural) — belgesel tonu
      if (/\bemel\b/.test(name)) s += 68; // Microsoft Emel Online (Natural) — akıcı stüdyo ses
      if (/\byelda\b|\bcem\b/.test(name)) s += 55; // Apple macOS/iOS kaliteli Türkçe sesler
      if (/tolga/.test(name)) s += 15;
    } else {
      if (/aria|guy|jenny|andrew|samantha|daniel/.test(name)) s += 60;
    }
    if (/google/.test(name)) s -= 45; // Google Translate benzeri robotik sesi en sona it
    if (/espeak|compact/.test(name)) s -= 80;
    return s;
  }

  function getRankedVoices() {
    if (!window.speechSynthesis) return [];
    const lang = detectLang();
    const all = window.speechSynthesis.getVoices() || [];
    return all
      .map((v) => ({ v, score: scoreVoice(v, lang) }))
      .filter((x) => x.score > -500)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.v);
  }

  function formatVoiceLabel(v) {
    let n = (v.name || "Sistem Sesi")
      .replace(/Microsoft\s+/i, "")
      .replace(/\s*-\s*Turkish\s*\(Turkey\)/i, "")
      .replace(/\s*Online\s*\(Natural\)/i, " · Doğal Stüdyo");
    return n;
  }

  function populateVoices() {
    const list = getRankedVoices();
    if (!voiceSel) return;
    if (!list.length) {
      voiceSel.innerHTML = `<option value="">Tarayıcı Varsayılan Sesi</option>`;
      return;
    }
    voiceSel.innerHTML = list
      .map((v) => `<option value="${v.voiceURI}">${formatVoiceLabel(v)}</option>`)
      .join("");
    const saved = list.find((v) => v.voiceURI === selectedVoiceURI);
    const chosen = saved || list[0];
    selectedVoiceURI = chosen.voiceURI;
    voiceSel.value = selectedVoiceURI;
  }

  if (window.speechSynthesis) {
    populateVoices();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = populateVoices;
    }
  }

  if (voiceSel) {
    voiceSel.addEventListener("change", () => {
      selectedVoiceURI = voiceSel.value;
      try {
        localStorage.setItem(VOICE_STORE_KEY, selectedVoiceURI);
      } catch (e) {}
      if (voiceOn) {
        const s = getSteps()[stepIdx];
        if (s) speak(s.title + ". " + s.text);
      }
    });
  }

  function cleanForSpeech(text) {
    return String(text || "")
      .replace(/v(\d+)\.(\d+)/gi, "versiyon $1 nokta $2")
      .replace(/\bANU\b/g, "A N U")
      .replace(/\bMIT\b/g, "M I T")
      .replace(/\bSDK\b/g, "S D K")
      .replace(/\bAPI\b/g, "A P I")
      .replace(/\bCSV\b/g, "C S V")
      .replace(/\bGRID\b/g, "Grid")
      .replace(/AR-GE/g, "Arge")
      .replace(/ΛCDM/g, "Lambda C D M")
      .replace(/pip install quantro/gi, "pip install kuantro")
      .replace(/npm install quantro-js/gi, "n p m install kuantro j s")
      .replace(/[·|→←]/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stopSpeech() {
    clearTimeout(speechQueueTimer);
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speak(rawText) {
    stopSpeech();
    if (!voiceOn || !window.speechSynthesis) return;
    const cleaned = cleanForSpeech(rawText);
    const chunks = cleaned
      .split(/(?<=[.!?])\s+/)
      .map((c) => c.trim())
      .filter(Boolean);
    if (!chunks.length) return;

    const list = getRankedVoices();
    const voice = list.find((v) => v.voiceURI === selectedVoiceURI) || list[0] || null;
    const isNeural = voice && /natural|neural|online|enhanced|premium/i.test(voice.name || "");

    let i = 0;
    function nextChunk() {
      if (!voiceOn || !active || i >= chunks.length) return;
      try {
        const u = new SpeechSynthesisUtterance(chunks[i++]);
        if (voice) u.voice = voice;
        u.lang = (voice && voice.lang) || (detectLang() === "en" ? "en-US" : "tr-TR");
        // Doğal belgesel temposu: robotik hızlı okuma yerine sakin, sıcak ton
        u.rate = isNeural ? 0.98 : 0.94;
        u.pitch = isNeural ? 1.0 : 0.96;
        u.onend = () => {
          if (i < chunks.length && voiceOn && active) {
            speechQueueTimer = setTimeout(nextChunk, 220);
          }
        };
        window.speechSynthesis.speak(u);
      } catch (e) {}
    }
    nextChunk();
  }

  function buildCutoutPath(r) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const outer = `M 0 0 H ${W} V ${H} H 0 Z`;
    if (!r) return outer;
    const pad = 8;
    const rad = 4;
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
    const pw = pop.offsetWidth || 368;
    const ph = pop.offsetHeight || 210;
    const gap = 16;

    if (!rect) {
      pop.style.left = Math.max(14, (W - pw) / 2) + "px";
      pop.style.top = Math.max(14, (H - ph) / 2) + "px";
      return;
    }

    let top = rect.bottom + gap;
    let left = rect.left + rect.width / 2 - pw / 2;

    if (top + ph > H - 16) top = rect.top - ph - gap;
    if (top < 16) {
      top = Math.min(H - ph - 16, Math.max(16, rect.top + 8));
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
    ring.style.left = Math.max(4, clamped.left - 8) + "px";
    ring.style.top = Math.max(4, clamped.top - 8) + "px";
    ring.style.width = clamped.width + 16 + "px";
    ring.style.height = clamped.height + 16 + "px";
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
    nextBtn.textContent = stepIdx === steps.length - 1 ? "Tamamla" : "İleri →";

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
    voiceBtn.innerHTML = voiceOn ? IC_VOL_ON : IC_VOL_OFF;
    if (voiceRow) voiceRow.classList.toggle("show", voiceOn);
    if (voiceOn) {
      populateVoices();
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
      const C = 100.53;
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

  window.QuantroNarrator = { open: startTour, close: endTour };
})();
