"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const { spawnSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

test("benchmark waits for measured rows and never labels reduced simulations as larger backends", () => {
  function run(withBackends) {
    const rows = {
      innerHTML: "",
      attrs: {},
      setAttribute(k, v) {
        this.attrs[k] = v;
      },
    };
    const status = {};
    const csv = { addEventListener() {} };
    let pending;
    const lookup = {
      "#qres-bench-body": rows,
      "#qres-bench-status": status,
      "#qres-csv-btn": csv,
    };
    const ctx = {
      performance: {
        now: (() => {
          let t = 0;
          return () => (t += 0.25);
        })(),
      },
      document: { getElementById: () => ({ querySelector: (k) => lookup[k] || null }) },
      addEventListener() {},
      setTimeout(fn) {
        pending = fn;
      },
    };
    ctx.window = ctx;
    vm.createContext(ctx);
    vm.runInContext(read("quantro.js"), ctx);
    if (withBackends) vm.runInContext(read("quantro-backends.js"), ctx);
    vm.runInContext(read("js/research-bench.js"), ctx);
    assert.equal(rows.innerHTML, "");
    pending();
    assert.equal(rows.attrs["aria-busy"], "false");
    assert.equal(csv.disabled, false);
    return { rows: rows.innerHTML, status: status.textContent };
  }
  const full = run(true);
  assert.equal((full.rows.match(/data-benchmark-row/g) || []).length, 6);
  assert.match(full.rows, /GHZ-50.*?32 atış/s);
  assert.match(full.status, /6 devre ölçüldü/);
  assert.doesNotMatch(full.rows, /NaN|Infinity/);
  const limited = run(false);
  assert.equal((limited.rows.match(/data-benchmark-row/g) || []).length, 4);
  assert.doesNotMatch(limited.rows, /GHZ-50|GHZ-10/);
  assert.match(limited.status, /4\/6.*kullanılamıyor/);
});

test("claim verifier requires identical nonempty dictionary keys and publishes failed evidence", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "quantro-claims-qa-"));
  try {
    for (const dir of ["scripts", "data", "lab"]) fs.mkdirSync(path.join(tmp, dir));
    for (const p of [
      "scripts/verify-claims.mjs",
      "data/claims.json",
      ...["tr", "en", "fr", "es", "it", "ru", "ko", "ar"].map((l) => "lab/i18n-" + l + ".js"),
    ])
      fs.copyFileSync(path.join(root, p), path.join(tmp, p));
    const script =
      'globalThis.fetch=async()=>{throw Error("synthetic offline fixture")}; await import("./scripts/verify-claims.mjs");';
    const call = (...args) =>
      spawnSync(process.execPath, ["--input-type=module", "-e", script, "--", ...args], {
        cwd: tmp,
        encoding: "utf8",
      });
    const evidence = () =>
      JSON.parse(fs.readFileSync(path.join(tmp, "data/claims-evidence.json"), "utf8"));
    const loc = () =>
      evidence()
        .iddaialar.find((c) => c.id === "ilk-03")
        .kanitlar.find((e) => e.makineDogrulama === "i18n-8");
    assert.equal(call().status, 0);
    assert.match(loc().sonuc.deger, /8\/8.*209/);
    assert.equal(loc().durum, "dogrulandi");
    assert.equal(evidence().iddaialar.find((c) => c.id === "ilk-03").ozet.durum, "bilinmiyor");
    assert.equal(call("--check").status, 0);
    const fr = path.join(tmp, "lab/i18n-fr.js");
    fs.writeFileSync(fr, fs.readFileSync(fr, "utf8").replace('"ux.lab.heading":', '"wrong.key":'));
    assert.equal(call().status, 1);
    assert.equal(loc().durum, "DOGRULANMADI");
    assert.equal(call("--report-only").status, 0);
    assert.equal(loc().durum, "DOGRULANMADI");
    assert.ok(
      loc()
        .sonuc.kapsam.find((c) => c.lang === "fr")
        .missing.includes("ux.lab.heading"),
    );
    assert.ok(
      loc()
        .sonuc.kapsam.find((c) => c.lang === "fr")
        .extra.includes("wrong.key"),
    );
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("status panel reads actual nested evidence schema and never colors false or stale checks green", async () => {
  const source = read("js/status-page.js");
  const fresh = new Date().toISOString();
  async function fixture(uretim) {
    const target = {};
    const ctx = {
      document: {
        readyState: "complete",
        getElementById: (id) => (id === "qst-claims" ? target : null),
      },
      fetch: async () => ({
        ok: true,
        json: async () => ({
          uretim,
          iddaialar: [
            { id: "A", baslik: "<unsafe>", ozet: { durum: "DOGRULANMADI" } },
            { id: "B", baslik: "Case B", ozet: { durum: "dogrulandi" } },
            { id: "C", baslik: "Case C", ozet: { durum: "bilinmiyor" } },
          ],
        }),
      }),
    };
    vm.runInNewContext(source, ctx);
    await new Promise((resolve) => setImmediate(resolve));
    return target.innerHTML;
  }
  const current = await fixture(fresh);
  assert.match(current, /&lt;unsafe&gt;/);
  assert.match(current, /qst-badge err">doğrulanmadı/);
  assert.equal((current.match(/qst-badge ok">doğrulandı/g) || []).length, 1);
  const stale = await fixture("2020-01-01T00:00:00.000Z");
  assert.match(stale, /Kanıt eski/);
  assert.doesNotMatch(stale, /qst-badge ok/);
});
