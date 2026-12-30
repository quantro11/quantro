// ═════════════════════════════════════════════════════════
// QUANTRO · E2E SMOKE + CSP DOĞRULAMASI (Playwright)
//   - Tüm sayfalar 200 döner ve boş gelmez
//   - Lab: 13 araç kartı, QRNG sim akışı, browser'da QuantumCircuit API
//   - Admin: giriş ekranı render
//   - CSP: vercel.json'daki politika "unsafe-eval" olmadan da
//     hiçbir sayfada ihlal üretmiyor (kaldırılabilirliği kanıtlanır)
//   Kurulum: devDependency playwright + `npx playwright install chromium`
// ═════════════════════════════════════════════════════════
const test = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const PAGES = [
  "/",
  "/index.html",
  "/hakkimizda.html",
  "/arastirma.html",
  "/simulasyon.html",
  "/blog.html",
  "/quantro-lab.html",
  "/classroom.html",
  "/ogretmen.html",
  "/qec.html",
  "/status.html",
  "/qtr-admin.html",
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
};

// vercel.json'daki CSP'yi okur; script-src'ten 'unsafe-eval'i çıkarır
function tightenedCsp() {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
  const header = cfg.headers.find((h) => h.source === "/(.*)");
  const csp = header.headers.find((h) => h.key === "Content-Security-Policy");
  const source = header.headers.find((h) => h.key === "Content-Security-Policy").value;
  if (source.includes("'unsafe-eval'")) {
    csp.value = source.replace("'unsafe-eval' ", "").replace(" 'unsafe-eval'", "");
  }
  return csp.value;
}

function startServer(csp) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const url = new URL(req.url, "http://x");
      let fp =
        decodeURIComponent(url.pathname) === "/"
          ? path.join(ROOT, "index.html")
          : path.join(ROOT, decodeURIComponent(url.pathname).replace(/^\//, ""));
      fs.stat(fp, (err, st) => {
        if (err || !st.isFile()) {
          res.statusCode = 404;
          res.end("not found");
          return;
        }
        if (csp) res.setHeader("Content-Security-Policy", csp);
        res.setHeader("Content-Type", MIME[path.extname(fp)] || "application/octet-stream");
        fs.createReadStream(fp).pipe(res);
      });
    });
    server.listen(0, () => resolve(server));
  });
}

let server, base, browser;

test.before(async () => {
  server = await startServer(tightenedCsp());
  base = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch();
});

test.after(async () => {
  if (browser) await browser.close();
  if (server) await new Promise((resolve) => server.close(resolve));
});

async function open(pathname, context) {
  const page = await context.newPage();
  const violations = [];
  const pageErrors = [];
  page.on("console", (m) => {
    if (m.type() === "error" && /Content Security Policy/i.test(m.text()))
      violations.push(m.text());
  });
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  const response = await page.goto(base + pathname, { waitUntil: "domcontentloaded" });
  assert.ok(
    response && response.ok(),
    `${pathname} HTTP ${response ? response.status() : "no response"}`,
  );
  return { page, violations, pageErrors, close: () => page.close() };
}

test("tüm sayfalar 200 döner ve başlık içerir", async () => {
  for (const p of PAGES) {
    const c = await browser.newContext();
    const r = await open(p, c);
    assert.equal(r.pageErrors.length, 0, `${p} sayfasında JS hatası: ${r.pageErrors.join("|")}`);
    const title = await r.page.title();
    assert.ok(title && title.length > 0, `${p} sayfası boş başlık`);
    assert.equal(
      r.violations.length,
      0,
      `${p} → CSP ihlali (unsafe-eval olmadan): ${r.violations.join("|")}`,
    );
    await r.close();
    await c.close();
  }
});

test("CSP: hiçbir sayfa unsafe-eval ihlali üretmez", async () => {
  const c = await browser.newContext();
  for (const p of PAGES) {
    const r = await open(p, c);
    assert.equal(
      r.violations.length,
      0,
      `${p} unsafe-eval'siz CSP ihlali: ${r.violations.join("|")}`,
    );
    await r.close();
  }
  await c.close();
});

test("ansayfa: hero + foot bölümleri render", async () => {
  const c = await browser.newContext();
  const r = await open("/", c);
  const hero = ((await r.page.textContent("h1")) || "").trim();
  assert.ok(hero.length > 3, `h1 boş/beklenmedik: "${hero}"`);
  const foot = await r.page.$("footer");
  assert.ok(foot, "footer yok");
  await r.close();
  await c.close();
});

test("lab: 13 araç kartı render", async () => {
  const c = await browser.newContext();
  const r = await open("/quantro-lab.html", c);
  const n = await r.page.$$eval(".tool-card", (el) => el.length);
  assert.equal(n, 13, "tool-card sayısı 13 olmalı");
  await r.close();
  await c.close();
});

test("lab: QRNG sim akışı çalışır (10x seri)", async () => {
  const c = await browser.newContext();
  const r = await open("/quantro-lab.html", c);
  const qsrc = r.page.locator("#qsrc");
  if (!(await qsrc.isVisible().catch(() => false))) {
    const dockBtn = r.page.locator('.qdock-item[data-mod="1"]');
    if ((await dockBtn.count()) > 0) await dockBtn.click();
    else await r.page.click(".tool-card:nth-child(2) .tool-header");
  }
  await qsrc.waitFor({ state: "visible", timeout: 10000 });
  await r.page.selectOption("#qsrc", "sim");
  await r.page.click('button[onclick="genQS()"]');
  await r.page.waitForFunction(
    () => {
      const qn = document.getElementById("qn");
      return qn && qn.textContent.trim() !== "—";
    },
    null,
    { timeout: 10000 },
  );
  const val = await r.page.textContent("#qn");
  assert.ok(Number(val) >= 1 && Number(val) <= 1000000, `#qn beklenmedik: ${val}`);
  await r.close();
  await c.close();
});

test("lab: browser içinde QuantumCircuit API (Bell: sadece |00>+|11>)", async () => {
  const c = await browser.newContext();
  const r = await open("/quantro-lab.html", c);
  const result = await r.page.evaluate(
    () =>
      new Promise((resolve) => {
        const run = () => {
          const Q = window.Quantro;
          const circ = Q.bellState(new Q.QuantumCircuit(2), 0, 1);
          const counts = Q.sampleDistribution(circ, 4000, 11);
          const keys = Object.keys(counts).map(Number).sort();
          return { ok: keys.join(",") === "0,3" && counts[0] + counts[3] === 4000, keys };
        };
        if (window.Quantro) return resolve(run());
        const s = document.createElement("script");
        s.src = "/quantro.js";
        s.onload = () => resolve(run());
        s.onerror = () => resolve({ ok: false, why: "quantro.js yüklenemedi" });
        document.head.appendChild(s);
      }),
  );
  assert.equal(result.ok, true, `Bell sonucu: ${JSON.stringify(result)}`);
  await r.close();
  await c.close();
});

test("admin: giriş ekranı render olur", async () => {
  const c = await browser.newContext();
  const r = await open("/qtr-admin.html", c);
  const visible = await r.page.$eval("#login-screen", (el) => getComputedStyle(el).display);
  assert.notEqual(visible, "none", "login ekranı kapalı");
  const hasPw = await r.page.$('input[type="password"]');
  assert.ok(hasPw, "parola alanı yok");
  await r.close();
  await c.close();
});

test("PWA: service worker ve manifest erişilebilir", async () => {
  const c = await browser.newContext();
  await open("/index.html", c).then((r) => r.close());
  const respons = await fetch(base + "/sw.js");
  assert.equal(respons.status, 200);
  const mani = await fetch(base + "/manifest.webmanifest");
  assert.equal(mani.status, 200);
  await c.close();
});

test("i18n: dil değişimi çalışır ve kalıcıdır", async () => {
  const c = await browser.newContext();
  const r = await open("/index.html", c);
  const lang0 = await r.page.evaluate(() => document.documentElement.lang);
  assert.equal(lang0, "tr", "varsayılan dil TR olmalı");
  const about0 = (await r.page.textContent('[data-i18n="nav.about"]')).trim();
  const enBtn = r.page.locator('.qtr-lang-switch .qtr-lang-btn:has-text("EN")');
  if ((await enBtn.count()) > 0 && (await enBtn.isVisible())) {
    await enBtn.click();
  } else {
    await r.page.click("#langbtn");
  }
  await r.page.waitForTimeout(150);
  const lang1 = await r.page.evaluate(() => document.documentElement.lang);
  const about1 = (await r.page.textContent('[data-i18n="nav.about"]')).trim();
  const lbl = await r.page.textContent("#langbtn");
  assert.equal(lang1, "en", "lang attr EN olmalı");
  assert.equal(about0, "Hakkımızda");
  assert.equal(about1, "About Us");
  assert.equal(lbl.trim(), "EN");
  assert.equal(r.violations.length, 0, `i18n değişiminde CSP ihlali: ${r.violations.join("|")}`);
  await r.page.reload({ waitUntil: "domcontentloaded" });
  const lang2 = await r.page.evaluate(() => document.documentElement.lang);
  assert.equal(lang2, "en", "seçim reload sonrası korunmalı (localStorage qlang)");
  await r.close();
  await c.close();
});

test("i18n: blog arayüzü de dil değişimini takip eder", async () => {
  const c = await browser.newContext();
  const r = await open("/blog.html", c);
  const hero0 = (await r.page.textContent('[data-blog-i18n="hero.ey"]')).trim();
  const home0 = (await r.page.textContent('[data-blog-i18n="nav.home"]')).trim();
  assert.equal(hero0, "Quantro · Araştırma Blogu", "blog varsayılan TR");
  assert.equal(home0, "← Ana Sayfa");
  await r.page.evaluate(() => {
    try {
      localStorage.setItem("qlang", "en");
    } catch (e) {}
  });
  await r.page.reload({ waitUntil: "domcontentloaded" });
  const hero1 = (await r.page.textContent('[data-blog-i18n="hero.ey"]')).trim();
  const home1 = (await r.page.textContent('[data-blog-i18n="nav.home"]')).trim();
  const sub = (await r.page.textContent('[data-blog-i18n="hero.sub"]')).trim();
  assert.equal(hero1, "Quantro · Research Blog", "blog arayüzü EN olmalı");
  assert.equal(home1, "← Home");
  assert.match(sub, /Quantum mechanics/i);
  assert.equal(r.violations.length, 0, `blog i18n CSP ihlali: ${r.violations.join("|")}`);
  await r.close();
  await c.close();
});

test("i18n: admin paneline düşer (TR/EN) ve çevirir", async () => {
  const c = await browser.newContext();
  const r = await open("/qtr-admin.html", c);
  const sub0 = (await r.page.textContent('[data-admin-i18n="login.sub"]')).trim();
  const btn0 = (await r.page.textContent('[data-admin-i18n="login.btn"]')).trim();
  assert.equal(sub0, "Yönetim Paneli · Gizli Erişim");
  assert.equal(btn0, "Sisteme Gir");
  await r.page.click("#langbtn");
  await r.page.waitForTimeout(100);
  const sub1 = (await r.page.textContent('[data-admin-i18n="login.sub"]')).trim();
  const btn1 = (await r.page.textContent('[data-admin-i18n="login.btn"]')).trim();
  const lbl = await r.page.textContent("#langbtn");
  assert.equal(sub1, "Admin Panel · Restricted Access", "admin giriş EN");
  assert.equal(btn1, "Sign In");
  assert.equal(lbl.trim(), "EN");
  assert.equal(r.violations.length, 0, `admin i18n CSP ihlali: ${r.violations.join("|")}`);
  await r.close();
  await c.close();
});

test("CWV: fcp/lcp/cls ölçümleri makul aralıkta (index + blog)", async () => {
  const c = await browser.newContext();
  for (const path of ["/index.html", "/blog.html"]) {
    const r = await open(path, c);
    await r.page.waitForTimeout(1300);
    const m = await r.page.evaluate(
      () =>
        new Promise((resolve) => {
          let lcp = 0,
            cls = 0,
            fcp = 0;
          try {
            const p = performance.getEntriesByType("paint");
            const f = p.find((e) => e.name === "first-contentful-paint");
            if (f) fcp = f.startTime;
          } catch (e) {}
          try {
            new PerformanceObserver((list) => {
              for (const e of list.getEntries())
                if (e.entryType === "largest-contentful-paint") lcp = e.startTime;
            }).observe({ type: "largest-contentful-paint", buffered: true });
          } catch (e) {}
          setTimeout(() => {
            try {
              const sh = performance
                .getEntriesByType("layout-shift")
                .filter((e) => !e.hadRecentInput);
              for (const e of sh) cls += e.value;
            } catch (e) {}
            resolve({
              fcp: Math.round(fcp),
              lcp: Math.round(lcp),
              cls: Math.round(cls * 1000) / 1000,
            });
          }, 1100);
        }),
    );
    assert.ok(m.fcp > 0 && m.fcp < 4000, `${path}: FCP ${m.fcp}ms aşırı yüksek`);
    assert.ok(m.lcp > 0 && m.lcp < 4000, `${path}: LCP ${m.lcp}ms aşırı yüksek`);
    assert.ok(m.cls < 0.1, `${path}: CLS ${m.cls} sınırda`);
    await r.close();
  }
  await c.close();
});

test("flagship: Observatory, Benchmark, MOD-02 Composer ve Classroom akışı çalışır", async () => {
  const c = await browser.newContext({ viewport: { width: 1440, height: 900 } });

  const home = await open("/index.html", c);
  await home.page.waitForSelector("#qtr-observatory");
  await home.page.waitForSelector("#qobs-canvas");
  assert.equal(home.pageErrors.length, 0, `index JS hatası: ${home.pageErrors.join("|")}`);
  await home.close();

  const res = await open("/arastirma.html", c);
  await res.page.waitForSelector("#qtr-research-bench");
  await res.page.waitForFunction(
    () => document.querySelectorAll("#qres-bench-body tr[data-benchmark-row]").length === 6,
    null,
    { timeout: 10000 },
  );
  const benchRows = await res.page.locator("#qres-bench-body tr").count();
  assert.equal(benchRows, 6, `benchmark satır sayısı 6 olmalı, gelen: ${benchRows}`);
  const benchTxt = (await res.page.textContent("#qres-bench-body")) || "";
  assert.match(benchTxt, /GHZ-50/, "50-kübit Clifford benchmark satırı görünmeli");
  assert.equal(res.pageErrors.length, 0, `arastirma JS hatası: ${res.pageErrors.join("|")}`);
  await res.close();

  const emb = await open("/quantro-lab.html?embed=1#mod-2", c);
  await emb.page.waitForSelector(".qcomp-shell");
  const hasEmbed = await emb.page.evaluate(() => document.body.classList.contains("qlab-embed"));
  assert.equal(hasEmbed, true, "?embed=1 modu body.qlab-embed eklemeli");
  const heroVis = await emb.page.locator("#hero").isVisible();
  assert.equal(heroVis, false, "?embed=1 modunda #hero gizlenmeli");
  await emb.close();

  const edu = await open("/ogretmen.html", c);
  await edu.page.waitForSelector("#qedu-embed-out");
  assert.equal(edu.pageErrors.length, 0, `ogretmen JS hatası: ${edu.pageErrors.join("|")}`);
  await edu.close();

  const qec = await open("/qec.html", c);
  await qec.page.waitForSelector("#qfr-mps-chi");
  const mpsChi = ((await qec.page.textContent("#qfr-mps-chi")) || "").trim();
  assert.equal(mpsChi, "2", `MPS GHZ-32 bağ boyutu 2 olmalı, gelen: ${mpsChi}`);
  const hwRows = await qec.page.locator("#qfr-hw-body tr").count();
  assert.equal(hwRows, 4, `4 donanım profili görünmeli, gelen: ${hwRows}`);
  await qec.page.click('[data-qec-err="X1"]');
  const syn = ((await qec.page.textContent("#qfr-syn")) || "").trim();
  const fidAfter = ((await qec.page.textContent("#qfr-fid-after")) || "").trim();
  assert.equal(syn, "11", `q1 X hatası sendromu 11 olmalı, gelen: ${syn}`);
  assert.equal(fidAfter, "100.0%", `QEC düzeltme sonrası fidelite 100.0% olmalı: ${fidAfter}`);
  assert.equal(qec.pageErrors.length, 0, `qec JS hatası: ${qec.pageErrors.join("|")}`);
  await qec.close();

  const st = await open("/status.html", c);
  await st.page.waitForSelector("#qst-services");
  await st.page.waitForSelector("#qst-refresh-btn");
  assert.equal(st.pageErrors.length, 0, `status JS hatası: ${st.pageErrors.join("|")}`);
  await st.close();

  const lab = await open("/quantro-lab.html#mod-2", c);
  await lab.page.waitForSelector(".qcomp-shell");
  const w = await lab.page
    .locator(".qcomp-shell")
    .evaluate((el) => el.getBoundingClientRect().width);
  assert.ok(w >= 500, `MOD-02 .qcomp-shell genişliği çöktü: ${w}px`);
  assert.equal(lab.pageErrors.length, 0, `MOD-02 JS hatası: ${lab.pageErrors.join("|")}`);
  await lab.close();

  const cls = await open("/classroom.html", c);
  await cls.page.waitForSelector("#qcls-create-form");
  await cls.page.fill("#qcls-title", "Fizik 301 CI");
  await cls.page.fill("#qcls-teacher", "Dr. CI");
  await cls.page.click('#qcls-create-form button[type="submit"]');
  await cls.page.waitForSelector("#qcls-dash", { state: "visible", timeout: 5000 });
  const meta = (await cls.page.textContent("#qcls-dash-meta")) || "";
  const m = meta.match(/QTR-[A-Z0-9]{4,8}/);
  assert.ok(m, `Classroom sınıf kodu üretilemedi: "${meta}"`);
  await cls.page.fill("#qcls-join-code", m[0]);
  await cls.page.fill("#qcls-stu-name", "Ogrenci CI");
  await cls.page.click('#qcls-stu-form button[type="submit"]');
  await cls.page.waitForFunction(
    () => (document.getElementById("qcls-tbody")?.textContent || "").includes("Ogrenci CI"),
    null,
    { timeout: 5000 },
  );
  assert.equal(cls.pageErrors.length, 0, `classroom JS hatası: ${cls.pageErrors.join("|")}`);
  await cls.close();

  await c.close();
});

test("workspace showcase: 320px, 390px and desktop cards are accessible and fit", async () => {
  for (const width of [320, 390, 1440]) {
    const c = await browser.newContext({ viewport: { width, height: 900 } });
    const r = await open("/index.html", c);
    const section = r.page.locator("#qtr-workspaces");
    await section.waitFor({ state: "visible" });
    const cards = await section.locator(".qtr-ws-card").count();
    assert.equal(cards, 3);
    for (const href of ["#bento-section", "ogretmen.html", "docs.html"]) {
      const link = section.locator('a[href="' + href + '"]');
      assert.equal(await link.count(), 1);
      assert.ok(await link.isVisible(), href);
    }
    const bounds = await section.locator(".qtr-ws-card").evaluateAll((items) =>
      items.map((el) => {
        const box = el.getBoundingClientRect();
        return { x: box.left, right: box.right, y: box.top };
      }),
    );
    assert.ok(bounds.every((b) => b.x >= 0 && b.right <= width + 1));
    if (width < 821) assert.ok(bounds[0].y < bounds[1].y && bounds[1].y < bounds[2].y);
    else assert.ok(bounds.every((b) => Math.abs(b.y - bounds[0].y) < 2));
    assert.equal(r.violations.length, 0, r.violations.join("|"));
    await r.close();
    await c.close();
  }
});
