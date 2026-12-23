/* ═══════════════════════════════════════════════════════════════════
   QUANTRO — SİTE ANLATICISI / ETKİLEŞİMLİ TANITICI (NARRATOR & TOUR)
   Özellikler:
     · Sol altta sabit rehber düğmesi (sağ alttaki ZENAI ile çakışmaz)
     · Sayfa bağlamına duyarlı adım adım görsel Spotlight Turu
     · Web Speech API ile Türkçe / İngilizce Sesli Anlatım (TTS)
     · Hands-free "Otomatik Tanıtım" modu
     · Tüm Quantro ekosistemi için hızlı sayfa rehberi
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";
  if (document.getElementById("qtr-narrator")) return;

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
          sel: "header, nav, #nav",
          title: "Quantro'ya Hoş Geldiniz",
          text: "Quantro, Kayseri merkezli bağımsız bir Kuantum Mekaniği ve Astrofizik AR-GE platformudur. Bu etkileşimli tanıtıcı size tüm siteyi adım adım anlatacak.",
        },
        {
          sel: "#hero, .hero, main section:first-of-type",
          title: "Canlı Kuantum Telemetri & Giriş",
          text: "Ana sayfa, Avustralya Ulusal Üniversitesi'nin gerçek kuantum vakum dalgalanmalarından canlı rastgelelik verisi çeker ve etkileşimli kübit kontrolü sunar.",
        },
        {
          sel: "a[href*='quantro-lab'], .bento, main section:nth-of-type(2)",
          title: "Quantro Lab · 13 Derin Araştırma Modülü",
          text: "Lab bölümünde artık 2 tıklamalık basit demolar yerine her biri 30 dakikadan uzun deney yapabileceğiniz, parametre tarayıcılı ve görev doğrulamalı 13 bilimsel çalışma istasyonu bulunur.",
          cta: { label: "Lab'a Git ve Keşfet →", href: "quantro-lab.html" },
        },
        {
          sel: "a[href*='quantro-grid'], footer",
          title: "Quantro GRID & Açık Kaynak Ekosistem",
          text: "Quantro GRID tarayıcı tabanlı dağıtık hesaplama ağı sunar; ayrıca tüm Python ve JavaScript simülasyon kütüphaneleri MIT lisansıyla açık kaynaktır.",
          cta: { label: "Quantro GRID'i Aç →", href: "quantro-grid.html" },
        },
      ],
      en: [
        {
          sel: "header, nav, #nav",
          title: "Welcome to Quantro",
          text: "Quantro is an independent Quantum Mechanics and Astrophysics R&D platform. This interactive site narrator will guide you through every key area.",
        },
        {
          sel: "#hero, .hero, main section:first-of-type",
          title: "Live Quantum Telemetry & Hero",
          text: "The home page streams real quantum vacuum fluctuations from ANU and lets you manipulate an interactive qubit directly in the browser.",
        },
        {
          sel: "a[href*='quantro-lab'], .bento, main section:nth-of-type(2)",
          title: "Quantro Lab · 13 Deep Research Modules",
          text: "Each of the 13 lab modules is a 30+ minute scientific workbench with parameter sweepers, auto-verified research missions, derivations, and Python code export.",
          cta: { label: "Open Quantro Lab →", href: "quantro-lab.html" },
        },
      ],
    },
    "quantro-lab.html": {
      tr: [
        {
          sel: "#hero",
          title: "Quantro Lab — Hesapsal Kuantum Laboratuvarı",
          text: "Burada kuantum mekaniği, kriptografi ve astrofizik alanlarında 13 etkileşimli araştırma modülü yer alır. Her modül derin deneyler için 5 sekmeli bir çalışma istasyonuna sahiptir.",
        },
        {
          sel: "#lab-depth-overview, .lab-method-strip",
          title: "30+ Dakikalık Derin Araştırma Mimarisi",
          text: "Her modülde: Canlı Senaryolar ve Telemetri, 250 noktalı Parametre Tarayıcı, 5 aşamalı Otomatik Doğrulamalı Görevler, Teori Hesaplayıcı ve Deney Defteri bulunur.",
        },
        {
          sel: ".tool-card:nth-of-type(1)",
          title: "Örnek Modül 01: Kuantum Rastgelelik & Entropi",
          text: "Modül başlığına tıklayarak açabilirsiniz. ANU vakum kaynağından gerçek rastgele sayılar üretir, Shannon ve Min-Entropi eğrilerini tarar ve Ki-Kare testi uygular.",
          action() {
            const tb = document.getElementById("tb1");
            if (tb && !tb.classList.contains("open") && window.tog) window.tog(1);
          },
        },
        {
          sel: ".tool-card:nth-of-type(2)",
          title: "Örnek Modül 02: Kuantum Devre & Dolanıklık",
          text: "Bell durumları, Faz Geri Tepmesi, Von Neumann dolanıklık entropisi ve CHSH eşitsizliğinin gürültü altındaki çöküşünü 30 dakika boyunca keşfedebilirsiniz.",
        },
        {
          sel: ".tool-card:nth-of-type(6)",
          title: "Astrofizik Modülleri (Kara Delik, ΛCDM, Doppler)",
          text: "Kerr kara deliklerinde ISCO yörünge çöküşü, Hubble gerilimi ve JWST yüksek kırmızıya kayma spektroskopisi gibi ileri astrofizik analizleri de buradadır.",
        },
      ],
      en: [
        {
          sel: "#hero",
          title: "Quantro Lab — Computational Physics Suite",
          text: "Explore 13 deep interactive modules across quantum mechanics, cryptography, and astrophysics, each upgraded with a 5-tab 30+ minute research workbench.",
        },
        {
          sel: "#lab-depth-overview, .lab-method-strip",
          title: "5-Tab Research Workbench",
          text: "Every module includes physical scenarios, a 2D numerical parameter sweeper with CSV export, 5 auto-verified missions, mathematical derivations, and a Lab Notebook.",
        },
        {
          sel: ".tool-card:nth-of-type(1)",
          title: "Module 01: Quantum Randomness & Entropy",
          text: "Click any module header to expand it. Run live ANU vacuum sampling, sweep Shannon vs Min-Entropy, and export a full Markdown lab report.",
          action() {
            const tb = document.getElementById("tb1");
            if (tb && !tb.classList.contains("open") && window.tog) window.tog(1);
          },
        },
      ],
    },
    "quantro-grid.html": {
      tr: [
        {
          sel: "main, #hero, body",
          title: "Quantro GRID — Dağıtık Hesaplama Ağı",
          text: "Quantro GRID, gönüllü tarayıcıların Web Worker'lar aracılığıyla bilimsel simülasyon parçalarını paralel olarak işlemesini sağlayan dağıtık araştırma altyapısıdır.",
          cta: { label: "Kuantum Lab'a Geç →", href: "quantro-lab.html" },
        },
      ],
    },
    "bilim.html": {
      tr: [
        {
          sel: "main, body",
          title: "Bilim Sözlüğü & Ekosistem",
          text: "Kuantum bilişim, astrofizik ve kriptografi kavramlarının doğrulanmış Türkçe ve İngilizce referans tanımlarına buradan ulaşabilirsiniz.",
          cta: { label: "Lab'da Deney Yap →", href: "quantro-lab.html" },
        },
      ],
    },
    "docs.html": {
      tr: [
        {
          sel: "main, body",
          title: "Quantro API & Yöntem Dokümantasyonu",
          text: "Python (pip install quantro), JavaScript SDK ve canlı ANU/ZENAI uç noktalarının teknik belgeleri ile doğrulama metodolojisi burada yer alır.",
          cta: { label: "Kuantum Lab'a Geç →", href: "quantro-lab.html" },
        },
      ],
    },
    default: {
      tr: [
        {
          sel: "nav, header",
          title: "Quantro Rehber Turu",
          text: "Üst menüden Araştırma, 13 Derin Modüllü Kuantum Lab, GRID, Bilim Sözlüğü, Blog ve Dokümantasyon sayfalarına anında geçiş yapabilirsiniz.",
        },
        {
          sel: "main, section, footer",
          title: "Derin Deneyler İçin Quantro Lab",
          text: "Her biri 30+ dakikalık görevler, parametre tarayıcıları ve deney defteri içeren 13 etkileşimli fizik modülünü denemek için Lab sayfasına geçebilirsiniz.",
          cta: { label: "Quantro Lab'ı Aç →", href: "quantro-lab.html" },
        },
      ],
      en: [
        {
          sel: "nav, header",
          title: "Quantro Guided Tour",
          text: "Use the navigation bar to jump between Research, the 13-module Quantum Lab, GRID, Glossary, Blog, and API Docs.",
          cta: { label: "Open Quantro Lab →", href: "quantro-lab.html" },
        },
      ],
    },
  };

  const ECOSYSTEM = [
    { href: "index.html", icon: "◈", name: "Ana Sayfa", desc: "Canlı ANU telemetrisi, etkileşimli kübit ve platform özeti" },
    { href: "quantro-lab.html", icon: "⚗", name: "Quantro Lab (13 Modül)", desc: "Her biri 30+ dk derin çalışma istasyonu, tarayıcı ve görevler" },
    { href: "quantro-grid.html", icon: "⬡", name: "Quantro GRID", desc: "Tarayıcı tabanlı dağıtık bilimsel hesaplama ağı" },
    { href: "simulasyon.html", icon: "⚛", name: "Simülasyon", desc: "İleri kuantum ve astrofizik görsel simülasyon vitrini" },
    { href: "arastirma.html", icon: "◎", name: "Araştırma", desc: "AR-GE projeleri, doğrulama kanıtları ve yayınlar" },
    { href: "bilim.html", icon: "❑", name: "Bilim Sözlüğü", desc: "Kuantum ve astrofizik terimleri ansiklopedisi" },
    { href: "docs.html", icon: "▤", name: "Dokümantasyon", desc: "Python/JS SDK, API uç noktaları ve yöntem raporu" },
    { href: "blog.html", icon: "✎", name: "Blog (8 Dil)", desc: "Derinlemesine bilim ve mühendislik makaleleri" },
  ];

  const CSS = `
#qtr-narrator{position:fixed;left:20px;bottom:20px;z-index:9997;font-family:var(--fb,'IBM Plex Sans',sans-serif)}
#qtr-narrator .qn-fab{display:inline-flex;align-items:center;gap:9px;height:46px;padding:0 16px;border-radius:2px;
border:1px solid rgba(212,168,83,.5);background:rgba(11,12,14,.95);color:#ece7dd;cursor:pointer;
box-shadow:0 8px 26px rgba(0,0,0,.6);font-family:var(--fm,'IBM Plex Mono',monospace);font-size:11px;
letter-spacing:1.2px;text-transform:uppercase;transition:transform .18s,border-color .2s,background .2s}
#qtr-narrator .qn-fab:hover{transform:translateY(-1px);border-color:#d4a853;background:rgba(24,22,18,.98)}
#qtr-narrator .qn-dot{width:8px;height:8px;border-radius:50%;background:#d4a853;box-shadow:0 0 10px rgba(212,168,83,.8);
animation:qn-beat 2s infinite}
@keyframes qn-beat{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.75);opacity:.45}}
#qtr-narrator .qn-panel{position:absolute;left:0;bottom:58px;width:390px;max-width:calc(100vw - 32px);
background:rgba(11,12,14,.98);border:1px solid rgba(212,168,83,.38);border-top:2px solid #d4a853;
border-radius:3px;box-shadow:0 22px 54px rgba(0,0,0,.78);display:none;flex-direction:column;overflow:hidden}
#qtr-narrator.open .qn-panel{display:flex}
#qtr-narrator .qn-head{padding:13px 15px;background:rgba(18,20,24,.95);border-bottom:1px solid rgba(236,231,221,.1);
display:flex;align-items:center;justify-content:space-between;gap:8px}
#qtr-narrator .qn-head b{font-family:var(--fd,'Newsreader',Georgia,serif);font-size:16px;font-weight:500;color:#ece7dd}
#qtr-narrator .qn-head small{display:block;font-family:var(--fm,monospace);font-size:9.5px;letter-spacing:1.2px;text-transform:uppercase;color:#d4a853;margin-top:2px}
#qtr-narrator .qn-x{background:none;border:0;color:#9e988c;font-size:20px;cursor:pointer;line-height:1;padding:2px 6px}
#qtr-narrator .qn-x:hover{color:#ece7dd}
#qtr-narrator .qn-tabs{display:flex;border-bottom:1px solid rgba(236,231,221,.09);background:rgba(15,17,21,.95)}
#qtr-narrator .qn-tab{flex:1;padding:9px 10px;background:none;border:0;border-bottom:2px solid transparent;
font-family:var(--fm,monospace);font-size:10.5px;letter-spacing:1px;text-transform:uppercase;color:#9e988c;cursor:pointer}
#qtr-narrator .qn-tab.active{color:#d4a853;border-bottom-color:#d4a853;background:rgba(212,168,83,.06)}
#qtr-narrator .qn-body{padding:15px;max-height:360px;overflow-y:auto}
#qtr-narrator .qn-step-meta{display:flex;align-items:center;justify-content:space-between;font-family:var(--fm,monospace);
font-size:10px;color:#00c8f0;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px}
#qtr-narrator .qn-title{font-family:var(--fd,'Newsreader',Georgia,serif);font-size:19px;color:#ece7dd;margin:0 0 8px;line-height:1.3}
#qtr-narrator .qn-text{font-size:13.5px;line-height:1.6;color:#c7c1b5;margin:0 0 12px}
#qtr-narrator .qn-cta{display:inline-block;margin-bottom:12px;padding:7px 12px;border:1px solid rgba(0,200,240,.45);
color:#00c8f0;text-decoration:none;font-family:var(--fm,monospace);font-size:11px;border-radius:2px}
#qtr-narrator .qn-cta:hover{background:rgba(0,200,240,.12)}
#qtr-narrator .qn-voice-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;
background:rgba(20,23,29,.9);border:1px solid rgba(236,231,221,.09);border-radius:2px;margin-bottom:12px}
#qtr-narrator .qn-eq{display:inline-flex;align-items:flex-end;gap:2px;height:14px}
#qtr-narrator .qn-eq i{display:block;width:3px;height:4px;background:#d4a853;border-radius:1px;transition:height .15s}
#qtr-narrator.speaking .qn-eq i{animation:qn-eq .7s ease-in-out infinite alternate}
#qtr-narrator.speaking .qn-eq i:nth-child(2){animation-delay:.18s}
#qtr-narrator.speaking .qn-eq i:nth-child(3){animation-delay:.35s}
@keyframes qn-eq{0%{height:4px}100%{height:14px}}
#qtr-narrator .qn-controls{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center}
#qtr-narrator .qn-btn{padding:7px 11px;border-radius:2px;border:1px solid rgba(236,231,221,.18);background:rgba(22,25,31,.92);
color:#ece7dd;font-family:var(--fm,monospace);font-size:10.5px;letter-spacing:.8px;text-transform:uppercase;cursor:pointer}
#qtr-narrator .qn-btn:hover{border-color:#d4a853;color:#d4a853}
#qtr-narrator .qn-btn.primary{background:#d4a853;color:#0b0c0e;border-color:#d4a853;font-weight:600}
#qtr-narrator .qn-btn.primary:hover{filter:brightness(1.08);color:#0b0c0e}
#qtr-narrator .qn-eco-list{display:flex;flex-direction:column;gap:8px}
#qtr-narrator .qn-eco-item{display:flex;gap:10px;align-items:flex-start;padding:9px 11px;background:rgba(18,21,27,.85);
border:1px solid rgba(236,231,221,.08);border-radius:2px;text-decoration:none;color:#ece7dd;transition:border-color .2s}
#qtr-narrator .qn-eco-item:hover{border-color:rgba(212,168,83,.55)}
#qtr-narrator .qn-eco-icon{color:#d4a853;font-size:16px;line-height:1.2}
#qtr-narrator .qn-eco-item strong{display:block;font-family:var(--fm,monospace);font-size:11.5px;color:#ece7dd}
#qtr-narrator .qn-eco-item span{display:block;font-size:12px;color:#9e988c;margin-top:2px;line-height:1.4}
.qn-spotlight{outline:2px solid #d4a853 !important;outline-offset:6px !important;
box-shadow:0 0 0 6px rgba(212,168,83,.18), 0 0 32px rgba(0,200,240,.22) !important;transition:box-shadow .3s}
@media (max-width:600px){#qtr-narrator{left:12px;bottom:14px}#qtr-narrator .qn-fab span.qn-lbl{display:none}}`;

  const st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);

  const root = document.createElement("div");
  root.id = "qtr-narrator";
  root.innerHTML = `
    <div class="qn-panel" role="dialog" aria-label="Quantro Site Anlatıcısı">
      <div class="qn-head">
        <div>
          <b>Quantro · Site Anlatıcısı</b>
          <small>Etkileşimli Rehber &amp; Sesli Tanıtım</small>
        </div>
        <button type="button" class="qn-x" aria-label="Kapat">×</button>
      </div>
      <div class="qn-tabs">
        <button type="button" class="qn-tab active" data-qntab="tour">✦ Rehber Tur</button>
        <button type="button" class="qn-tab" data-qntab="map">◈ Site Haritası</button>
      </div>
      <div class="qn-body" id="qn-view-tour">
        <div class="qn-step-meta">
          <span id="qn-step-idx">ADIM 1 / 1</span>
          <span id="qn-page-tag">QUANTRO</span>
        </div>
        <h4 class="qn-title" id="qn-title">—</h4>
        <p class="qn-text" id="qn-text">—</p>
        <div id="qn-cta-wrap"></div>
        <div class="qn-voice-bar">
          <div style="display:flex;align-items:center;gap:8px">
            <span class="qn-eq" aria-hidden="true"><i></i><i></i><i></i></span>
            <button type="button" class="qn-btn" id="qn-voice-btn">🔊 Sesli Oku</button>
          </div>
          <select id="qn-rate" aria-label="Anlatım hızı" style="background:#0d0f13;color:#ece7dd;border:1px solid rgba(236,231,221,.18);font-family:var(--fm,monospace);font-size:10.5px;padding:4px 6px">
            <option value="0.9">0.9×</option>
            <option value="1.0" selected>1.0×</option>
            <option value="1.2">1.2×</option>
          </select>
        </div>
        <div class="qn-controls">
          <div style="display:flex;gap:6px">
            <button type="button" class="qn-btn" id="qn-prev">← Geri</button>
            <button type="button" class="qn-btn primary" id="qn-next">İleri →</button>
          </div>
          <button type="button" class="qn-btn" id="qn-auto">▶ Otomatik Tur</button>
        </div>
      </div>
      <div class="qn-body" id="qn-view-map" style="display:none">
        <div class="qn-eco-list">
          ${ECOSYSTEM.map(
            (e) =>
              `<a class="qn-eco-item" href="${e.href}"><span class="qn-eco-icon">${e.icon}</span><div><strong>${e.name}</strong><span>${e.desc}</span></div></a>`,
          ).join("")}
        </div>
      </div>
    </div>
    <button type="button" class="qn-fab" aria-label="Site Tanıtıcısını Aç" aria-expanded="false">
      <span class="qn-dot" aria-hidden="true"></span>
      <span class="qn-lbl">Site Tanıtıcısı</span>
    </button>
  `;
  document.body.appendChild(root);

  const fab = root.querySelector(".qn-fab");
  const closeBtn = root.querySelector(".qn-x");
  const titleEl = root.querySelector("#qn-title");
  const textEl = root.querySelector("#qn-text");
  const idxEl = root.querySelector("#qn-step-idx");
  const pageTagEl = root.querySelector("#qn-page-tag");
  const ctaWrap = root.querySelector("#qn-cta-wrap");
  const voiceBtn = root.querySelector("#qn-voice-btn");
  const rateSel = root.querySelector("#qn-rate");
  const autoBtn = root.querySelector("#qn-auto");

  let stepIdx = 0;
  let highlightedEl = null;
  let voiceEnabled = false;
  let autoMode = false;
  let autoTimer = null;

  function getSteps() {
    const page = currentPage();
    const lang = detectLang();
    const pack = TOURS[page] || TOURS.default;
    return pack[lang] || pack.tr || TOURS.default.tr;
  }

  function clearSpotlight() {
    if (highlightedEl) {
      highlightedEl.classList.remove("qn-spotlight");
      highlightedEl = null;
    }
  }

  function stopSpeech() {
    root.classList.remove("speaking");
    if (window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function stopAuto() {
    autoMode = false;
    clearTimeout(autoTimer);
    autoBtn.textContent = "▶ Otomatik Tur";
  }

  function speakText(text, onEnd) {
    stopSpeech();
    if (!voiceEnabled || !window.speechSynthesis) {
      if (onEnd) autoTimer = setTimeout(onEnd, 5500);
      return;
    }
    try {
      const utt = new SpeechSynthesisUtterance(text);
      const lang = detectLang();
      utt.lang = lang === "en" ? "en-US" : "tr-TR";
      utt.rate = Number(rateSel.value || 1.0);
      utt.onstart = () => root.classList.add("speaking");
      utt.onend = () => {
        root.classList.remove("speaking");
        if (onEnd && autoMode) autoTimer = setTimeout(onEnd, 900);
      };
      utt.onerror = () => {
        root.classList.remove("speaking");
        if (onEnd && autoMode) autoTimer = setTimeout(onEnd, 4500);
      };
      window.speechSynthesis.speak(utt);
    } catch (e) {
      if (onEnd && autoMode) autoTimer = setTimeout(onEnd, 5000);
    }
  }

  function renderStep(idx) {
    const steps = getSteps();
    stepIdx = ((idx % steps.length) + steps.length) % steps.length;
    const s = steps[stepIdx];

    clearSpotlight();
    idxEl.textContent = `ADIM ${stepIdx + 1} / ${steps.length}`;
    pageTagEl.textContent = currentPage().replace(".html", "").toUpperCase();
    titleEl.textContent = s.title;
    textEl.textContent = s.text;
    ctaWrap.innerHTML = s.cta
      ? `<a class="qn-cta" href="${s.cta.href}">${s.cta.label}</a>`
      : "";

    if (typeof s.action === "function") {
      try {
        s.action();
      } catch (e) {}
    }

    if (s.sel) {
      const target = document.querySelector(s.sel);
      if (target) {
        highlightedEl = target;
        target.classList.add("qn-spotlight");
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    if (voiceEnabled || autoMode) {
      speakText(s.title + ". " + s.text, () => {
        if (!autoMode) return;
        if (stepIdx < steps.length - 1) renderStep(stepIdx + 1);
        else stopAuto();
      });
    }
  }

  function toggle(open) {
    const on = open === undefined ? !root.classList.contains("open") : open;
    root.classList.toggle("open", on);
    fab.setAttribute("aria-expanded", String(on));
    if (on) {
      renderStep(stepIdx);
    } else {
      stopAuto();
      stopSpeech();
      clearSpotlight();
    }
  }

  fab.addEventListener("click", () => toggle());
  closeBtn.addEventListener("click", () => toggle(false));

  root.querySelectorAll(".qn-tab").forEach((t) => {
    t.addEventListener("click", () => {
      const which = t.dataset.qntab;
      root.querySelectorAll(".qn-tab").forEach((x) => x.classList.toggle("active", x === t));
      root.querySelector("#qn-view-tour").style.display = which === "tour" ? "block" : "none";
      root.querySelector("#qn-view-map").style.display = which === "map" ? "block" : "none";
      if (which === "map") clearSpotlight();
    });
  });

  root.querySelector("#qn-prev").addEventListener("click", () => {
    stopAuto();
    renderStep(stepIdx - 1);
  });
  root.querySelector("#qn-next").addEventListener("click", () => {
    stopAuto();
    renderStep(stepIdx + 1);
  });

  voiceBtn.addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    voiceBtn.textContent = voiceEnabled ? "🔇 Sesi Kapat" : "🔊 Sesli Oku";
    if (voiceEnabled) {
      const s = getSteps()[stepIdx];
      speakText(s.title + ". " + s.text);
    } else {
      stopSpeech();
    }
  });

  autoBtn.addEventListener("click", () => {
    if (autoMode) {
      stopAuto();
      stopSpeech();
    } else {
      autoMode = true;
      voiceEnabled = true;
      voiceBtn.textContent = "🔇 Sesi Kapat";
      autoBtn.textContent = "⏸ Durdur";
      renderStep(0);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!root.classList.contains("open")) return;
    if (e.key === "Escape") toggle(false);
    else if (e.key === "ArrowRight") {
      stopAuto();
      renderStep(stepIdx + 1);
    } else if (e.key === "ArrowLeft") {
      stopAuto();
      renderStep(stepIdx - 1);
    }
  });

  window.QuantroNarrator = {
    open: () => toggle(true),
    close: () => toggle(false),
    startAutoTour: () => {
      toggle(true);
      autoBtn.click();
    },
  };
})();
