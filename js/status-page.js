/* ═══════════════════════════════════════════════════════════════════
   QUANTRO — CANLI SİSTEM DURUMU MOTORU (status.html)
   Sıfır sahte yüzde/çubuk; doğrudan gerçek uç noktaları ölçer.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const PROBES = [
    {
      name: "Çekirdek API Sağlığı",
      path: "/api/health",
      check: (status, body) => {
        if (status !== 200) return { state: "err", label: `HTTP ${status}` };
        const sup = body && body.services && body.services.supabase === "ok";
        const anu = body && body.services && body.services.anu === "ok";
        if (sup && anu) return { state: "ok", label: "Çalışıyor" };
        if (sup) return { state: "warn", label: "ANU Kısıtlı" };
        return { state: "warn", label: "Yedek Mod" };
      },
    },
    {
      name: "Lab Bulut Arşivi (lab_experiments)",
      path: "/api/lab-archive",
      check: (status, body) => {
        if (status !== 200) return { state: "err", label: `HTTP ${status}` };
        if (body && body.source === "supabase") return { state: "ok", label: "Supabase" };
        return { state: "warn", label: "Bellek Yedeği" };
      },
    },
    {
      name: "Classroom API (classrooms)",
      path: "/api/classroom?code=QTR-PING",
      check: (status, body) => {
        if (status === 200 || (status === 404 && body && body.error === "not-found")) {
          return { state: "ok", label: "Çalışıyor" };
        }
        return { state: "err", label: `HTTP ${status}` };
      },
    },
    {
      name: "İstatistik & Topluluk",
      path: "/api/stats",
      check: (status) =>
        status === 200
          ? { state: "ok", label: "Çalışıyor" }
          : { state: "warn", label: `HTTP ${status}` },
    },
    {
      name: "ANU Vakum QRNG Proxy",
      path: "/api/anu",
      check: (status) =>
        status === 200
          ? { state: "ok", label: "Canlı" }
          : { state: "warn", label: `Kısıtlı (${status})` },
    },
  ];

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  async function probeOne(p) {
    const t0 = performance.now();
    try {
      const r = await fetch(p.path, { cache: "no-store" });
      const ms = Math.round(performance.now() - t0);
      const body = await r.json().catch(() => null);
      const res = p.check(r.status, body);
      return { name: p.name, path: p.path, ms, http: r.status, ...res };
    } catch (e) {
      const ms = Math.round(performance.now() - t0);
      return { name: p.name, path: p.path, ms, http: 0, state: "err", label: "Erişilemedi" };
    }
  }

  async function runProbes() {
    const wrap = document.getElementById("qst-services");
    const dot = document.getElementById("qst-overall-dot");
    const text = document.getElementById("qst-overall-text");
    const ts = document.getElementById("qst-checked-at");
    if (!wrap) return;

    const results = await Promise.all(PROBES.map(probeOne));
    wrap.innerHTML = results
      .map(
        (r) => `<div class="qst-row">
          <span><strong>${esc(r.name)}</strong></span>
          <span class="qst-meta">${esc(r.path)}</span>
          <span class="qst-meta">${r.ms} ms · HTTP ${r.http || "—"}</span>
          <span class="qst-badge ${r.state}">${esc(r.label)}</span>
        </div>`,
      )
      .join("");

    const hasErr = results.some((r) => r.state === "err");
    const hasWarn = results.some((r) => r.state === "warn");
    dot.className = "qst-dot " + (hasErr ? "err" : hasWarn ? "warn" : "ok");
    text.textContent = hasErr
      ? "Bazı servislerde kesinti saptandı"
      : hasWarn
        ? "Çekirdek sistemler aktif (bazı kaynaklar yedek modda)"
        : "Tüm çekirdek servisler operasyonel";
    ts.textContent = `Son kontrol: ${new Date().toLocaleString("tr-TR")}`;
  }

  async function loadClaims() {
    const el = document.getElementById("qst-claims");
    if (!el) return;
    try {
      const r = await fetch("data/claims-evidence.json", { cache: "no-store" });
      if (!r.ok) {
        el.textContent = "Kanıt dosyası okunamadı.";
        return;
      }
      const d = await r.json();
      const claims = Array.isArray(d.iddaialar) ? d.iddaialar : [];
      const dt = typeof d.uretim === "string" ? d.uretim : "—";
      const time = Date.parse(dt);
      const now = Date.now();
      const fresh = Number.isFinite(time) && time <= now && now - time <= 48 * 60 * 60 * 1000;
      if (!claims.length) {
        el.textContent = "Kanıt içeriği eksik veya geçersiz; doğrulanmış sayılmaz.";
        return;
      }
      el.innerHTML =
        `<div style="margin-bottom:8px">Son doğrulama: <strong>${esc(dt)}</strong> · Kayıt: ${claims.length}${fresh ? "" : " · Kanıt eski veya tarih geçersiz"}</div>` +
        claims
          .slice(0, 10)
          .map((c) => {
            const recorded = c.ozet && c.ozet.durum;
            const st =
              recorded === "DOGRULANMADI"
                ? "doğrulanmadı"
                : recorded === "dogrulandi" && fresh
                  ? "doğrulandı"
                  : "bilinmiyor";
            const cls = st === "doğrulandı" ? "ok" : st === "doğrulanmadı" ? "err" : "warn";
            return `<div class="qst-row">
              <span>${esc(c.id || c.ad || "iddia")}</span>
              <span class="qst-meta">${esc(c.baslik || "")}</span>
              <span class="qst-meta">—</span>
              <span class="qst-badge ${cls}">${esc(st)}</span>
            </div>`;
          })
          .join("");
    } catch (e) {
      el.textContent = "Kanıt kaydı yüklenemedi (çevrimdışı veya yerel önizleme).";
    }
  }

  function init() {
    const btn = document.getElementById("qst-refresh-btn");
    if (btn) btn.addEventListener("click", runProbes);
    runProbes();
    loadClaims();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
