/* ═══════════════════════════════════════════════════════════════════
   QUANTRO LAB — COCKPIT & WORKBENCH MULTILINGUAL BRIDGE (TR / EN+)
   lab-core.js'in dil değişimini (toggleLang / qlang) izler;
   Kokpit, 5 Sekmeli Çalışma İstasyonu, HUD ve Composer metinlerini
   anlık olarak Türkçe veya İngilizce (ve diğer dillerde EN fallback) günceller.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const DICT = {
    tr: {
      ribbon: "TÜRKİYE'NİN İLK HALKA AÇIK KUANTUM PAKETİ · MIT · v1.8",
      copy: "Kopyala",
      hudK1: "Derin Modüller",
      hudV1: "13 Enstrüman",
      hudS1: "4 Fizik Disiplini",
      hudK2: "Görev İlerlemesi",
      hudS2: "Otomatik Doğrulamalı",
      hudK3: "Sayısal Tarama",
      hudV3: "26 Faz Eğrisi",
      hudS3: "CSV & Markdown Rapor",
      hudK4: "Aktif Lab Süresi",
      hudS4: "ANU Vakum · MIT",
      catalog: "ENSTRÜMAN KATALOĞU",
      search: "Modül veya kavram ara…",
      cats: {
        all: "Tümü",
        quantum: "Kuantum",
        crypto: "Kripto",
        wave: "Dalga",
        astro: "Astrofizik",
      },
      share: "Paylaş",
      backup: "Yedekle",
      cert: "Sertifika",
      archive: "Arşiv",
      prev: "← Önceki",
      next: "Sonraki →",
      tabs: {
        live: "Senaryo & Telemetri",
        sweep: "Parametre Tarayıcı",
        missions: "Derin Görevler",
        theory: "Teori & Hesaplayıcı",
        notebook: "Defter & Kod",
      },
      snap: "Deney Kaydet",
      report: "Rapor (.md)",
      compLblQ: "Kübitler",
      compLblAlg: "Algoritmalar",
      compLblPal: "Kapı Paleti (Tıkla veya Telle Sürükle)",
      compQunit: "Kübit",
      compMeasure: "⟨ψ| Ölç (1024 Atış)",
      compQasm: "OpenQASM 2.0 Kopyala",
      compCard: "HD Devre Kartı (SVG)",
      compReset: "Devreyi Sıfırla",
      compSummary: "OpenQASM 2.0 Çıktısını Göster",
    },
    en: {
      ribbon: "TURKEY'S FIRST PUBLIC QUANTUM PACKAGE · MIT · v1.8",
      copy: "Copy",
      hudK1: "Deep Modules",
      hudV1: "13 Instruments",
      hudS1: "4 Physics Disciplines",
      hudK2: "Mission Progress",
      hudS2: "Auto-Verified",
      hudK3: "Numerical Sweeps",
      hudV3: "26 Phase Curves",
      hudS3: "CSV & Markdown Report",
      hudK4: "Active Lab Time",
      hudS4: "ANU Vacuum · MIT",
      catalog: "INSTRUMENT CATALOG",
      search: "Search module or concept…",
      cats: {
        all: "All",
        quantum: "Quantum",
        crypto: "Crypto",
        wave: "Wave",
        astro: "Astrophysics",
      },
      share: "Share",
      backup: "Backup",
      cert: "Certificate",
      archive: "Archive",
      prev: "← Prev",
      next: "Next →",
      tabs: {
        live: "Scenarios & Telemetry",
        sweep: "Parameter Sweeper",
        missions: "Deep Missions",
        theory: "Theory & Calculator",
        notebook: "Notebook & Code",
      },
      snap: "Save Run",
      report: "Report (.md)",
      compLblQ: "Qubits",
      compLblAlg: "Algorithms",
      compLblPal: "Gate Palette (Click or Drag to Wire)",
      compQunit: "Qubits",
      compMeasure: "⟨ψ| Measure (1024 Shots)",
      compQasm: "Copy OpenQASM 2.0",
      compCard: "HD Circuit Card (SVG)",
      compReset: "Reset Circuit",
      compSummary: "Show OpenQASM 2.0 Output",
    },
  };

  function getLang() {
    const l = (
      window.LANG ||
      localStorage.getItem("qlang") ||
      document.documentElement.lang ||
      "tr"
    ).toLowerCase();
    return l.startsWith("tr") ? "tr" : "en";
  }

  function applyCockpitI18n() {
    const d = DICT[getLang()] || DICT.tr;
    const setTxt = (sel, val) => {
      const el = document.querySelector(sel);
      if (el && val) el.textContent = val;
    };

    setTxt(".qlab-flagship-ribbon span", d.ribbon);
    setTxt("#qlab-sdk-copy", d.copy);
    const cards = document.querySelectorAll(".qlab-hud-card");
    if (cards.length >= 4) {
      const setCard = (c, k, v, s) => {
        const ke = c.querySelector(".qlab-hud-k");
        const ve = c.querySelector(".qlab-hud-v");
        const se = c.querySelector("small");
        if (ke && k) ke.textContent = k;
        if (ve && v) ve.textContent = v;
        if (se && s) se.textContent = s;
      };
      setCard(cards[0], d.hudK1, d.hudV1, d.hudS1);
      setCard(cards[1], d.hudK2, null, d.hudS2);
      setCard(cards[2], d.hudK3, d.hudV3, d.hudS3);
      setCard(cards[3], d.hudK4, null, d.hudS4);
    }

    setTxt(".qdock-ey", d.catalog);
    const search = document.getElementById("qlab-search");
    if (search) search.placeholder = d.search;

    document.querySelectorAll(".qdock-cat[data-cat]").forEach((btn) => {
      const k = btn.dataset.cat;
      if (d.cats[k]) btn.textContent = d.cats[k];
    });

    setTxt("#qlab-share-mod", d.share);
    setTxt("#qlab-backup-btn", d.backup);
    setTxt("#qlab-cert-btn", d.cert);
    setTxt("#qlab-archive-btn", d.archive);
    setTxt("#qlab-prev-mod", d.prev);
    setTxt("#qlab-next-mod", d.next);

    document.querySelectorAll(".qwb-tab[data-tab]").forEach((t) => {
      const k = t.dataset.tab;
      if (!d.tabs[k]) return;
      const badge = t.querySelector(".qwb-tab-badge");
      if (badge) {
        t.childNodes[0].nodeValue = d.tabs[k] + " ";
      } else {
        t.textContent = d.tabs[k];
      }
    });

    document.querySelectorAll('[data-act="snap"]').forEach((b) => (b.textContent = d.snap));
    document.querySelectorAll('[data-act="report"]').forEach((b) => (b.textContent = d.report));

    // Sync Quantum Composer labels
    setTxt(".qcomp-qbtns .qcomp-lbl", d.compLblQ);
    setTxt(".qcomp-presets .qcomp-lbl", d.compLblAlg);
    setTxt(".qcomp-palette .qcomp-lbl", d.compLblPal);
    document.querySelectorAll(".qcomp-qbtn[data-qn]").forEach((b) => {
      b.textContent = `${b.dataset.qn} ${d.compQunit}`;
    });
    setTxt(".qcomp-actions .btn-p", d.compMeasure);
    setTxt(".qcomp-actions .btn-g", d.compQasm);
    setTxt("#qcomp-card-btn", d.compCard);
    setTxt(".qcomp-actions .btn-r", d.compReset);
    setTxt(".qcomp-qasm-box summary", d.compSummary);
  }

  // Hook into global toggleLang if present
  function hookLang() {
    if (typeof window.toggleLang === "function" && !window.toggleLang.__qwbHooked) {
      const orig = window.toggleLang;
      window.toggleLang = function () {
        const res = orig.apply(this, arguments);
        setTimeout(applyCockpitI18n, 120);
        return res;
      };
      window.toggleLang.__qwbHooked = true;
    }
    if (
      window.QWorkbench &&
      typeof window.QWorkbench.mount === "function" &&
      !window.QWorkbench.mount.__i18nHooked
    ) {
      const origMount = window.QWorkbench.mount;
      window.QWorkbench.mount = function () {
        const r = origMount.apply(this, arguments);
        setTimeout(applyCockpitI18n, 20);
        return r;
      };
      window.QWorkbench.mount.__i18nHooked = true;
    }
    applyCockpitI18n();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(hookLang, 150));
  } else {
    setTimeout(hookLang, 150);
  }

  window.QWorkbenchI18n = { apply: applyCockpitI18n };
})();
