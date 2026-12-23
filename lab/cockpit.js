/* ═══════════════════════════════════════════════════════════════════
   QUANTRO LAB — QUANTUM RESEARCH COCKPIT ENGINE
   Eski 13 satırlık akordeon listesini, sol enstrüman dock'u + sağ
   tam genişlikli kuantum deney sahnesine (IDE / CERN kokpiti) dönüştürür.
   Tüm mevcut #tb1..#tb13 simülatörleri ve ID'leri %100 korunur.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const CATALOG = [
    { id: 1, icon: "🎲", cat: "crypto", tag: "ANU Vakum · QRNG", title: "Kuantum Rastgelelik Motoru" },
    { id: 2, icon: "⚛", cat: "quantum", tag: "2-Kübit · Dolanıklık", title: "Kuantum Devre Simülatörü" },
    { id: 3, icon: "🌌", cat: "astro", tag: "ΛCDM · Friedmann", title: "Evren Yaşı Hesaplayıcı" },
    { id: 4, icon: "🔐", cat: "crypto", tag: "QKD · Shor-Preskill", title: "Kuantum Şifreleme — BB84" },
    { id: 5, icon: "Δ", cat: "wave", tag: "Faz Uzayı · Sıkıştırma", title: "Heisenberg Belirsizlik" },
    { id: 6, icon: "🕳", cat: "astro", tag: "Kerr · Hawking · ISCO", title: "Kara Delik Fizik Simülatörü" },
    { id: 7, icon: "📡", cat: "astro", tag: "JWST · Görelilikçi z", title: "Kozmik Doppler Kayması" },
    { id: 8, icon: "✦", cat: "quantum", tag: "Bell Ölçümü · Werner", title: "Kuantum Işınlanma" },
    { id: 9, icon: "🌐", cat: "quantum", tag: "Rabi · T₁/T₂ Dekolerans", title: "Bloch Küresi" },
    { id: 10, icon: "🐱", cat: "wave", tag: "Zurek · Yoğunluk Matrisi", title: "Schrödinger'in Kedisi" },
    { id: 11, icon: "〰", cat: "wave", tag: "Ramsauer · STM · WKB", title: "Kuantum Tünelleme" },
    { id: 12, icon: "▥", cat: "wave", tag: "Fraunhofer · V²+D²≤1", title: "Çift Yarık Deneyi" },
    { id: 13, icon: "⟿", cat: "quantum", tag: "Balistik · Grover", title: "Kuantum Yürüyüşü" },
  ];

  const CATS = [
    { id: "all", label: "Tümü (13)" },
    { id: "quantum", label: "⚛ Kuantum" },
    { id: "crypto", label: "🔐 Kripto" },
    { id: "wave", label: "〰 Dalga" },
    { id: "astro", label: "🌌 Astrofizik" },
  ];

  let activeId = 1;
  let activeCat = "all";
  let searchQuery = "";

  function getProgress(id) {
    try {
      const st = JSON.parse(localStorage.getItem("qwb_state_v1") || "{}");
      const m = st[id];
      if (!m || !m.done) return 0;
      return Object.values(m.done).filter(Boolean).length;
    } catch (e) {
      return 0;
    }
  }

  function updateHudStats() {
    let totalDone = 0;
    let totalSec = 0;
    try {
      const st = JSON.parse(localStorage.getItem("qwb_state_v1") || "{}");
      for (let i = 1; i <= 13; i++) {
        if (st[i]) {
          totalSec += st[i].seconds || 0;
          if (st[i].done) totalDone += Object.values(st[i].done).filter(Boolean).length;
        }
      }
    } catch (e) {}

    const mEl = document.getElementById("qlab-hud-missions");
    const tEl = document.getElementById("qlab-hud-time");
    if (mEl) mEl.textContent = `${totalDone} / 65`;
    if (tEl) tEl.textContent = `${Math.floor(totalSec / 60)} dk`;

    CATALOG.forEach((c) => {
      const b = document.getElementById("qdock-prog-" + c.id);
      if (b) {
        const d = getProgress(c.id);
        b.textContent = d >= 5 ? "5/5 ✓" : `${d}/5`;
        b.classList.toggle("done", d >= 5);
      }
    });
  }

  function renderDockList() {
    const list = document.getElementById("qlab-dock-list");
    if (!list) return;
    const q = searchQuery.trim().toLowerCase();
    const items = CATALOG.filter((c) => {
      if (activeCat !== "all" && c.cat !== activeCat) return false;
      if (q && !(c.title.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q) || String(c.id) === q)) {
        return false;
      }
      return true;
    });

    if (!items.length) {
      list.innerHTML = `<div style="padding:18px;text-align:center;font-size:12px;color:#8f897e">Eşleşen modül bulunamadı.</div>`;
      return;
    }

    list.innerHTML = items
      .map((c) => {
        const done = getProgress(c.id);
        const isAct = c.id === activeId;
        return `<button type="button" class="qdock-item ${isAct ? "active" : ""}" data-mod="${c.id}">
          <span class="qdock-num">${String(c.id).padStart(2, "0")}</span>
          <span class="qdock-ic" aria-hidden="true">${c.icon}</span>
          <span class="qdock-info">
            <strong>${c.title}</strong>
            <small>${c.tag}</small>
          </span>
          <span class="qdock-prog ${done >= 5 ? "done" : ""}" id="qdock-prog-${c.id}">${done >= 5 ? "5/5 ✓" : `${done}/5`}</span>
        </button>`;
      })
      .join("");
  }

  async function selectModule(id, scrollIntoStage) {
    const n = Math.max(1, Math.min(13, Number(id) || 1));
    activeId = n;

    // Show only the active card in cockpit mode
    const cards = document.querySelectorAll("#qlab-stage > .tool-card");
    cards.forEach((card, idx) => {
      const cardId = idx + 1;
      const isTarget = cardId === n;
      card.classList.toggle("cockpit-active", isTarget);
    });

    // Ensure the module is opened via native tog(n)
    const tb = document.getElementById("tb" + n);
    if (tb && !tb.classList.contains("open") && typeof window.tog === "function") {
      await window.tog(n);
    } else if (window.QWorkbench && typeof window.QWorkbench.mount === "function") {
      window.QWorkbench.mount(n);
    }

    // Update stage navigation bar
    const meta = CATALOG.find((c) => c.id === n);
    const titleEl = document.getElementById("qlab-stage-title");
    const tagEl = document.getElementById("qlab-stage-tag");
    if (titleEl && meta) titleEl.textContent = `MOD-${String(n).padStart(2, "0")} · ${meta.title}`;
    if (tagEl && meta) tagEl.textContent = meta.tag;

    renderDockList();
    updateHudStats();

    try {
      history.replaceState(null, "", "#mod-" + n);
    } catch (e) {}

    if (scrollIntoStage) {
      const stage = document.getElementById("qlab-stage");
      if (stage) stage.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function initSdkBar() {
    let sdkTab = "pip";
    const cmdEl = document.getElementById("qlab-sdk-cmd");
    const copyBtn = document.getElementById("qlab-sdk-copy");
    document.querySelectorAll("[data-sdk-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sdkTab = btn.dataset.sdkTab;
        document.querySelectorAll("[data-sdk-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        if (cmdEl) cmdEl.textContent = sdkTab === "pip" ? "pip install quantro" : "npm install quantro-js";
      });
    });
    if (copyBtn && cmdEl) {
      copyBtn.addEventListener("click", () => {
        const txt = cmdEl.textContent.trim();
        if (window.QLab && window.QLab.copy) window.QLab.copy(txt);
        else if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Kopyalandı ✓";
        setTimeout(() => (copyBtn.textContent = orig), 1600);
      });
    }
  }

  function bootCockpit() {
    const tw = document.querySelector(".tools .tw");
    if (!tw || document.getElementById("qlab-cockpit")) return;

    const cards = Array.from(tw.querySelectorAll(":scope > .tool-card"));
    if (cards.length < 13) return;

    // Create Cockpit Shell
    const cockpit = document.createElement("div");
    cockpit.id = "qlab-cockpit";
    cockpit.className = "qlab-cockpit";
    cockpit.innerHTML = `
      <aside id="qlab-sidebar" class="qlab-sidebar" aria-label="Kuantum Modül Seçici">
        <div class="qdock-head">
          <div class="qdock-head-top">
            <span class="qdock-ey">ENSTRÜMAN KOKPİTİ</span>
            <span class="qdock-count">13 MODÜL</span>
          </div>
          <input id="qlab-search" class="qdock-search" type="search" placeholder="Modül veya kavram ara…" aria-label="Modül ara">
          <div class="qdock-cats" id="qlab-cats">
            ${CATS.map((c) => `<button type="button" class="qdock-cat ${c.id === "all" ? "active" : ""}" data-cat="${c.id}">${c.label}</button>`).join("")}
          </div>
        </div>
        <div class="qdock-list" id="qlab-dock-list"></div>
      </aside>
      <div id="qlab-stage" class="qlab-stage">
        <div class="qstage-bar">
          <div class="qstage-id">
            <span class="qstage-dot" aria-hidden="true"></span>
            <div>
              <strong id="qlab-stage-title">MOD-01 · Kuantum Rastgelelik Motoru</strong>
              <small id="qlab-stage-tag">ANU Vakum · QRNG</small>
            </div>
          </div>
          <div class="qstage-nav">
            <button type="button" class="qstage-btn" id="qlab-prev-mod">← Önceki</button>
            <button type="button" class="qstage-btn" id="qlab-next-mod">Sonraki →</button>
          </div>
        </div>
      </div>
    `;

    // Move all 13 tool-cards into #qlab-stage cleanly (zero DOM ID changes!)
    const stage = cockpit.querySelector("#qlab-stage");
    cards.forEach((c) => stage.appendChild(c));
    tw.appendChild(cockpit);

    // Wire events
    cockpit.querySelector("#qlab-search").addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      renderDockList();
    });

    cockpit.querySelector("#qlab-cats").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCat = btn.dataset.cat;
      cockpit.querySelectorAll(".qdock-cat").forEach((b) => b.classList.toggle("active", b === btn));
      renderDockList();
    });

    cockpit.querySelector("#qlab-dock-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mod]");
      if (!btn) return;
      selectModule(Number(btn.dataset.mod), window.innerWidth < 980);
    });

    cockpit.querySelector("#qlab-prev-mod").addEventListener("click", () => {
      selectModule(activeId <= 1 ? 13 : activeId - 1, false);
    });
    cockpit.querySelector("#qlab-next-mod").addEventListener("click", () => {
      selectModule(activeId >= 13 ? 1 : activeId + 1, false);
    });

    initSdkBar();

    // Check URL hash (#mod-2 etc.) or open Module 01 immediately
    const hashMatch = (location.hash || "").match(/mod-(\d+)/i);
    const startId = hashMatch ? Number(hashMatch[1]) : 1;
    selectModule(startId, false);

    setInterval(updateHudStats, 4000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootCockpit);
  } else {
    bootCockpit();
  }

  window.QuantroCockpit = { selectModule, updateHudStats };
})();
