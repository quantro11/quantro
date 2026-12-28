// ═══════════════════════════════════════════════════════════
// Quantro · /api/lab-archive — Lab Deney Arşivi & Liderlik
// Vercel Hobby 12 fonksiyon sınırını aşmamak için api/[...path].js
// üzerinden yönlendirilir. Supabase `lab_experiments` tablosu yoksa
// bellek içi yedek listeyle (persisted:false) güvenli çalışır.
// ═══════════════════════════════════════════════════════════
const {
  supabaseAvailable,
  supabaseFetch,
  clientIp,
  rateLimiter,
  readJson,
} = require("../api/_lib");

const postLimiter = rateLimiter(12, 15 * 60 * 1000);
const ALLOWED_GATES = new Set(["H", "X", "Y", "Z", "S", "T", "RY", "CNOT", "CZ"]);
const memArchive = [];

function sanitizePayload(raw, modId) {
  const out = { modId };
  if (!raw || typeof raw !== "object") return out;
  if (modId === 2 && raw.composer && Array.isArray(raw.composer.ops)) {
    const n = Math.max(2, Math.min(4, Math.floor(Number(raw.composer.n) || 2)));
    const ops = [];
    for (let i = 0; i < Math.min(64, raw.composer.ops.length); i++) {
      const op = raw.composer.ops[i];
      if (!op || typeof op !== "object") continue;
      const g = String(op.g || "").toUpperCase();
      if (!ALLOWED_GATES.has(g)) continue;
      const q = Math.floor(Number(op.q));
      if (!Number.isInteger(q) || q < 0 || q >= n) continue;
      if (g === "CNOT" || g === "CZ") {
        let t = Math.floor(Number(op.t));
        if (!Number.isInteger(t) || t < 0 || t >= n || t === q) t = (q + 1) % n;
        ops.push({ g, q, t });
      } else {
        ops.push({ g, q });
      }
    }
    out.composer = { n, ops };
  }
  return out;
}

module.exports = async function handler(req, res) {
  if (req.method === "GET") {
    res.setHeader("Cache-Control", "public, s-maxage=15, stale-while-revalidate=60");
    const url = new URL(req.url || "/api/lab-archive", "http://localhost");
    const rawLimit = Number((req.query && req.query.limit) || url.searchParams.get("limit"));
    const limit = Number.isFinite(rawLimit) ? Math.max(1, Math.min(40, Math.floor(rawLimit))) : 40;
    const rawOffset = Number((req.query && req.query.offset) || url.searchParams.get("offset"));
    const offset = Number.isFinite(rawOffset)
      ? Math.max(0, Math.min(1000, Math.floor(rawOffset)))
      : 0;
    const rawMod = Number((req.query && req.query.module_id) || url.searchParams.get("module_id"));
    const modFilter = Number.isInteger(rawMod) && rawMod >= 1 && rawMod <= 13 ? rawMod : null;

    const up = await supabaseAvailable().catch(() => false);
    if (up) {
      try {
        const filter = modFilter ? `&module_id=eq.${modFilter}` : "";
        const r = await supabaseFetch(
          `/rest/v1/lab_experiments?select=id,author,title,module_id,missions_done,minutes_spent,payload,created_at${filter}&order=missions_done.desc,created_at.desc&limit=${limit}&offset=${offset}`,
        );
        if (r.ok) {
          const rows = await r.json();
          return res.status(200).json({ ok: true, source: "supabase", items: rows });
        }
      } catch (e) {}
    }
    const items = memArchive
      .filter((x) => (modFilter ? x.module_id === modFilter : true))
      .slice()
      .sort((a, b) => (b.missions_done || 0) - (a.missions_done || 0))
      .slice(offset, offset + limit);
    return res.status(200).json({ ok: true, source: "memory", items });
  }

  res.setHeader("Cache-Control", "no-store");

  if (req.method === "POST") {
    if (!postLimiter(clientIp(req))) {
      return res.status(429).json({ ok: false, error: "rate" });
    }
    const body = readJson(req);
    if (!body) return res.status(400).json({ ok: false, error: "bad-request" });

    // Honeypot
    if (body.website && String(body.website).length > 0) {
      return res.status(200).json({ ok: true, persisted: false });
    }

    const author = String(body.author || "")
      .trim()
      .slice(0, 48);
    const title = String(body.title || "")
      .trim()
      .slice(0, 120);
    const module_id = Math.floor(Number(body.module_id));
    const missions_done = Math.max(0, Math.min(65, Math.floor(Number(body.missions_done) || 0)));
    const minutes_spent = Math.max(
      0,
      Math.min(100000, Math.floor(Number(body.minutes_spent) || 0)),
    );

    if (
      author.length < 2 ||
      title.length < 3 ||
      !Number.isInteger(module_id) ||
      module_id < 1 ||
      module_id > 13
    ) {
      return res.status(400).json({ ok: false, error: "validation" });
    }

    const safePayload = sanitizePayload(body.payload, module_id);
    if (JSON.stringify(safePayload).length > 8192) {
      return res.status(413).json({ ok: false, error: "payload-too-large" });
    }
    const record = {
      author,
      title,
      module_id,
      missions_done,
      minutes_spent,
      payload: safePayload,
    };

    const up = await supabaseAvailable().catch(() => false);
    if (up) {
      try {
        const r = await supabaseFetch("/rest/v1/lab_experiments", {
          method: "POST",
          headers: { Prefer: "return=representation" },
          body: JSON.stringify(record),
        });
        if (r.ok) {
          const rows = await r.json().catch(() => []);
          return res.status(201).json({ ok: true, persisted: true, item: rows[0] || record });
        }
      } catch (e) {}
    }

    const memItem = {
      id: "mem-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      ...record,
      created_at: new Date().toISOString(),
    };
    memArchive.unshift(memItem);
    if (memArchive.length > 100) memArchive.length = 100;
    return res.status(201).json({ ok: true, persisted: false, item: memItem });
  }

  return res.status(405).json({ ok: false, error: "method" });
};
