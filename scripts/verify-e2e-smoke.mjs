/* ═══════════════════════════════════════════════════════════════════
   Quantro · Masaüstü Playwright E2E Smoke Doğrulaması
   Çalıştırma: node scripts/verify-e2e-smoke.mjs
   Kontroller:
     · index.html: #qtr-observatory & #qobs-canvas görünür, 0 JS hatası
     · arastirma.html: #qtr-research-bench & 6 satırlı tablo
     · quantro-lab.html#mod-2: .qcomp-shell >= 500px (180px çökmesi yok)
     · classroom.html: öğretmen/öğrenci formları & sınıf oluşturma akışı
   ═══════════════════════════════════════════════════════════════════ */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const ROOT = process.cwd();
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".mp3": "audio/mpeg",
  ".webmanifest": "application/manifest+json",
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  const fp = path.join(ROOT, urlPath === "/" ? "index.html" : urlPath);
  if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
    res.writeHead(404);
    res.end("Not found");
    return;
  }
  res.writeHead(200, { "Content-Type": MIME[path.extname(fp)] || "application/octet-stream" });
  fs.createReadStream(fp).pipe(res);
});

await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (err) => errors.push(err.message));

try {
  await page.goto(`${base}/index.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#qtr-observatory");
  await page.waitForSelector("#qobs-canvas");

  await page.goto(`${base}/arastirma.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#qtr-research-bench");
  const benchRows = await page.locator("#qres-bench-body tr").count();
  if (benchRows !== 6) throw new Error(`Expected 6 benchmark rows, got ${benchRows}`);

  await page.goto(`${base}/quantro-lab.html#mod-2`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector(".qcomp-shell");
  const w = await page.locator(".qcomp-shell").evaluate((el) => el.getBoundingClientRect().width);
  if (w < 500) throw new Error(`MOD-02 .qcomp-shell collapsed to ${w}px`);

  await page.goto(`${base}/classroom.html`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#qcls-create-form");
  await page.waitForSelector("#qcls-stu-form");
  await page.fill("#qcls-title", "Fizik 301 Smoke");
  await page.fill("#qcls-teacher", "Dr. Smoke");
  await page.click('#qcls-create-form button[type="submit"]');
  await page.waitForSelector("#qcls-dash", { state: "visible", timeout: 5000 });
  const dashMeta = (await page.textContent("#qcls-dash-meta")) || "";
  const codeMatch = dashMeta.match(/QTR-[A-Z0-9]{4,8}/);
  if (!codeMatch) {
    throw new Error(`Classroom create failed, meta="${dashMeta}"`);
  }
  await page.fill("#qcls-join-code", codeMatch[0]);
  await page.fill("#qcls-stu-name", "Ogrenci Smoke");
  await page.click('#qcls-stu-form button[type="submit"]');
  await page.waitForFunction(
    () => (document.getElementById("qcls-tbody")?.textContent || "").includes("Ogrenci Smoke"),
    null,
    { timeout: 5000 },
  );

  if (errors.length) throw new Error(`Page errors: ${errors.join(" | ")}`);
  console.log(`E2E SMOKE OK | benchRows=${benchRows} | qcompWidth=${Math.round(w)}px | errors=0`);
} finally {
  await browser.close();
  server.close();
}
