/* ═══════════════════════════════════════════════════════════════════
   QUANTRO LAB — DENEY ARŞİVİ, URL DURUM PAYLAŞIMI & LİDERLİK TABLOSU
   · XSS korumalı (tüm kullanıcı girdileri esc() ile temizlenir)
   · Canlı /api/lab-archive (Supabase + bellek) senkronizasyonu + offline localStorage
   · Yedek JSON import doğrulaması (prototip kirliliği ve bozuk veri engeli)
   · Her kayıt için tek tıkla "Yükle" ve "Paylaş" bağlantısı
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const LOCAL_ARCHIVE_KEY = "qtr_lab_archive_v1";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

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
      const parsed = JSON.parse(decodeURIComponent(escape(atob(str))));
      return parsed && typeof parsed === "object" ? parsed : null;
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
          seconds += Number(st[i].seconds) || 0;
          if (st[i].done && typeof st[i].done === "object") {
            missions += Object.values(st[i].done).filter(Boolean).length;
          }
        }
      }
    } catch (e) {}
    return { missions, minutes: Math.floor(seconds / 60) };
  }

  function seedExperiments() {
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

  function loadLocalArchive() {
    try {
      const list = JSON.parse(localStorage.getItem(LOCAL_ARCHIVE_KEY) || "[]");
      if (Array.isArray(list) && list.length) return list;
    } catch (e) {}
    return seedExperiments();
  }

  function saveLocalArchive(list) {
    try {
      localStorage.setItem(LOCAL_ARCHIVE_KEY, JSON.stringify(list.slice(0, 40)));
    } catch (e) {}
  }

  function validateBackupObject(parsed) {
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    const clean = {};
    for (let i = 1; i <= 13; i++) {
      const entry = parsed[String(i)];
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) continue;
      const done = {};
      if (entry.done && typeof entry.done === "object" && !Array.isArray(entry.done)) {
        for (const k of Object.keys(entry.done)) {
          if (/^m[1-5]$/.test(k)) done[k] = !!entry.done[k];
        }
      }
      const notebook = Array.isArray(entry.notebook)
        ? entry.notebook.slice(0, 100).filter((r) => r && typeof r === "object")
        : [];
      clean[String(i)] = {
        seconds: Math.max(0, Math.min(1000000, Math.floor(Number(entry.seconds) || 0))),
        done,
        notebook,
      };
    }
    return clean;
  }

  function applyExperimentPayload(payload) {
    if (!payload || !payload.modId) return;
    const modId = Math.max(1, Math.min(13, Math.floor(Number(payload.modId) || 1)));
    if (window.QuantroCockpit && window.QuantroCockpit.selectModule) {
      window.QuantroCockpit.selectModule(modId, false).then(() => {
        if (modId === 2 && payload.composer && window.QuantumComposer) {
          window.QuantumComposer.loadState(payload.composer);
        }
        if (window.QLab && window.QLab.toast) {
          window.QLab.toast("Deney yüklendi (MOD-" + String(modId).padStart(2, "0") + ")");
        }
      });
    }
  }

  function buildShareUrl(payloadOverride) {
    const payload = payloadOverride || captureCurrentPayload(getActiveModId());
    const modId = Math.max(1, Math.min(13, Math.floor(Number(payload.modId) || 1)));
    const enc = encodeState(payload);
    const base = location.origin + location.pathname;
    return `${base}?exp=${encodeURIComponent(enc)}#mod-${modId}`;
  }

  function openArchiveModal() {
    let modal = document.getElementById("qtr-archive-modal");
    let remoteItems = null;

    if (!modal) {
      modal = document.createElement("div");
      modal.id = "qtr-archive-modal";
      modal.className = "qarch-backdrop";
      modal.innerHTML = `
        <div class="qarch-dialog" role="dialog" aria-modal="true" aria-label="Deney Arşivi ve Liderlik">
          <div class="qarch-head">
            <div>
              <strong>Quantro Lab · Deney Arşivi &amp; Liderlik</strong>
              <small id="qarch-sync-lbl">Deneylerini yayınla, paylaş veya yedeğini geri yükle</small>
            </div>
            <button type="button" class="qtp-close" id="qarch-close" aria-label="Kapat">×</button>
          </div>
          <div class="qarch-body">
            <div class="qarch-publish">
              <input id="qarch-author" class="qwb-nb-note" type="text" maxlength="48" placeholder="Araştırmacı adın (örn. Dr. Ayşe / Faruk)">
              <input id="qarch-title" class="qwb-nb-note" type="text" maxlength="120" placeholder="Deney başlığı (örn. 4-Kübit GHZ Analizi)">
              <input id="qarch-hp" type="text" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;width:1px;height:1px" aria-hidden="true">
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

      const closeModal = () => modal.classList.remove("open");
      modal.querySelector("#qarch-close").addEventListener("click", closeModal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
      });

      modal.querySelector("#qarch-pub-btn").addEventListener("click", async () => {
        const author =
          (modal.querySelector("#qarch-author").value || "").trim().slice(0, 48) ||
          "Anonim Araştırmacı";
        const modId = getActiveModId();
        const title =
          (modal.querySelector("#qarch-title").value || "").trim().slice(0, 120) ||
          `MOD-${String(modId).padStart(2, "0")} Deneyi`;
        const website = modal.querySelector("#qarch-hp").value || "";
        const stats = getTotalStats();
        const payload = captureCurrentPayload(modId);

        const localEntry = {
          id: "exp-" + Date.now(),
          author,
          title,
          module_id: modId,
          missions_done: stats.missions,
          minutes_spent: stats.minutes,
          payload,
        };
        const list = loadLocalArchive();
        list.unshift(localEntry);
        saveLocalArchive(list);

        // Best-effort cloud sync (fails gracefully to localStorage offline)
        let syncedMsg = "Deney yerel arşive kaydedildi";
        try {
          const r = await fetch("/api/lab-archive", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              author,
              title,
              module_id: modId,
              missions_done: stats.missions,
              minutes_spent: stats.minutes,
              payload,
              website,
            }),
          });
          const j = await r.json().catch(() => null);
          if (r.ok && j && j.ok) {
            syncedMsg = j.persisted
              ? "Deney bulut arşivine kaydedildi"
              : "Deney arşive kaydedildi (yerel senkron)";
          }
        } catch (e) {}

        modal.querySelector("#qarch-title").value = "";
        renderArchiveList(modal._remoteItems || null);
        if (window.QLab && window.QLab.toast) window.QLab.toast(syncedMsg);
      });

      modal.querySelector("#qarch-restore-in").addEventListener("change", (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || "{}"));
            const clean = validateBackupObject(parsed);
            if (!clean || !Object.keys(clean).length) {
              if (window.QLab && window.QLab.toast)
                window.QLab.toast("Geçerli modül verisi bulunamadı");
              return;
            }
            localStorage.setItem("qwb_state_v1", JSON.stringify(clean));
            if (window.QuantroCockpit) window.QuantroCockpit.updateHudStats();
            if (window.QLab && window.QLab.toast)
              window.QLab.toast("İlerleme doğrulandı ve geri yüklendi");
            closeModal();
          } catch (err) {
            if (window.QLab && window.QLab.toast) window.QLab.toast("Geçersiz JSON yedeği");
          }
        };
        reader.readAsText(f);
        e.target.value = "";
      });
    }

    function renderArchiveList(extraRemote) {
      const wrap = modal.querySelector("#qarch-list");
      const local = loadLocalArchive();
      const merged = [];
      const seen = new Set();
      [...(Array.isArray(extraRemote) ? extraRemote : []), ...local].forEach((item) => {
        if (!item || typeof item !== "object") return;
        const key = `${item.author}|${item.title}|${item.module_id}`;
        if (seen.has(key)) return;
        seen.add(key);
        merged.push(item);
      });
      merged.sort((a, b) => (Number(b.missions_done) || 0) - (Number(a.missions_done) || 0));

      wrap.innerHTML = merged
        .map(
          (item, i) => `<div class="qarch-item">
            <div class="qarch-rank">#${i + 1}</div>
            <div class="qarch-meta">
              <strong>${esc(item.title)}</strong>
              <small>${esc(item.author)} · MOD-${String(Math.max(1, Math.min(13, Number(item.module_id) || 1))).padStart(2, "0")} · ${Math.max(0, Math.min(65, Number(item.missions_done) || 0))}/65 görev · ${Math.max(0, Number(item.minutes_spent) || 0)} dk</small>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="qwb-btn" data-share-idx="${i}" title="Paylaşım linkini kopyala">Link</button>
              <button type="button" class="qwb-btn" data-load-idx="${i}">Yükle</button>
            </div>
          </div>`,
        )
        .join("");

      wrap.querySelectorAll("[data-load-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = merged[Number(btn.dataset.loadIdx)];
          if (found && found.payload) {
            modal.classList.remove("open");
            applyExperimentPayload(found.payload);
          }
        });
      });

      wrap.querySelectorAll("[data-share-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = merged[Number(btn.dataset.shareIdx)];
          if (found && found.payload) {
            const url = buildShareUrl(found.payload);
            if (window.QLab && window.QLab.copy) {
              window.QLab.copy(url);
              window.QLab.toast("Deney paylaşım linki kopyalandı");
            }
          }
        });
      });
    }

    renderArchiveList(remoteItems);
    modal.classList.add("open");

    // Background fetch from /api/lab-archive
    fetch("/api/lab-archive")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && d.ok && Array.isArray(d.items)) {
          modal._remoteItems = d.items;
          const lbl = modal.querySelector("#qarch-sync-lbl");
          if (lbl) {
            lbl.textContent =
              d.source === "supabase"
                ? "Bulut arşivi canlı · deneylerini yayınla veya yükle"
                : "Yerel arşiv aktif · deneylerini kaydet, paylaş veya geri yükle";
          }
          renderArchiveList(d.items);
        }
      })
      .catch(() => {});
  }

  function bootArchive() {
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

  window.QuantroArchive = { open: openArchiveModal, buildShareUrl, esc, validateBackupObject };
})();
