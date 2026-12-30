const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

test("MOD05 canvas uses reciprocal Gaussian widths with a consistent scale", () => {
  const paths = [];
  let path;
  const ctx = {
    clearRect() {},
    fillRect() {},
    beginPath() {
      path = [];
    },
    moveTo(x, y) {
      path.push([x, y]);
    },
    lineTo(x, y) {
      path.push([x, y]);
    },
    stroke() {
      paths.push(path);
    },
    fillText() {},
  };
  const canvas = { width: 400, height: 200, getContext: () => ctx };
  const sandbox = {
    window: {},
    document: { getElementById: () => canvas },
    t: (x) => x,
    setInterval: () => 0,
  };
  vm.runInNewContext(fs.readFileSync("lab/tool-5.js", "utf8"), sandbox);
  sandbox.drawHeis(1, 0.5);
  // Equal screen scale, ψ(x)/ψ(0)=exp(-1/4) at one standard deviation.
  assert.ok(Math.abs((60 - paths[0][210][1]) / 44 - Math.exp(-0.25)) < 1e-12);
  assert.ok(Math.abs((140 - paths[1][205][1]) / 44 - Math.exp(-0.25)) < 1e-12);
  paths.length = 0;
  sandbox.drawHeis(Math.SQRT1_2, Math.SQRT1_2);
  for (let x = 0; x < 400; x++) {
    assert.ok(Math.abs(60 - paths[0][x][1] - (140 - paths[1][x][1])) < 1e-12);
  }
});

test("MOD09 Bloch first render and pre-init presets preserve the north pole", () => {
  const ctx = new Proxy({}, { get: (obj, key) => obj[key] ?? (() => {}) });
  const elements = {
    "bloch-th": { value: "90" },
    "bloch-ph": { value: "0" },
    "bloch-theta": {},
    "bloch-phi": {},
    "bloch-readout": {},
    "bloch-canvas": { getContext: () => ctx, addEventListener() {} },
  };
  const sandbox = vm.createContext({
    window: {},
    document: { getElementById: (id) => elements[id] },
  });
  vm.runInContext(fs.readFileSync("lab/tool-9.js", "utf8"), sandbox);
  vm.runInContext("blochSet(0, 0); blochStart()", sandbox);
  assert.equal(vm.runInContext("bloch.th", sandbox), 0);
  assert.match(elements["bloch-readout"].innerHTML, /P\(\|0⟩\) = 1\.0000/);
  assert.match(elements["bloch-readout"].innerHTML, /P\(\|1⟩\) = 0\.0000/);
  vm.runInContext("blochSet(90, 90)", sandbox);
  assert.deepEqual(
    Array.from(vm.runInContext("bloch.vec(bloch.th, bloch.ph)", sandbox), (x) => Math.round(x)),
    [0, 1, 0],
  );
  assert.match(elements["bloch-readout"].innerHTML, /P\(\|1⟩\) = 0\.5000/);
});
