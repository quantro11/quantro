"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const src = fs.readFileSync(require.resolve("../js/qtr-platform.js"), "utf8");
function fixture(fetchMock) {
  const elements = Object.fromEntries(
    ["tel-stream", "tel-entropy", "tel-latency", "tel-status"].map((id) => [
      id,
      { textContent: "—" },
    ]),
  );
  const handlers = {};
  let interval;
  let ticks = 0;
  let calls = 0;
  const doc = {
    hidden: false,
    getElementById: (id) => elements[id] || null,
    addEventListener: (name, fn) => (handlers[name] = fn),
  };
  const ctx = {
    window: {},
    document: doc,
    performance: { now: () => (ticks++ === 0 ? 100 : 107) },
    fetch: (path) => {
      assert.equal(path, "/api/anu?length=8");
      calls++;
      return fetchMock();
    },
    setInterval: (fn) => (interval = fn),
    setTimeout,
  };
  vm.runInNewContext(src, ctx);
  return {
    doc,
    elements,
    start: () => handlers.DOMContentLoaded(),
    poll: () => interval(),
    calls: () => calls,
  };
}
const flush = () => new Promise((resolve) => setImmediate(resolve));
const vals = (f) =>
  ["tel-status", "tel-stream", "tel-entropy", "tel-latency"].map((k) => f.elements[k].textContent);
test("successful short sample is exact, latency measured, entropy not invented", async () => {
  const f = fixture(async () => ({
    ok: true,
    json: async () => ({ success: true, data: [0, 1, 2, 3, 252, 253, 254, 255] }),
  }));
  f.start();
  await flush();
  assert.deepEqual(vals(f), [
    "Veri alındı · kaynak doğrulanmadı",
    "0x00010203FCFDFEFF",
    "—",
    "7 ms",
  ]);
});
test("failure or invalid data clears all measurements rather than fabricating", async () => {
  for (const fetchMock of [
    async () => ({ ok: false }),
    async () => ({ ok: true, json: async () => ({ success: true, data: [1] }) }),
    async () => ({
      ok: true,
      json: async () => ({ success: true, data: [1, 2, 3, 4, 5, 6, 7, -1] }),
    }),
    async () => {
      throw new Error("offline");
    },
  ]) {
    const f = fixture(fetchMock);
    f.start();
    await flush();
    assert.deepEqual(vals(f), ["Kaynak kullanılamıyor", "—", "—", "—"]);
  }
});
test("one in-flight request, hidden document does not fetch", async () => {
  let finish;
  const f = fixture(() => new Promise((resolve) => (finish = resolve)));
  f.start();
  await f.poll();
  assert.equal(f.calls(), 1);
  finish({ ok: false });
  await flush();
  f.doc.hidden = true;
  await f.poll();
  assert.equal(f.calls(), 1);
});
test("initial markup does not claim data or registry identity", () => {
  const html = fs.readFileSync(require.resolve("../index.html"), "utf8");
  assert.match(html, /id="tel-status">Henüz ölçülmedi/);
  assert.doesNotMatch(html, /7\.989 bits\/B|0x4F8A2B0E1C|pip install quantro|v1\.0\.0 Stable/);
  assert.match(html, /href="#qtr-observatory"/);
});
