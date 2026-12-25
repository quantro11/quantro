/* ═══════════════════════════════════════════════════════════════════
   T2: 4-KÜBİTLİK İNTERAKTİF KUANTUM DEVRE BESTECİSİ (COMPOSER)
   Sürükle-bırak + tıklamalı kapılar (H, X, Y, Z, S, T, Ry, CNOT, CZ),
   2/3/4 kübit seçici, canlı karmaşık durum vektörü & faz görselleştirici,
   OpenQASM 2.0 / Qiskit dışa aktarım ve 5 hazır kuantum algoritması.
   ═══════════════════════════════════════════════════════════════════ */
let circ = [[], []];
let circN = 2;
let circOps = []; // [{ g, q, t }]
let circSelectedQ = 0;

const ALLOWED_GATES = new Set(["H", "X", "Y", "Z", "S", "T", "RY", "CNOT", "CZ"]);

function sanitizeComposerState(st) {
  if (!st || typeof st !== "object" || !Array.isArray(st.ops)) return null;
  const n = Math.max(2, Math.min(4, Math.floor(Number(st.n) || 2)));
  const ops = [];
  for (let i = 0; i < Math.min(64, st.ops.length); i++) {
    const raw = st.ops[i];
    if (!raw || typeof raw !== "object") continue;
    const g = String(raw.g || "").toUpperCase();
    if (!ALLOWED_GATES.has(g)) continue;
    const q = Math.floor(Number(raw.q));
    if (!Number.isInteger(q) || q < 0 || q >= n) continue;
    if (g === "CNOT" || g === "CZ") {
      let t = Math.floor(Number(raw.t));
      if (!Number.isInteger(t) || t < 0 || t >= n || t === q) t = (q + 1) % n;
      ops.push({ g, q, t });
    } else {
      ops.push({ g, q });
    }
  }
  return { n, ops };
}

function notifyWorkbench() {
  if (window.QWorkbench && typeof window.QWorkbench.refreshLive === "function") {
    try {
      window.QWorkbench.refreshLive(2);
    } catch (e) {}
  }
}

function syncLegacyCirc() {
  circ = Array.from({ length: Math.max(2, circN) }, () => []);
  circOps.forEach((op) => {
    if (circ[op.q]) circ[op.q].push({ g: op.g, t: op.t });
  });
  window.circ = circ;
}

function buildComposerUI() {
  const tb2 = document.getElementById("tb2");
  if (!tb2 || tb2.dataset.composerInit) return;
  tb2.dataset.composerInit = "1";

  const wrap = tb2.querySelector(".circ-wrap");
  if (!wrap) return;

  wrap.innerHTML = `
    <div class="qcomp-shell">
      <div class="qcomp-top">
        <div class="qcomp-qbtns" role="group" aria-label="Kübit sayısı">
          <span class="qcomp-lbl">Kübitler</span>
          <button type="button" class="qwb-btn qcomp-qbtn active" data-qn="2">2 Kübit</button>
          <button type="button" class="qwb-btn qcomp-qbtn" data-qn="3">3 Kübit</button>
          <button type="button" class="qwb-btn qcomp-qbtn" data-qn="4">4 Kübit</button>
        </div>
        <div class="qcomp-presets">
          <span class="qcomp-lbl">Algoritmalar</span>
          <button type="button" class="qwb-btn" onclick="composerPreset('bell')">Bell |Φ⁺⟩</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('ghz3')">GHZ-3</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('ghz4')">GHZ-4</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('dj')">Deutsch-Jozsa</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('grover')">Grover |11⟩</button>
        </div>
      </div>

      <div class="qcomp-palette" id="qcomp-palette">
        <span class="qcomp-lbl">Kapı Paleti (Tıkla veya Telle Sürükle)</span>
        <div class="qcomp-gates">
          <button type="button" class="gate-btn" draggable="true" data-gate="H" onclick="ag('H',circSelectedQ)"><b>H</b><span>Hadamard</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="X" onclick="ag('X',circSelectedQ)"><b>X</b><span>Pauli-X</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="Y" onclick="ag('Y',circSelectedQ)"><b>Y</b><span>Pauli-Y</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="Z" onclick="ag('Z',circSelectedQ)"><b>Z</b><span>Pauli-Z</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="S" onclick="ag('S',circSelectedQ)"><b>S</b><span>Faz π/2</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="T" onclick="ag('T',circSelectedQ)"><b>T</b><span>Faz π/4</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="RY" onclick="ag('RY',circSelectedQ)"><b>Ry</b><span>π/4 Dönüş</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="CNOT" onclick="ag('CNOT',circSelectedQ)"><b>CX</b><span>CNOT (q→q+1)</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="CZ" onclick="ag('CZ',circSelectedQ)"><b>CZ</b><span>Kontrol-Z</span></button>
        </div>
      </div>

      <div class="qcomp-board" id="qcomp-board"></div>

      <div class="qcomp-actions">
        <button type="button" class="btn btn-p" onclick="mc()">⟨ψ| Ölç (1024 Atış)</button>
        <button type="button" class="btn btn-g" onclick="copyQasm()">OpenQASM 2.0 Kopyala</button>
        <button type="button" class="btn btn-g" id="qcomp-card-btn" onclick="exportCircuitCardSvg()">HD Devre Kartı (SVG)</button>
        <button type="button" class="btn btn-r" onclick="rc()">Devreyi Sıfırla</button>
      </div>

      <div id="cr" class="qcomp-results" style="display:none">
        <div class="qcomp-res-head">Ölçüm Dağılımı (1024 Kuantum Atışı) &amp; Karmaşık Durum Vektörü</div>
        <div class="cr-bars" id="crb"></div>
        <div class="cr-exact" id="crx"></div>
        <details class="qcomp-qasm-box">
          <summary>OpenQASM 2.0 Çıktısını Göster</summary>
          <pre id="qcomp-qasm-pre" class="qwb-code-pre"></pre>
        </details>
      </div>
    </div>
  `;

  wrap.querySelectorAll(".qcomp-qbtn").forEach((b) => {
    b.addEventListener("click", () => {
      setQubitCount(Number(b.dataset.qn));
    });
  });

  wrap.querySelectorAll("[draggable='true']").forEach((el) => {
    el.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", el.dataset.gate || "H");
    });
  });

  rend();
}

function setQubitCount(n) {
  circN = Math.max(2, Math.min(4, Number(n) || 2));
  if (circSelectedQ >= circN) circSelectedQ = 0;
  circOps = circOps.filter((op) => op.q < circN && (op.t == null || op.t < circN));
  document.querySelectorAll(".qcomp-qbtn").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.qn) === circN);
  });
  rend();
}

function ag(g, q) {
  buildComposerUI();
  const qIdx = typeof q === "number" ? Math.min(circN - 1, Math.max(0, q)) : circSelectedQ;
  if (g === "CNOT" || g === "CZ") {
    const target = (qIdx + 1) % circN;
    circOps.push({ g, q: qIdx, t: target });
  } else {
    circOps.push({ g, q: qIdx });
  }
  rend();
}

function rmOp(idx) {
  if (idx >= 0 && idx < circOps.length) circOps.splice(idx, 1);
  rend();
}

function rc() {
  circOps = [];
  rend();
}

function buildCircuitInstance() {
  const qc = new Quantro.QuantumCircuit(circN);
  circOps.forEach((op) => {
    if (op.g === "H") qc.h(op.q);
    else if (op.g === "X") qc.x(op.q);
    else if (op.g === "Y") qc.y(op.q);
    else if (op.g === "Z") qc.z(op.q);
    else if (op.g === "S") qc.s(op.q);
    else if (op.g === "T") qc.t(op.q);
    else if (op.g === "RY") qc.ry(Math.PI / 4, op.q);
    else if (op.g === "CNOT") qc.cx(op.q, op.t);
    else if (op.g === "CZ") qc.cz(op.q, op.t);
  });
  return qc;
}

function generateQasm() {
  const lines = [
    "OPENQASM 2.0;",
    'include "qelib1.inc";',
    `qreg q[${circN}];`,
    `creg c[${circN}];`,
  ];
  circOps.forEach((op) => {
    if (op.g === "H") lines.push(`h q[${op.q}];`);
    else if (op.g === "X") lines.push(`x q[${op.q}];`);
    else if (op.g === "Y") lines.push(`y q[${op.q}];`);
    else if (op.g === "Z") lines.push(`z q[${op.q}];`);
    else if (op.g === "S") lines.push(`s q[${op.q}];`);
    else if (op.g === "T") lines.push(`t q[${op.q}];`);
    else if (op.g === "RY") lines.push(`ry(pi/4) q[${op.q}];`);
    else if (op.g === "CNOT") lines.push(`cx q[${op.q}],q[${op.t}];`);
    else if (op.g === "CZ") lines.push(`cz q[${op.q}],q[${op.t}];`);
  });
  lines.push("measure q -> c;");
  return lines.join("\n");
}

function copyQasm() {
  const txt = generateQasm();
  if (window.QLab && window.QLab.copy) window.QLab.copy(txt);
  else if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
}

function rend() {
  syncLegacyCirc();
  const board = document.getElementById("qcomp-board");
  if (!board) return;

  let html = "";
  for (let q = 0; q < circN; q++) {
    const isSel = q === circSelectedQ;
    const laneGates = circOps
      .map((op, idx) => {
        if (op.q === q) {
          const lbl = op.g === "CNOT" ? `CX→q${op.t}` : op.g === "CZ" ? `CZ→q${op.t}` : op.g;
          return `<button type="button" class="gel ${op.g}" onclick="rmOp(${idx})" title="Kaldırmak için tıkla">${lbl}</button>`;
        }
        if (op.t === q && (op.g === "CNOT" || op.g === "CZ")) {
          return `<span class="gel ${op.g} gel-target" title="Hedef (q${op.q}→q${op.t})">${op.g === "CNOT" ? "⊕" : "●"}</span>`;
        }
        return "";
      })
      .join("");

    html += `<div class="clane qcomp-lane ${isSel ? "selected" : ""}" data-wire="${q}">
      <button type="button" class="clane-lbl qcomp-wbtn ${isSel ? "active" : ""}" onclick="circSelectedQ=${q};rend();" title="Hedef kübit olarak seç">q${q}</button>
      <div class="clane-line" id="l${q}">${laneGates || '<span class="qcomp-drop-hint">Kapı sürükleyin veya seçin</span>'}</div>
    </div>`;
  }
  board.innerHTML = html;

  board.querySelectorAll(".qcomp-lane").forEach((lane) => {
    lane.addEventListener("dragover", (e) => {
      e.preventDefault();
      lane.classList.add("drag-over");
    });
    lane.addEventListener("dragleave", () => lane.classList.remove("drag-over"));
    lane.addEventListener("drop", (e) => {
      e.preventDefault();
      lane.classList.remove("drag-over");
      const gate = e.dataTransfer.getData("text/plain");
      const w = Number(lane.dataset.wire);
      if (gate) {
        circSelectedQ = w;
        ag(gate, w);
      }
    });
  });

  const qasmPre = document.getElementById("qcomp-qasm-pre");
  if (qasmPre) qasmPre.textContent = generateQasm();
  notifyWorkbench();
}

async function mc() {
  buildComposerUI();
  const qc = buildCircuitInstance();
  const tb2 = document.getElementById("tb2");
  if (tb2) tb2.setAttribute("data-busy", "");
  const counts = await Quantro.sampleDistributionQ(qc, 1024);
  if (tb2) tb2.removeAttribute("data-busy");

  const size = Math.pow(2, circN);
  const slots = new Array(size).fill(0);
  for (const k in counts) {
    const idx = parseInt(k, 10);
    if (idx >= 0 && idx < size) slots[idx] = counts[k];
  }
  const mx = Math.max(...slots, 1);
  const probs = qc.probabilities();
  const states = Array.from({ length: size }, (_, i) => `|${i.toString(2).padStart(circN, "0")}⟩`);

  // Show all non-zero states (or all 4 for 2-qubit) so 16-state circuits remain crisp
  const indices = [];
  for (let i = 0; i < size; i++) {
    if (circN <= 2 || probs[i] > 0.002 || slots[i] > 0) indices.push(i);
  }
  if (!indices.length) indices.push(0);

  document.getElementById("crb").innerHTML = indices
    .map((i) => {
      const mh = Math.max(3, Math.round((slots[i] / mx) * 64));
      const eh = Math.max(2, Math.round(probs[i] * 64));
      const amp = qc.state[i];
      const phaseDeg = Math.round((Math.atan2(amp.im, amp.re) * 180) / Math.PI);
      return `<div class="crb-w">
        <div class="crb-val">${slots[i]}</div>
        <div class="crb-track"><div class="crb ${slots[i] === mx && slots[i] > 0 ? "active" : ""}" style="height:${mh}px"></div><span class="crb-exp" style="height:${eh}px"></span></div>
        <div class="crb-lbl">${states[i]}</div>
        <div class="crb-pct">${(probs[i] * 100).toFixed(1)}%</div>
        <div class="crb-phase">φ ${phaseDeg}°</div>
      </div>`;
    })
    .join("");

  const ex = document.getElementById("crx");
  if (ex) {
    const terms = indices
      .filter((i) => probs[i] > 0.001)
      .map((i) => {
        const a = qc.state[i];
        const mag = Math.hypot(a.re, a.im).toFixed(2);
        const ph = Math.round((Math.atan2(a.im, a.re) * 180) / Math.PI);
        return `${mag}${ph ? `∠${ph}°` : ""}${states[i]}`;
      })
      .join(" + ");
    ex.innerHTML = `|ψ⟩ = <b style="color:var(--cyan)">${terms || "|00⟩"}</b>`;
  }

  const qasmPre = document.getElementById("qcomp-qasm-pre");
  if (qasmPre) qasmPre.textContent = generateQasm();
  document.getElementById("cr").style.display = "block";
  notifyWorkbench();
}

function composerPreset(name) {
  buildComposerUI();
  circOps = [];
  if (name === "bell") {
    setQubitCount(2);
    circOps = [
      { g: "H", q: 0 },
      { g: "CNOT", q: 0, t: 1 },
    ];
  } else if (name === "ghz3") {
    setQubitCount(3);
    circOps = [
      { g: "H", q: 0 },
      { g: "CNOT", q: 0, t: 1 },
      { g: "CNOT", q: 1, t: 2 },
    ];
  } else if (name === "ghz4") {
    setQubitCount(4);
    circOps = [
      { g: "H", q: 0 },
      { g: "CNOT", q: 0, t: 1 },
      { g: "CNOT", q: 1, t: 2 },
      { g: "CNOT", q: 2, t: 3 },
    ];
  } else if (name === "dj") {
    setQubitCount(2);
    circOps = [
      { g: "X", q: 1 },
      { g: "H", q: 0 },
      { g: "H", q: 1 },
      { g: "CNOT", q: 0, t: 1 },
      { g: "H", q: 0 },
    ];
  } else if (name === "grover") {
    // 2-qubit Grover search targeting |11> (exact 100% in 1 iteration!)
    setQubitCount(2);
    circOps = [
      { g: "H", q: 0 },
      { g: "H", q: 1 },
      { g: "CZ", q: 0, t: 1 }, // Oracle marks |11>
      { g: "H", q: 0 },
      { g: "H", q: 1 },
      { g: "Z", q: 0 },
      { g: "Z", q: 1 },
      { g: "CZ", q: 0, t: 1 }, // Diffuser
      { g: "H", q: 0 },
      { g: "H", q: 1 },
    ];
  }
  rend();
  mc();
}

function bellDemo() {
  composerPreset("bell");
}

function circuitHashId(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "QTR-CKT-" + (h >>> 0).toString(16).toUpperCase().padStart(8, "0").slice(0, 6);
}

function exportCircuitCardSvg() {
  const qc = buildCircuitInstance();
  const probs = qc.probabilities();
  const qasm = generateQasm();
  const cid = circuitHashId(qasm);
  const dateStr = new Date().toLocaleDateString("tr-TR");

  const W = 960;
  const H = 560;
  const wireStart = 116;
  const colW = Math.min(72, Math.max(38, 760 / Math.max(1, circOps.length)));
  const wireTop = 148;
  const wireGap = circN <= 2 ? 58 : circN === 3 ? 48 : 40;

  let wiresSvg = "";
  for (let q = 0; q < circN; q++) {
    const y = wireTop + q * wireGap;
    wiresSvg += `<text x="72" y="${y + 5}" fill="#d1925c" font-family="monospace" font-size="14">q${q}</text>`;
    wiresSvg += `<line x1="${wireStart}" y1="${y}" x2="884" y2="${y}" stroke="rgba(236,231,221,0.22)" stroke-width="1.5"/>`;
  }

  let gatesSvg = "";
  circOps.forEach((op, i) => {
    const cx = wireStart + 28 + i * colW;
    const y = wireTop + op.q * wireGap;
    if (op.g === "CNOT" || op.g === "CZ") {
      const yt = wireTop + op.t * wireGap;
      gatesSvg += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${yt}" stroke="#d1925c" stroke-width="2"/>`;
      gatesSvg += `<circle cx="${cx}" cy="${y}" r="5.5" fill="#d1925c"/>`;
      if (op.g === "CNOT") {
        gatesSvg += `<circle cx="${cx}" cy="${yt}" r="11" fill="#0f1015" stroke="#d1925c" stroke-width="2"/>`;
        gatesSvg += `<line x1="${cx - 6}" y1="${yt}" x2="${cx + 6}" y2="${yt}" stroke="#d1925c" stroke-width="2"/>`;
        gatesSvg += `<line x1="${cx}" y1="${yt - 6}" x2="${cx}" y2="${yt + 6}" stroke="#d1925c" stroke-width="2"/>`;
      } else {
        gatesSvg += `<circle cx="${cx}" cy="${yt}" r="5.5" fill="#6ba3be"/>`;
      }
    } else {
      const lbl = op.g === "RY" ? "Ry" : op.g;
      gatesSvg += `<rect x="${cx - 16}" y="${y - 16}" width="32" height="32" rx="7" fill="#181a22" stroke="#d1925c" stroke-width="1.5"/>`;
      gatesSvg += `<text x="${cx}" y="${y + 5}" text-anchor="middle" fill="#f4f0e8" font-family="monospace" font-size="13" font-weight="600">${lbl}</text>`;
    }
  });

  // Top probability bars (up to 8 states)
  const states = probs
    .map((p, i) => ({ i, p, label: "|" + i.toString(2).padStart(circN, "0") + "⟩" }))
    .filter((s) => s.p > 0.002)
    .sort((a, b) => b.p - a.p)
    .slice(0, 8);
  let barsSvg = "";
  const barBaseY = 472;
  const barW = Math.min(82, 740 / Math.max(1, states.length));
  states.forEach((s, idx) => {
    const x = 96 + idx * (barW + 14);
    const bh = Math.max(4, s.p * 110);
    barsSvg += `<rect x="${x}" y="${barBaseY - bh}" width="${barW}" height="${bh}" rx="4" fill="#d1925c" fill-opacity="0.88"/>`;
    barsSvg += `<text x="${x + barW / 2}" y="${barBaseY - bh - 6}" text-anchor="middle" fill="#f4f0e8" font-family="monospace" font-size="11">${(s.p * 100).toFixed(1)}%</text>`;
    barsSvg += `<text x="${x + barW / 2}" y="${barBaseY + 18}" text-anchor="middle" fill="#a6a095" font-family="monospace" font-size="11">${s.label}</text>`;
  });

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#090a0d"/>
  <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="18" fill="#0f1015" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
  <text x="68" y="72" fill="#d1925c" font-family="monospace" font-size="12" letter-spacing="2.4">QUANTRO LAB · ${circN}-KÜBİT KUANTUM DEVRE KARTI</text>
  <text x="892" y="72" text-anchor="end" fill="#a6a095" font-family="monospace" font-size="12">${cid}</text>
  <line x1="68" y1="92" x2="892" y2="92" stroke="rgba(255,255,255,0.08)"/>
  ${wiresSvg}
  ${gatesSvg}
  <line x1="68" y1="322" x2="892" y2="322" stroke="rgba(255,255,255,0.08)"/>
  <text x="68" y="346" fill="#a6a095" font-family="monospace" font-size="11" letter-spacing="1.6">OLASILIK DAĞILIMI (TEORİK |⟨i|ψ⟩|²)</text>
  ${barsSvg}
  <text x="68" y="518" fill="#a6a095" font-family="monospace" font-size="11">quantro-1.vercel.app/quantro-lab.html#mod-2 · MIT Açık Kaynak</text>
  <text x="892" y="518" text-anchor="end" fill="#a6a095" font-family="monospace" font-size="11">${dateStr} · ${circOps.length} kapı</text>
</svg>`;

  const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${cid.toLowerCase()}.svg`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  if (window.QLab && window.QLab.toast) window.QLab.toast(`HD Devre Kartı indirildi (${cid})`);
}

window.exportCircuitCardSvg = exportCircuitCardSvg;

window.QuantumComposer = {
  getState: () => ({ n: circN, ops: circOps.slice() }),
  exportSvg: exportCircuitCardSvg,
  circuitHashId,
  loadState: (st) => {
    const clean = sanitizeComposerState(st);
    if (!clean) return;
    buildComposerUI();
    setQubitCount(clean.n);
    circOps = clean.ops;
    rend();
    mc();
  },
};

// Auto-upgrade Module 02 immediately when script loads
buildComposerUI();
