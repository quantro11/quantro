/* ═══════════════════════════════════════════════════════════════════
   QUANTRO LAB — QUANTUM RESEARCH COCKPIT ENGINE (ANTI-SLOP EDITION)
   Sıfır emoji, tek tip 1.5px stroke bilimsel SVG ikon seti,
   düz 1px kılcal grid mimarisi, tam genişlikli enstrüman sahnesi.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const ICONS = {
    qrng: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5"/><circle cx="6" cy="6" r=".8" fill="currentColor"/><circle cx="10" cy="10" r=".8" fill="currentColor"/><circle cx="10" cy="6" r=".8" fill="currentColor"/><circle cx="6" cy="10" r=".8" fill="currentColor"/></svg>',
    circuit:
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1.5 5h13M1.5 11h13"/><rect x="4.5" y="3" width="4" height="4" fill="#09090b"/><circle cx="11" cy="5" r="1.2" fill="currentColor"/><circle cx="11" cy="11" r="2.2"/><path d="M11 5v8.2"/></svg>',
    cosmos:
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="5.5"/><ellipse cx="8" cy="8" rx="5.5" ry="2.2" transform="rotate(-24 8 8)"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/></svg>',
    key: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="5.5" cy="8" r="2.8"/><path d="M8.3 8H14.5M12 8v2.2M14 8v1.8"/></svg>',
    delta:
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 2.5L13.8 13H2.2L8 2.5z"/></svg>',
    bh: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="2.6" fill="currentColor"/><ellipse cx="8" cy="8" rx="6.5" ry="2.4" transform="rotate(-18 8 8)"/></svg>',
    doppler:
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 8c1-3.5 2-3.5 3 0s2 3.5 3 0 2.5-3.5 3.5 0 2 3.5 3 0"/></svg>',
    tele: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="3.5" cy="8" r="2"/><circle cx="12.5" cy="8" r="2"/><path d="M5.5 8h5" stroke-dasharray="1.8 1.5"/></svg>',
    bloch:
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="5.5"/><ellipse cx="8" cy="8" rx="5.5" ry="2"/><path d="M8 8l3-3.2M8 2.5v11"/></svg>',
    cat: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.5" y="3.5" width="11" height="9" rx="1"/><path d="M8 3.5v9M5.2 8h.01M10.8 8h.01"/></svg>',
    tunnel:
      '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="6.5" y="3" width="3" height="10"/><path d="M1.5 9c1.5-3 3-3 5 0M9.5 9c2 1.2 3.5-1.2 5 0"/></svg>',
    slit: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 2v3.5M6 7.2v1.6M6 10.5V14M11 3v10M13.5 4.5v7"/></svg>',
    walk: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 12.5h12M3.5 12.5L5.5 5l2.5 5.5L10.5 5l2 7.5"/></svg>',
  };

  const CATALOG = [
    {
      id: 1,
      icon: ICONS.qrng,
      cat: "crypto",
      tag: "ANU Vakum · QRNG",
      title: "Kuantum Rastgelelik Motoru",
    },
    {
      id: 2,
      icon: ICONS.circuit,
      cat: "quantum",
      tag: "2-Kübit · Dolanıklık",
      title: "Kuantum Devre Simülatörü",
    },
    {
      id: 3,
      icon: ICONS.cosmos,
      cat: "astro",
      tag: "ΛCDM · Friedmann",
      title: "Evren Yaşı Hesaplayıcı",
    },
    {
      id: 4,
      icon: ICONS.key,
      cat: "crypto",
      tag: "QKD · Shor-Preskill",
      title: "Kuantum Şifreleme — BB84",
    },
    {
      id: 5,
      icon: ICONS.delta,
      cat: "wave",
      tag: "Faz Uzayı · Sıkıştırma",
      title: "Heisenberg Belirsizlik",
    },
    {
      id: 6,
      icon: ICONS.bh,
      cat: "astro",
      tag: "Kerr · Hawking · ISCO",
      title: "Kara Delik Fizik Simülatörü",
    },
    {
      id: 7,
      icon: ICONS.doppler,
      cat: "astro",
      tag: "JWST · Görelilikçi z",
      title: "Kozmik Doppler Kayması",
    },
    {
      id: 8,
      icon: ICONS.tele,
      cat: "quantum",
      tag: "Bell Ölçümü · Werner",
      title: "Kuantum Işınlanma",
    },
    {
      id: 9,
      icon: ICONS.bloch,
      cat: "quantum",
      tag: "Rabi · T₁/T₂ Dekolerans",
      title: "Bloch Küresi",
    },
    {
      id: 10,
      icon: ICONS.cat,
      cat: "wave",
      tag: "Zurek · Yoğunluk Matrisi",
      title: "Schrödinger'in Kedisi",
    },
    {
      id: 11,
      icon: ICONS.tunnel,
      cat: "wave",
      tag: "Ramsauer · STM · WKB",
      title: "Kuantum Tünelleme",
    },
    {
      id: 12,
      icon: ICONS.slit,
      cat: "wave",
      tag: "Fraunhofer · V²+D²≤1",
      title: "Çift Yarık Deneyi",
    },
    {
      id: 13,
      icon: ICONS.walk,
      cat: "quantum",
      tag: "Balistik · Grover",
      title: "Kuantum Yürüyüşü",
    },
  ];

  const CATS = [
    { id: "all", label: "Tümü" },
    { id: "quantum", label: "Kuantum" },
    { id: "crypto", label: "Kripto" },
    { id: "wave", label: "Dalga" },
    { id: "astro", label: "Astrofizik" },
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
        b.textContent = d >= 5 ? "5/5" : `${d}/5`;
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
      if (
        q &&
        !(
          c.title.toLowerCase().includes(q) ||
          c.tag.toLowerCase().includes(q) ||
          String(c.id) === q
        )
      ) {
        return false;
      }
      return true;
    });

    if (!items.length) {
      list.innerHTML = `<div class="qdock-empty">Eşleşen enstrüman bulunamadı.</div>`;
      return;
    }

    const focusedId = list.contains(document.activeElement)
      ? document.activeElement.closest("[data-mod]")?.dataset.mod
      : null;
    list.innerHTML = items
      .map((c) => {
        const done = getProgress(c.id);
        const isAct = c.id === activeId;
        return `<button type="button" class="qdock-item ${isAct ? "active" : ""}" data-mod="${c.id}" aria-current="${isAct ? "true" : "false"}" aria-controls="tb${c.id}">
          <span class="qdock-num">${String(c.id).padStart(2, "0")}</span>
          <span class="qdock-ic" aria-hidden="true">${c.icon}</span>
          <span class="qdock-info">
            <strong>${c.title}</strong>
            <small>${c.tag}</small>
          </span>
          <span class="qdock-prog ${done >= 5 ? "done" : ""}" id="qdock-prog-${c.id}">${done}/5</span>
        </button>`;
      })
      .join("");
    if (focusedId) {
      const item = Array.from(list.querySelectorAll("[data-mod]")).find(
        (btn) => btn.dataset.mod === focusedId,
      );
      if (item) item.focus({ preventScroll: true });
    }
  }

  function moduleFromHash(hash) {
    const m = /^(?:#mod-|#tb)([1-9]|1[0-3])(?:&|$)/i.exec(hash || "");
    return m ? Number(m[1]) : null;
  }

  async function selectModule(id, scrollIntoStage) {
    const n = Math.max(1, Math.min(13, Number(id) || 1));
    activeId = n;

    const cards = document.querySelectorAll("#qlab-stage > .tool-card");
    cards.forEach((card, idx) => {
      card.classList.toggle("cockpit-active", idx + 1 === n);
    });

    const tb = document.getElementById("tb" + n);
    if (tb && !tb.classList.contains("open") && typeof window.tog === "function") {
      await window.tog(n);
    } else if (window.QWorkbench && typeof window.QWorkbench.mount === "function") {
      window.QWorkbench.mount(n);
    }

    const meta = CATALOG.find((c) => c.id === n);
    const titleEl = document.getElementById("qlab-stage-title");
    const tagEl = document.getElementById("qlab-stage-tag");
    const numEl = document.getElementById("qlab-stage-num");
    if (numEl) numEl.textContent = `MOD-${String(n).padStart(2, "0")}`;
    if (titleEl && meta) titleEl.textContent = meta.title;
    if (tagEl && meta) tagEl.textContent = meta.tag;

    renderDockList();
    updateHudStats();

    try {
      const cktMatch = n === 2 ? (location.hash || "").match(/(&ckt=[A-Za-z0-9._-]+)/) : null;
      history.replaceState(null, "", "#mod-" + n + (cktMatch ? cktMatch[1] : ""));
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
        document
          .querySelectorAll("[data-sdk-tab]")
          .forEach((b) => b.classList.toggle("active", b === btn));
        if (cmdEl)
          cmdEl.textContent =
            sdkTab === "pip" ? "python -m pip install ." : "npm install ./package/quantro";
      });
    });
    if (copyBtn && cmdEl) {
      copyBtn.addEventListener("click", () => {
        const txt = cmdEl.textContent.trim();
        if (window.QLab && window.QLab.copy) window.QLab.copy(txt);
        else if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Kopyalandı";
        setTimeout(() => (copyBtn.textContent = orig), 1600);
      });
    }
  }

  function bootCockpit() {
    const tw = document.querySelector(".tools .tw");
    if (!tw || document.getElementById("qlab-cockpit")) return;

    const cards = Array.from(tw.querySelectorAll(":scope > .tool-card"));
    if (cards.length < 13) return;

    const cockpit = document.createElement("div");
    cockpit.id = "qlab-cockpit";
    cockpit.className = "qlab-cockpit";
    cockpit.innerHTML = `
      <aside id="qlab-sidebar" class="qlab-sidebar" aria-label="Kuantum Enstrüman Seçici">
        <div class="qdock-head">
          <div class="qdock-head-top">
            <span class="qdock-ey">ENSTRÜMAN KATALOĞU</span>
            <span class="qdock-count">13</span>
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
            <span class="qstage-num" id="qlab-stage-num">MOD-01</span>
            <div>
              <strong id="qlab-stage-title">Kuantum Rastgelelik Motoru</strong>
              <small id="qlab-stage-tag">ANU Vakum · QRNG</small>
            </div>
          </div>
          <div class="qstage-nav">
            <button type="button" class="qstage-btn" id="qlab-colab-btn" title="Bu modülü Google Colab / Jupyter (.ipynb) olarak indir">Colab .ipynb</button>
            <button type="button" class="qstage-btn" id="qlab-cb-btn" title="Renk körü dostu yüksek kontrast modunu aç/kapat" aria-pressed="false">Kontrast</button>
            <button type="button" class="qstage-btn" id="qlab-share-mod" title="Bu modülü linkle paylaş">Paylaş</button>
            <button type="button" class="qstage-btn" id="qlab-backup-btn" title="İlerlemeyi JSON olarak yedekle">Yedekle</button>
            <button type="button" class="qstage-btn" id="qlab-cert-btn" title="Araştırma özet sertifikası indir (SVG)">Sertifika</button>
            <button type="button" class="qstage-btn" id="qlab-prev-mod" aria-label="Önceki modül">← Önceki</button>
            <button type="button" class="qstage-btn" id="qlab-next-mod" aria-label="Sonraki modül">Sonraki →</button>
          </div>
        </div>
      </div>
    `;

    const stage = cockpit.querySelector("#qlab-stage");
    cards.forEach((c) => stage.appendChild(c));
    tw.appendChild(cockpit);

    cockpit.querySelector("#qlab-search").addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      renderDockList();
    });

    // PhET tarzı iframe gömülü mod (?embed=1)
    try {
      if (new URLSearchParams(location.search).get("embed") === "1") {
        document.body.classList.add("qlab-embed");
      }
      if (localStorage.getItem("qlab_cb_v1") === "1") {
        document.body.classList.add("qlab-cb");
        cockpit.querySelector("#qlab-cb-btn").setAttribute("aria-pressed", "true");
      }
    } catch (e) {}

    // Renk körü dostu yüksek kontrast anahtarı
    cockpit.querySelector("#qlab-cb-btn").addEventListener("click", (e) => {
      const on = document.body.classList.toggle("qlab-cb");
      e.currentTarget.setAttribute("aria-pressed", String(on));
      try {
        localStorage.setItem("qlab_cb_v1", on ? "1" : "0");
      } catch (err) {}
      if (window.QLab && window.QLab.toast) {
        window.QLab.toast(on ? "Renk körü dostu mod açık" : "Varsayılan palet etkin");
      }
    });

    // Google Colab / Jupyter (.ipynb) indirici
    cockpit.querySelector("#qlab-colab-btn").addEventListener("click", () => {
      const B = window.QuantroBackends;
      if (!B || !B.toColabNotebook) return;
      const meta = CATALOG.find((c) => c.id === activeId) || { title: `MOD-${activeId}`, tag: "" };
      let code = "import quantro\nprint('Quantro Lab modülü hazır')";
      try {
        const mod = window.QWB_MODULES && window.QWB_MODULES[activeId];
        if (mod && typeof mod.codeGen === "function") {
          const live = typeof mod.readLive === "function" ? mod.readLive() : {};
          code = mod.codeGen(live || {}) || code;
        }
      } catch (err) {}
      const qiskitCode =
        activeId === 2 && window.QuantumComposer && B.toQiskitSamplerV2
          ? B.toQiskitSamplerV2(
              window.QuantumComposer.getState().n,
              window.QuantumComposer.getState().ops,
            )
          : "";
      const nb = B.toColabNotebook({
        title: `Quantro MOD-${String(activeId).padStart(2, "0")}: ${meta.title}`,
        description: `${meta.tag} — Quantro Lab üzerinden dışa aktarılan etkileşimli Jupyter/Colab deney defteri.`,
        code,
        qiskitCode,
      });
      const blob = new Blob([JSON.stringify(nb, null, 2)], { type: "application/x-ipynb+json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `quantro-mod-${String(activeId).padStart(2, "0")}.ipynb`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (window.QLab && window.QLab.toast) {
        window.QLab.toast(`MOD-${String(activeId).padStart(2, "0")} Colab defteri indirildi`);
      }
    });

    cockpit.querySelector("#qlab-cats").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      activeCat = btn.dataset.cat;
      cockpit
        .querySelectorAll(".qdock-cat")
        .forEach((b) => b.classList.toggle("active", b === btn));
      renderDockList();
    });

    cockpit.querySelector("#qlab-dock-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mod]");
      if (!btn) return;
      selectModule(Number(btn.dataset.mod), window.innerWidth < 860);
    });

    cockpit.querySelector("#qlab-prev-mod").addEventListener("click", () => {
      selectModule(activeId <= 1 ? 13 : activeId - 1, false);
    });
    cockpit.querySelector("#qlab-next-mod").addEventListener("click", () => {
      selectModule(activeId >= 13 ? 1 : activeId + 1, false);
    });

    // Linkle Paylaş (modül + güncel URL)
    cockpit.querySelector("#qlab-share-mod").addEventListener("click", () => {
      const shareUrl = location.origin + location.pathname + "#mod-" + activeId;
      if (window.QLab && window.QLab.copy) {
        window.QLab.copy(shareUrl);
        window.QLab.toast("Modül linki kopyalandı (#mod-" + activeId + ")");
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl).catch(() => {});
      }
    });

    // İlerleme Yedekle (.json)
    cockpit.querySelector("#qlab-backup-btn").addEventListener("click", () => {
      const data = localStorage.getItem("qwb_state_v1") || "{}";
      const blob = new Blob([data], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "quantro-lab-ilerleme.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (window.QLab && window.QLab.toast) window.QLab.toast("İlerleme yedeği indirildi (.json)");
    });

    // Araştırma Sertifikası / Özet Kartı (.svg)
    cockpit.querySelector("#qlab-cert-btn").addEventListener("click", () => {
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
      const mins = Math.floor(totalSec / 60);
      const dateStr = new Date().toLocaleDateString("tr-TR");
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
  <rect width="960" height="540" fill="#090a0d"/>
  <rect x="28" y="28" width="904" height="484" rx="18" fill="#0f1015" stroke="#d1925c" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="72" y="96" fill="#d1925c" font-family="monospace" font-size="14" letter-spacing="3">QUANTRO ARGE · TÜRKİYE'NİN İLK HALKA AÇIK KUANTUM PAKETİ</text>
  <text x="72" y="168" fill="#f0ece4" font-family="Georgia,serif" font-size="44">Kuantum Laboratuvarı</text>
  <text x="72" y="216" fill="#f0ece4" font-family="Georgia,serif" font-size="44">Araştırma Oturum Kartı</text>
  <line x1="72" y1="256" x2="888" y2="256" stroke="#ffffff" stroke-opacity="0.12"/>
  <text x="72" y="316" fill="#a6a095" font-family="monospace" font-size="13">TAMAMLANAN GÖREV</text>
  <text x="72" y="362" fill="#f0ece4" font-family="monospace" font-size="38">${totalDone} / 65</text>
  <text x="360" y="316" fill="#a6a095" font-family="monospace" font-size="13">AKTİF LAB SÜRESİ</text>
  <text x="360" y="362" fill="#d1925c" font-family="monospace" font-size="38">${mins} dk</text>
  <text x="640" y="316" fill="#a6a095" font-family="monospace" font-size="13">TARİH</text>
  <text x="640" y="362" fill="#f0ece4" font-family="monospace" font-size="28">${dateStr}</text>
  <text x="72" y="468" fill="#a6a095" font-family="monospace" font-size="12">quantro-1.vercel.app/quantro-lab.html · MIT Açık Kaynak</text>
</svg>`;
      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "quantro-lab-sertifika.svg";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      if (window.QLab && window.QLab.toast)
        window.QLab.toast("Araştırma sertifikası indirildi (.svg)");
    });

    // Ctrl+K / Cmd+K klavye kısayolu: Enstrüman aramaya anında odaklan
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        const inp = document.getElementById("qlab-search");
        if (inp) {
          e.preventDefault();
          inp.focus();
          inp.select();
        }
      } else if (e.altKey && e.key === "ArrowRight") {
        selectModule(activeId >= 13 ? 1 : activeId + 1, false);
      } else if (e.altKey && e.key === "ArrowLeft") {
        selectModule(activeId <= 1 ? 13 : activeId - 1, false);
      }
    });

    initSdkBar();

    selectModule(moduleFromHash(location.hash) || 1, false);
    window.addEventListener("hashchange", () => {
      const id = moduleFromHash(location.hash);
      if (id !== null) selectModule(id, false);
    });

    setInterval(updateHudStats, 4000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootCockpit);
  } else {
    bootCockpit();
  }

  window.QuantroCockpit = { selectModule, updateHudStats };
})();
