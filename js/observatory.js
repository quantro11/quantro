/* ═══════════════════════════════════════════════════════════════════
   QUANTRO — CANLI RASATHANE PANELİ & İLK KUANTUM ÖLÇÜMÜ
   · Gerçek /api/anu vakum verisi (erişilemezse dürüst Web Crypto CSPRNG yedeği)
   · Canlı Shannon entropisi + 16-kutulu dağılım osiloskobu
   · Gerçek /api/grid?op=stats ağ nabzı
   · Gerçek data/claims-evidence.json makine-doğrulamalı kanıt şeridi
   · 30 Saniyede İlk Kuantum Ölçümü (gerçek quantro.js Bell |Φ⁺⟩ durumu)
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const root = document.getElementById("qtr-observatory");
  if (!root) return;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shannonEntropy(bytes) {
    if (!bytes || !bytes.length) return 0;
    const freq = new Uint32Array(256);
    for (let i = 0; i < bytes.length; i++) freq[bytes[i] & 255]++;
    let h = 0;
    for (let i = 0; i < 256; i++) {
      if (!freq[i]) continue;
      const p = freq[i] / bytes.length;
      h -= p * Math.log2(p);
    }
    return h;
  }

  function drawOscilloscope(canvas, bytes) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.clientWidth || 560;
    const h = 196;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = "#08090d";
    ctx.fillRect(0, 0, w, h);

    // Subtle grid
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      const y = (h * i) / 4;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Top half: 16-bin distribution histogram
    const bins = new Uint32Array(16);
    for (let i = 0; i < bytes.length; i++) bins[(bytes[i] & 255) >> 4]++;
    const maxB = Math.max(...bins, 1);
    const bw = (w - 32) / 16;
    for (let i = 0; i < 16; i++) {
      const bh = (bins[i] / maxB) * 62;
      ctx.fillStyle = "rgba(107, 163, 190, 0.28)";
      ctx.fillRect(16 + i * bw + 2, 78 - bh, Math.max(2, bw - 4), bh);
      ctx.fillStyle = "#6ba3be";
      ctx.fillRect(16 + i * bw + 2, 78 - bh, Math.max(2, bw - 4), 2);
    }

    // Bottom half: raw byte waveform oscilloscope
    ctx.strokeStyle = "#d1925c";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i < bytes.length; i++) {
      const x = 16 + (i / Math.max(1, bytes.length - 1)) * (w - 32);
      const y = h - 18 - ((bytes[i] & 255) / 255) * 78;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Labels
    ctx.fillStyle = "rgba(166,160,149,0.85)";
    ctx.font = "10px 'JetBrains Mono', monospace";
    ctx.fillText("16-KOVA BAYT DAĞILIMI (0–255)", 16, 15);
    ctx.fillText("HAM VAKUM DALGA FORMU", 16, 98);
  }

  async function sampleBytes(n) {
    try {
      const t0 = performance.now();
      const r = await fetch(`/api/anu?length=${n}&type=uint8`);
      const ms = Math.round(performance.now() - t0);
      if (r.ok) {
        const j = await r.json();
        if (j && j.success && Array.isArray(j.data) && j.data.length >= 8) {
          return {
            bytes: j.data.slice(0, n),
            source: j.source ? `ANU · ${j.source}` : "ANU Vakum",
            live: true,
            ms,
          };
        }
      }
    } catch (e) {}

    const arr = new Uint8Array(n);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < n; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return {
      bytes: Array.from(arr),
      source: "Yerel Web Crypto (Yedek)",
      live: false,
      ms: 0,
    };
  }

  const oscCanvas = root.querySelector("#qobs-canvas");
  const srcTag = root.querySelector("#qobs-src-tag");
  const entEl = root.querySelector("#qobs-ent");
  const hexEl = root.querySelector("#qobs-hex");
  const gridEl = root.querySelector("#qobs-grid-shots");
  const bellKet = root.querySelector("#qobs-bell-ket");
  const bellMeta = root.querySelector("#qobs-bell-meta");
  const bellHist = root.querySelector("#qobs-bell-hist");
  const bellHistory = [];
  let lastBytes = [];

  async function refreshEntropy() {
    const res = await sampleBytes(64);
    lastBytes = res.bytes;
    drawOscilloscope(oscCanvas, res.bytes);
    if (srcTag) {
      srcTag.textContent = res.source;
      srcTag.classList.toggle("live", res.live);
    }
    if (entEl) {
      entEl.textContent = shannonEntropy(res.bytes).toFixed(3) + " bit/B";
    }
    if (hexEl) {
      hexEl.textContent =
        "0x" +
        res.bytes
          .slice(0, 5)
          .map((b) => (b & 255).toString(16).padStart(2, "0"))
          .join("")
          .toUpperCase();
    }
  }

  async function refreshGridStats() {
    if (!gridEl) return;
    try {
      const r = await fetch("/api/grid?op=stats");
      if (!r.ok) return;
      const d = await r.json();
      const shots = Number(d.totalShots || d.shots || 0);
      if (shots > 0) {
        gridEl.textContent = shots.toLocaleString("tr-TR");
      } else {
        gridEl.textContent = "Ağ Hazır";
      }
    } catch (e) {
      gridEl.textContent = "Yerel Mod";
    }
  }

  async function runFirstBell() {
    const res = await sampleBytes(8);
    let bit = res.bytes[0] & 1;
    let sourceLabel = res.live ? "ANU Vakum" : "Web Crypto";

    if (window.Quantro && window.Quantro.QuantumCircuit) {
      const qc = new window.Quantro.QuantumCircuit(2);
      window.Quantro.bellState(qc);
      const u = ((res.bytes[0] * 256 + res.bytes[1]) % 65536) / 65536;
      const outcome = qc.measureAll(() => u);
      bit = outcome === 3 ? 1 : 0;
    }

    const ket = bit ? "|11⟩" : "|00⟩";
    bellHistory.unshift(bit);
    if (bellHistory.length > 10) bellHistory.pop();

    const ones = bellHistory.filter((x) => x === 1).length;
    if (bellKet) bellKet.textContent = ket;
    if (bellMeta) {
      bellMeta.innerHTML = `Kaynak: ${esc(sourceLabel)}<br>${bellHistory.length} ölçüm · %${Math.round((ones / bellHistory.length) * 100)} |11⟩`;
    }
    if (bellHist) {
      bellHist.innerHTML = bellHistory
        .map((b) => `<span class="qobs-chip ${b ? "one" : ""}">${b ? "|11⟩" : "|00⟩"}</span>`)
        .join("");
    }
  }

  async function loadProofStrip() {
    const strip = root.querySelector("#qobs-proofs");
    if (!strip) return;
    try {
      const r = await fetch("data/claims-evidence.json");
      if (!r.ok) return;
      const j = await r.json();
      const cards = [];

      const findEv = (id, key) => {
        const claim = (j.iddaialar || []).find((c) => c.id === id);
        if (!claim) return null;
        return (claim.kanitlar || []).find((k) => k.makineDogrulama === key) || null;
      };

      const gh = findEv("ilk-01", "github-repo");
      const tools = findEv("ilk-01", "tools-astro");
      const i18n = findEv("ilk-03", "i18n-8");
      const t = Date.parse(j.uretim);
      const fresh = Number.isFinite(t) && t <= Date.now() && Date.now() - t <= 48 * 60 * 60 * 1000;

      const add = (tag, title, ev, fallbackUrl, fallbackVal) => {
        const ok = fresh && ev && ev.durum === "dogrulandi";
        cards.push({
          tag,
          title,
          url: (ev && ev.url) || fallbackUrl,
          val:
            !fresh && ev
              ? "Kanıt tarihi eski veya geçersiz"
              : (ev && ev.sonuc && ev.sonuc.deger) || fallbackVal,
          status: ok ? "ok" : "warn",
        });
      };

      add(
        "SDK KAYNAĞI",
        "Python / JavaScript",
        null,
        "docs.html",
        "Registry sahipliği ayrıca doğrulanmalı",
      );
      add(
        "AÇIK KAYNAK",
        "GitHub Deposu",
        gh,
        "https://github.com/quantro11/quantro",
        "github.com/quantro11/quantro",
      );
      add(
        "ENVANTER",
        "13 Modül · 3 Astrofizik",
        tools,
        "quantro-lab.html",
        "verify-claims ile denetlenir",
      );
      add(
        "ULUSLARARASI",
        "8 Dil Sözlük Kapsamı",
        i18n,
        "docs.html",
        "Sayfa bazlı çeviri ayrıca doğrulanmalı",
      );

      strip.innerHTML = cards
        .map(
          (
            c,
          ) => `<a class="qobs-proof" href="${esc(c.url)}" ${c.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
            <div class="qobs-proof-top">
              <span>${esc(c.tag)}</span>
              <i class="qobs-status-dot ${c.status}" aria-hidden="true"></i>
            </div>
            <strong>${esc(c.title)}</strong>
            <small>${esc(c.val)}</small>
          </a>`,
        )
        .join("");
    } catch (e) {}
  }

  const refBtn = root.querySelector("#qobs-refresh-btn");
  if (refBtn) refBtn.addEventListener("click", refreshEntropy);

  const bellBtn = root.querySelector("#qobs-bell-btn");
  if (bellBtn) bellBtn.addEventListener("click", runFirstBell);

  const copyPy = root.querySelector("#qobs-bell-py");
  if (copyPy) {
    copyPy.addEventListener("click", () => {
      const code = `import quantro as qtr\nqc = qtr.QuantumCircuit(2)\nqc.h(0).cx(0, 1)  # Bell |Phi+>\nprint(qc.get_probabilities())`;
      if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
      const orig = copyPy.textContent;
      copyPy.textContent = "Kopyalandı";
      setTimeout(() => (copyPy.textContent = orig), 1500);
    });
  }

  window.addEventListener(
    "resize",
    () => {
      if (lastBytes.length) drawOscilloscope(oscCanvas, lastBytes);
    },
    { passive: true },
  );

  refreshEntropy();
  refreshGridStats();
  loadProofStrip();
})();
