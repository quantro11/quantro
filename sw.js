const CACHE = "quantro-v1.23.1";
const SHELL = [
  "/index.html",
  "/hakkimizda.html",
  "/basarilar.html",
  "/bilim.html",
  "/arastirma.html",
  "/simulasyon.html",
  "/blog.html",
  "/classroom.html",
  "/ogretmen.html",
  "/qec.html",
  "/status.html",
  "/docs.html",
  "/iletisim.html",
  "/quantro-lab.html",
  "/quantro-grid.html",
  "/quantro.js",
  "/quantro-backends.js",
  "/quantro-mps.js",
  "/js/qec-studio.js",
  "/js/status-page.js",
  "/lab/quiz-data.js",
  "/lab/quiz.js",
  "/js/grid-i18n.js",
  "/js/grid-client.js",
  "/js/grid-worker.js",
  "/js/classroom.js",
  "/js/observatory.js",
  "/js/research-bench.js",
  "/js/site-narrator.js",
  "/js/chat-widget.js",
  "/data/grid/experiment.json",
  "/data/claims-evidence.json",
  "/lab-core.js",
  "/lab/cockpit.js",
  "/lab/cloud-archive.js",
  "/lab/workbench-i18n.js",
  "/lab/workbench-data.js",
  "/lab/workbench.js",
  "/lab/tool-1.js",
  "/lab/tool-2.js",
  "/lab/tool-9.js",
  "/lab/tool-10.js",
  "/lab/tool-11.js",
  "/lab/tool-13.js",
  "/style.css",
  "/app.js",
  "/blog-static.js",
  "/blog-localize.js",
  "/blog-i18n.js",
  "/admin-i18n.js",
  "/manifest.webmanifest",
  "/css/base.css",
  "/css/observatory.css",
  "/css/blog.css",
  "/css/lab.css",
  "/css/lab-workbench.css",
  "/css/admin.css",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== self.location.origin) return;
  if (u.pathname.startsWith("/api/")) return;
  if (e.request.method !== "GET") return;

  const norm = u.pathname === "/" ? "/index.html" : u.pathname;
  const isShell = SHELL.includes(norm);

  if (isShell) {
    const isHtml = norm.endsWith(".html");
    if (!isHtml) {
      // Statik JS/CSS varlıklar için Stale-While-Revalidate:
      // anında önbellekten yanıt verir, arka planda günceller (bant genişliğini ~%75 azaltır).
      e.respondWith(
        caches.open(CACHE).then(async (c) => {
          const cached = await c.match(new Request(norm));
          const net = fetch(e.request)
            .then((fresh) => {
              if (fresh.ok) c.put(new Request(norm), fresh.clone());
              return fresh;
            })
            .catch(() => cached);
          return cached || net;
        }),
      );
      return;
    }
    // HTML belgeleri için Network-first: yeni sürümler hemen görünsün; offline'da cache'e düş.
    e.respondWith(
      caches.open(CACHE).then(async (c) => {
        try {
          const fresh = await fetch(e.request);
          if (fresh.ok) {
            c.put(new Request(norm), fresh.clone());
            return fresh;
          }
        } catch (err) {}
        const cached = await c.match(new Request(norm));
        return cached || fetch(e.request).catch(() => cached);
      }),
    );
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then((r) => {
        const clone = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone));
        return r;
      })
      .catch(() =>
        caches
          .match(e.request)
          .then(
            (hit) =>
              hit || (e.request.mode === "navigate" ? caches.match("/index.html") : undefined),
          ),
      ),
  );
});
