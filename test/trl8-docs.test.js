// ═══════════════════════════════════════════════════════════
// Quantro · TRL-8 Doküman, Yük Testi ve Pilot Paket Doğrulama
// ═══════════════════════════════════════════════════════════
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

test("TRL-8 uyum, Erciyes pilot ve Pre/Post-Test dosyaları eksiksiz & emojisiz", () => {
  const EMOJI_RE = /[\u{1F300}-\u{1FAFF}]/u;
  const files = [
    "docs/TRL8-UYUM-DOSYASI.md",
    "docs/ERCIYES-PILOT-DOSYASI.md",
    "docs/PRE-POST-TEST.md",
    "docs/PILOT-DAVET.md",
    "load/k6-quantro.js",
  ];
  for (const rel of files) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `${rel} eksik`);
    const txt = fs.readFileSync(full, "utf8");
    assert.ok(txt.length > 300, `${rel} beklenmedik derecede kısa`);
    assert.equal(EMOJI_RE.test(txt), false, `${rel} ham emoji içermemeli`);
  }

  const trl = fs.readFileSync(path.join(ROOT, "docs/TRL8-UYUM-DOSYASI.md"), "utf8");
  assert.match(trl, /classrooms/);
  assert.match(trl, /classroom_submissions/);
  assert.match(trl, /lab_experiments/);
  assert.match(trl, /KVKK/);
  assert.match(trl, /RPO/);
  assert.match(trl, /RTO/);

  const testDoc = fs.readFileSync(path.join(ROOT, "docs/PRE-POST-TEST.md"), "utf8");
  assert.match(testDoc, /Hake/);
  assert.match(testDoc, /1-B/);
  assert.match(testDoc, /10-B/);
});
