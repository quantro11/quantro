/* ═══════════════════════════════════════════════════════════════════
   QUANTRO — CANLI DURUM VEKTÖRÜ BENCHMARK & TEKNİK ÖN-BASKI MOTORU
   arastirma.html içinde gerçek Quantro.QuantumCircuit motorunu kullanıcının
   kendi tarayıcısında 2..6 kübit arasında koşturur; gerçek ms süresi,
   bellek tahmini ve teorik vs örneklem TVD (Total Variation Distance)
   sapmasını hesaplar, çizer ve CSV olarak dışa aktarır.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const root = document.getElementById("qtr-research-bench");
  if (!root) return;

  const canvas = root.querySelector("#qres-bench-cv");
  const tbody = root.querySelector("#qres-bench-body");
  const status = root.querySelector("#qres-bench-status");
  const runBtn = root.querySelector("#qres-run-btn");
  const csvBtn = root.querySelector("#qres-csv-btn");
  let lastRows = [];

  function tvd(pExact, counts, shots) {
    let sum = 0;
    for (let i = 0; i < pExact.length; i++) {
      const pObs = (counts[i] || 0) / shots;
      sum += Math.abs(pExact[i] - pObs);
    }
    return sum / 2;
  }

  function runBenchmarkSuite() {
    if (!window.Quantro || !window.Quantro.QuantumCircuit) return [];
    const shots = 1024;
    const rows = [];

    const cases = [
      { label: "Bell |Φ⁺⟩ (2q)", n: 2, backend: "sv", build: (qc) => window.Quantro.bellState(qc) },
      {
        label: "Grover |11⟩ (2q)",
        n: 2,
        backend: "sv",
        build: (qc) => qc.h(0).h(1).cz(0, 1).h(0).h(1).z(0).z(1).cz(0, 1).h(0).h(1),
      },
      {
        label: "GHZ-4 (4q SV)",
        n: 4,
        backend: "sv",
        build: (qc) => window.Quantro.ghzState(qc, [0, 1, 2, 3]),
      },
      {
        label: "GHZ-6 (6q SV)",
        n: 6,
        backend: "sv",
        build: (qc) => window.Quantro.ghzState(qc, [0, 1, 2, 3, 4, 5]),
      },
      {
        label: "GHZ-10 (10q FastSV)",
        n: 10,
        backend: "fastsv",
      },
      {
        label: "GHZ-50 (50q Clifford)",
        n: 50,
        backend: "clifford",
      },
    ];

    for (const c of cases) {
      if (
        c.backend === "fastsv" &&
        window.QuantroBackends &&
        window.QuantroBackends.FastStatevector
      ) {
        const t0 = performance.now();
        const sv = new window.QuantroBackends.FastStatevector(c.n);
        sv.h(0);
        for (let i = 0; i < c.n - 1; i++) sv.cx(i, i + 1);
        const tBuild = performance.now() - t0;
        const t1 = performance.now();
        const counts = sv.sample(shots, 42 + c.n);
        const tSample = performance.now() - t1;
        const probs = sv.probabilities();
        const err = tvd(probs, counts, shots);
        const dim = Math.pow(2, c.n);
        rows.push({
          label: c.label,
          n: c.n,
          shots,
          dim,
          memBytes: dim * 16,
          buildMs: Number(tBuild.toFixed(3)),
          sampleMs: Number(tSample.toFixed(3)),
          tvd: Number(err.toFixed(4)),
        });
        continue;
      }
      if (
        c.backend === "clifford" &&
        window.QuantroBackends &&
        window.QuantroBackends.StabilizerTableau
      ) {
        const t0 = performance.now();
        const tab = new window.QuantroBackends.StabilizerTableau(c.n);
        tab.h(0);
        for (let i = 0; i < c.n - 1; i++) tab.cx(i, i + 1);
        const tBuild = performance.now() - t0;
        const t1 = performance.now();
        const cShots = 32;
        const counts = tab.sample(cShots, 42);
        const tSample = performance.now() - t1;
        const zeros = "0".repeat(c.n);
        const ones = "1".repeat(c.n);
        const valid = (counts[zeros] || 0) + (counts[ones] || 0);
        rows.push({
          label: c.label,
          n: c.n,
          shots: cShots,
          dim: Math.pow(2, c.n),
          memBytes: (2 * c.n + 1) * c.n * 2, // Uint8 stabilizer + destabilizer tableau
          buildMs: Number(tBuild.toFixed(3)),
          sampleMs: Number(tSample.toFixed(3)),
          tvd: Number(
            (
              0.5 *
              (Math.abs((counts[zeros] || 0) / cShots - 0.5) +
                Math.abs((counts[ones] || 0) / cShots - 0.5) +
                1 -
                valid / cShots)
            ).toFixed(4),
          ),
        });
        continue;
      }
      // Do not display a small statevector as an unavailable 10/50-qubit backend.
      if (c.backend !== "sv") continue;
      const fallbackN = c.n;
      const t0 = performance.now();
      const qc = new window.Quantro.QuantumCircuit(fallbackN);
      if (c.build) c.build(qc);
      else
        window.Quantro.ghzState(
          qc,
          Array.from({ length: fallbackN }, (_, i) => i),
        );
      const tBuild = performance.now() - t0;

      const t1 = performance.now();
      const counts = window.Quantro.sampleDistribution(qc, shots, 42 + fallbackN);
      const tSample = performance.now() - t1;

      const probs = qc.probabilities();
      const err = tvd(probs, counts, shots);
      const dim = Math.pow(2, fallbackN);
      const memBytes = dim * 16; // complex128 (2 × float64)

      rows.push({
        label: c.label,
        n: fallbackN,
        shots,
        dim,
        memBytes,
        buildMs: Number(tBuild.toFixed(3)),
        sampleMs: Number(tSample.toFixed(3)),
        tvd: Number(err.toFixed(4)),
      });
    }
    return rows;
  }

  function drawChart(rows) {
    if (!canvas || !rows.length) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.clientWidth || 640;
    const h = 210;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = "#08090d";
    ctx.fillRect(0, 0, w, h);

    const pad = { l: 48, r: 20, t: 28, b: 38 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const maxMs = Math.max(...rows.map((r) => r.buildMs + r.sampleMs), 1);

    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1;
    ctx.font = "10px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#a6a095";
    for (let i = 0; i <= 4; i++) {
      const y = pad.t + (ph * i) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(w - pad.r, y);
      ctx.stroke();
      const v = maxMs * (1 - i / 4);
      ctx.textAlign = "right";
      ctx.fillText(v.toFixed(1) + "ms", pad.l - 6, y + 3);
    }

    const slotW = pw / rows.length;
    rows.forEach((r, idx) => {
      const total = r.buildMs + r.sampleMs;
      const bw = Math.min(54, slotW * 0.56);
      const bx = pad.l + idx * slotW + (slotW - bw) / 2;
      const hBuild = (r.buildMs / maxMs) * ph;
      const hSample = (r.sampleMs / maxMs) * ph;

      // Build time bar (copper)
      ctx.fillStyle = "#d1925c";
      ctx.fillRect(bx, pad.t + ph - hBuild, bw, hBuild);
      // Sampling time bar (data blue stacked)
      ctx.fillStyle = "#6ba3be";
      ctx.fillRect(bx, pad.t + ph - hBuild - hSample, bw, hSample);

      ctx.fillStyle = "#ece7dd";
      ctx.textAlign = "center";
      ctx.fillText(r.label.split(" ")[0], bx + bw / 2, h - 14);
      ctx.fillStyle = "#d1925c";
      ctx.fillText(total.toFixed(1), bx + bw / 2, pad.t + ph - hBuild - hSample - 5);
    });

    // Legend
    ctx.textAlign = "left";
    ctx.fillStyle = "#d1925c";
    ctx.fillRect(pad.l, 9, 10, 4);
    ctx.fillStyle = "#ece7dd";
    ctx.fillText("Üniter Evrim (ms)", pad.l + 15, 14);
    ctx.fillStyle = "#6ba3be";
    ctx.fillRect(pad.l + 145, 9, 10, 4);
    ctx.fillStyle = "#ece7dd";
    ctx.fillText("Örnekleme (ms)", pad.l + 160, 14);
  }

  function render() {
    if (tbody) tbody.setAttribute("aria-busy", "true");
    if (status) status.textContent = "Ölçüm hazırlanıyor…";
    try {
      lastRows = runBenchmarkSuite();
    } catch {
      lastRows = [];
    }
    if (tbody) {
      tbody.innerHTML = lastRows
        .map((r) => {
          const dimStr = r.n >= 20 ? r.dim.toExponential(2) : String(r.dim);
          return `<tr data-benchmark-row>
            <td>${r.label}</td>
            <td>2<sup>${r.n}</sup> = ${dimStr}</td>
            <td>${r.memBytes} B</td>
            <td>${r.buildMs.toFixed(3)} ms</td>
            <td>${r.sampleMs.toFixed(3)} ms · ${r.shots} atış</td>
            <td>${r.tvd.toFixed(4)}</td>
          </tr>`;
        })
        .join("");
      tbody.setAttribute("aria-busy", "false");
    }
    if (status)
      status.textContent =
        lastRows.length === 6
          ? "6 devre ölçüldü."
          : `${lastRows.length}/6 devre ölçüldü; bazı motorlar kullanılamıyor veya ölçüm başarısız.`;
    if (csvBtn) csvBtn.disabled = lastRows.length === 0;
    drawChart(lastRows);
  }

  if (runBtn) runBtn.addEventListener("click", render);

  if (csvBtn) {
    csvBtn.addEventListener("click", () => {
      if (!lastRows.length) return;
      const lines = ["circuit,qubits,shots,state_dim,mem_bytes,build_ms,sample_ms,tvd"];
      lastRows.forEach((r) =>
        lines.push(
          `${r.label},${r.n},${r.shots},${r.dim},${r.memBytes},${r.buildMs},${r.sampleMs},${r.tvd}`,
        ),
      );
      const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "quantro-browser-benchmark.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  window.addEventListener("resize", () => drawChart(lastRows), { passive: true });
  setTimeout(render, 60);
})();
