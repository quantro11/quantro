/* ═══════════════════════════════════════════════════════════════════
   QUANTRO CLASSROOM MVP — ÖĞRETMEN & ÖĞRENCİ SINIF YÖNETİM MOTORU
   · Öğretmen sınıf açar (QTR-XXXX), 13 modülden ödev atar, davet linki paylaşır
   · Öğrenci Quantro Lab'daki gerçek ilerlemesini (qwb_state_v1) tek tıkla gönderir
   · /api/classroom (Supabase + bellek) + yerel localStorage hibrit çalışır
   · CSV Not Çizelgesi dışa aktarım ve XSS korumalı DOM render
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const STORE_KEY = "qtr_classroom_local_v1";
  const MOD_NAMES = {
    1: "QRNG & Entropi",
    2: "4-Kübit Devre Bestecisi",
    3: "Evren Yaşı (ΛCDM)",
    4: "BB84 Kuantum Şifreleme",
    5: "Heisenberg Belirsizlik",
    6: "Kara Delik Termodinamiği",
    7: "Kozmik Doppler",
    8: "Kuantum Işınlanma",
    9: "Bloch Küresi",
    10: "Schrödinger'in Kedisi",
    11: "Kuantum Tünelleme",
    12: "Çift Yarık Deneyi",
    13: "Kuantum Yürüyüşü",
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toast(msg) {
    const el = document.getElementById("qcls-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function readLocalLabProgress() {
    let missions_done = 0;
    let seconds = 0;
    const module_breakdown = {};
    try {
      const st = JSON.parse(localStorage.getItem("qwb_state_v1") || "{}");
      for (let i = 1; i <= 13; i++) {
        const entry = st[String(i)];
        if (!entry) continue;
        seconds += Number(entry.seconds) || 0;
        const count =
          entry.done && typeof entry.done === "object"
            ? Object.values(entry.done).filter(Boolean).length
            : 0;
        if (count > 0) {
          module_breakdown[String(i)] = Math.min(5, count);
          missions_done += Math.min(5, count);
        }
      }
    } catch (e) {}
    return { missions_done, minutes_spent: Math.floor(seconds / 60), module_breakdown };
  }

  function loadLocalDB() {
    try {
      const d = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      if (d && typeof d === "object") {
        return {
          classes: d.classes && typeof d.classes === "object" ? d.classes : {},
          subs: d.subs && typeof d.subs === "object" ? d.subs : {},
        };
      }
    } catch (e) {}
    return { classes: {}, subs: {} };
  }

  function saveLocalDB(db) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(db));
    } catch (e) {}
  }

  function genCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let s = "QTR-";
    for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  }

  let currentClass = null;
  let currentSubs = [];

  function renderModCheckboxes() {
    const wrap = document.getElementById("qcls-mod-picks");
    if (!wrap) return;
    wrap.innerHTML = Object.entries(MOD_NAMES)
      .map(([id, name]) => {
        const checked = id === "1" || id === "2" || id === "4" ? "checked" : "";
        return `<label class="qcls-chip-check"><input type="checkbox" value="${id}" ${checked}><span>${String(id).padStart(2, "0")} · ${esc(name)}</span></label>`;
      })
      .join("");
  }

  function renderStudentPreview() {
    const p = readLocalLabProgress();
    const el = document.getElementById("qcls-stu-preview");
    if (el) {
      el.textContent = `Tarayıcınızda tespit edilen ilerleme: ${p.missions_done}/65 görev · ${p.minutes_spent} dk aktif Lab süresi`;
    }
  }

  function renderDashboard(cls, subs) {
    currentClass = cls;
    currentSubs = subs || [];
    const box = document.getElementById("qcls-dash");
    if (!box) return;
    box.hidden = false;

    document.getElementById("qcls-dash-title").textContent = cls.title;
    document.getElementById("qcls-dash-meta").textContent =
      `Eğitmen: ${cls.teacher_name}${cls.institution ? " · " + cls.institution : ""} · Kod: ${cls.code}`;
    document.getElementById("qcls-dash-link").value =
      `${location.origin}${location.pathname}?join=${cls.code}`;
    document.getElementById("qcls-dash-mods").textContent = (cls.modules || [])
      .map((m) => `MOD-${String(m).padStart(2, "0")}`)
      .join(" · ");

    const total = subs.length;
    const avgMissions = total
      ? (subs.reduce((a, b) => a + (Number(b.missions_done) || 0), 0) / total).toFixed(1)
      : "0.0";
    const maxAssigned = Math.max(1, (cls.modules || []).length * 5);

    document.getElementById("qcls-kpi-stu").textContent = String(total);
    document.getElementById("qcls-kpi-avg").textContent = `${avgMissions} / 65`;
    document.getElementById("qcls-kpi-target").textContent = `${maxAssigned} görev`;

    const tbody = document.getElementById("qcls-tbody");
    if (!subs.length) {
      tbody.innerHTML = `<tr><td colspan="5" style="color:#a6a095;text-align:center;padding:20px">Henüz öğrenci gönderimi yok. Davet linkini paylaşın.</td></tr>`;
      return;
    }
    tbody.innerHTML = subs
      .map((s) => {
        const dt = s.submitted_at ? new Date(s.submitted_at).toLocaleString("tr-TR") : "—";
        return `<tr>
          <td>${esc(s.student_name)}</td>
          <td>${esc(s.student_ref || "—")}</td>
          <td><strong>${Math.max(0, Math.min(65, Number(s.missions_done) || 0))} / 65</strong></td>
          <td>${Math.max(0, Number(s.minutes_spent) || 0)} dk</td>
          <td>${esc(dt)}</td>
        </tr>`;
      })
      .join("");
  }

  async function loadClassByCode(codeRaw) {
    const code = String(codeRaw || "")
      .trim()
      .toUpperCase();
    if (!/^QTR-[A-Z0-9]{4,8}$/.test(code)) {
      toast("Geçerli bir sınıf kodu girin (örn. QTR-4K2M)");
      return;
    }

    try {
      const r = await fetch(`/api/classroom?code=${encodeURIComponent(code)}`);
      if (r.ok) {
        const d = await r.json();
        if (d && d.ok && d.classroom) {
          renderDashboard(d.classroom, d.submissions || []);
          toast("Sınıf yüklendi (" + (d.source === "supabase" ? "Bulut" : "Sunucu") + ")");
          return;
        }
      }
    } catch (e) {}

    const db = loadLocalDB();
    if (db.classes[code]) {
      renderDashboard(db.classes[code], db.subs[code] || []);
      toast("Sınıf yerel kayıttan yüklendi");
    } else {
      toast("Bu koda ait sınıf bulunamadı: " + code);
    }
  }

  function exportCsv() {
    if (!currentClass) return;
    const rows = ["student_name,student_ref,missions_done,minutes_spent,submitted_at"];
    currentSubs.forEach((s) => {
      const safe = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
      rows.push(
        [
          safe(s.student_name),
          safe(s.student_ref),
          s.missions_done || 0,
          s.minutes_spent || 0,
          safe(s.submitted_at || ""),
        ].join(","),
      );
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quantro-sinif-${currentClass.code}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function init() {
    renderModCheckboxes();
    renderStudentPreview();

    const createForm = document.getElementById("qcls-create-form");
    if (createForm) {
      createForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const title = document.getElementById("qcls-title").value.trim();
        const teacher_name = document.getElementById("qcls-teacher").value.trim();
        const institution = document.getElementById("qcls-inst").value.trim();
        const website = document.getElementById("qcls-hp-t").value || "";
        const modules = [...document.querySelectorAll("#qcls-mod-picks input:checked")].map((i) =>
          Number(i.value),
        );
        const code = genCode();

        const cls = {
          code,
          title,
          teacher_name,
          institution,
          modules: modules.length ? modules : [1, 2, 4],
          created_at: new Date().toISOString(),
        };
        const db = loadLocalDB();
        db.classes[code] = cls;
        if (!db.subs[code]) db.subs[code] = [];
        saveLocalDB(db);

        try {
          const r = await fetch("/api/classroom?op=create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              op: "create",
              code,
              title,
              teacher_name,
              institution,
              modules: cls.modules,
              website,
            }),
          });
          const d = await r.json().catch(() => null);
          if (r.ok && d && d.classroom) {
            renderDashboard(d.classroom, []);
            toast(d.persisted ? "Sınıf buluta kaydedildi: " + code : "Sınıf oluşturuldu: " + code);
            return;
          }
        } catch (err) {}

        renderDashboard(cls, []);
        toast("Sınıf oluşturuldu (yerel mod): " + code);
      });
    }

    const loadBtn = document.getElementById("qcls-load-btn");
    if (loadBtn) {
      loadBtn.addEventListener("click", () => {
        loadClassByCode(document.getElementById("qcls-lookup-code").value);
      });
    }

    const stuForm = document.getElementById("qcls-stu-form");
    if (stuForm) {
      stuForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const class_code = document.getElementById("qcls-join-code").value.trim().toUpperCase();
        const student_name = document.getElementById("qcls-stu-name").value.trim();
        const student_ref = document.getElementById("qcls-stu-ref").value.trim();
        const website = document.getElementById("qcls-hp-s").value || "";
        const prog = readLocalLabProgress();

        if (!/^QTR-[A-Z0-9]{4,8}$/.test(class_code)) {
          toast("Geçerli sınıf kodu girin (QTR-XXXX)");
          return;
        }
        const sub = {
          class_code,
          student_name,
          student_ref,
          ...prog,
          submitted_at: new Date().toISOString(),
        };
        const db = loadLocalDB();
        if (!db.subs[class_code]) db.subs[class_code] = [];
        db.subs[class_code].unshift(sub);
        saveLocalDB(db);

        try {
          const r = await fetch("/api/classroom?op=submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ op: "submit", ...sub, website }),
          });
          const d = await r.json().catch(() => null);
          if (r.ok && d && d.ok) {
            toast(d.persisted ? "İlerlemen öğretmene gönderildi (Bulut)" : "İlerlemen gönderildi");
            loadClassByCode(class_code);
            return;
          }
        } catch (err) {}

        toast("İlerlemen kaydedildi (yerel mod)");
        if (db.classes[class_code]) renderDashboard(db.classes[class_code], db.subs[class_code]);
      });
    }

    const copyBtn = document.getElementById("qcls-copy-link");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const val = document.getElementById("qcls-dash-link").value;
        if (navigator.clipboard && val) navigator.clipboard.writeText(val).catch(() => {});
        toast("Davet linki kopyalandı");
      });
    }

    const csvBtn = document.getElementById("qcls-csv-btn");
    if (csvBtn) csvBtn.addEventListener("click", exportCsv);

    const printBtn = document.getElementById("qcls-print-btn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    // Pre-fill invite code from URL (?join=QTR-XXXX)
    const join = new URLSearchParams(location.search).get("join");
    if (join) {
      const code = join.trim().toUpperCase();
      document.getElementById("qcls-join-code").value = code;
      document.getElementById("qcls-lookup-code").value = code;
      loadClassByCode(code);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
