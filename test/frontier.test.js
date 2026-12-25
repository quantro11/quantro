// ═══════════════════════════════════════════════════════════
// Quantro Frontier · MPS (GHZ-32+), Transpiler, QEC, ZNE
// ve çoklu sağlayıcı (AWS Braket / IonQ) birim testleri
// ═══════════════════════════════════════════════════════════
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const F = require("../quantro-mps.js");
const B = require("../quantro-backends.js");

const ROOT = path.resolve(__dirname, "..");

test("MPSState — 32-kübit GHZ-32 kesin bağ boyutu χ=2 ve P(|0..0⟩)=P(|1..1⟩)=0.5", () => {
  const n = 32;
  const mps = new F.MPSState(n, 8);
  mps.h(0);
  for (let i = 0; i < n - 1; i++) mps.cxAdjacent(i);
  const p0 = mps.amplitudeOf("0".repeat(n)).prob;
  const p1 = mps.amplitudeOf("1".repeat(n)).prob;
  const pBad = mps.amplitudeOf("1" + "0".repeat(n - 1)).prob;
  assert.ok(Math.abs(p0 - 0.5) < 1e-10, `P(0..0)=${p0}`);
  assert.ok(Math.abs(p1 - 0.5) < 1e-10, `P(1..1)=${p1}`);
  assert.ok(pBad < 1e-12, `P(10..0)=${pBad}`);
  assert.equal(mps.maxBondDimension(), 2);
  assert.ok(mps.memoryBytes() < 8192, `MPS bellek çok büyük: ${mps.memoryBytes()} B`);
});

test("transpileCircuit — HH, XX, CX-CX sadeleştirme ve SWAP->3xCX / CCX eşdeğerliği", () => {
  const ops = [
    { g: "H", q: 0 },
    { g: "H", q: 0 },
    { g: "H", q: 0 },
    { g: "X", q: 1 },
    { g: "X", q: 1 },
    { g: "CNOT", q: 0, t: 1 },
    { g: "CNOT", q: 0, t: 1 },
    { g: "SWAP", q: 0, t: 1 },
  ];
  const res = F.transpileCircuit(2, ops, { decompose: true });
  assert.ok(res.removedGates >= 6, `en az 6 gereksiz kapı silinmeli: ${res.removedGates}`);

  // Orijinal vs transpiled devre fidelitesi = 1.0
  const svOrig = new B.FastStatevector(2);
  ops.forEach((op) => svOrig.applyOp(op));
  const svOpt = new B.FastStatevector(2);
  res.output.forEach((op) => svOpt.applyOp(op));
  assert.ok(svOrig.fidelity(svOpt) > 0.999999, "transpile edilmiş devre eşdeğer olmalı");

  // CCX (Toffoli) 15-kapılık native ayrıştırma doğrulaması
  const ccxRes = F.transpileCircuit(3, [
    { g: "X", q: 0 },
    { g: "X", q: 1 },
    { g: "CCX", q: 0, t: 1, t2: 2 },
  ]);
  const svC1 = new B.FastStatevector(3).x(0).x(1).ccx(0, 1, 2);
  const svC2 = new B.FastStatevector(3);
  ccxRes.output.forEach((op) => svC2.applyOp(op));
  assert.ok(svC1.fidelity(svC2) > 0.999999, "CCX ayrıştırma fidelitesi 1.0 olmalı");
});

test("3-Kübit Bit-Flip QEC — q0, q1, q2 X hatalarının tamamını %100 kurtarır", () => {
  const cases = [
    { q: null, syn: "00" },
    { q: 0, syn: "10" },
    { q: 1, syn: "11" },
    { q: 2, syn: "01" },
  ];
  for (const c of cases) {
    const r = F.runQecBitFlip(c.q, "X", Math.PI / 3);
    assert.equal(r.syndrome, c.syn, `q=${c.q} sendrom yanlış`);
    assert.ok(r.fidelityAfter > 0.999999, `q=${c.q} kurtarma sonrası fidelite=1 olmalı`);
  }
  const zErr = F.runQecBitFlip(1, "Z", Math.PI / 3);
  assert.equal(zErr.syndrome, "00");
  assert.ok(zErr.fidelityAfter < 0.9, "Bit-flip kodu Z faz hatasını yakalayamaz (dürüst fizik)");
});

test("ZNE Richardson ekstrapolasyonu ve çoklu sağlayıcı çıktıları", () => {
  const zne = F.computeZneRichardson(0.03);
  assert.ok(zne.zneFidelity > zne.rawFidelity, "ZNE ham fideliteden daha yüksek olmalı");
  const ops = [
    { g: "H", q: 0 },
    { g: "CNOT", q: 0, t: 1 },
  ];
  assert.match(F.toAwsBraket(2, ops), /braket\.circuits/);
  const ionq = JSON.parse(F.toIonQ(2, ops));
  assert.equal(ionq.qubits, 2);
  assert.equal(ionq.body.circuit.length, 2);
});

test("Frontier dosyalarında ham UI emojisi yok", () => {
  const EMOJI_RE = /[\u{1F300}-\u{1FAFF}]/u;
  for (const rel of ["quantro-mps.js", "js/qec-studio.js", "qec.html"]) {
    const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.equal(EMOJI_RE.test(src), false, `${rel} ham emoji içermemeli`);
  }
});
