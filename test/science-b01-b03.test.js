const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const read = (name) => fs.readFileSync(name, "utf8");
const load = (name, scope) => {
  const ctx = vm.createContext(scope);
  vm.runInContext(read(name), ctx);
  return ctx;
};
test("MOD12 fresh fire and mode reset never mix previous bins", async () => {
  const el = Object.fromEntries(
    Object.entries({ "ds-slit": 10, "ds-sep": 45, "ds-wave": 6, "ds-n": 200, "ds-speed": 16 }).map(
      ([k, value]) => [k, { value }],
    ),
  );
  el["ds-which"] = { checked: false };
  const document = {
    getElementById(id) {
      return (el[id] ||= {});
    },
  };
  const ctx = load("lab/tool-12.js", {
    document,
    t: (x) => x,
    clearTimeout() {},
    Qrng: { bytes: async () => new Uint8Array(4) },
  });
  vm.runInContext(
    "ds.cv={}; dsDraw=()=>{}; dsLaunch=()=>{}; ds.bins=new Array(ds.NB).fill(1); ds.shots=700;",
    ctx,
  );
  await vm.runInContext("dsFire()", ctx);
  assert.equal(vm.runInContext("ds.bins.reduce((a,b)=>a+b,0)", ctx), 0);
  vm.runInContext(
    "ds.bins[10]=2; ds.shots=2; ds.flying=true; document.getElementById('ds-which').checked=true; dsSet()",
    ctx,
  );
  assert.equal(vm.runInContext("ds.bins.reduce((a,b)=>a+b,0)", ctx), 0);
  assert.equal(vm.runInContext("ds.flying", ctx), false);
});
test("MOD13 terminal fair and biased distributions have correct variance", () => {
  const ctx = load("lab/tool-13.js", {});
  for (const [N, p] of [
    [1, 0.5],
    [1, 0.9],
    [100, 0.9],
    [160, 0.5],
  ]) {
    vm.runInContext(
      `qw.steps=${N}; qw.p=${p}; qw.observe=true; qwInit(); for(let i=0;i<qw.steps;i++)qwStep();`,
      ctx,
    );
    assert.ok(Math.abs(vm.runInContext("qw.cl.reduce((a,b)=>a+b,0)", ctx) - 1) < 1e-12);
    assert.ok(
      Math.abs(vm.runInContext("qwSigma(qw.cl,qw.steps)", ctx) - Math.sqrt(4 * N * p * (1 - p))) <
        1e-10,
    );
  }
});
test("MOD12 missing integer order and MOD13 live biased ensemble", () => {
  const el = {
    "ds-slit": { value: 10 },
    "ds-sep": { value: 45 },
    "ds-wave": { value: 6 },
    "ds-which": { checked: false },
    "qw-steps": { value: 100 },
    "qw-bias": { value: 90 },
    "qw-observe": { checked: true },
  };
  const window = {};
  load("lab/workbench-data.js", { window, document: { getElementById: (id) => el[id] } });
  const mods = window.QWB_MODULES;
  assert.equal(mods[12].readLive().metrics[1].v, "Yok");
  el["ds-slit"].value = 15;
  assert.equal(mods[12].readLive().metrics[1].v, "m = 3");
  assert.match(mods[12].codeGen(mods[12].readLive()), /slit_width_um=15/);
  assert.equal(mods[13].readLive().metrics[1].v, "6.00");
  assert.match(mods[13].codeGen(mods[13].readLive()), /bias=0.9, observe_every_step=True/);
});

test("MOD13 generated Python and browser coherent terminal ensembles agree", () => {
  const ctx = load("lab/tool-13.js", {});
  vm.runInContext(
    "qw.steps=20; qw.p=.7; qw.observe=false; qwInit(); for(let i=0;i<qw.steps;i++)qwStep()",
    ctx,
  );
  const q = Array.from(vm.runInContext("qwProb(qw.aUp,qw.aDn,qw.steps)", ctx));
  const { spawnSync } = require("node:child_process");
  const r = spawnSync(
    "python3",
    [
      "-c",
      "import json, socket, urllib.request\ndef blocked(*args, **kwargs): raise AssertionError('network forbidden')\nsocket.socket.connect=blocked\nurllib.request.urlopen=blocked\nfrom quantro.physics import quantum_walk\nprint(json.dumps(quantum_walk(20,bias=.7)))",
    ],
    {
      encoding: "utf8",
      env: { ...process.env, PYTHONPATH: "python", PYTHONDONTWRITEBYTECODE: "1" },
    },
  );
  assert.equal(r.status, 0, r.stderr);
  const expected = JSON.parse(r.stdout);
  q.forEach((p, i) => assert.ok(Math.abs(p - (expected.distribution[i - 20] || 0)) < 1e-12));
});
