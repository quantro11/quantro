/* ═══════════════════════════════════════════════════════════════════
   T2: 8-KÜBİTLİK İNTERAKTİF KUANTUM DEVRE BESTECİSİ (COMPOSER v2)
   Quirk / IBM Quantum Composer / Cirq eşdeğeri:
     · 2 / 3 / 4 / 6 / 8 kübit seçici (Float64Array FastStatevector)
     · 13 kapı: H, X, Y, Z, S, T, Rx, Ry, Rz, CNOT, CZ, SWAP, CCX
     · Canlı Kübit Başına Bloch Küresi + İndirgenmiş Entropi S(ρ)
     · Genlik & Faz Diskleri (polar büyüklük + faz açısı)
     · Adım Adım İnceleyici (Time Scrubber)
     · NISQ Gürültü Kanalı (depolarizan %p + fidelite kaybı)
     · Geri Al / İleri Al (Ctrl+Z / Ctrl+Y) + URL Permalink paylaşımı
     · OpenQASM 2.0, Qiskit SamplerV2, Cirq, Colab (.ipynb) & HD SVG
   ═══════════════════════════════════════════════════════════════════ */
let circ = [[], []];
let circN = 2;
let circOps = []; // [{ g, q, t, t2 }]
let circSelectedQ = 0;
let circUndoStack = [];
let circRedoStack = [];
let circScrubStep = null; // null = son adım
let circNoiseP = 0; // depolarizan kapı gürültüsü (0..0.08)
let circExportTab = "qasm"; // qasm | qiskit | cirq

const ALLOWED_GATES = new Set([
  "H",
  "X",
  "Y",
  "Z",
  "S",
  "T",
  "RX",
  "RY",
  "RZ",
  "CNOT",
  "CZ",
  "SWAP",
  "CCX",
]);

function qb() {
  return window.QuantroBackends || null;
}

function sanitizeComposerState(st) {
  if (!st || typeof st !== "object" || !Array.isArray(st.ops)) return null;
  const n = Math.max(2, Math.min(8, Math.floor(Number(st.n) || 2)));
  const ops = [];
  for (let i = 0; i < Math.min(64, st.ops.length); i++) {
    const raw = st.ops[i];
    if (!raw || typeof raw !== "object") continue;
    const g = String(raw.g || "").toUpperCase();
    if (!ALLOWED_GATES.has(g)) continue;
    const q = Math.floor(Number(raw.q));
    if (!Number.isInteger(q) || q < 0 || q >= n) continue;
    if (g === "CCX") {
      if (n < 3) continue;
      let t = Math.floor(Number(raw.t));
      let t2 = Math.floor(Number(raw.t2));
      if (!Number.isInteger(t) || t < 0 || t >= n || t === q) t = (q + 1) % n;
      if (!Number.isInteger(t2) || t2 < 0 || t2 >= n || t2 === q || t2 === t) {
        t2 = [0, 1, 2].find((x) => x !== q && x !== t) || (q + 2) % n;
      }
      ops.push({ g, q, t, t2 });
    } else if (g === "CNOT" || g === "CZ" || g === "SWAP") {
      let t = Math.floor(Number(raw.t));
      if (!Number.isInteger(t) || t < 0 || t >= n || t === q) t = (q + 1) % n;
      ops.push({ g, q, t });
    } else {
      ops.push({ g, q });
    }
  }
  return { n, ops };
}

function pushHistory() {
  circUndoStack.push({ n: circN, ops: circOps.map((o) => ({ ...o })) });
  if (circUndoStack.length > 40) circUndoStack.shift();
  circRedoStack = [];
}

function composerUndo() {
  if (!circUndoStack.length) return;
  circRedoStack.push({ n: circN, ops: circOps.map((o) => ({ ...o })) });
  const prev = circUndoStack.pop();
  circN = prev.n;
  circOps = prev.ops;
  circScrubStep = null;
  syncQubitButtons();
  rend();
  renderLiveInspect();
}

function composerRedo() {
  if (!circRedoStack.length) return;
  circUndoStack.push({ n: circN, ops: circOps.map((o) => ({ ...o })) });
  const next = circRedoStack.pop();
  circN = next.n;
  circOps = next.ops;
  circScrubStep = null;
  syncQubitButtons();
  rend();
  renderLiveInspect();
}

function syncQubitButtons() {
  document.querySelectorAll(".qcomp-qbtn").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.qn) === circN);
  });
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
    if (circ[op.q]) circ[op.q].push({ g: op.g, t: op.t, t2: op.t2 });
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
          <button type="button" class="qwb-btn qcomp-qbtn active" data-qn="2">2Q</button>
          <button type="button" class="qwb-btn qcomp-qbtn" data-qn="3">3Q</button>
          <button type="button" class="qwb-btn qcomp-qbtn" data-qn="4">4Q</button>
          <button type="button" class="qwb-btn qcomp-qbtn" data-qn="6">6Q</button>
          <button type="button" class="qwb-btn qcomp-qbtn" data-qn="8">8Q</button>
        </div>
        <div class="qcomp-presets">
          <span class="qcomp-lbl">Algoritmalar</span>
          <button type="button" class="qwb-btn" onclick="composerPreset('bell')">Bell |Φ⁺⟩</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('ghz3')">GHZ-3</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('ghz4')">GHZ-4</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('ghz8')">GHZ-8</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('dj')">Deutsch-Jozsa</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('grover')">Grover |11⟩</button>
          <button type="button" class="qwb-btn" onclick="composerPreset('qft3')">QFT-3</button>
        </div>
      </div>

      <div class="qcomp-palette" id="qcomp-palette">
        <span class="qcomp-lbl">Kapı Paleti (Tıkla veya Tele Sürükle)</span>
        <div class="qcomp-gates">
          <button type="button" class="gate-btn" draggable="true" data-gate="H" onclick="ag('H',circSelectedQ)"><b>H</b><span>Hadamard</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="X" onclick="ag('X',circSelectedQ)"><b>X</b><span>Pauli-X</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="Y" onclick="ag('Y',circSelectedQ)"><b>Y</b><span>Pauli-Y</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="Z" onclick="ag('Z',circSelectedQ)"><b>Z</b><span>Pauli-Z</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="S" onclick="ag('S',circSelectedQ)"><b>S</b><span>Faz π/2</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="T" onclick="ag('T',circSelectedQ)"><b>T</b><span>Faz π/4</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="RX" onclick="ag('RX',circSelectedQ)"><b>Rx</b><span>π/4</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="RY" onclick="ag('RY',circSelectedQ)"><b>Ry</b><span>π/4</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="RZ" onclick="ag('RZ',circSelectedQ)"><b>Rz</b><span>π/4</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="CNOT" onclick="ag('CNOT',circSelectedQ)"><b>CX</b><span>CNOT</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="CZ" onclick="ag('CZ',circSelectedQ)"><b>CZ</b><span>Kontrol-Z</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="SWAP" onclick="ag('SWAP',circSelectedQ)"><b>SW</b><span>SWAP</span></button>
          <button type="button" class="gate-btn" draggable="true" data-gate="CCX" onclick="ag('CCX',circSelectedQ)"><b>CCX</b><span>Toffoli</span></button>
        </div>
      </div>

      <div class="qcomp-board" id="qcomp-board"></div>

      <!-- Adım İnceleyici + NISQ Gürültü + Geri/İleri Al -->
      <div class="qcomp-controls-row">
        <label class="qcomp-ctrl-item">
          <span class="qcomp-lbl">Adım İnceleyici: <strong id="qcomp-step-lbl">Tümü</strong></span>
          <input type="range" id="qcomp-scrubber" min="0" max="0" value="0" aria-label="Devre adımı" />
        </label>
        <label class="qcomp-ctrl-item">
          <span class="qcomp-lbl">NISQ Gürültü (p): <strong id="qcomp-noise-lbl">İdeal 0%</strong></span>
          <input type="range" id="qcomp-noise" min="0" max="8" step="0.5" value="0" aria-label="NISQ kapı gürültüsü" />
        </label>
        <div class="qcomp-ctrl-btns">
          <button type="button" class="qwb-btn" id="qcomp-undo-btn" title="Geri Al (Ctrl+Z)" onclick="composerUndo()">Geri Al</button>
          <button type="button" class="qwb-btn" id="qcomp-redo-btn" title="İleri Al (Ctrl+Y)" onclick="composerRedo()">İleri Al</button>
          <button type="button" class="qwb-btn" id="qcomp-link-btn" onclick="copyCircuitPermalink()">Permalink</button>
        </div>
      </div>

      <!-- Canlı Kübit Başına Bloch Küreleri (Quirk tarzı) -->
      <div class="qcomp-bloch-strip" id="qcomp-bloch-strip" aria-label="Kübit başına Bloch küreleri"></div>

      <div class="qcomp-actions">
        <button type="button" class="btn btn-p" onclick="mc()">⟨ψ| Ölç (1024 Atış)</button>
        <button type="button" class="btn btn-g" onclick="copyCurrentExport()">Kodu Kopyala</button>
        <button type="button" class="btn btn-g" onclick="downloadColabNotebook()">Colab / .ipynb</button>
        <button type="button" class="btn btn-g" id="qcomp-card-btn" onclick="exportCircuitCardSvg()">HD Devre Kartı (SVG)</button>
        <button type="button" class="btn btn-r" onclick="rc()">Devreyi Sıfırla</button>
      </div>

      <div id="cr" class="qcomp-results" style="display:none">
        <div class="qcomp-res-head">
          <span>Ölçüm Dağılımı &amp; Genlik/Faz Diskleri</span>
          <span id="qcomp-fid-badge" class="qcomp-fid-badge">Fidelite: 100.0%</span>
        </div>
        <div class="cr-bars" id="crb"></div>
        <div class="cr-exact" id="crx"></div>
        <div class="qcomp-exp-wrap">
          <div class="qcomp-exp-tabs" role="tablist">
            <button type="button" class="qwb-btn active" data-etab="qasm">OpenQASM 2.0</button>
            <button type="button" class="qwb-btn" data-etab="qiskit">Qiskit SamplerV2</button>
            <button type="button" class="qwb-btn" data-etab="cirq">Google Cirq</button>
          </div>
          <pre id="qcomp-qasm-pre" class="qwb-code-pre"></pre>
        </div>
      </div>
    </div>
  `;

  wrap.querySelectorAll(".qcomp-qbtn").forEach((b) => {
    b.addEventListener("click", () => setQubitCount(Number(b.dataset.qn)));
  });

  wrap.querySelectorAll("[draggable='true']").forEach((el) => {
    el.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", el.dataset.gate || "H");
    });
  });

  const scrubber = wrap.querySelector("#qcomp-scrubber");
  if (scrubber) {
    scrubber.addEventListener("input", () => {
      const v = Number(scrubber.value);
      circScrubStep = v >= circOps.length ? null : v;
      renderLiveInspect();
    });
  }

  const noiseInp = wrap.querySelector("#qcomp-noise");
  if (noiseInp) {
    noiseInp.addEventListener("input", () => {
      circNoiseP = Number(noiseInp.value) / 100;
      const lbl = document.getElementById("qcomp-noise-lbl");
      if (lbl) {
        lbl.textContent =
          circNoiseP === 0 ? "İdeal 0%" : `${(circNoiseP * 100).toFixed(1)}% depolarizan`;
      }
    });
  }

  wrap.querySelectorAll("[data-etab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      circExportTab = btn.dataset.etab || "qasm";
      wrap.querySelectorAll("[data-etab]").forEach((x) => {
        x.classList.toggle("active", x === btn);
      });
      updateExportPreview();
    });
  });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && !e.shiftKey) {
      if (document.getElementById("tb2")?.closest(".cockpit-active")) {
        e.preventDefault();
        composerUndo();
      }
    } else if (
      (e.ctrlKey || e.metaKey) &&
      (e.key.toLowerCase() === "y" || (e.shiftKey && e.key.toLowerCase() === "z"))
    ) {
      if (document.getElementById("tb2")?.closest(".cockpit-active")) {
        e.preventDefault();
        composerRedo();
      }
    }
  });

  // URL permalink varsa yükle (#mod-2&ckt=...)
  const m = (location.hash || "").match(/ckt=([A-Za-z0-9._-]+)/);
  if (m && qb() && qb().decodeCircuitUrl) {
    const decoded = qb().decodeCircuitUrl(m[1]);
    if (decoded) {
      circN = decoded.n;
      circOps = decoded.ops;
      syncQubitButtons();
    }
  }

  rend();
  renderLiveInspect();
}

function setQubitCount(n) {
  pushHistory();
  circN = Math.max(2, Math.min(8, Number(n) || 2));
  if (circSelectedQ >= circN) circSelectedQ = 0;
  circOps = circOps.filter(
    (op) => op.q < circN && (op.t == null || op.t < circN) && (op.t2 == null || op.t2 < circN),
  );
  circScrubStep = null;
  syncQubitButtons();
  rend();
  renderLiveInspect();
}

function ag(g, q) {
  buildComposerUI();
  pushHistory();
  const qIdx = typeof q === "number" ? Math.min(circN - 1, Math.max(0, q)) : circSelectedQ;
  if (g === "CCX") {
    if (circN < 3) setQubitCount(3);
    const t = (qIdx + 1) % circN;
    const t2 = (qIdx + 2) % circN;
    circOps.push({ g, q: qIdx, t, t2 });
  } else if (g === "CNOT" || g === "CZ" || g === "SWAP") {
    const target = (qIdx + 1) % circN;
    circOps.push({ g, q: qIdx, t: target });
  } else {
    circOps.push({ g, q: qIdx });
  }
  circScrubStep = null;
  rend();
  renderLiveInspect();
}

function rmOp(idx) {
  pushHistory();
  if (idx >= 0 && idx < circOps.length) circOps.splice(idx, 1);
  circScrubStep = null;
  rend();
  renderLiveInspect();
}

function rc() {
  pushHistory();
  circOps = [];
  circScrubStep = null;
  rend();
  renderLiveInspect();
}

function getOpsUpToScrub() {
  if (circScrubStep === null || circScrubStep >= circOps.length) return circOps;
  return circOps.slice(0, Math.max(0, circScrubStep));
}

function buildFastSv(ops) {
  const B = qb();
  if (B && B.FastStatevector) {
    const sv = new B.FastStatevector(circN);
    (ops || circOps).forEach((op) => sv.applyOp(op));
    return sv;
  }
  return null;
}

function buildCircuitInstance(ops) {
  const list = ops || circOps;
  const qc = new Quantro.QuantumCircuit(circN);
  list.forEach((op) => {
    if (op.g === "H") qc.h(op.q);
    else if (op.g === "X") qc.x(op.q);
    else if (op.g === "Y") qc.y(op.q);
    else if (op.g === "Z") qc.z(op.q);
    else if (op.g === "S") qc.s(op.q);
    else if (op.g === "T") qc.t(op.q);
    else if (op.g === "RY") qc.ry(Math.PI / 4, op.q);
    else if (op.g === "RZ") qc.rz(Math.PI / 4, op.q);
    else if (op.g === "CNOT") qc.cx(op.q, op.t);
    else if (op.g === "CZ") qc.cz(op.q, op.t);
  });
  return qc;
}

function generateQasm() {
  const B = qb();
  if (B && B.toOpenQasm2) return B.toOpenQasm2(circN, circOps);
  const lines = [
    "OPENQASM 2.0;",
    'include "qelib1.inc";',
    `qreg q[${circN}];`,
    `creg c[${circN}];`,
  ];
  circOps.forEach((op) => {
    if (op.g === "CNOT") lines.push(`cx q[${op.q}],q[${op.t}];`);
    else if (op.g === "CZ") lines.push(`cz q[${op.q}],q[${op.t}];`);
    else if (op.g === "RY") lines.push(`ry(pi/4) q[${op.q}];`);
    else lines.push(`${op.g.toLowerCase()} q[${op.q}];`);
  });
  lines.push("measure q -> c;");
  return lines.join("\n");
}

function getActiveExportText() {
  const B = qb();
  if (circExportTab === "qiskit" && B && B.toQiskitSamplerV2) {
    return B.toQiskitSamplerV2(circN, circOps);
  }
  if (circExportTab === "cirq" && B && B.toCirq) {
    return B.toCirq(circN, circOps);
  }
  return generateQasm();
}

function updateExportPreview() {
  const pre = document.getElementById("qcomp-qasm-pre");
  if (pre) pre.textContent = getActiveExportText();
}

function copyQasm() {
  const txt = generateQasm();
  if (window.QLab && window.QLab.copy) window.QLab.copy(txt);
  else if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
}

function copyCurrentExport() {
  const txt = getActiveExportText();
  if (window.QLab && window.QLab.copy) window.QLab.copy(txt);
  else if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
}

function copyCircuitPermalink() {
  const B = qb();
  if (!B || !B.encodeCircuitUrl) return;
  const tok = B.encodeCircuitUrl(circN, circOps);
  const url = `${location.origin}${location.pathname}#mod-2&ckt=${tok}`;
  try {
    history.replaceState(null, "", `#mod-2&ckt=${tok}`);
  } catch (e) {}
  if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
  if (window.QLab && window.QLab.toast) window.QLab.toast("Devre permalink'i kopyalandı");
}

function downloadColabNotebook() {
  const B = qb();
  if (!B || !B.toColabNotebook) return;
  const nb = B.toColabNotebook({
    title: `Quantro ${circN}-Kübit Devre (${circOps.length} kapı)`,
    description:
      "Quantro Lab 8-Kübit Composer üzerinden dışa aktarılan çalıştırılabilir deney defteri.",
    code: `# OpenQASM 2.0\nqasm = """\n${generateQasm()}\n"""\nprint(qasm)`,
    qiskitCode: B.toQiskitSamplerV2(circN, circOps),
  });
  const blob = new Blob([JSON.stringify(nb, null, 2)], { type: "application/x-ipynb+json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `quantro-${circN}q-circuit.ipynb`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  if (window.QLab && window.QLab.toast)
    window.QLab.toast("Colab/Jupyter defteri (.ipynb) indirildi");
}

function renderBlochMiniSpheres(sv) {
  const strip = document.getElementById("qcomp-bloch-strip");
  if (!strip || !sv) return;
  const shown = Math.min(circN, 8);
  let html = "";
  for (let q = 0; q < shown; q++) {
    const b = sv.blochVector(q);
    // 2D izometrik projeksiyon (x sağ-ön, y sağ-arka, z yukarı)
    const cx = 28;
    const cy = 28;
    const R = 20;
    const px = cx + (b.x * 0.72 + b.y * 0.35) * R;
    const py = cy + (-b.z + b.y * 0.22 - b.x * 0.14) * R;
    const entColor = b.entropy > 0.25 ? "#6ba3be" : "#d1925c";
    html += `<div class="qcomp-bloch-card" title="q${q}: (${b.x.toFixed(2)}, ${b.y.toFixed(2)}, ${b.z.toFixed(2)}) · Saflık=${b.purity.toFixed(2)}">
      <svg viewBox="0 0 56 56" width="52" height="52" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="#0a0b0f" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="6.5" fill="none" stroke="rgba(255,255,255,0.09)" stroke-dasharray="2 2"/>
        <line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="rgba(255,255,255,0.09)"/>
        <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="${entColor}" stroke-width="1.8"/>
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.2" fill="${entColor}"/>
      </svg>
      <div class="qcomp-bloch-meta">
        <strong>q${q}</strong>
        <span>S=${b.entropy.toFixed(2)}</span>
      </div>
    </div>`;
  }
  strip.innerHTML = html;
}

function renderLiveInspect() {
  const scrubber = document.getElementById("qcomp-scrubber");
  const stepLbl = document.getElementById("qcomp-step-lbl");
  if (scrubber) {
    scrubber.max = String(circOps.length);
    const val = circScrubStep === null ? circOps.length : Math.min(circScrubStep, circOps.length);
    scrubber.value = String(val);
    if (stepLbl) {
      stepLbl.textContent =
        circScrubStep === null ? `Tümü (${circOps.length})` : `${val} / ${circOps.length}`;
    }
  }
  const undoBtn = document.getElementById("qcomp-undo-btn");
  const redoBtn = document.getElementById("qcomp-redo-btn");
  if (undoBtn) undoBtn.disabled = circUndoStack.length === 0;
  if (redoBtn) redoBtn.disabled = circRedoStack.length === 0;

  const sv = buildFastSv(getOpsUpToScrub());
  if (sv) renderBlochMiniSpheres(sv);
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
        const dimmed = circScrubStep !== null && idx >= circScrubStep ? " qcomp-op-future" : "";
        if (op.q === q) {
          const lbl =
            op.g === "CNOT"
              ? `CX→q${op.t}`
              : op.g === "CZ"
                ? `CZ→q${op.t}`
                : op.g === "SWAP"
                  ? `SW↔q${op.t}`
                  : op.g === "CCX"
                    ? `CCX→q${op.t2}`
                    : op.g === "RX"
                      ? "Rx"
                      : op.g === "RY"
                        ? "Ry"
                        : op.g === "RZ"
                          ? "Rz"
                          : op.g;
          return `<button type="button" class="gel ${op.g}${dimmed}" onclick="rmOp(${idx})" title="Kaldırmak için tıkla">${lbl}</button>`;
        }
        if (op.t === q && (op.g === "CNOT" || op.g === "CZ" || op.g === "SWAP" || op.g === "CCX")) {
          const sym = op.g === "CNOT" ? "⊕" : op.g === "SWAP" ? "×" : "●";
          return `<span class="gel ${op.g} gel-target${dimmed}" title="Hedef/Kontrol (q${op.q}→q${op.t})">${sym}</span>`;
        }
        if (op.t2 === q && op.g === "CCX") {
          return `<span class="gel CCX gel-target${dimmed}" title="Toffoli hedef">⊕</span>`;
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

  updateExportPreview();
  notifyWorkbench();
}

function renderPhaseDiscSvg(mag, phaseRad) {
  const r = Math.max(2, Math.min(13, mag * 13));
  const x = 16 + Math.cos(phaseRad) * r;
  const y = 16 - Math.sin(phaseRad) * r;
  return `<svg class="qcomp-disc" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
    <circle cx="16" cy="16" r="13" fill="#090a0e" stroke="rgba(255,255,255,0.14)" stroke-width="1"/>
    <circle cx="16" cy="16" r="${r.toFixed(1)}" fill="rgba(209,146,92,0.22)" stroke="#d1925c" stroke-width="1"/>
    <line x1="16" y1="16" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#f4f0e8" stroke-width="1.3"/>
  </svg>`;
}

async function mc() {
  buildComposerUI();
  const activeOps = getOpsUpToScrub();
  const B = qb();
  let counts = {};
  let fidelity = 1;
  let probs = null;
  let getAmp = null;

  const tb2 = document.getElementById("tb2");
  if (tb2) tb2.setAttribute("data-busy", "");

  if (B && B.FastStatevector) {
    const sv = buildFastSv(activeOps);
    probs = sv.probabilities();
    getAmp = (i) => ({ re: sv.re[i], im: sv.im[i] });
    if (circNoiseP > 0 && B.runNoisyCircuit) {
      const nr = B.runNoisyCircuit(circN, activeOps, 1024, {
        pGate: circNoiseP,
        pReadout: circNoiseP * 0.35,
        seed: (Date.now() & 0xffff) >>> 0,
      });
      counts = nr.counts;
      fidelity = nr.fidelity;
    } else {
      counts = sv.sample(1024, (Date.now() & 0xffff) >>> 0);
    }
    renderBlochMiniSpheres(sv);
  } else {
    const qc = buildCircuitInstance(activeOps);
    counts = await Quantro.sampleDistributionQ(qc, 1024);
    probs = qc.probabilities();
    getAmp = (i) => qc.state[i];
  }

  if (tb2) tb2.removeAttribute("data-busy");

  const size = Math.pow(2, circN);
  const candidates = [];
  for (let i = 0; i < size; i++) {
    const cnt = counts[i] || 0;
    if (circN <= 2 || probs[i] > 0.002 || cnt > 0) candidates.push({ i, p: probs[i], cnt });
  }
  candidates.sort((a, b) => b.p - a.p || b.cnt - a.cnt);
  const shown = candidates.slice(0, 12);
  if (!shown.length) shown.push({ i: 0, p: 1, cnt: 1024 });
  const mx = Math.max(...shown.map((s) => s.cnt), 1);

  document.getElementById("crb").innerHTML = shown
    .map((s) => {
      const mh = Math.max(3, Math.round((s.cnt / mx) * 64));
      const eh = Math.max(2, Math.round(s.p * 64));
      const amp = getAmp(s.i);
      const mag = Math.hypot(amp.re, amp.im);
      const phaseRad = Math.atan2(amp.im, amp.re);
      const phaseDeg = Math.round((phaseRad * 180) / Math.PI);
      const label = `|${s.i.toString(2).padStart(circN, "0")}⟩`;
      return `<div class="crb-w">
        <div class="crb-val">${s.cnt}</div>
        <div class="crb-track"><div class="crb ${s.cnt === mx && s.cnt > 0 ? "active" : ""}" style="height:${mh}px"></div><span class="crb-exp" style="height:${eh}px"></span></div>
        ${renderPhaseDiscSvg(mag, phaseRad)}
        <div class="crb-lbl">${label}</div>
        <div class="crb-pct">${(s.p * 100).toFixed(1)}%</div>
        <div class="crb-phase">φ ${phaseDeg}°</div>
      </div>`;
    })
    .join("");

  const fidBadge = document.getElementById("qcomp-fid-badge");
  if (fidBadge) {
    fidBadge.textContent =
      circNoiseP > 0
        ? `NISQ Fidelite: ${(fidelity * 100).toFixed(1)}% (p=${(circNoiseP * 100).toFixed(1)}%)`
        : "İdeal Fidelite: 100.0%";
    fidBadge.classList.toggle("noisy", circNoiseP > 0);
  }

  const ex = document.getElementById("crx");
  if (ex) {
    const terms = shown
      .filter((s) => s.p > 0.001)
      .slice(0, 6)
      .map((s) => {
        const a = getAmp(s.i);
        const mag = Math.hypot(a.re, a.im).toFixed(2);
        const ph = Math.round((Math.atan2(a.im, a.re) * 180) / Math.PI);
        return `${mag}${ph ? `∠${ph}°` : ""}|${s.i.toString(2).padStart(circN, "0")}⟩`;
      })
      .join(" + ");
    const suffix = candidates.filter((s) => s.p > 0.001).length > 6 ? " + …" : "";
    ex.innerHTML = `|ψ⟩ = <b style="color:var(--cyan)">${terms || "|00⟩"}${suffix}</b>`;
  }

  updateExportPreview();
  document.getElementById("cr").style.display = "block";
  notifyWorkbench();
}

function composerPreset(name) {
  buildComposerUI();
  pushHistory();
  circScrubStep = null;
  if (name === "bell") {
    circN = 2;
    circOps = [
      { g: "H", q: 0 },
      { g: "CNOT", q: 0, t: 1 },
    ];
  } else if (name === "ghz3") {
    circN = 3;
    circOps = [
      { g: "H", q: 0 },
      { g: "CNOT", q: 0, t: 1 },
      { g: "CNOT", q: 1, t: 2 },
    ];
  } else if (name === "ghz4") {
    circN = 4;
    circOps = [
      { g: "H", q: 0 },
      { g: "CNOT", q: 0, t: 1 },
      { g: "CNOT", q: 1, t: 2 },
      { g: "CNOT", q: 2, t: 3 },
    ];
  } else if (name === "ghz8") {
    circN = 8;
    circOps = [{ g: "H", q: 0 }];
    for (let i = 0; i < 7; i++) circOps.push({ g: "CNOT", q: i, t: i + 1 });
  } else if (name === "dj") {
    circN = 2;
    circOps = [
      { g: "X", q: 1 },
      { g: "H", q: 0 },
      { g: "H", q: 1 },
      { g: "CNOT", q: 0, t: 1 },
      { g: "H", q: 0 },
    ];
  } else if (name === "grover") {
    circN = 2;
    circOps = [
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
    ];
  } else if (name === "qft3") {
    circN = 3;
    circOps = [
      { g: "X", q: 2 },
      { g: "H", q: 0 },
      { g: "S", q: 0 },
      { g: "CZ", q: 1, t: 0 },
      { g: "H", q: 1 },
      { g: "CZ", q: 2, t: 1 },
      { g: "H", q: 2 },
      { g: "SWAP", q: 0, t: 2 },
    ];
  }
  syncQubitButtons();
  rend();
  renderLiveInspect();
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
  const B = qb();
  const sv = B && B.FastStatevector ? buildFastSv(circOps) : null;
  const probs = sv ? Array.from(sv.probabilities()) : buildCircuitInstance().probabilities();
  const qasm = generateQasm();
  const cid = circuitHashId(qasm);
  const dateStr = new Date().toLocaleDateString("tr-TR");

  const W = 960;
  const H = 560;
  const wireStart = 116;
  const colW = Math.min(72, Math.max(30, 760 / Math.max(1, circOps.length)));
  const wireTop = 128;
  const wireGap = Math.min(54, Math.max(22, 182 / Math.max(1, circN - 1)));

  let wiresSvg = "";
  for (let q = 0; q < circN; q++) {
    const y = wireTop + q * wireGap;
    wiresSvg += `<text x="72" y="${y + 4}" fill="#d1925c" font-family="monospace" font-size="12">q${q}</text>`;
    wiresSvg += `<line x1="${wireStart}" y1="${y}" x2="884" y2="${y}" stroke="rgba(236,231,221,0.22)" stroke-width="1.3"/>`;
  }

  let gatesSvg = "";
  circOps.forEach((op, i) => {
    const cx = wireStart + 24 + i * colW;
    const y = wireTop + op.q * wireGap;
    if (op.g === "CNOT" || op.g === "CZ" || op.g === "SWAP") {
      const yt = wireTop + op.t * wireGap;
      gatesSvg += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${yt}" stroke="#d1925c" stroke-width="1.8"/>`;
      gatesSvg += `<circle cx="${cx}" cy="${y}" r="4.5" fill="#d1925c"/>`;
      if (op.g === "CNOT") {
        gatesSvg += `<circle cx="${cx}" cy="${yt}" r="9" fill="#0f1015" stroke="#d1925c" stroke-width="1.8"/>`;
        gatesSvg += `<line x1="${cx - 5}" y1="${yt}" x2="${cx + 5}" y2="${yt}" stroke="#d1925c" stroke-width="1.8"/>`;
        gatesSvg += `<line x1="${cx}" y1="${yt - 5}" x2="${cx}" y2="${yt + 5}" stroke="#d1925c" stroke-width="1.8"/>`;
      } else if (op.g === "SWAP") {
        gatesSvg += `<text x="${cx}" y="${yt + 5}" text-anchor="middle" fill="#d1925c" font-family="monospace" font-size="14">×</text>`;
      } else {
        gatesSvg += `<circle cx="${cx}" cy="${yt}" r="4.5" fill="#6ba3be"/>`;
      }
    } else if (op.g === "CCX") {
      const yt = wireTop + op.t * wireGap;
      const yt2 = wireTop + op.t2 * wireGap;
      gatesSvg += `<line x1="${cx}" y1="${Math.min(y, yt, yt2)}" x2="${cx}" y2="${Math.max(y, yt, yt2)}" stroke="#d1925c" stroke-width="1.8"/>`;
      gatesSvg += `<circle cx="${cx}" cy="${y}" r="4.5" fill="#d1925c"/>`;
      gatesSvg += `<circle cx="${cx}" cy="${yt}" r="4.5" fill="#d1925c"/>`;
      gatesSvg += `<circle cx="${cx}" cy="${yt2}" r="9" fill="#0f1015" stroke="#d1925c" stroke-width="1.8"/>`;
    } else {
      const lbl = op.g === "RY" ? "Ry" : op.g === "RX" ? "Rx" : op.g === "RZ" ? "Rz" : op.g;
      gatesSvg += `<rect x="${cx - 13}" y="${y - 12}" width="26" height="24" rx="5" fill="#181a22" stroke="#d1925c" stroke-width="1.3"/>`;
      gatesSvg += `<text x="${cx}" y="${y + 4}" text-anchor="middle" fill="#f4f0e8" font-family="monospace" font-size="11" font-weight="600">${lbl}</text>`;
    }
  });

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
  <line x1="68" y1="336" x2="892" y2="336" stroke="rgba(255,255,255,0.08)"/>
  <text x="68" y="358" fill="#a6a095" font-family="monospace" font-size="11" letter-spacing="1.6">OLASILIK DAĞILIMI (TEORİK |⟨i|ψ⟩|²)</text>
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
window.composerUndo = composerUndo;
window.composerRedo = composerRedo;
window.copyCurrentExport = copyCurrentExport;
window.copyCircuitPermalink = copyCircuitPermalink;
window.downloadColabNotebook = downloadColabNotebook;

window.QuantumComposer = {
  getState: () => ({ n: circN, ops: circOps.slice() }),
  exportSvg: exportCircuitCardSvg,
  circuitHashId,
  loadState: (st) => {
    const clean = sanitizeComposerState(st);
    if (!clean) return;
    buildComposerUI();
    circN = clean.n;
    circOps = clean.ops;
    circScrubStep = null;
    syncQubitButtons();
    rend();
    renderLiveInspect();
    mc();
  },
};

// Auto-upgrade Module 02 immediately when script loads
buildComposerUI();
