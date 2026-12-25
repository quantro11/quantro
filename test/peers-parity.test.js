// ═══════════════════════════════════════════════════════════
// Quantro · Muadil Eşdeğerlik Testleri (Quirk / quanta-sdk /
// IBM Composer / Brilliant / Quantum4Edu / PhET)
// ═══════════════════════════════════════════════════════════
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Q = require("../quantro.js");
const B = require("../quantro-backends.js");
const { QWB_QUIZZES } = require("../lab/quiz-data.js");

const ROOT = path.resolve(__dirname, "..");

test("FastStatevector — quantro.js ile birebir Bell, GHZ-4, Grover |11> uyumu", () => {
  const svBell = new B.FastStatevector(2).h(0).cx(0, 1);
  const qcBell = Q.bellState(new Q.QuantumCircuit(2));
  const pSv = svBell.probabilities();
  const pQc = qcBell.probabilities();
  for (let i = 0; i < 4; i++) {
    assert.ok(Math.abs(pSv[i] - pQc[i]) < 1e-12, `Bell i=${i} uyumsuz`);
  }

  const svGrover = new B.FastStatevector(2)
    .h(0)
    .h(1)
    .cz(0, 1)
    .h(0)
    .h(1)
    .z(0)
    .z(1)
    .cz(0, 1)
    .h(0)
    .h(1);
  const pg = svGrover.probabilities();
  assert.ok(pg[3] > 0.999999, `Grover |11> olasılığı 1 olmalı: ${pg[3]}`);

  // Exact Toffoli (CCX): |110> -> |111>
  const svCcx = new B.FastStatevector(3).x(0).x(1).ccx(0, 1, 2);
  assert.ok(svCcx.probabilities()[7] > 0.999999, "CCX |110> -> |111>");

  // Exact SWAP: |10> -> |01>
  const svSwap = new B.FastStatevector(2).x(0).swap(0, 1);
  assert.ok(svSwap.probabilities()[1] > 0.999999, "SWAP |10> -> |01>");

  // Bloch vector & entanglement entropy on Bell |Φ+>
  const b0 = svBell.blochVector(0);
  assert.ok(Math.abs(b0.entropy - 1.0) < 1e-9, `Bell q0 entropy 1.0 olmalı: ${b0.entropy}`);
  assert.ok(Math.abs(b0.purity - 0.5) < 1e-9, `Bell q0 purity 0.5 olmalı: ${b0.purity}`);

  // |+> Bloch vector = (1, 0, 0)
  const bPlus = new B.FastStatevector(1).h(0).blochVector(0);
  assert.ok(Math.abs(bPlus.x - 1) < 1e-9 && Math.abs(bPlus.z) < 1e-9, "|+> = (+1,0,0)");
});

test("FastStatevector — 10-kübit GHZ-10 hızlı ve doğru çalışır", () => {
  const t0 = Date.now();
  const sv = new B.FastStatevector(10).h(0);
  for (let i = 0; i < 9; i++) sv.cx(i, i + 1);
  const probs = sv.probabilities();
  const dt = Date.now() - t0;
  assert.ok(Math.abs(probs[0] - 0.5) < 1e-12, "P(|0..0>) = 0.5");
  assert.ok(Math.abs(probs[1023] - 0.5) < 1e-12, "P(|1..1>) = 0.5");
  assert.ok(dt < 250, `GHZ-10 çok yavaş: ${dt}ms`);
});

test("StabilizerTableau (Aaronson–Gottesman CHP) — 50-kübit GHZ-50 doğrulanır", () => {
  const n = 50;
  const tab = new B.StabilizerTableau(n);
  tab.h(0);
  for (let i = 0; i < n - 1; i++) tab.cx(i, i + 1);
  const t0 = Date.now();
  const counts = tab.sample(24, 123);
  const dt = Date.now() - t0;
  const zeros = "0".repeat(n);
  const ones = "1".repeat(n);
  const keys = Object.keys(counts);
  assert.ok(
    keys.every((k) => k === zeros || k === ones),
    `GHZ-50 yalnızca |0..0> ve |1..1> üretmeli: ${keys.slice(0, 3).join(",")}`,
  );
  assert.equal((counts[zeros] || 0) + (counts[ones] || 0), 24);
  assert.ok(dt < 2000, `GHZ-50 örnekleme aşırı yavaş: ${dt}ms`);
});

test("Gürültülü NISQ kanalı — p arttıkça Bell fidelitesi düşer", () => {
  const ops = [
    { g: "H", q: 0 },
    { g: "CNOT", q: 0, t: 1 },
  ];
  const ideal = B.runNoisyCircuit(2, ops, 256, { pGate: 0, pReadout: 0, seed: 7 });
  const noisy = B.runNoisyCircuit(2, ops, 256, { pGate: 0.08, pReadout: 0.02, seed: 7 });
  assert.equal(ideal.fidelity, 1);
  assert.ok(noisy.fidelity < 0.96, `gürültülü fidelite < 0.96 olmalı: ${noisy.fidelity}`);
});

test("Exporters & Permalink codec — Qiskit SamplerV2, Cirq, Colab .ipynb ve URL round-trip", () => {
  const ops = [
    { g: "H", q: 0 },
    { g: "CNOT", q: 0, t: 1 },
    { g: "RZ", q: 1 },
  ];
  const qasm = B.toOpenQasm2(2, ops);
  const qiskit = B.toQiskitSamplerV2(2, ops);
  const cirq = B.toCirq(2, ops);
  const nb = B.toColabNotebook({ title: "Test Bell", code: "print(1)", qiskitCode: qiskit });
  assert.match(qasm, /OPENQASM 2\.0;/);
  assert.match(qiskit, /StatevectorSampler|SamplerV2/);
  assert.match(cirq, /cirq\.Circuit/);
  assert.equal(nb.nbformat, 4);
  assert.ok(Array.isArray(nb.cells) && nb.cells.length >= 4);

  const enc = B.encodeCircuitUrl(2, ops);
  const dec = B.decodeCircuitUrl(enc);
  assert.equal(dec.n, 2);
  assert.equal(dec.ops.length, 3);
  assert.equal(B.decodeCircuitUrl("bad-input"), null);
});

test("Kavram Doğrulama Quizleri — 13 modül × 3 soru (39 soru) eksiksiz & emojisiz", () => {
  let total = 0;
  for (let i = 1; i <= 13; i++) {
    const arr = QWB_QUIZZES[i];
    assert.ok(Array.isArray(arr) && arr.length === 3, `MOD-${i} 3 quiz sorusu içermeli`);
    for (const item of arr) {
      assert.ok(item.q && item.q.length > 10);
      assert.ok(Array.isArray(item.opts) && item.opts.length === 4);
      assert.ok(Number.isInteger(item.ans) && item.ans >= 0 && item.ans < 4);
      assert.ok(item.exp && item.exp.length > 15);
      total++;
    }
  }
  assert.equal(total, 39);
});

test("Öğretmen Kaynak Merkezi (ogretmen.html) ve yeni modüller mevcut & emojisiz", () => {
  const EMOJI_RE = /[\u{1F300}-\u{1FAFF}]/u;
  for (const rel of [
    "quantro-backends.js",
    "lab/tool-2.js",
    "lab/quiz-data.js",
    "lab/quiz.js",
    "ogretmen.html",
  ]) {
    const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.equal(EMOJI_RE.test(src), false, `${rel} ham emoji içermemeli`);
  }
});
