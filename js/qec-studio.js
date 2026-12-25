/* ═══════════════════════════════════════════════════════════════════
   QUANTRO FRONTIER STUDIO — QEC, ZNE, 1D MPS & TRANSPILER CONTROLLER
   qec.html için sıfır mock veri, gerçek matematiksel simülasyon UI.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const DEMO_OPS = [
    { g: "H", q: 0 },
    { g: "H", q: 0 }, // gereksiz HH çifti
    { g: "H", q: 0 },
    { g: "CNOT", q: 0, t: 1 },
    { g: "X", q: 2 },
    { g: "X", q: 2 }, // gereksiz XX çifti
    { g: "SWAP", q: 1, t: 2 }, // -> 3x CX
    { g: "CNOT", q: 0, t: 1 },
    { g: "CNOT", q: 0, t: 1 }, // gereksiz CX-CX çifti
  ];
  let lastTranspiled = null;
  let activeVendor = "braket";

  function F() {
    return window.QuantroFrontier;
  }
  function B() {
    return window.QuantroBackends;
  }

  function renderQec(errKey) {
    if (!F() || !B()) return;
    let eq = null;
    let et = "X";
    if (errKey === "X0") eq = 0;
    else if (errKey === "X1") eq = 1;
    else if (errKey === "X2") eq = 2;
    else if (errKey === "Z1") {
      eq = 1;
      et = "Z";
    }
    const res = F().runQecBitFlip(eq, et, Math.PI / 3);
    document.getElementById("qfr-syn").textContent = res.syndrome;
    document.getElementById("qfr-fixed-q").textContent =
      res.correctedQubit === null ? "Yok" : `q${res.correctedQubit}`;
    document.getElementById("qfr-fid-before").textContent =
      `${(res.fidelityBefore * 100).toFixed(1)}%`;
    document.getElementById("qfr-fid-after").textContent =
      `${(res.fidelityAfter * 100).toFixed(1)}%`;
    document.getElementById("qfr-qec-note").textContent = res.note;
  }

  function renderZne() {
    if (!F()) return;
    const inp = document.getElementById("qfr-zne-p");
    const p = Number(inp ? inp.value : 3) / 100;
    document.getElementById("qfr-zne-p-lbl").textContent = `${(p * 100).toFixed(1)}%`;
    const res = F().computeZneRichardson(p);
    document.getElementById("qfr-zne-raw").textContent = `${(res.rawFidelity * 100).toFixed(1)}%`;
    document.getElementById("qfr-zne-est").textContent = `${(res.zneFidelity * 100).toFixed(1)}%`;

    const cv = document.getElementById("qfr-zne-cv");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = cv.clientWidth || 480;
    const h = 210;
    cv.width = w * dpr;
    cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#08090d";
    ctx.fillRect(0, 0, w, h);

    const pad = { l: 44, r: 22, t: 22, b: 32 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const toX = (lam) => pad.l + (lam / 5.5) * pw;
    const toY = (f) => pad.t + ph - f * ph;

    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    ctx.font = "10px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#a6a095";
    for (let i = 0; i <= 4; i++) {
      const f = i * 0.25;
      const y = toY(f);
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(w - pad.r, y);
      ctx.stroke();
      ctx.textAlign = "right";
      ctx.fillText(Math.round(f * 100) + "%", pad.l - 6, y + 3);
    }

    // Ekstrapolasyon çizgisi (λ=0 -> λ=3)
    ctx.strokeStyle = "#d1925c";
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(res.zneFidelity));
    ctx.lineTo(toX(res.points[1].lambda), toY(res.points[1].fidelity));
    ctx.stroke();
    ctx.setLineDash([]);

    // Ölçülen noktalar
    ctx.strokeStyle = "#6ba3be";
    ctx.lineWidth = 2;
    ctx.beginPath();
    res.points.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(toX(pt.lambda), toY(pt.fidelity));
      else ctx.lineTo(toX(pt.lambda), toY(pt.fidelity));
    });
    ctx.stroke();

    res.points.forEach((pt) => {
      ctx.fillStyle = "#6ba3be";
      ctx.beginPath();
      ctx.arc(toX(pt.lambda), toY(pt.fidelity), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ece7dd";
      ctx.textAlign = "center";
      ctx.fillText(`λ=${pt.lambda}`, toX(pt.lambda), h - 10);
    });

    // ZNE λ=0 noktası
    ctx.fillStyle = "#d1925c";
    ctx.beginPath();
    ctx.arc(toX(0), toY(res.zneFidelity), 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.textAlign = "center";
    ctx.fillText("λ=0", toX(0), h - 10);
  }

  function renderMps() {
    if (!F()) return;
    const n = Number(document.getElementById("qfr-mps-n").value || 32);
    document.getElementById("qfr-mps-n-lbl").textContent = `${n} Kübit`;
    const t0 = performance.now();
    const MPS = F().MPSState;
    const mps = new MPS(n, 8);
    mps.h(0);
    for (let i = 0; i < n - 1; i++) mps.cxAdjacent(i);
    const dt = performance.now() - t0;
    const p0 = mps.amplitudeOf("0".repeat(n)).prob;
    const p1 = mps.amplitudeOf("1".repeat(n)).prob;
    document.getElementById("qfr-mps-chi").textContent = String(mps.maxBondDimension());
    document.getElementById("qfr-mps-mem").textContent =
      `${mps.memoryBytes()} B · ${dt.toFixed(2)} ms`;
    document.getElementById("qfr-mps-p0").textContent = `${(p0 * 100).toFixed(2)}%`;
    document.getElementById("qfr-mps-p1").textContent = `${(p1 * 100).toFixed(2)}%`;
    document.getElementById("qfr-mps-note").textContent =
      `GHZ-${n} kesin olarak simüle edildi. Yoğun durum vektörü 2^${n} × 16 B isterken MPS yalnızca ${mps.memoryBytes()} bayt kullandı.`;
  }

  function renderVendorCode() {
    if (!lastTranspiled || !F() || !B()) return;
    const pre = document.getElementById("qfr-vend-pre");
    if (!pre) return;
    if (activeVendor === "ionq") pre.textContent = F().toIonQ(3, lastTranspiled.output);
    else if (activeVendor === "qiskit")
      pre.textContent = B().toQiskitSamplerV2(3, lastTranspiled.output);
    else pre.textContent = F().toAwsBraket(3, lastTranspiled.output);
  }

  function renderTranspiler() {
    if (!F()) return;
    lastTranspiled = F().transpileCircuit(3, DEMO_OPS, { decompose: true });
    document.getElementById("qfr-tr-gates").textContent =
      `${lastTranspiled.origGates} → ${lastTranspiled.optGates}`;
    document.getElementById("qfr-tr-depth").textContent =
      `${lastTranspiled.origDepth} → ${lastTranspiled.optDepth}`;
    document.getElementById("qfr-tr-cx").textContent =
      `${lastTranspiled.origCx} → ${lastTranspiled.optCx}`;
    document.getElementById("qfr-tr-rem").textContent = `${lastTranspiled.removedGates} kapı`;

    const n1q = lastTranspiled.optGates - lastTranspiled.optCx;
    const tbody = document.getElementById("qfr-hw-body");
    if (tbody) {
      tbody.innerHTML = F()
        .HARDWARE_PROFILES.map((pr) => {
          const fid = F().estimateHardwareFidelity(pr, n1q, lastTranspiled.optCx, 3);
          return `<tr>
            <td>${pr.name}</td>
            <td>${pr.topology}</td>
            <td>${(pr.p2q * 100).toFixed(2)}%</td>
            <td>${(pr.pReadout * 100).toFixed(2)}%</td>
            <td style="color:#d1925c">${(fid * 100).toFixed(2)}%</td>
          </tr>`;
        })
        .join("");
    }
    renderVendorCode();
  }

  function init() {
    document.querySelectorAll("[data-qec-err]").forEach((b) => {
      b.addEventListener("click", () => renderQec(b.dataset.qecErr));
    });
    const zneInp = document.getElementById("qfr-zne-p");
    if (zneInp) zneInp.addEventListener("input", renderZne);
    const mpsBtn = document.getElementById("qfr-mps-run");
    if (mpsBtn) mpsBtn.addEventListener("click", renderMps);
    const mpsInp = document.getElementById("qfr-mps-n");
    if (mpsInp) mpsInp.addEventListener("input", renderMps);
    const trBtn = document.getElementById("qfr-tr-demo");
    if (trBtn) trBtn.addEventListener("click", renderTranspiler);
    document.querySelectorAll("[data-vend]").forEach((b) => {
      b.addEventListener("click", () => {
        activeVendor = b.dataset.vend;
        renderVendorCode();
      });
    });

    renderQec("none");
    renderZne();
    renderMps();
    renderTranspiler();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
