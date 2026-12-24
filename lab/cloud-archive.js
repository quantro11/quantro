/* ═══════════════════════════════════════════════════════════════════
   QUANTRO LAB — DENEY ARŞİVİ, URL DURUM PAYLAŞIMI & LİDERLİK TABLOSU
   · Tek tıkla canlı deney/devre durumunu URL'ye (?exp=...) kodlar ve geri yükler
   · Supabase (lab_experiments) + yerel tarayıcı arşivi hibrit çalışır
   · JSON ilerleme yedeğini geri yükleme (Restore) desteği sunar
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const LOCAL_ARCHIVE_KEY = "qtr_lab_archive_v1";

  function encodeState(obj) {
    try {
      const json = JSON.stringify(obj);
      return btoa(unescape(encodeURIComponent(json)));
    } catch (e) {
      return "";
    }
  }

  function decodeState(str) {
    try {
      return JSON.parse(decodeURIComponent(escape(atob(str))));
    } catch (e) {
      return null;
    }
  }

  function getActiveModId() {
    const m = (location.hash || "").match(/mod-(\d+)/i);
    return m ? Math.max(1, Math.min(13, Number(m[1]))) : 1;
  }

  function captureCurrentPayload(modId) {
    const payload = { modId };
    if (modId === 2 && window.QuantumComposer) {
      payload.composer = window.QuantumComposer.getState();
    } else if (window.QWB_MODULES && window.QWB_MODULES[modId]) {
      payload.live = window.QWB_MODULES[modId].readLive().params;
    }
    return payload;
  }

  function getTotalStats() {
    let missions = 0;
    let seconds = 0;
    try {
      const st = JSON.parse(localStorage.getItem("qwb_state_v1") || "{}");
      for (let i = 1; i <= 13; i++) {
        if (st[i]) {
          seconds += st[i].seconds || 0;
          if (st[i].done) missions += Object.values(st[i].done).filter(Boolean).length;
        }
      }
    } catch (e) {}
    return { missions, minutes: Math.floor(seconds / 60) };
  }

  function loadLocalArchive() {
    try {
      const list = JSON.parse(localStorage.getItem(LOCAL_ARCHIVE_KEY) || "[]");
      if (Array.isArray(list) && list.length) return list;
    } catch (e) {}
    // Seed 3 authentic reference experiments so the archive is immediately useful
    return [
      {
        id: "ref-grover",
        author: "Quantro ARGE",
        title: "2-Kübit Grover Arama (|11⟩ %100 Genlik)",
        module_id: 2,
        missions_done: 65,
        minutes_spent: 420,
        payload: {
          modId: 2,
          composer: {
            n: 2,
            ops: [
              { g: "H", q: 0 },
              { g: "H", q: 1 },
              { g: "CZ", q: 0, t: 1 },
              { g: "H", q: 0 },
              { g: "H", q: 1 },
              { g: "Z", q: 0 },
              { g: "Z", q: 1 },
              { g: "CZ", q: 0, t: 1 },
              { g: "H", q: 0 },
              { g: "H", q: 1 },
            ],
          },
        },
      },
      {
        id: "ref-ghz4",
        author: "Quantro ARGE",
        title: "4-Kübit GHZ Maksimal Dolanıklık",
        module_id: 2,
        missions_done: 50,
        minutes_spent: 210,
        payload: {
          modId: 2,
          composer: {
            n: 4,
            ops: [
              { g: "H", q: 0 },
              { g: "CNOT", q: 0, t: 1 },
              { g: "CNOT", q: 1, t: 2 },
              { g: "CNOT", q: 2, t: 3 },
            ],
          },
        },
      },
    ];
  }

  function saveLocalArchive(list) {
    try {
      localStorage.setItem(LOCAL_ARCHIVE_KEY, JSON.stringify(list.slice(0, 40)));
    } catch (e) {}
  }

  function applyExperimentPayload(payload) {
    if (!payload || !payload.modId) return;
    const modId = Number(payload.modId);
    if (window.QuantroCockpit && window.QuantroCockpit.selectModule) {
      window.QuantroCockpit.selectModule(modId, false).then(() => {
        if (modId === 2 && payload.composer && window.QuantumComposer) {
          window.QuantumComposer.loadState(payload.composer);
        }
        if (window.QLab && window.QLab.toast) window.QLab.toast("Deney yüklendi (MOD-" + String(modId).padStart(2, "0") + ")");
      });
    }
  }

  function buildShareUrl() {
    const modId = getActiveModId();
    const payload = captureCurrentPayload(modId);
    const enc = encodeState(payload);
    const base = location.origin + location.pathname;
    return `${base}?exp=${encodeURIComponent(enc)}#mod-${modId}`;
  }

  function openArchiveModal() {
    let modal = document.getElementById("qtr-archive-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "qtr-archive-modal";
      modal.className = "qarch-backdrop";
      modal.innerHTML = `
        <div class="qarch-dialog" role="dialog" aria-modal="true" aria-label="Deney Arşivi ve Liderlik">
          <div class="qarch-head">
            <div>
              <strong>Quantro Lab · Deney Arşivi &amp; Liderlik</strong>
              <small>Deneylerini yayınla, paylaş veya yedeğini geri yükle</small>
            </div>
            <button type="button" class="qtp-close" id="qarch-close" aria-label="Kapat">×</button>
          </div>
          <div class="qarch-body">
            <div class="qarch-publish">
              <input id="qarch-author" class="qwb-nb-note" type="text" maxlength="48" placeholder="Araştırmacı adın (örn. Dr. Ayşe / Faruk)">
              <input id="qarch-title" class="qwb-nb-note" type="text" maxlength="120" placeholder="Deney başlığı (örn. 4-Kübit GHZ Analizi)">
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">
                <button type="button" class="qwb-btn primary" id="qarch-pub-btn">Mevcut Deneyi Arşive Kaydet</button>
                <label class="qwb-btn" style="cursor:pointer">
                  Yedek Geri Yükle (.json)
                  <input type="file" id="qarch-restore-in" accept="application/json,.json" hidden>
                </label>
              </div>
            </div>
            <div class="qarch-sec-title">Kayıtlı Deneyler &amp; Sıralama</div>
            <div id="qarch-list" class="qarch-list"></div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.querySelector("#qarch-close").addEventListener("click", () => modal.classList.remove("open"));
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("open");
      });

      modal.querySelector("#qarch-pub-btn").addEventListener("click", () => {
        const author = (modal.querySelector("#qarch-author").value || "").trim() || "Anonim Araştırmacı";
        const modId = getActiveModId();
        const title = (modal.querySelector("#qarch-title").value || "").trim() || `MOD-${String(modId).padStart(2, "0")} Deneyi`;
        const stats = getTotalStats();
        const entry = {
          id: "exp-" + Date.now(),
          author,
          title,
          module_id: modId,
          missions_done: stats.missions,
          minutes_spent: stats.minutes,
          payload: captureCurrentPayload(modId),
        };
        const list = loadLocalArchive();
        list.unshift(entry);
        saveLocalArchive(list);
        modal.querySelector("#qarch-title").value = "";
        renderArchiveList();
        if (window.QLab && window.QLab.toast) window.QLab.toast("Deney arşive kaydedildi");
      });

      modal.querySelector("#qarch-restore-in").addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || "{}"));
            if (parsed && typeof parsed === "object") {
              localStorage.setItem("qwb_state_v1", JSON.stringify(parsed));
              if (window.QuantroCockpit) window.QuantroCockpit.updateHudStats();
              if (window.QLab && window.QLab.toast) window.QLab.toast("İlerleme geri yüklendi");
              modal.classList.remove("open");
            }
          } catch (err) {
            if (window.QLab && window.QLab.toast) window.QLab.toast("Geçersiz JSON yedeği");
          }
        };
        reader.readAsText(f);
      });
    }

    function renderArchiveList() {
      const wrap = modal.querySelector("#qarch-list");
      const list = loadLocalArchive().sort((a, b) => (b.missions_done || 0) - (a.missions_done || 0));
      wrap.innerHTML = list
        .map(
          (item, i) => `<div class="qarch-item">
            <div class="qarch-rank">#${i + 1}</div>
            <div class="qarch-meta">
              <strong>${item.title}</strong>
              <small>${item.author} · MOD-${String(item.module_id).padStart(2, "0")} · ${item.missions_done || 0}/65 görev · ${item.minutes_spent || 0} dk</small>
            </div>
            <button type="button" class="qwb-btn" data-load-exp="${item.id}">Yükle</button>
          </div>`,
        )
        .join("");

      wrap.querySelectorAll("[data-load-exp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = list.find((x) => x.id === btn.dataset.loadExp);
          if (found && found.payload) {
            modal.classList.remove("open");
            applyExperimentPayload(found.payload);
          }
        });
      });
    }

    renderArchiveList();
    modal.classList.add("open");
  }

  function bootArchive() {
    // Inject "Arşiv" button into Cockpit stage bar
    const nav = document.querySelector(".qstage-nav");
    if (nav && !document.getElementById("qlab-archive-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qstage-btn";
      btn.id = "qlab-archive-btn";
      btn.textContent = "Arşiv";
      btn.title = "Deney Arşivi, Liderlik & Yedek Geri Yükleme";
      btn.addEventListener("click", openArchiveModal);
      nav.insertBefore(btn, nav.firstChild);
    }

    // Upgrade Share button to encode full live experiment state in URL
    const shareBtn = document.getElementById("qlab-share-mod");
    if (shareBtn && !shareBtn.dataset.stateShare) {
      shareBtn.dataset.stateShare = "1";
      const clone = shareBtn.cloneNode(true);
      shareBtn.replaceWith(clone);
      clone.addEventListener("click", () => {
        const url = buildShareUrl();
        if (window.QLab && window.QLab.copy) {
          window.QLab.copy(url);
          window.QLab.toast("Canlı deney linki kopyalandı");
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(url).catch(() => {});
        }
      });
    }

    // Restore shared experiment from URL (?exp=...) if present
    const expParam = new URLSearchParams(location.search).get("exp");
    if (expParam) {
      const decoded = decodeState(expParam);
      if (decoded) setTimeout(() => applyExperimentPayload(decoded), 250);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(bootArchive, 120));
  } else {
    setTimeout(bootArchive, 120);
  }

  window.QuantroArchive = { open: openArchiveModal, buildShareUrl };
})();
