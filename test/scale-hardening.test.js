// ═══════════════════════════════════════════════════════════
// Quantro · Ücretsiz Ölçeklendirme & Kötüye Kullanım Korumaları
// ═══════════════════════════════════════════════════════════
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const labArchive = require("../apifns/lab-archive.js");
const classroom = require("../apifns/classroom.js");
const health = require("../apifns/health.js");

const ROOT = path.resolve(__dirname, "..");

function mockRes() {
  const headers = {};
  return {
    statusCode: 200,
    headers,
    body: null,
    setHeader(k, v) {
      headers[k] = v;
    },
    status(c) {
      this.statusCode = c;
      return this;
    },
    json(b) {
      this.body = b;
      return this;
    },
  };
}

test("Edge CDN önbellek başlıkları (s-maxage + stale-while-revalidate) aktif", async () => {
  const rHealth = mockRes();
  await health({ method: "GET", headers: {}, socket: { remoteAddress: "10.0.0.2" } }, rHealth);
  assert.match(rHealth.headers["Cache-Control"], /s-maxage=10/);

  const rArch = mockRes();
  await labArchive(
    { method: "GET", url: "/api/lab-archive?limit=5&offset=0", query: { limit: "5" }, headers: {} },
    rArch,
  );
  assert.equal(rArch.statusCode, 200);
  assert.match(rArch.headers["Cache-Control"], /s-maxage=15/);
  assert.match(rArch.headers["Cache-Control"], /stale-while-revalidate=60/);

  const rCls = mockRes();
  await classroom(
    {
      method: "GET",
      url: "/api/classroom?code=QTR-NONE",
      query: { code: "QTR-NONE" },
      headers: {},
    },
    rCls,
  );
  assert.match(rCls.headers["Cache-Control"], /s-maxage=10/);
});

test("POST uçları önbelleğe alınmaz (no-store) ve sayfalama limitleri güvenli", async () => {
  const rPost = mockRes();
  await labArchive(
    {
      method: "POST",
      url: "/api/lab-archive",
      headers: { "x-forwarded-for": "10.9.9.1" },
      body: { author: "ScaleTest", title: "Valid Circuit", module_id: 2, missions_done: 3 },
      socket: { remoteAddress: "10.9.9.1" },
    },
    rPost,
  );
  assert.equal(rPost.headers["Cache-Control"], "no-store");
  assert.equal(rPost.statusCode, 201);

  const rPage = mockRes();
  await labArchive(
    {
      method: "GET",
      url: "/api/lab-archive?module_id=2&limit=1",
      query: { module_id: "2", limit: "1" },
      headers: {},
    },
    rPage,
  );
  assert.equal(rPage.statusCode, 200);
  assert.ok(rPage.body.items.length <= 1);
});

test("sw.js stale-while-revalidate ve supabase-scale-indexes.sql mevcut", () => {
  const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  assert.match(sw, /Stale-While-Revalidate|stale-while-revalidate/i);
  const sql = fs.readFileSync(path.join(ROOT, "supabase-scale-indexes.sql"), "utf8");
  assert.match(sql, /pg_column_size\(payload\)/);
  assert.match(sql, /idx_classroom_subs_submitted/);
});
