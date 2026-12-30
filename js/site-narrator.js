/* ═══════════════════════════════════════════════════════════════════
   QUANTRO — SİTE TURU & STÜDYO NEURAL ANLATICI
   Özellikler:
     · Gerçek stüdyo Neural Türkçe MP3 anlatım (Emel & Ahmet · 0 Google Translate!)
     · Tüm tarayıcılarda (Chrome, Safari, Edge, mobil) birebir akıcı insan sesi
     · Advin Ajans (Driver.js) SVG cutout spotlight + zamansız derin butonlar
     · KVKK çerez bandı (#qc-banner) açıkken otomatik yukarı kayar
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
          audioId: "home-0",
          sel: "nav .nl, header a, nav",
          badge: "QUANTRO · AR-GE MERKEZİ",
          title: "Açık Kaynak Kuantum Simülasyonu",
          text: "Quantro, Kayseri merkezli bağımsız bir Kuantum Mekaniği ve Astrofizik AR-GE platformudur. Tüm simülatörler ve Python/JS paketleri MIT lisansıyla açık kaynaktır.",
        },
        {
          audioId: "home-1",
          sel: "nav, header",
          badge: "ANA MENÜ",
          title: "Tek Çatı Altında Kuantum Ekosistemi",
          text: "Üst menüden 13 derin modüllü Kuantum Lab'a, dağıtık hesaplama ağı Quantro GRID'e, Bilim Sözlüğü'ne, 8 dilli Blog'a ve API dokümantasyonuna geçebilirsiniz.",
        },
        {
          audioId: "home-2",
          sel: "#hero, .hero, main section:first-of-type",
          badge: "CANLI VAKUM TELEMETRİSİ",
          title: "Gerçek Kuantum Rastgelelik & Canlı Kübit",
          text: "Ana sayfa, Avustralya Ulusal Üniversitesi'nin (ANU) fiziksel kuantum vakum dalgalanmalarından canlı entropi akışı çeker ve tarayıcı içinde gerçek zamanlı kübit kontrolü sunar.",
        },
        {
          audioId: "home-3",
          sel: "a[href*='quantro-lab'], .bento, main section:nth-of-type(2)",
          badge: "QUANTRO LAB · 13 ENSTRÜMAN",
          title: "30+ Dakikalık Bilimsel Çalışma İstasyonu",
          text: "Lab bölümünde her biri senaryo motoru, 250 noktalı parametre tarayıcı, 5 doğrulanabilir görev, teori hesaplayıcı ve deney defteri içeren 13 derin fizik modülü yer alır.",
          cta: { label: "Quantro Lab'ı Aç →", href: "quantro-lab.html" },
        },
        {
          audioId: "home-4",
          sel: "a[href*='quantro-grid'], main section:nth-of-type(3), footer",
          badge: "QUANTRO GRID",
          title: "Tarayıcı Tabanlı Dağıtık Bilim Ağı",
          text: "Quantro GRID ile bilgisayarınızın boş işlem gücünü Web Worker'lar üzerinden açık kaynak astrofizik ve kuantum deneylerine bağlayabilirsiniz.",
          cta: { label: "GRID Ağına Katıl →", href: "quantro-grid.html" },
        },
        {
          audioId: "home-5",
          sel: "#qtr-chat .qtr-btn, #qtr-chat",
          badge: "ARAŞTIRMA ASİSTANI",
          title: "ZENAI Araştırma Asistanı",
          text: "Sağ alttaki ZENAI düğmesine tıklayarak kuantum fiziği, Quantro Python/JS SDK kullanımı ve platform hakkında soru sorabilirsiniz.",
        },
      ],
      en: [
        {
          audioId: "en-home-0",
          sel: "nav .nl, header a, nav",
          badge: "QUANTRO · R&D CENTER",
          title: "Turkey's First Public Quantum Package",
          text: "Quantro is an independent Quantum Mechanics & Astrophysics R&D platform. Every simulator and Python/JS library is open-source under MIT.",
        },
        {
          audioId: "en-home-1",
          sel: "#hero, .hero, main section:first-of-type",
          badge: "LIVE VACUUM TELEMETRY",
          title: "Real Quantum Entropy & Interactive Qubit",
          text: "Streams live quantum vacuum fluctuations from ANU and lets you manipulate a live qubit directly in the browser.",
        },
        {
          audioId: "en-home-2",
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
          audioId: "lab-0",
          sel: ".qlab-flagship-ribbon, #hero .hc",
          badge: "QUANTRO LAB · v1.8",
          title: "Açık Kaynak Kuantum Simülasyonu",
          text: "13 derin enstrümanı tek bir bilimsel kokpitte birleştiren açık kaynak (MIT) kuantum ve astrofizik laboratuvarına hoş geldiniz.",
        },
        {
          audioId: "lab-1",
          sel: "#qlab-sdk-bar",
          badge: "PYTHON & NODE SDK",
          title: "Tek Komutla Yerel Kurulum",
          text: "Tarayıcıda tasarladığınız devreleri ve analizleri pip install quantro veya npm install quantro-js ile kendi projelerinizde birebir çalıştırabilirsiniz.",
        },
        {
          audioId: "lab-2",
          sel: "#qlab-sidebar",
          badge: "13 ENSTRÜMAN · 4 DİSİPLİN",
          title: "Enstrüman Kataloğu",
          text: "Sol panelden Kuantum, Kripto, Dalga ve Astrofizik kategorilerine göre filtreleyin; her modülün görev ilerlemesini canlı takip edin.",
        },
        {
          audioId: "lab-3",
          sel: "#qlab-stage",
          badge: "ANA DENEY SAHNESİ",
          title: "Canlı Simülatör & 5 Sekmeli Protokol",
          text: "Seçtiğiniz enstrüman tam genişlikte açılır. Üstte canlı fizik simülatörü, hemen altında ise 30+ dakikalık derin araştırma sekmeleri yer alır.",
        },
        {
          audioId: "lab-4",
          sel: ".qwb-tabs, .qwb-shell",
          badge: "ARAŞTIRMA MOTORU",
          title: "Parametre Tarayıcı, 65 Görev ve Rapor",
          text: "Faz diyagramları çizin, CSV indirin, sayısal doğrulamalı görevleri tamamlayın ve oturumunuzu Markdown (.md) araştırma raporu olarak dışa aktarın.",
        },
      ],
      en: [
        {
          audioId: "en-lab-0",
          sel: ".qlab-flagship-ribbon, #hero .hc",
          badge: "QUANTRO LAB · v1.8",
          title: "Turkey's First Public Quantum Package",
          text: "Welcome to the Quantro Research Cockpit — 13 open-source scientific workbenches built for deep interactive experimentation.",
        },
        {
          audioId: "en-lab-1",
          sel: "#qlab-sidebar",
          badge: "13 INSTRUMENTS",
          title: "Filterable Instrument Catalog",
          text: "Filter across Quantum, Cryptography, Wave Mechanics, and Astrophysics while tracking live mission completion.",
        },
        {
          audioId: "en-lab-2",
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
          audioId: "def-0",
          sel: "nav, header",
          badge: "QUANTRO EKOSİSTEMİ",
          title: "Hızlı Gezinme Menüsü",
          text: "Üst menüden Quantro Lab (13 derin enstrüman), Quantro GRID, Araştırma, Bilim Sözlüğü, 8 dilli Blog ve API dokümantasyonuna geçebilirsiniz.",
        },
        {
          audioId: "def-1",
          sel: "main, section, footer",
          badge: "QUANTRO LAB",
          title: "13 Derin Kuantum & Astrofizik Modülü",
          text: "Tarayıcıda gerçek ANU kuantum rastgeleliği, devre simülasyonu, BB84 kriptografi ve Kerr kara delik analizleri yapmak için Lab'a geçin.",
          cta: { label: "Quantro Lab'ı Aç →", href: "quantro-lab.html" },
        },
      ],
      en: [
        {
          audioId: "en-def-0",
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
/* ── Timeless Tactile Floating Dock ── */
#qtr-tour-dock{position:fixed;left:22px;bottom:22px;z-index:10050;display:flex;align-items:center;gap:8px;
font-family:var(--fb,'Inter','IBM Plex Sans',sans-serif);transition:bottom .22s ease}
#qtr-tour-dock.above-cookie{bottom:86px}

.qt-pill{display:inline-flex;align-items:center;gap:8px;height:42px;padding:0 18px;border-radius:9999px;
border:1px solid rgba(255,255,255,.13);background:linear-gradient(180deg,#1c1e26 0%,#111318 100%);
color:#f2ede4;cursor:pointer;font-family:var(--fb,'Inter',sans-serif);font-size:12.5px;font-weight:500;
letter-spacing:.01em;
box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 2px 6px rgba(0,0,0,.45),0 10px 26px rgba(0,0,0,.45);
transition:transform .16s cubic-bezier(.2,.8,.2,1),border-color .16s,background .16s,box-shadow .16s}
.qt-pill:hover{transform:translateY(-1.5px);border-color:rgba(209,146,92,.58);
background:linear-gradient(180deg,#232630 0%,#161820 100%);
box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 4px 12px rgba(0,0,0,.55),0 12px 28px rgba(0,0,0,.5)}
.qt-pill:active{transform:translateY(0) scale(.975)}
.qt-pill:focus-visible,.qt-top:focus-visible,.qtp-btn:focus-visible,.qtp-close:focus-visible{outline:2px solid #d1925c;outline-offset:2px}
.qt-pill-ic{color:#d1925c;display:inline-flex;align-items:center}

.qt-top{width:42px;height:42px;margin:0;padding:0;box-sizing:border-box;border-radius:9999px;border:1px solid rgba(255,255,255,.13);
background:linear-gradient(180deg,#1c1e26 0%,#111318 100%);color:#f2ede4;cursor:pointer;position:relative;
box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 4px 14px rgba(0,0,0,.45);
display:inline-flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;
transform:scale(.9);transition:opacity .2s,transform .2s,border-color .15s}
.qt-top.show{opacity:1;pointer-events:auto;transform:scale(1)}
.qt-top:hover{border-color:rgba(209,146,92,.55);color:#d1925c}
.qt-top svg{position:absolute;inset:3px;width:32px;height:32px;transform:rotate(-90deg);pointer-events:none}
.qt-top circle{fill:none;stroke-width:1.5}
.qt-top .qt-ring-bg{stroke:rgba(236,231,221,.1)}
.qt-top .qt-ring-fg{stroke:#d1925c;stroke-linecap:round;transition:stroke-dashoffset .12s linear}

/* ── Full-Screen SVG Spotlight Overlay ── */
#qtr-tour-overlay{position:fixed;inset:0;z-index:10060;pointer-events:none;opacity:0;transition:opacity .24s ease}
#qtr-tour-overlay.active{opacity:1;pointer-events:auto}
#qtr-tour-svg{position:fixed;inset:0;width:100vw;height:100vh;display:block}
#qtr-tour-ring{position:fixed;z-index:10061;pointer-events:none;border-radius:10px;
border:1.5px solid rgba(209,146,92,.9);
transition:top .28s cubic-bezier(.16,1,.3,1),left .28s cubic-bezier(.16,1,.3,1),width .28s cubic-bezier(.16,1,.3,1),height .28s cubic-bezier(.16,1,.3,1),opacity .2s;
opacity:0}
#qtr-tour-ring.active{opacity:1}

/* ── Refined Architectural Popover ── */
#qtr-tour-pop{position:fixed;z-index:10062;width:min(380px,calc(100vw - 28px));
background:linear-gradient(180deg,#16181e 0%,#0f1014 100%);
border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:20px 22px;
box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 24px 64px rgba(0,0,0,.82);
color:#ece7dd;opacity:0;pointer-events:none;transform:translateY(6px);
transition:top .28s cubic-bezier(.16,1,.3,1),left .28s cubic-bezier(.16,1,.3,1),opacity .2s ease,transform .22s ease}
#qtr-tour-pop.active{opacity:1;pointer-events:auto;transform:translateY(0)}

.qtp-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.qtp-badge{font-family:var(--fm,'JetBrains Mono',monospace);font-size:10px;letter-spacing:1.2px;text-transform:uppercase;color:#d1925c}
.qtp-close{background:none;border:0;color:#a6a095;font-size:19px;cursor:pointer;line-height:1;padding:2px 6px;border-radius:6px}
.qtp-close:hover{color:#ece7dd;background:rgba(255,255,255,.06)}
.qtp-title{font-family:var(--fd,'Inter',Georgia,serif);font-size:18px;font-weight:500;color:#f7f4ee;margin:0 0 8px;line-height:1.32;letter-spacing:-.01em}
.qtp-desc{font-size:13.5px;line-height:1.62;color:#b0aaa0;margin:0 0 14px}
.qtp-cta{display:inline-flex;align-items:center;gap:6px;margin-bottom:14px;padding:7px 15px;border-radius:9999px;
border:1px solid rgba(209,146,92,.45);background:rgba(209,146,92,.12);color:#e2a976;text-decoration:none;
font-size:12px;font-weight:500;transition:background .16s,color .16s,transform .16s}
.qtp-cta:hover{background:#d1925c;color:#09090b;transform:translateY(-1px)}

.qtp-voice-row{display:none;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;
padding:8px 10px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);border-radius:9px}
.qtp-voice-row.show{display:flex}
.qtp-voice-lbl{font-size:11px;font-weight:500;color:#a6a095;white-space:nowrap}
.qtp-voice-sel{flex:1;min-width:0;background:#0b0c0f;color:#ece7dd;border:1px solid rgba(255,255,255,.13);
font-size:11.5px;padding:5px 8px;border-radius:6px}

.qtp-dots{display:flex;gap:5px;margin-bottom:14px}
.qtp-dot{height:3px;flex:1;border-radius:99px;background:rgba(236,231,221,.12);transition:background .2s}
.qtp-dot.done{background:rgba(209,146,92,.45)}
.qtp-dot.now{background:#d1925c}

.qtp-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:12px;
border-top:1px solid rgba(255,255,255,.08)}
.qtp-count{font-family:var(--fm,monospace);font-size:11px;font-variant-numeric:tabular-nums;color:#a6a095}
.qtp-btns{display:flex;align-items:center;gap:6px}
.qtp-btn{height:34px;padding:0 15px;border-radius:9999px;border:1px solid rgba(255,255,255,.12);
background:linear-gradient(180deg,rgba(255,255,255,.07) 0%,rgba(255,255,255,.02) 100%);
box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 2px 6px rgba(0,0,0,.35);
color:#ece7dd;font-family:var(--fb,'Inter',sans-serif);font-size:12px;font-weight:500;
cursor:pointer;display:inline-flex;align-items:center;gap:5px;
transition:transform .14s cubic-bezier(.2,.8,.2,1),border-color .15s,background .15s}
.qtp-btn:hover{border-color:rgba(255,255,255,.24);background:linear-gradient(180deg,rgba(255,255,255,.1) 0%,rgba(255,255,255,.04) 100%);transform:translateY(-1px)}
.qtp-btn:active{transform:translateY(0) scale(.98)}
.qtp-btn.primary{background:linear-gradient(180deg,#dca16e 0%,#c4834c 100%);border-color:rgba(255,220,185,.35);
color:#0b0a09;font-weight:600;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 2px 8px rgba(0,0,0,.4)}
.qtp-btn.primary:hover{filter:brightness(1.06);color:#0b0a09}
.qtp-btn.voice-on{border-color:rgba(209,146,92,.65);color:#e2a976}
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
        <path id="qtr-tour-mask" fill="rgba(5, 6, 9, 0.72)" fill-rule="evenodd"></path>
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
        <span class="qtp-voice-lbl">Stüdyo Ses</span>
        <select class="qtp-voice-sel" id="qtp-voice-sel" aria-label="Anlatıcı sesi seç">
          <option value="emel">Emel · Doğal Stüdyo (Kadın)</option>
          <option value="ahmet">Ahmet · Doğal Stüdyo (Erkek)</option>
        </select>
      </div>
      <div class="qtp-dots" id="qtp-dots"></div>
      <div class="qtp-foot">
        <span class="qtp-count" id="qtp-count">1 / 1</span>
        <div class="qtp-btns">
          <button type="button" class="qtp-btn" id="qtp-voice" title="Stüdyo Sesli Anlatım" aria-label="Sesli Anlatım">${IC_VOL_OFF}</button>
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

  const VOICE_KEY = "qtr_studio_voice_v2";
  let active = false;
  let stepIdx = 0;
  let voiceOn = false;
  let currentTarget = null;
  let currentAudio = null;
  let selectedVoice = "emel";
  try {
    const saved = localStorage.getItem(VOICE_KEY);
    if (saved === "emel" || saved === "ahmet") selectedVoice = saved;
  } catch (e) {}
  if (voiceSel) voiceSel.value = selectedVoice;

  function syncCookieOffset() {
    const cb = document.getElementById("qc-banner");
    dock.classList.toggle("above-cookie", !!(cb && cb.classList.contains("show")));
  }
  syncCookieOffset();
  const obs = new MutationObserver(syncCookieOffset);
  obs.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class"],
  });

  function getSteps() {
    const page = currentPage();
    const lang = detectLang();
    const pack = TOURS[page] || TOURS.default;
    const raw = pack[lang] || pack.tr || TOURS.default.tr;
    return raw.filter((s) => !s.sel || document.querySelector(s.sel));
  }

  function stopSpeech() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {}
      currentAudio = null;
    }
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speakFallback(text) {
    if (!voiceOn || !window.speechSynthesis) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = detectLang() === "en" ? "en-US" : "tr-TR";
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function playStepAudio(step) {
    stopSpeech();
    if (!voiceOn || !step) return;
    // Studio-rendered Neural MP3 playback (TR: Emel/Ahmet, EN: Aria)
    if (step.audioId) {
      const isEn = step.audioId.startsWith("en-");
      const src = isEn
        ? `audio/tour/${step.audioId}.mp3`
        : `audio/tour/${selectedVoice}-${step.audioId}.mp3`;
      const audio = new Audio(src);
      currentAudio = audio;
      audio.play().catch(() => {
        if (currentAudio === audio) speakFallback(step.title + ". " + step.text);
      });
      return;
    }
    speakFallback(step.title + ". " + step.text);
  }

  if (voiceSel) {
    voiceSel.addEventListener("change", () => {
      selectedVoice = voiceSel.value === "ahmet" ? "ahmet" : "emel";
      try {
        localStorage.setItem(VOICE_KEY, selectedVoice);
      } catch (e) {}
      if (voiceOn) playStepAudio(getSteps()[stepIdx]);
    });
  }

  function buildCutoutPath(r) {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const outer = `M 0 0 H ${W} V ${H} H 0 Z`;
    if (!r) return outer;
    const pad = 8;
    const rad = 10;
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
    const pw = pop.offsetWidth || 380;
    const ph = pop.offsetHeight || 220;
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
      bottom: Math.min(
        window.innerHeight - 6,
        r.top + Math.min(r.height, window.innerHeight * 0.72),
      ),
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
    ctaSlot.innerHTML = s.cta ? `<a class="qtp-cta" href="${s.cta.href}">${s.cta.label}</a>` : "";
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
    if (voiceOn) playStepAudio(s);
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

  const startButton = root.querySelector("#qt-start");
  startButton.addEventListener("click", startTour);
  const inlineAnchor = document.getElementById("qtr-tour-anchor");
  if (inlineAnchor) {
    dock.classList.add("qtr-tour-inline");
    inlineAnchor.appendChild(dock);
  }
  function syncTourLanguage() {
    const tr = document.documentElement.lang.startsWith("tr");
    startButton.lastElementChild.textContent = tr ? "Site Turu" : "Site tour";
    startButton.setAttribute("aria-label", tr ? "Site tanıtım turunu başlat" : "Start site tour");
    topBtn.setAttribute("aria-label", tr ? "Başa dön" : "Back to top");
  }
  syncTourLanguage();
  document.addEventListener("quantro:language-change", syncTourLanguage);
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
      playStepAudio(getSteps()[stepIdx]);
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
      const hasNativeBtt = !!document.getElementById("btt");
      topBtn.classList.toggle("show", !hasNativeBtt && window.scrollY > 280);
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
