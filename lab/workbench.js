/* ═══════════════════════════════════════════════════════════════════
   QUANTRO LAB — DEEP RESEARCH WORKBENCH ENGINE (30+ DK / MODÜL)
   Her modül açıldığında 5 sekmeli bilimsel çalışma istasyonunu kurar:
     1. Canlı Simülatör + Senaryolar + Telemetri
     2. Parametre Tarayıcı (Etkileşimli 2D Faz/Eğri Çizici + CSV/JSON)
     3. Derin Görevler (5 aşamalı, otomatik doğrulamalı 30+ dk protokol)
     4. Teori & Türetme (+ Etkileşimli Fizik Hesaplayıcı)
     5. Deney Defteri & Canlı Python/QASM Kod Üreteci (+ MD Rapor)
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const STORE_KEY = "qwb_state_v1";
  const mounted = {};
  const timers = {};
  const sweepCache = {};

  function loadStore() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function saveStore(st) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function getModState(n) {
    const all = loadStore();
    if (!all[n]) all[n] = { seconds: 0, done: {}, notebook: [] };
    return all[n];
  }

  function setModState(n, fn) {
    const all = loadStore();
    if (!all[n]) all[n] = { seconds: 0, done: {}, notebook: [] };
    fn(all[n]);
    saveStore(all);
    return all[n];
  }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function notify(msg) {
    if (window.QLab && typeof window.QLab.toast === "function") window.QLab.toast(msg);
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function drawSweepPlot(canvas, xs, result, sweepCfg, hoverIdx) {
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 640;
    const h = 290;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pad = { l: 56, r: 20, t: 28, b: 40 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    ctx.fillStyle = "#090b0f";
    ctx.fillRect(0, 0, w, h);

    let yMin = Infinity;
    let yMax = -Infinity;
    result.series.forEach((s) => {
      s.data.forEach((v) => {
        if (isFinite(v)) {
          if (v < yMin) yMin = v;
          if (v > yMax) yMax = v;
        }
      });
    });
    if (result.refLine && isFinite(result.refLine.y)) {
      if (result.refLine.y < yMin) yMin = result.refLine.y;
      if (result.refLine.y > yMax) yMax = result.refLine.y;
    }
    if (!isFinite(yMin) || !isFinite(yMax) || yMin === yMax) {
      yMin = 0;
      yMax = 1;
    }
    const ySpan = yMax - yMin || 1;
    yMin -= ySpan * 0.08;
    yMax += ySpan * 0.1;

    const xMin = xs[0];
    const xMax = xs[xs.length - 1];
    const toX = (x) => pad.l + ((x - xMin) / (xMax - xMin || 1)) * pw;
    const toY = (y) => pad.t + ph - ((y - yMin) / (yMax - yMin || 1)) * ph;

    // Grid
    ctx.strokeStyle = "rgba(236,231,221,0.07)";
    ctx.lineWidth = 1;
    ctx.font = "10px 'IBM Plex Mono', monospace";
    ctx.fillStyle = "rgba(158,152,140,0.9)";

    for (let i = 0; i <= 4; i++) {
      const gy = pad.t + (ph * i) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.l, gy);
      ctx.lineTo(w - pad.r, gy);
      ctx.stroke();
      const val = yMax - ((yMax - yMin) * i) / 4;
      ctx.textAlign = "right";
      ctx.fillText(
        Math.abs(val) >= 1000 ? val.toExponential(1) : val.toFixed(2),
        pad.l - 6,
        gy + 3,
      );
    }
    for (let i = 0; i <= 5; i++) {
      const gx = pad.l + (pw * i) / 5;
      ctx.beginPath();
      ctx.moveTo(gx, pad.t);
      ctx.lineTo(gx, pad.t + ph);
      ctx.stroke();
      const val = xMin + ((xMax - xMin) * i) / 5;
      ctx.textAlign = "center";
      ctx.fillText(
        Math.abs(val) >= 1000 ? val.toFixed(0) : val.toFixed(2).replace(/\.00$/, ""),
        gx,
        h - 18,
      );
    }

    // Axis titles
    ctx.fillStyle = "rgba(212,168,83,0.9)";
    ctx.textAlign = "center";
    ctx.fillText(sweepCfg.xLabel, pad.l + pw / 2, h - 4);

    // Reference line
    if (result.refLine) {
      const ry = toY(result.refLine.y);
      ctx.save();
      ctx.strokeStyle = "rgba(255,107,107,0.65)";
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(pad.l, ry);
      ctx.lineTo(w - pad.r, ry);
      ctx.stroke();
      ctx.fillStyle = "#ff8f8f";
      ctx.textAlign = "right";
      ctx.fillText(result.refLine.label, w - pad.r - 4, ry - 5);
      ctx.restore();
    }

    // Series curves
    result.series.forEach((s) => {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      s.data.forEach((v, idx) => {
        const px = toX(xs[idx]);
        const py = toY(v);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    });

    // Legend
    let lx = pad.l + 8;
    result.series.forEach((s) => {
      ctx.fillStyle = s.color;
      ctx.fillRect(lx, 10, 10, 3);
      ctx.fillStyle = "#ece7dd";
      ctx.textAlign = "left";
      ctx.fillText(s.name, lx + 14, 14);
      lx += ctx.measureText(s.name).width + 32;
    });

    // Hover crosshair
    if (hoverIdx != null && hoverIdx >= 0 && hoverIdx < xs.length) {
      const hx = toX(xs[hoverIdx]);
      ctx.save();
      ctx.strokeStyle = "rgba(236,231,221,0.35)";
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(hx, pad.t);
      ctx.lineTo(hx, pad.t + ph);
      ctx.stroke();
      ctx.restore();
      result.series.forEach((s) => {
        const hy = toY(s.data[hoverIdx]);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(hx, hy, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  function buildShellHTML(n, cfg) {
    const sweepOpts = cfg.sweeps
      .map((sw, idx) => `<option value="${idx}">${esc(sw.label)}</option>`)
      .join("");
    const scenCards = cfg.scenarios
      .map(
        (sc, idx) =>
          `<button type="button" class="qwb-scen-card" data-scen="${idx}"><strong>▸ ${esc(sc.name)}</strong><span>${esc(sc.desc)}</span></button>`,
      )
      .join("");

    const eqCards = cfg.theory.equations
      .map(
        (eq) => `<div class="qwb-eq-card">
          <h5>${esc(eq.title)}</h5>
          <div class="qwb-eq-formula">${esc(eq.formula)}</div>
          <ul class="qwb-eq-list">${eq.points.map((p) => `<li>${p}</li>`).join("")}</ul>
        </div>`,
      )
      .join("");

    const calcFields = cfg.theory.calc.fields
      .map(
        (f) => `<div class="qwb-field" style="margin-bottom:8px">
          <label for="qwb-cf-${n}-${f.id}">${esc(f.label)}</label>
          <input id="qwb-cf-${n}-${f.id}" type="number" step="any" value="${f.def}" data-cf="${f.id}">
        </div>`,
      )
      .join("");

    return `
      <div class="qwb-shell" id="qwb-${n}" data-mod="${n}">
        <div class="qwb-bar">
          <div class="qwb-meta">
            <span class="qwb-pill">${esc(cfg.code)} · ~${cfg.estMinutes} DK PROTOKOL</span>
            <span class="qwb-timer">Oturum <strong id="qwb-time-${n}">00:00</strong> / 30:00</span>
            <span class="qwb-prog-wrap">
              <span id="qwb-prog-txt-${n}">0/${cfg.missions.length} Görev</span>
              <span class="qwb-prog-track"><span class="qwb-prog-fill" id="qwb-prog-fill-${n}"></span></span>
            </span>
          </div>
          <div class="qwb-actions">
            <button type="button" class="qwb-btn primary" data-act="snap">Deney Kaydet</button>
            <button type="button" class="qwb-btn" data-act="report">Rapor (.md)</button>
          </div>
        </div>

        <div class="qwb-tabs" role="tablist">
          <button type="button" class="qwb-tab active" data-tab="live" role="tab">Senaryo &amp; Telemetri</button>
          <button type="button" class="qwb-tab" data-tab="sweep" role="tab">Parametre Tarayıcı</button>
          <button type="button" class="qwb-tab" data-tab="missions" role="tab">Derin Görevler <span class="qwb-tab-badge" id="qwb-mbadge-${n}">0/${cfg.missions.length}</span></button>
          <button type="button" class="qwb-tab" data-tab="theory" role="tab">Teori &amp; Hesaplayıcı</button>
          <button type="button" class="qwb-tab" data-tab="notebook" role="tab">Defter &amp; Kod <span class="qwb-tab-badge" id="qwb-nbadge-${n}">0</span></button>
        </div>

        <!-- TAB 1: SCENARIOS & LIVE TELEMETRY -->
        <div class="qwb-panel active" data-panel="live">
          <div style="font-family:var(--fm,monospace);font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:var(--muted,#9e988c);margin-bottom:8px">Araştırma Senaryoları (Tek Tıkla Fiziksel Rejim Yükle)</div>
          <div class="qwb-scenarios">${scenCards}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px">
            <span style="font-family:var(--fm,monospace);font-size:10px;letter-spacing:1.4px;text-transform:uppercase;color:var(--muted,#9e988c)">Canlı Türetilmiş Fiziksel Gözlenebilirler</span>
            <button type="button" class="qwb-btn" data-act="refresh-live">↻ Telemetriyi Yenile</button>
          </div>
          <div class="qwb-live-grid" id="qwb-live-grid-${n}"></div>
        </div>

        <!-- TAB 2: PARAMETER SWEEP -->
        <div class="qwb-panel" data-panel="sweep">
          <div class="qwb-sweep-ctrl">
            <div class="qwb-field" style="flex:1;min-width:220px">
              <label>Tarama Deneyi</label>
              <select id="qwb-sw-sel-${n}">${sweepOpts}</select>
            </div>
            <div class="qwb-field">
              <label>Min</label>
              <input id="qwb-sw-min-${n}" type="number" step="any">
            </div>
            <div class="qwb-field">
              <label>Max</label>
              <input id="qwb-sw-max-${n}" type="number" step="any">
            </div>
            <div class="qwb-field">
              <label>Nokta</label>
              <input id="qwb-sw-pts-${n}" type="number" min="15" max="250" value="60">
            </div>
            <div class="qwb-field">
              <label id="qwb-sw-seclbl-${n}">Kontrol</label>
              <input id="qwb-sw-sec-${n}" type="number" step="any">
            </div>
            <button type="button" class="qwb-btn primary" data-act="run-sweep">▶ Taramayı Çalıştır</button>
            <button type="button" class="qwb-btn" data-act="export-csv">↓ CSV</button>
          </div>
          <div class="qwb-canvas-box">
            <canvas class="qwb-sweep-canvas" id="qwb-sw-cv-${n}"></canvas>
            <div class="qwb-hover-readout" id="qwb-sw-hover-${n}">Grafik üzerinde fareyi gezdirerek kesin sayısal değerleri okuyun.</div>
          </div>
          <div class="qwb-sweep-summary" id="qwb-sw-sum-${n}"></div>
        </div>

        <!-- TAB 3: MISSIONS -->
        <div class="qwb-panel" data-panel="missions">
          <div class="qwb-missions-list" id="qwb-missions-${n}"></div>
        </div>

        <!-- TAB 4: THEORY & CALCULATOR -->
        <div class="qwb-panel" data-panel="theory">
          <div class="qwb-theory-grid">
            <div>${eqCards}</div>
            <div class="qwb-calc-box">
              <h5 style="font-family:var(--fm,monospace);font-size:10.5px;letter-spacing:1.4px;text-transform:uppercase;color:var(--cyan,#d4a853);margin:0 0 10px">${esc(cfg.theory.calc.title)}</h5>
              ${calcFields}
              <button type="button" class="qwb-btn primary" data-act="run-calc" style="width:100%;margin-top:4px">Hesapla</button>
              <div class="qwb-calc-out" id="qwb-calc-out-${n}">Değerleri girip "Hesapla"ya basın.</div>
            </div>
          </div>
        </div>

        <!-- TAB 5: NOTEBOOK & CODE -->
        <div class="qwb-panel" data-panel="notebook">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
            <span style="font-family:var(--fm,monospace);font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;color:var(--cyan,#d4a853)">Canlı Python (quantro SDK) Kodu</span>
            <div style="display:flex;gap:8px">
              <button type="button" class="qwb-btn" data-act="copy-code">Kopyala</button>
              <button type="button" class="qwb-btn" data-act="dl-code">↓ .py İndir</button>
            </div>
          </div>
          <pre class="qwb-code-pre" id="qwb-code-${n}"></pre>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:14px">
            <span style="font-family:var(--fm,monospace);font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;color:var(--cyan,#d4a853)">Deney Defteri Kayıtları</span>
            <button type="button" class="qwb-btn" data-act="clear-nb">Defteri Temizle</button>
          </div>
          <input class="qwb-nb-note" id="qwb-nb-note-${n}" type="text" placeholder="Yeni kayıt için araştırmacı notu ekle (isteğe bağlı), sonra 'Deney Kaydet'e bas…">
          <div id="qwb-nb-list-${n}"></div>
        </div>
      </div>
    `;
  }

  function refreshLive(n) {
    const cfg = window.QWB_MODULES[n];
    if (!cfg) return;
    const live = cfg.readLive();
    const grid = document.getElementById("qwb-live-grid-" + n);
    if (grid) {
      grid.innerHTML = live.metrics
        .map(
          (m) =>
            `<div class="qwb-metric"><div class="qwb-metric-k">${esc(m.k)}</div><div class="qwb-metric-v">${esc(m.v)}</div></div>`,
        )
        .join("");
    }
    const codeEl = document.getElementById("qwb-code-" + n);
    if (codeEl) codeEl.textContent = cfg.codeGen(live);
  }

  function renderMissions(n) {
    const cfg = window.QWB_MODULES[n];
    const st = getModState(n);
    const wrap = document.getElementById("qwb-missions-" + n);
    if (!wrap) return;
    const doneCount = cfg.missions.filter((m) => st.done[m.id]).length;
    const pct = Math.round((doneCount / cfg.missions.length) * 100);
    const pTxt = document.getElementById("qwb-prog-txt-" + n);
    const pFill = document.getElementById("qwb-prog-fill-" + n);
    const mBadge = document.getElementById("qwb-mbadge-" + n);
    if (pTxt) pTxt.textContent = `${doneCount}/${cfg.missions.length} Görev`;
    if (pFill) pFill.style.width = pct + "%";
    if (mBadge) mBadge.textContent = `${doneCount}/${cfg.missions.length}`;

    wrap.innerHTML = cfg.missions
      .map((m) => {
        const isDone = !!st.done[m.id];
        const hasNum = typeof m.answer === "number";
        return `<div class="qwb-mission ${isDone ? "done" : ""}" data-mid="${m.id}">
          <div class="qwb-mission-head">
            <span class="qwb-mission-title">${isDone ? "✓ " : ""}${esc(m.title)}</span>
            <span class="qwb-mission-time">${esc(m.est)}</span>
          </div>
          <p class="qwb-mission-desc">${esc(m.desc)}</p>
          <div class="qwb-mission-ctrl">
            ${
              hasNum
                ? `<input type="number" step="any" class="qwb-mission-input" placeholder="Yanıt (${esc(m.unit || "")})" data-minput="${m.id}">`
                : ""
            }
            <button type="button" class="qwb-btn ${isDone ? "" : "primary"}" data-mcheck="${m.id}">${isDone ? "Tekrar Doğrula" : "Doğrula"}</button>
            <button type="button" class="qwb-btn" data-mhint="${m.id}">İpucu</button>
          </div>
          <div class="qwb-mission-fb" id="qwb-mfb-${n}-${m.id}">${isDone ? "✓ Görev tamamlandı." : ""}</div>
          <div class="qwb-hint-box" id="qwb-mhint-${n}-${m.id}">${esc(m.hint)}</div>
        </div>`;
      })
      .join("");
  }

  function renderNotebook(n) {
    const st = getModState(n);
    const list = document.getElementById("qwb-nb-list-" + n);
    const badge = document.getElementById("qwb-nbadge-" + n);
    if (badge) badge.textContent = String(st.notebook.length);
    if (!list) return;
    if (!st.notebook.length) {
      list.innerHTML = `<p style="font-size:12.5px;color:#a8a296;margin-top:10px">Henüz kayıt yok. Parametreleri değiştirip üstteki <strong>Deney Kaydet</strong> butonuna basın.</p>`;
      return;
    }
    const rows = st.notebook
      .map(
        (r, i) => `<tr>
          <td>#${i + 1}</td>
          <td>${esc(r.time)}</td>
          <td>${esc(
            Object.entries(r.params)
              .map(([k, v]) => `${k}=${v}`)
              .join(", "),
          )}</td>
          <td>${esc(
            r.metrics
              .slice(0, 2)
              .map((m) => `${m.k}: ${m.v}`)
              .join(" · "),
          )}</td>
          <td>${esc(r.note || "—")}</td>
        </tr>`,
      )
      .join("");
    list.innerHTML = `<table class="qwb-nb-table">
      <thead><tr><th>#</th><th>Saat</th><th>Parametreler</th><th>Ölçüm</th><th>Not</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  }

  function loadSweepInputs(n) {
    const cfg = window.QWB_MODULES[n];
    const sel = document.getElementById("qwb-sw-sel-" + n);
    const sw = cfg.sweeps[Number(sel.value || 0)] || cfg.sweeps[0];
    document.getElementById("qwb-sw-min-" + n).value = sw.min;
    document.getElementById("qwb-sw-max-" + n).value = sw.max;
    document.getElementById("qwb-sw-pts-" + n).value = sw.points;
    document.getElementById("qwb-sw-seclbl-" + n).textContent = sw.secLabel;
    const secIn = document.getElementById("qwb-sw-sec-" + n);
    secIn.value = sw.secDefault;
    secIn.min = sw.secMin;
    secIn.max = sw.secMax;
    secIn.step = sw.secStep;
  }

  function runSweep(n) {
    const cfg = window.QWB_MODULES[n];
    const sel = document.getElementById("qwb-sw-sel-" + n);
    const sw = cfg.sweeps[Number(sel.value || 0)] || cfg.sweeps[0];
    const mn = Number(document.getElementById("qwb-sw-min-" + n).value);
    const mx = Number(document.getElementById("qwb-sw-max-" + n).value);
    const pts = Math.max(
      15,
      Math.min(250, Math.round(Number(document.getElementById("qwb-sw-pts-" + n).value || 60))),
    );
    const sec = Number(document.getElementById("qwb-sw-sec-" + n).value);

    const xs = [];
    for (let i = 0; i < pts; i++) xs.push(mn + ((mx - mn) * i) / (pts - 1));
    const result = sw.run(xs, sec);
    sweepCache[n] = { xs, result, sw };

    const cv = document.getElementById("qwb-sw-cv-" + n);
    drawSweepPlot(cv, xs, result, sw, null);

    // Summary stats
    const sumEl = document.getElementById("qwb-sw-sum-" + n);
    if (sumEl && result.series.length) {
      const s0 = result.series[0];
      let minV = Infinity,
        maxV = -Infinity,
        maxX = xs[0];
      s0.data.forEach((v, i) => {
        if (v < minV) minV = v;
        if (v > maxV) {
          maxV = v;
          maxX = xs[i];
        }
      });
      sumEl.innerHTML = `
        <div class="qwb-metric"><div class="qwb-metric-k">${esc(s0.name)} Min</div><div class="qwb-metric-v">${minV.toFixed(4)}</div></div>
        <div class="qwb-metric"><div class="qwb-metric-k">${esc(s0.name)} Max</div><div class="qwb-metric-v">${maxV.toFixed(4)}</div></div>
        <div class="qwb-metric"><div class="qwb-metric-k">Zirve Konumu</div><div class="qwb-metric-v">x = ${maxX.toFixed(3)}</div></div>
        <div class="qwb-metric"><div class="qwb-metric-k">Çözünürlük</div><div class="qwb-metric-v">${pts} nokta</div></div>
      `;
    }
  }

  function startTimer(n) {
    if (timers[n]) return;
    timers[n] = setInterval(() => {
      const tb = document.getElementById("tb" + n);
      if (!tb || !tb.classList.contains("open") || document.hidden) return;
      const st = setModState(n, (s) => {
        s.seconds = (s.seconds || 0) + 1;
      });
      const el = document.getElementById("qwb-time-" + n);
      if (el) el.textContent = fmtTime(st.seconds);
    }, 1000);
  }

  function mount(n) {
    const cfg = window.QWB_MODULES && window.QWB_MODULES[n];
    const tb = document.getElementById("tb" + n);
    if (!cfg || !tb) return;

    if (mounted[n]) {
      refreshLive(n);
      return;
    }
    mounted[n] = true;

    const container = document.createElement("div");
    container.innerHTML = buildShellHTML(n, cfg);
    const shell = container.firstElementChild;
    tb.appendChild(shell);

    // Initialize timer display
    const st = getModState(n);
    const tEl = document.getElementById("qwb-time-" + n);
    if (tEl) tEl.textContent = fmtTime(st.seconds || 0);
    startTimer(n);

    refreshLive(n);
    renderMissions(n);
    renderNotebook(n);
    loadSweepInputs(n);

    // Auto-refresh live telemetry when user interacts with the original tool controls
    tb.addEventListener("input", () => setTimeout(() => refreshLive(n), 30));
    tb.addEventListener("change", () => setTimeout(() => refreshLive(n), 30));
    tb.addEventListener("click", (e) => {
      if (!e.target.closest(".qwb-shell")) setTimeout(() => refreshLive(n), 80);
    });

    // Tab switching
    shell.querySelectorAll(".qwb-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        shell.querySelectorAll(".qwb-tab").forEach((b) => b.classList.toggle("active", b === btn));
        shell
          .querySelectorAll(".qwb-panel")
          .forEach((p) => p.classList.toggle("active", p.dataset.panel === target));
        if (target === "sweep") setTimeout(() => runSweep(n), 30);
        if (target === "live" || target === "notebook") refreshLive(n);
      });
    });

    // Scenarios
    shell.querySelectorAll(".qwb-scen-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sc = cfg.scenarios[Number(btn.dataset.scen)];
        if (sc && sc.apply) {
          sc.apply();
          setTimeout(() => refreshLive(n), 80);
          notify("Senaryo yüklendi: " + sc.name);
        }
      });
    });

    // Sweep selector
    const swSel = document.getElementById("qwb-sw-sel-" + n);
    if (swSel) {
      swSel.addEventListener("change", () => {
        loadSweepInputs(n);
        runSweep(n);
      });
    }

    // Canvas hover crosshair
    const swCv = document.getElementById("qwb-sw-cv-" + n);
    if (swCv) {
      swCv.addEventListener("mousemove", (e) => {
        const cached = sweepCache[n];
        if (!cached) return;
        const rect = swCv.getBoundingClientRect();
        const rel = (e.clientX - rect.left - 56) / Math.max(1, rect.width - 76);
        const idx = Math.max(
          0,
          Math.min(cached.xs.length - 1, Math.round(rel * (cached.xs.length - 1))),
        );
        drawSweepPlot(swCv, cached.xs, cached.result, cached.sw, idx);
        const hov = document.getElementById("qwb-sw-hover-" + n);
        if (hov) {
          const vals = cached.result.series
            .map((s) => `${s.name}: ${s.data[idx].toFixed(4)}`)
            .join("  |  ");
          hov.textContent = `x = ${cached.xs[idx].toFixed(3)}  →  ${vals}`;
        }
      });
    }

    // Delegated actions inside shell
    shell.addEventListener("click", (e) => {
      const actBtn = e.target.closest("[data-act]");
      if (actBtn) {
        const act = actBtn.dataset.act;
        if (act === "refresh-live") {
          refreshLive(n);
          notify("Telemetri güncellendi");
        } else if (act === "run-sweep") {
          runSweep(n);
        } else if (act === "export-csv") {
          const c = sweepCache[n];
          if (!c) return;
          const header = [c.sw.xLabel, ...c.result.series.map((s) => s.name)].join(",");
          const rows = c.xs.map((x, i) =>
            [x.toFixed(6), ...c.result.series.map((s) => s.data[i].toFixed(6))].join(","),
          );
          downloadFile(
            `quantro-mod${n}-${c.sw.id}.csv`,
            [header, ...rows].join("\n"),
            "text/csv;charset=utf-8",
          );
          notify("CSV dışa aktarıldı");
        } else if (act === "run-calc") {
          const vals = {};
          cfg.theory.calc.fields.forEach((f) => {
            const inp = document.getElementById(`qwb-cf-${n}-${f.id}`);
            vals[f.id] = Number(inp ? inp.value : f.def);
          });
          const out = document.getElementById("qwb-calc-out-" + n);
          if (out) out.textContent = cfg.theory.calc.compute(vals);
        } else if (act === "snap") {
          const live = cfg.readLive();
          const noteEl = document.getElementById("qwb-nb-note-" + n);
          const note = noteEl ? noteEl.value.trim() : "";
          setModState(n, (s) => {
            s.notebook.push({
              time: new Date().toLocaleTimeString("tr-TR"),
              params: live.params,
              metrics: live.metrics,
              note,
            });
          });
          if (noteEl) noteEl.value = "";
          renderNotebook(n);
          notify("Deney deftere kaydedildi (#" + getModState(n).notebook.length + ")");
        } else if (act === "clear-nb") {
          setModState(n, (s) => {
            s.notebook = [];
          });
          renderNotebook(n);
          notify("Defter temizlendi");
        } else if (act === "copy-code") {
          const code = document.getElementById("qwb-code-" + n)?.textContent || "";
          if (window.QLab) window.QLab.copy(code);
        } else if (act === "dl-code") {
          const code = document.getElementById("qwb-code-" + n)?.textContent || "";
          downloadFile(`quantro_mod_${n}.py`, code, "text/x-python;charset=utf-8");
        } else if (act === "report") {
          const cur = getModState(n);
          const doneList = cfg.missions
            .map((m) => `- [${cur.done[m.id] ? "x" : " "}] ${m.title}`)
            .join("\n");
          const nbList = cur.notebook.length
            ? cur.notebook
                .map(
                  (r, i) =>
                    `### Deney #${i + 1} (${r.time})\n- Parametreler: \`${JSON.stringify(r.params)}\`\n- Ölçümler: ${r.metrics.map((m) => `${m.k}=${m.v}`).join(", ")}\n- Not: ${r.note || "—"}`,
                )
                .join("\n\n")
            : "_Henüz deney kaydı alınmadı._";
          const md = `# Quantro Lab Araştırma Raporu — ${cfg.code}\n## ${cfg.title}\n\n- **Oturum Süresi:** ${fmtTime(cur.seconds || 0)}\n- **Tarih:** ${new Date().toLocaleString("tr-TR")}\n\n## Tamamlanan Görevler\n${doneList}\n\n## Deney Defteri\n${nbList}\n\n## Üretilen Python Kodu\n\`\`\`python\n${cfg.codeGen(cfg.readLive())}\n\`\`\`\n`;
          downloadFile(`quantro-rapor-mod${n}.md`, md, "text/markdown;charset=utf-8");
          notify("Araştırma raporu indirildi (.md)");
        }
        return;
      }

      const hintBtn = e.target.closest("[data-mhint]");
      if (hintBtn) {
        const box = document.getElementById(`qwb-mhint-${n}-${hintBtn.dataset.mhint}`);
        if (box) box.classList.toggle("show");
        return;
      }

      const chkBtn = e.target.closest("[data-mcheck]");
      if (chkBtn) {
        const mid = chkBtn.dataset.mcheck;
        const m = cfg.missions.find((x) => x.id === mid);
        if (!m) return;
        const fb = document.getElementById(`qwb-mfb-${n}-${mid}`);
        let ok = false;
        if (typeof m.answer === "number") {
          const inp = shell.querySelector(`[data-minput="${mid}"]`);
          const val = Number(inp ? inp.value : NaN);
          ok = isFinite(val) && Math.abs(val - m.answer) <= (m.tol || 0.05);
          if (fb) {
            fb.className = "qwb-mission-fb " + (ok ? "ok" : "err");
            fb.textContent = ok
              ? `✓ Doğru! (${val} ${m.unit || ""} — beklenen ≈ ${m.answer})`
              : `✗ Henüz eşleşmedi. Parametre tarayıcıyı veya ipucunu inceleyip tekrar deneyin.`;
          }
        } else if (typeof m.check === "function") {
          const live = cfg.readLive();
          const cur = getModState(n);
          ok = !!m.check({
            params: live.params,
            metrics: live.metrics,
            notebookCount: cur.notebook.length,
          });
          if (fb) {
            fb.className = "qwb-mission-fb " + (ok ? "ok" : "err");
            fb.textContent = ok
              ? "✓ Doğrulandı! Laboratuvar koşulu sağlandı."
              : "✗ Koşul henüz sağlanmadı. İlgili senaryoyu çalıştırıp 'Deney Kaydet'e bastığınızdan emin olun.";
          }
        }
        if (ok) {
          setModState(n, (s) => {
            s.done[mid] = true;
          });
          renderMissions(n);
          notify("Görev tamamlandı ✓");
        }
      }
    });
  }

  window.QWorkbench = { mount, refreshLive };
})();
