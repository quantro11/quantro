const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const read = (n) => fs.readFileSync(path.join(__dirname, "..", n), "utf8");

function fixture(saved, entries = [], titleKey) {
  const events = [];
  const listeners = {};
  const storage = new Map([["qlang", saved]]);
  const root = { lang: "tr", dir: "ltr" };
  const nodes = entries.map((key) => ({ dataset: { i18nText: key }, textContent: "" }));
  const btn = { textContent: "", title: "" };
  const document = {
    documentElement: root,
    body: { dataset: { uxTitleKey: titleKey } },
    title: "",
    readyState: "complete",
    getElementById: (id) => (id === "langbtn" ? btn : null),
    querySelectorAll: (selector) => (selector === "[data-i18n-text]" ? nodes : []),
    querySelector: () => null,
    addEventListener: (type, fn) => (listeners[type] ||= []).push(fn),
    dispatchEvent: (event) => {
      events.push(event);
      for (const fn of listeners[event.type] || []) fn(event);
    },
    createElement: () => ({}),
  };
  const ctx = {
    document,
    URLSearchParams,
    location: { search: "" },
    localStorage: { getItem: (k) => storage.get(k), setItem: (k, v) => storage.set(k, v) },
    CustomEvent: class {
      constructor(type, props) {
        this.type = type;
        this.detail = props.detail;
      }
    },
    setTimeout: (fn) => {
      fn();
    },
    clearTimeout: () => {},
    console,
  };
  ctx.window = ctx;
  const v = vm.createContext(ctx);
  document.head = {
    appendChild: (script) => {
      if (!/^lab\/i18n-(en|fr|tr|es|it|ru|ko|ar)\.js$/.test(script.src))
        throw Error("Unexpected resource");
      vm.runInContext(read(script.src), v);
      script.onload();
    },
  };
  return { v, ctx, document, nodes, events, btn };
}

test("Homepage product TR/EN mappings are coherent and published locale changes once", () => {
  const keys = [
    "ux.home.eyebrow",
    "ux.home.titleA",
    "ux.home.titleB",
    "ux.home.desc",
    "ux.home.firstCta",
    "ux.home.teacherCta",
    "ux.home.devCta",
    "ux.home.modulesCta",
    "ux.locale.partial",
  ];
  const f = fixture("tr", keys, "ux.home.documentTitle");
  const src = read("app.js").split("/* ══ NAV + MOBILE MENU + REVEAL ══ */")[0];
  vm.runInContext(src, f.v);
  assert.equal(f.nodes[1].textContent, "Kuantumu tarayıcında dene.");
  assert.equal(f.nodes[4].textContent, "İlk deneyini yap →");
  assert.equal(f.document.documentElement.lang, "tr");
  f.ctx.setLang("en");
  assert.equal(f.document.documentElement.lang, "en");
  assert.equal(f.nodes[1].textContent, "Try quantum in your browser.");
  assert.equal(f.nodes[4].textContent, "Run your first experiment →");
  assert.match(f.nodes[8].textContent, /may remain/);
  assert.match(f.document.title, /Quantum and astrophysics lab/);
  assert.equal(f.events.at(-1).detail.lang, "en");
  f.ctx.setLang("tr");
  assert.equal(f.nodes[1].textContent, "Kuantumu tarayıcında dene.");
});

test("Lab boot restores saved EN and emits actual locale only after its dictionary is loaded", async () => {
  const f = fixture("en");
  const core = read("lab-core.js");
  const i18n = core
    .split("/* ══ I18N (TR — fallback çekirdek) ══ */")[1]
    .split("/* ══ SHARED HELPERS ══ */")[0];
  vm.runInContext(i18n, f.v);
  const boot = core.split("/* ══ BOOT ══ */")[1];
  vm.runInContext(boot, f.v);
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(f.document.documentElement.lang, "en");
  assert.equal(f.btn.textContent, "EN");
  assert.equal(f.events.at(-1).detail.lang, "en");
  // Dynamic shell follows the applied document locale, not a stale storage value.
  assert.match(read("lab/workbench-i18n.js"), /document\.documentElement\.lang \|\| "tr"/);
  assert.match(
    read("lab/workbench-i18n.js"),
    /addEventListener\("quantro:language-change", applyCockpitI18n\)/,
  );
  assert.doesNotMatch(read("lab/workbench-i18n.js"), /localStorage\.getItem\("qlang"\)/);
});

test("The reader pages skip global entropy canvas and the two tour anchors are in flow", () => {
  for (const page of ["docs.html", "hakkimizda.html", "basarilar.html"]) {
    assert.match(read(page), /<body class="qtr-reader-page"/);
  }
  let canvasCreated = false;
  const w = { matchMedia: () => ({ matches: false }) };
  vm.runInNewContext(read("js/entropy.js"), {
    window: w,
    location: { search: "" },
    document: {
      body: { classList: { contains: (k) => k === "qtr-reader-page" } },
      getElementById: () => null,
      createElement: () => {
        canvasCreated = true;
        throw Error("Unexpected canvas");
      },
    },
  });
  assert.equal(canvasCreated, false);
  assert.equal(w.__quantroEntropy.mode, "reader");
  for (const page of ["index.html", "quantro-lab.html"]) {
    assert.equal((read(page).match(/id="qtr-tour-anchor"/g) || []).length, 1);
  }
  assert.match(
    read("js/site-narrator.js"),
    /startButton\.addEventListener\("click", startTour\);[\s\S]*inlineAnchor\.appendChild\(dock\)/,
  );
  assert.match(
    read("css/base.css"),
    /\.qtr-tour-anchor #qtr-tour-dock\.qtr-tour-inline\s*\{\s*position: static;/,
  );
  assert.match(
    read("css/lab-workbench.css"),
    /\.qtr-lab-page #hero\s*\{\s*min-height: 0 !important;/,
  );
  assert.match(
    read("style.css"),
    /\.qtr-home-page \.qtr-hero-container\s*\{\s*grid-template-columns: minmax\(0, 1\.15fr\) minmax\(0, 0\.85fr\)/,
  );
});

test("Workspace index consolidates audience choices outside the hero without losing links", () => {
  const html = read("index.html");
  const hero = html.split('<section id="hero"')[1].split("</section>")[0];
  const workspaces = html.split('<section id="qtr-workspaces"')[1].split("</section>")[0];
  assert.equal((hero.match(/class="btn-p"/g) || []).length, 1);
  assert.doesNotMatch(hero, /href="(?:ogretmen|docs|classroom)\.html"/);
  assert.equal((workspaces.match(/<article class="qtr-ws-card/g) || []).length, 3);
  assert.match(workspaces, /aria-labelledby="qtr-workspaces-title"/);
  for (const href of [
    "#bento-section",
    "ogretmen.html",
    "classroom.html",
    "docs.html",
    "https://github.com/quantro11/quantro",
  ]) {
    assert.ok(workspaces.includes('href="' + href + '"'), href);
  }
  const keys = [...workspaces.matchAll(/data-i18n-text="([^"]+)"/g)].map((m) => m[1]);
  const f = fixture("tr", keys, "ux.home.documentTitle");
  vm.runInContext(read("app.js").split("/* ══ NAV + MOBILE MENU + REVEAL ══ */")[0], f.v);
  assert.ok(f.nodes.every((n) => n.textContent.trim() && n.textContent !== n.dataset.i18nText));
  f.ctx.setLang("en");
  assert.ok(f.nodes.every((n) => n.textContent.trim() && n.textContent !== n.dataset.i18nText));
  assert.equal(
    f.nodes[keys.indexOf("ux.workspace.eduTitle")].textContent,
    "Science in your classroom",
  );
  assert.equal(f.nodes[keys.indexOf("ux.workspace.devTitle")].textContent, "Build with Quantro");
  assert.match(
    read("style.css"),
    /\.qtr-ws-grid\s*\{[\s\S]*?grid-template-columns: repeat\(3, minmax\(0, 1fr\)\)/,
  );
  assert.match(
    read("style.css"),
    /@media \(max-width: 820px\)[\s\S]*?\.qtr-ws-grid\s*\{\s*grid-template-columns: minmax\(0, 1fr\)/,
  );
  assert.match(read("style.css"), /\.qtr-ws-link:focus-visible/);
  assert.match(read("sw.js"), /const CACHE = "quantro-v1\.23\.2"/);
});
