delete process.env.SUPABASE_URL;
delete process.env.SUPABASE_SERVICE_ROLE_KEY;

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const classroom = require("../apifns/classroom.js");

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

function makeReq(method = "GET", { body, query, url, ip } = {}) {
  const headers = {};
  if (ip) headers["x-forwarded-for"] = ip;
  return {
    method,
    body,
    query: query || {},
    url: url || "/api/classroom",
    headers,
    socket: { remoteAddress: "10.0.0.42" },
  };
}

test("classroom API — sınıf oluşturma, öğrenci gönderimi ve listeleme", async () => {
  const bad = mockRes();
  await classroom(makeReq("GET", { query: { code: "BAD" } }), bad);
  assert.equal(bad.statusCode, 400);

  const rCreate = mockRes();
  await classroom(
    makeReq("POST", {
      query: { op: "create" },
      ip: "10.2.2.1",
      body: {
        code: "QTR-AB12",
        title: "FIZ-204 Kuantum Giris",
        teacher_name: "Dr. Test",
        institution: "Erciyes",
        modules: [1, 2, 4, 99],
      },
    }),
    rCreate,
  );
  assert.equal(rCreate.statusCode, 201);
  assert.deepEqual(rCreate.body.classroom.modules, [1, 2, 4]);

  const rSub = mockRes();
  await classroom(
    makeReq("POST", {
      query: { op: "submit" },
      ip: "10.2.2.1",
      body: {
        class_code: "QTR-AB12",
        student_name: "Zeynep Test",
        student_ref: "2026001",
        missions_done: 14,
        minutes_spent: 55,
        module_breakdown: { 1: 5, 2: 5, 4: 4, 99: 9 },
      },
    }),
    rSub,
  );
  assert.equal(rSub.statusCode, 201);
  assert.equal(rSub.body.submission.missions_done, 14);
  assert.deepEqual(rSub.body.submission.module_breakdown, { 1: 5, 2: 5, 4: 4 });

  const rGet = mockRes();
  await classroom(makeReq("GET", { query: { code: "QTR-AB12" } }), rGet);
  assert.equal(rGet.statusCode, 200);
  assert.equal(rGet.body.submissions.length, 1);
  assert.equal(rGet.body.submissions[0].student_name, "Zeynep Test");

  const rDel = mockRes();
  await classroom(makeReq("DELETE"), rDel);
  assert.equal(rDel.statusCode, 405);
});

test("classroom.html & docs/TUBITAK-ONEPAGER.md mevcut ve tutarlı", () => {
  const html = fs.readFileSync("classroom.html", "utf8");
  assert.ok(html.includes("qcls-create-form") && html.includes("qcls-stu-form"));
  assert.ok(fs.existsSync("supabase-classroom.sql"));
  assert.ok(fs.existsSync("docs/TUBITAK-ONEPAGER.md"));
});
