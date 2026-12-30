"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(require.resolve("../lab/cockpit.js"), "utf8");
const html = fs.readFileSync(require.resolve("../index.html"), "utf8");
const lab = fs.readFileSync(require.resolve("../quantro-lab.html"), "utf8");
const body = source.match(/function moduleFromHash\(hash\) \{[\s\S]*?\n  \}/)[0];
const context = vm.createContext({});
vm.runInContext(body, context);
test("canonical and legacy module hashes 1–13 preserve circuit suffix parsing", () => {
  for (let i = 1; i <= 13; i++) {
    assert.equal(context.moduleFromHash("#mod-" + i), i);
    assert.equal(context.moduleFromHash("#tb" + i), i);
  }
  assert.equal(context.moduleFromHash("#mod-2&ckt=abc_DEF-1"), 2);
  assert.equal(context.moduleFromHash("#tb2&ckt=abc_DEF-1"), 2);
  for (const invalid of ["", "#mod-0", "#tb14", "#mod-2x", "#bogus"]) {
    assert.equal(context.moduleFromHash(invalid), null);
  }
});
test("all 13 home module actions match canonical lab card order", () => {
  const bento = html.slice(html.indexOf('id="bento-section"'), html.indexOf('id="blog"'));
  const links = [...bento.matchAll(/href="quantro-lab\.html#mod-(\d+)"/g)].map((m) => Number(m[1]));
  assert.deepEqual(links, [2, 1, 4, 9, 5, 11, 12, 8, 10, 13, 6, 3, 7]);
  for (const id of links) assert.match(lab, new RegExp('id="tb' + id + '"'));
  assert.doesNotMatch(html, /href="quantro-lab\.html#tb\d+"/);
});
test("all visible static lab inputs have associated labels", () => {
  const ids = [...lab.matchAll(/<(?:input|select)\b[^>]*id="([^"]+)"/g)].map((m) => m[1]);
  for (const id of ids) {
    const field = lab.match(new RegExp('<(?:input|select)\\b[^>]*id="' + id + '"[^>]*>'))[0];
    assert.ok(
      lab.includes('for="' + id + '"') ||
        new RegExp("<label[^>]*>\\s*" + field.replace(/[.*+?^$${}()|[\]\\]/g, "\\$&")).test(lab),
      id,
    );
  }
  assert.equal(ids.length, 27);
});
test("lab canvas roles name and textual reference resolve to markup", () => {
  const canvases = [...lab.matchAll(/<canvas\b[^>]*>/g)].map((m) => m[0]);
  assert.equal(canvases.length, 10);
  for (const canvas of canvases) {
    if (canvas.includes('id="hero-canvas"')) {
      assert.match(canvas, /aria-hidden="true"/);
      continue;
    }
    assert.match(canvas, /role="img"/);
    for (const name of ["aria-labelledby", "aria-describedby"]) {
      const refs = canvas.match(new RegExp(name + '="([^"]+)"'))[1];
      for (const ref of refs.split(" ")) assert.ok(lab.includes('id="' + ref + '"'), ref);
    }
  }
});
