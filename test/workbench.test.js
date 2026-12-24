const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const Quantro = require("../quantro.js");

function loadWorkbenchModules() {
  const sandbox = {
    window: { Quantro },
    document: {
      getElementById: () => null,
      querySelectorAll: () => [],
    },
    Math,
    Number,
    String,
    Array,
    Uint32Array,
    isFinite,
    parseInt,
  };
  vm.runInNewContext(fs.readFileSync("lab/workbench-data.js", "utf8"), sandbox);
  return sandbox.window.QWB_MODULES;
}

test("QWB_MODULES — 13 modül, 26 tarama ve 65 görev eksiksiz ve NaN üretmiyor", () => {
  const mods = loadWorkbenchModules();
  assert.ok(mods, "QWB_MODULES tanımlı olmalı");
  let sweeps = 0;
  let missions = 0;
  for (let id = 1; id <= 13; id++) {
    const m = mods[id];
    assert.ok(m, `Modül ${id} eksik`);
    assert.ok(m.estMinutes >= 30, `Modül ${id} >= 30 dk olmalı`);
    assert.ok(m.scenarios.length >= 2, `Modül ${id} en az 2 senaryo içermeli`);
    assert.ok(m.sweeps.length >= 2, `Modül ${id} en az 2 tarama içermeli`);
    assert.ok(m.missions.length >= 5, `Modül ${id} en az 5 görev içermeli`);
    missions += m.missions.length;

    const live = m.readLive();
    assert.equal(live.metrics.length, 4, `Modül ${id} 4 canlı metrik döndürmeli`);
    assert.ok(m.codeGen(live).length > 20, `Modül ${id} Python kodu üretmeli`);

    for (const sw of m.sweeps) {
      sweeps++;
      const xs = Array.from({ length: 20 }, (_, i) => sw.min + ((sw.max - sw.min) * i) / 19);
      const res = sw.run(xs, sw.secDefault);
      assert.ok(res.series.length >= 1, `Modül ${id} sweep ${sw.id} boş`);
      for (const s of res.series) {
        assert.equal(s.data.length, 20);
        for (const v of s.data) assert.ok(Number.isFinite(v), `NaN/Inf: mod ${id} ${sw.id}`);
      }
    }
  }
  assert.equal(sweeps, 26);
  assert.equal(missions, 65);
});

test("Quantum Composer — 2-kübit Grover algoritması |11> durumunu %100 bulur", () => {
  const qc = new Quantro.QuantumCircuit(2);
  qc.h(0).h(1).cz(0, 1).h(0).h(1).z(0).z(1).cz(0, 1).h(0).h(1);
  const probs = qc.probabilities();
  assert.ok(probs[3] > 0.999, `Grover |11> olasılığı ~1 olmalı, gelen: ${probs[3]}`);
});

test("Quantum Composer — 4-kübit GHZ-4 yalnızca |0000> ve |1111> üretir", () => {
  const qc = new Quantro.QuantumCircuit(4);
  qc.h(0).cx(0, 1).cx(1, 2).cx(2, 3);
  const probs = qc.probabilities();
  assert.ok(Math.abs(probs[0] - 0.5) < 1e-6);
  assert.ok(Math.abs(probs[15] - 0.5) < 1e-6);
  for (let i = 1; i < 15; i++) assert.ok(probs[i] < 1e-9);
});

test("PWA sw.js — ön-önbellekteki tüm dosyalar diskte mevcut", () => {
  const sw = fs.readFileSync("sw.js", "utf8");
  const refs = [...sw.matchAll(/"(\/[^"]+)"/g)].map((m) => m[1]);
  for (const r of refs) {
    if (r.startsWith("/api/")) continue;
    assert.ok(fs.existsSync(r.replace(/^\//, "")), `sw.js eksik dosya: ${r}`);
  }
});

test("Stüdyo Neural MP3 anlatım klipleri (26 TR + 7 EN = 33 dosya) mevcut", () => {
  const files = fs.readdirSync("audio/tour").filter((f) => f.endsWith(".mp3"));
  assert.equal(files.length, 33, `33 MP3 bekleniyordu, bulunan: ${files.length}`);
});
