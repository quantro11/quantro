// ═══════════════════════════════════════════════════════════
// Quantro · TRL-9 Yönetişim, Akademik Atıf ve Durum Sayfası Testi
// ═══════════════════════════════════════════════════════════
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

test("TRL-9 yönetişim, atıf, güvenlik ve durum sayfası dosyaları eksiksiz & emojisiz", () => {
  const EMOJI_RE = /[\u{1F300}-\u{1FAFF}]/u;
  const files = [
    "CITATION.cff",
    "SECURITY.md",
    "CODE_OF_CONDUCT.md",
    "docs/TRL9-ISLETME-VE-OLCEKLEME.md",
    "status.html",
    "js/status-page.js",
    "CHANGELOG.md",
  ];
  for (const rel of files) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `${rel} eksik`);
    const txt = fs.readFileSync(full, "utf8");
    assert.ok(txt.length > 250, `${rel} beklenmedik derecede kısa`);
    assert.equal(EMOJI_RE.test(txt), false, `${rel} ham emoji içermemeli`);
  }

  const cff = fs.readFileSync(path.join(ROOT, "CITATION.cff"), "utf8");
  assert.match(cff, /cff-version:\s*1\.2\.0/);
  assert.match(cff, /license:\s*MIT/);

  const sec = fs.readFileSync(path.join(ROOT, "SECURITY.md"), "utf8");
  assert.match(sec, /RLS/);
  assert.match(sec, /48 saat/);

  const ops = fs.readFileSync(path.join(ROOT, "docs/TRL9-ISLETME-VE-OLCEKLEME.md"), "utf8");
  assert.match(ops, /SELECT/);
  assert.match(ops, /public\.classrooms/);
  assert.match(ops, /physics\.ed-ph/);
});
