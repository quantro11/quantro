/* ═══════════════════════════════════════════════════════════════════
   QUANTRO LAB — ETKİLEŞİMLİ KAVRAM DOĞRULAMA MOTORU (QUIZ)
   Her modülün altına 3 soruluk anında açıklamalı quiz ekler ve
   puanları localStorage (qwb_quiz_v1) içinde saklar.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const QUIZ_KEY = "qwb_quiz_v1";

  function loadQuiz() {
    try {
      const d = JSON.parse(localStorage.getItem(QUIZ_KEY) || "{}");
      return d && typeof d === "object" ? d : {};
    } catch (e) {
      return {};
    }
  }

  function saveQuiz(st) {
    try {
      localStorage.setItem(QUIZ_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderQuizForModule(modId) {
    const bank = window.QWB_QUIZZES && window.QWB_QUIZZES[modId];
    const tb = document.getElementById("tb" + modId);
    if (!bank || !tb) return;

    let panel = tb.querySelector(".qqz-panel");
    if (!panel) {
      panel = document.createElement("div");
      panel.className = "qqz-panel";
      tb.appendChild(panel);
    }

    const all = loadQuiz();
    const answers =
      all[String(modId)] && typeof all[String(modId)] === "object" ? all[String(modId)] : {};
    let correct = 0;
    bank.forEach((item, idx) => {
      if (answers[idx] === item.ans) correct++;
    });

    panel.innerHTML = `
      <div class="qqz-head">
        <h4>Kavram Doğrulama Testi (MOD-${String(modId).padStart(2, "0")})</h4>
        <span class="qqz-score">${correct} / ${bank.length} Doğru</span>
      </div>
      ${bank
        .map((item, idx) => {
          const picked = answers[idx];
          const answered = picked !== undefined;
          return `<div class="qqz-q">
            <p><strong>${idx + 1}.</strong> ${esc(item.q)}</p>
            <div class="qqz-opts">
              ${item.opts
                .map((opt, oIdx) => {
                  let cls = "qqz-opt";
                  if (answered) {
                    if (oIdx === item.ans) cls += " correct";
                    else if (oIdx === picked) cls += " wrong";
                  }
                  return `<button type="button" class="${cls}" data-q="${idx}" data-o="${oIdx}">${esc(opt)}</button>`;
                })
                .join("")}
            </div>
            ${answered ? `<div class="qqz-exp">${esc(item.exp)}</div>` : ""}
          </div>`;
        })
        .join("")}
    `;

    panel.querySelectorAll(".qqz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.dataset.q);
        const oi = Number(btn.dataset.o);
        const st = loadQuiz();
        if (!st[String(modId)] || typeof st[String(modId)] !== "object") st[String(modId)] = {};
        st[String(modId)][qi] = oi;
        saveQuiz(st);
        renderQuizForModule(modId);
      });
    });
  }

  function hookCockpit() {
    if (!window.QuantroCockpit || window.QuantroCockpit._quizHooked) return;
    window.QuantroCockpit._quizHooked = true;
    const orig = window.QuantroCockpit.selectModule;
    window.QuantroCockpit.selectModule = async function (id, scroll) {
      await orig(id, scroll);
      setTimeout(() => renderQuizForModule(Number(id) || 1), 80);
    };
    const hashMatch = (location.hash || "").match(/mod-(\d+)/i);
    renderQuizForModule(hashMatch ? Number(hashMatch[1]) : 1);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(hookCockpit, 180));
  } else {
    setTimeout(hookCockpit, 180);
  }

  window.QuantroQuiz = { render: renderQuizForModule };
})();
