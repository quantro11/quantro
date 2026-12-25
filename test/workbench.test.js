delete process.env.SUPABASE_URL;
delete process.env.SUPABASE_SERVICE_ROLE_KEY;

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const Quantro = require("../quantro.js");
const labArchive = require("../apifns/lab-archive.js");

function loadWorkbenchModules(extraWindow = {}) {
  const sandbox = {
    window: { Quantro, ...extraWindow },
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

function mockRes() {
  let code = 200;
  let data = null;
  const headers = {};
  return {
    setHeader(k, v) {
      headers[k] = v;
      return this;
    },
    status(c) {
      code = c;
      return this;
    },
    json(d) {
      data = d;
      return this;
    },
    get statusCode() {
      return code;
    },
    get body() {
      return data;
    },
  };
}

function makeReq(method = "GET", { body, ip } = {}) {
  const headers = {};
  if (ip) headers["x-forwarded-for"] = ip;
  return { method, body, headers, socket: { remoteAddress: "10.0.0.99" } };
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

test("MOD-01 Ki-Kare görevi gerçek simülatörle (K=16, df=15, χ²_crit≈25.00) uyumlu", () => {
  const mods = loadWorkbenchModules();
  const m2 = mods[1].missions.find((m) => m.id === "m2");
  assert.ok(m2 && Math.abs(m2.answer - 24.996) < 0.05);
});

test("Quantro çekirdeği — S, T ve Rz kapıları doğru faz dönüşümü üretir", () => {
  const qc = new Quantro.QuantumCircuit(1);
  qc.h(0).t(0).t(0).s(0); // T^2 = S, S^2 = Z, H Z |+> = |1>
  qc.h(0);
  const p = qc.probabilities();
  assert.ok(p[1] > 0.9999, `H·S·T²·H|0⟩ = |1⟩ olmalı, gelen p[1]=${p[1]}`);

  const qc2 = new Quantro.QuantumCircuit(1);
  qc2.h(0).rz(Math.PI, 0).h(0); // H·Rz(π)·H|0⟩ = ±i|1⟩
  assert.ok(qc2.probabilities()[1] > 0.9999);
});

test("MOD-02 readLive — çok kübitli kesin indirgenmiş yoğunluk matrisi entropisi", () => {
  // Ayrılabilir 3-kübit durum: H(0) ⊗ Bell(1,2) -> q0 dolanık DEĞİL (S(ρ_0) = 0)
  const sepMods = loadWorkbenchModules({
    QuantumComposer: {
      getState: () => ({
        n: 3,
        ops: [
          { g: "H", q: 0 },
          { g: "H", q: 1 },
          { g: "CNOT", q: 1, t: 2 },
        ],
      }),
    },
  });
  const sepS = parseFloat(sepMods[2].readLive().metrics[1].v);
  assert.ok(sepS < 0.01, `q0 ayrılabilirken S(ρ_0) ≈ 0 olmalı, gelen: ${sepS}`);

  // GHZ-4: q0 maksimal dolanık (S(ρ_0) = 1.0 ebit)
  const ghzMods = loadWorkbenchModules({
    QuantumComposer: {
      getState: () => ({
        n: 4,
        ops: [
          { g: "H", q: 0 },
          { g: "CNOT", q: 0, t: 1 },
          { g: "CNOT", q: 1, t: 2 },
          { g: "CNOT", q: 2, t: 3 },
        ],
      }),
    },
  });
  const ghzS = parseFloat(ghzMods[2].readLive().metrics[1].v);
  assert.ok(Math.abs(ghzS - 1.0) < 0.01, `GHZ-4 için S(ρ_0) = 1.0 olmalı, gelen: ${ghzS}`);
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

test("/api/lab-archive — GET/POST bellek yedeği, kapı temizleme, honeypot ve doğrulama", async () => {
  const rBad = mockRes();
  await labArchive(makeReq("POST", { body: { author: "A", title: "X", module_id: 99 } }), rBad);
  assert.equal(rBad.statusCode, 400);

  const rHp = mockRes();
  await labArchive(
    makeReq("POST", {
      body: { author: "Bot", title: "Spam", module_id: 1, website: "http://spam" },
    }),
    rHp,
  );
  assert.equal(rHp.statusCode, 200);
  assert.equal(rHp.body.persisted, false);

  const rOk = mockRes();
  await labArchive(
    makeReq("POST", {
      ip: "10.0.1.5",
      body: {
        author: "Dr. Test",
        title: "Bell Test Deneyi",
        module_id: 2,
        missions_done: 12,
        minutes_spent: 45,
        payload: {
          modId: 2,
          composer: {
            n: 2,
            ops: [
              { g: "H", q: 0 },
              { g: "EVIL", q: 0 },
              { g: "CNOT", q: 0, t: 1 },
            ],
          },
        },
      },
    }),
    rOk,
  );
  assert.equal(rOk.statusCode, 201);
  assert.equal(rOk.body.item.payload.composer.ops.length, 2); // EVIL gate stripped

  const rList = mockRes();
  await labArchive(makeReq("GET"), rList);
  assert.equal(rList.statusCode, 200);
  assert.equal(rList.body.source, "memory");
  assert.ok(rList.body.items.length >= 1);

  const rDel = mockRes();
  await labArchive(makeReq("DELETE"), rDel);
  assert.equal(rDel.statusCode, 405);
});

test("cloud-archive.js — XSS kaçışı ve JSON yedek doğrulama", () => {
  const sb = {
    window: {},
    document: {
      readyState: "complete",
      addEventListener: () => {},
      getElementById: () => null,
      querySelector: () => null,
    },
    location: { search: "", hash: "", origin: "https://x.test", pathname: "/quantro-lab.html" },
    URLSearchParams,
    setTimeout: () => 0,
    localStorage: { getItem: () => null, setItem: () => {} },
    Math,
    Number,
    String,
    Array,
    Object,
  };
  vm.runInNewContext(fs.readFileSync("lab/cloud-archive.js", "utf8"), sb);
  const escaped = sb.window.QuantroArchive.esc('<img src=x onerror="alert(1)">');
  assert.ok(!escaped.includes("<img") && escaped.includes("&lt;img"));

  const clean = sb.window.QuantroArchive.validateBackupObject({
    1: { seconds: 120, done: { m1: true, evil: true }, notebook: [{ ok: 1 }] },
    99: { seconds: 10 },
    __proto__: { polluted: true },
  });
  assert.deepEqual(Object.keys(clean), ["1"]);
  assert.deepEqual({ ...clean["1"].done }, { m1: true });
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

test("Anti-AI-Slop — Kokpit, Workbench, Arşiv ve Site Turu içinde ham UI emojisi yok", () => {
  const re = /🇹🇷|⚛|🔐|🌌|📈|🎯|📓|📸|📄|💡|✦|🔊|🔇|🕳|🐱|💀|🎲|📡|🌐|⏱/;
  for (const f of [
    "lab/cockpit.js",
    "lab/workbench.js",
    "lab/cloud-archive.js",
    "js/site-narrator.js",
  ]) {
    assert.ok(!re.test(fs.readFileSync(f, "utf8")), `${f} içinde ham emoji bulundu`);
  }
  const t10 = fs.readFileSync("lab/tool-10.js", "utf8");
  assert.ok(!/innerHTML\s*=[^;]*(?:💀|🐱)/.test(t10), "lab/tool-10.js butonunda ham emoji bulundu");
});

test("Yeni Rasathane, Benchmark ve HD Devre Kartı dosyaları hatasız & emojisiz", () => {
  const re = /🇹🇷|⚛|🔐|🌌|📈|🎯|📓|📸|📄|💡|✦|🔊|🔇|🕳|🐱|💀|🎲|📡|🌐|⏱/;
  for (const f of ["js/observatory.js", "js/research-bench.js", "css/observatory.css"]) {
    assert.ok(fs.existsSync(f), `${f} eksik`);
    assert.ok(!re.test(fs.readFileSync(f, "utf8")), `${f} içinde ham emoji bulundu`);
  }
  const idx = fs.readFileSync("index.html", "utf8");
  const ara = fs.readFileSync("arastirma.html", "utf8");
  assert.ok(idx.includes('id="qtr-observatory"'), "index.html içinde Canlı Rasathane eksik");
  assert.ok(ara.includes('id="qtr-research-bench"'), "arastirma.html içinde Benchmark eksik");
  assert.ok(
    fs.readFileSync("lab/tool-2.js", "utf8").includes("exportCircuitCardSvg"),
    "HD Devre Kartı exporter eksik",
  );
});
