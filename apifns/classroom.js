// ═══════════════════════════════════════════════════════════
// Quantro · /api/classroom — Öğretmen / Sınıf / Ödev Yönetimi
// Vercel Hobby 12 fonksiyon sınırını korumak için api/[...path].js
// üzerinden yönlendirilir. Supabase yoksa bellek içi yedek çalışır.
// ═══════════════════════════════════════════════════════════
const {
  supabaseAvailable,
  supabaseFetch,
  clientIp,
  rateLimiter,
  readJson,
} = require("../api/_lib");

const writeLimiter = rateLimiter(20, 15 * 60 * 1000);
const CODE_RE = /^QTR-[A-Z0-9]{4,8}$/;
const memClasses = new Map();
const memSubs = new Map();

function sanitizeModules(arr) {
  if (!Array.isArray(arr)) return [1, 2, 4];
  const uniq = [...new Set(arr.map((x) => Math.floor(Number(x))).filter((n) => n >= 1 && n <= 13))];
  return uniq.length ? uniq.slice(0, 13) : [1, 2, 4];
}

function sanitizeBreakdown(obj) {
  const out = {};
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return out;
  for (let i = 1; i <= 13; i++) {
    const val = Math.floor(Number(obj[String(i)]) || 0);
    if (val > 0) out[String(i)] = Math.min(5, val);
  }
  return out;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const url = new URL(req.url || "/api/classroom", "http://localhost");
  const op = (req.query && req.query.op) || url.searchParams.get("op") || "";
  const code = String((req.query && req.query.code) || url.searchParams.get("code") || "")
    .trim()
    .toUpperCase();

  // ── GET sınıf ve öğrenci ilerlemeleri ──
  if (req.method === "GET") {
    res.setHeader("Cache-Control", "public, s-maxage=10, stale-while-revalidate=30");
    if (!CODE_RE.test(code)) {
      return res.status(400).json({ ok: false, error: "invalid-code" });
    }
    const rawLimit = Number((req.query && req.query.limit) || url.searchParams.get("limit"));
    const limit = Number.isFinite(rawLimit)
      ? Math.max(1, Math.min(200, Math.floor(rawLimit)))
      : 200;
    const rawOffset = Number((req.query && req.query.offset) || url.searchParams.get("offset"));
    const offset = Number.isFinite(rawOffset)
      ? Math.max(0, Math.min(5000, Math.floor(rawOffset)))
      : 0;
    const up = await supabaseAvailable().catch(() => false);
    if (up) {
      try {
        const cr = await supabaseFetch(
          `/rest/v1/classrooms?select=code,title,teacher_name,institution,modules,created_at&code=eq.${encodeURIComponent(code)}&limit=1`,
        );
        if (cr.ok) {
          const classes = await cr.json();
          if (!classes.length) return res.status(404).json({ ok: false, error: "not-found" });
          const sr = await supabaseFetch(
            `/rest/v1/classroom_submissions?select=id,class_code,student_name,student_ref,missions_done,minutes_spent,module_breakdown,submitted_at&class_code=eq.${encodeURIComponent(code)}&order=missions_done.desc,submitted_at.desc&limit=${limit}&offset=${offset}`,
          );
          const submissions = sr.ok ? await sr.json() : [];
          return res
            .status(200)
            .json({ ok: true, source: "supabase", classroom: classes[0], submissions });
        }
      } catch (e) {}
    }
    const cls = memClasses.get(code);
    if (!cls) return res.status(404).json({ ok: false, error: "not-found" });
    const subs = (memSubs.get(code) || [])
      .slice()
      .sort((a, b) => (b.missions_done || 0) - (a.missions_done || 0))
      .slice(offset, offset + limit);
    return res.status(200).json({ ok: true, source: "memory", classroom: cls, submissions: subs });
  }

  // ── POST sınıf oluştur veya ödev gönder ──
  if (req.method === "POST") {
    if (!writeLimiter(clientIp(req))) {
      return res.status(429).json({ ok: false, error: "rate" });
    }
    const body = readJson(req);
    if (!body) return res.status(400).json({ ok: false, error: "bad-request" });
    if (body.website && String(body.website).length > 0) {
      return res.status(200).json({ ok: true, persisted: false });
    }

    const action = op || String(body.op || "");

    if (action === "create") {
      const title = String(body.title || "")
        .trim()
        .slice(0, 100);
      const teacher_name = String(body.teacher_name || "")
        .trim()
        .slice(0, 60);
      const institution = String(body.institution || "")
        .trim()
        .slice(0, 100);
      const modules = sanitizeModules(body.modules);
      const clsCode = CODE_RE.test(String(body.code || "").toUpperCase())
        ? String(body.code).toUpperCase()
        : "QTR-" + Math.random().toString(36).slice(2, 6).toUpperCase();

      if (title.length < 3 || teacher_name.length < 2) {
        return res.status(400).json({ ok: false, error: "validation" });
      }
      const cls = {
        code: clsCode,
        title,
        teacher_name,
        institution,
        modules,
        created_at: new Date().toISOString(),
      };

      const up = await supabaseAvailable().catch(() => false);
      if (up) {
        try {
          const r = await supabaseFetch("/rest/v1/classrooms", {
            method: "POST",
            headers: { Prefer: "return=representation" },
            body: JSON.stringify({ code: clsCode, title, teacher_name, institution, modules }),
          });
          if (r.ok) {
            const rows = await r.json().catch(() => []);
            return res.status(201).json({ ok: true, persisted: true, classroom: rows[0] || cls });
          }
        } catch (e) {}
      }
      memClasses.set(clsCode, cls);
      if (!memSubs.has(clsCode)) memSubs.set(clsCode, []);
      return res.status(201).json({ ok: true, persisted: false, classroom: cls });
    }

    if (action === "submit") {
      const class_code = String(body.class_code || "")
        .trim()
        .toUpperCase();
      const student_name = String(body.student_name || "")
        .trim()
        .slice(0, 60);
      const student_ref = String(body.student_ref || "")
        .trim()
        .slice(0, 32);
      const missions_done = Math.max(0, Math.min(65, Math.floor(Number(body.missions_done) || 0)));
      const minutes_spent = Math.max(
        0,
        Math.min(100000, Math.floor(Number(body.minutes_spent) || 0)),
      );
      const module_breakdown = sanitizeBreakdown(body.module_breakdown);

      if (!CODE_RE.test(class_code) || student_name.length < 2) {
        return res.status(400).json({ ok: false, error: "validation" });
      }
      const sub = {
        class_code,
        student_name,
        student_ref,
        missions_done,
        minutes_spent,
        module_breakdown,
        submitted_at: new Date().toISOString(),
      };

      const up = await supabaseAvailable().catch(() => false);
      if (up) {
        try {
          const r = await supabaseFetch("/rest/v1/classroom_submissions", {
            method: "POST",
            headers: { Prefer: "return=representation" },
            body: JSON.stringify(sub),
          });
          if (r.ok) {
            const rows = await r.json().catch(() => []);
            return res.status(201).json({ ok: true, persisted: true, submission: rows[0] || sub });
          }
        } catch (e) {}
      }
      if (!memSubs.has(class_code)) memSubs.set(class_code, []);
      memSubs.get(class_code).unshift(sub);
      return res.status(201).json({ ok: true, persisted: false, submission: sub });
    }

    return res.status(400).json({ ok: false, error: "unknown-op" });
  }

  return res.status(405).json({ ok: false, error: "method" });
};
