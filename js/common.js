"use strict";

// ============================================================
// 🌐 まぶ鯖 公式サイト 共通土台（common.js）
// テーマ切り替え / 招待リンクコピー / スクロール表示 / 年表示。
// テーマの解釈規則は lib/theme.mjs（テスト対象）と同一に保つ。
// ============================================================

(function () {
  var THEME_KEY = "mabusaba-theme";
  var INVITE_URL = "https://discord.gg/GKkW4wCAVp";
  var MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.6 14.2A8.5 8.5 0 0 1 9.8 3.4a.6.6 0 0 0-.8-.8 10.5 10.5 0 1 0 12.4 12.4.6.6 0 0 0-.8-.8z"/></svg>';
  var SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  // ------------------------------------------
  // 🎨 テーマ切り替え（ダーク / ライト）
  // ------------------------------------------
  function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    function render() {
      btn.innerHTML =
        root.getAttribute("data-theme") === "light" ? SUN_SVG : MOON_SVG;
    }
    render();
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      render();
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        /* ⚠️ 保存に失敗しても、今回の切り替え自体は有効 */
      }
    });
  }

  // ------------------------------------------
  // 💬 招待リンクのコピーボタン
  // ------------------------------------------
  function initCopyInvite() {
    var btn = document.getElementById("copyInviteBtn");
    var feedback = document.getElementById("copyFeedback");
    if (!btn || !feedback) return;
    var timer = null;
    function showFeedback(message) {
      feedback.textContent = message;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        feedback.textContent = "";
      }, 3200);
    }
    btn.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(INVITE_URL);
        showFeedback("招待リンクをコピーしました");
        return;
      } catch (e) {
        /* ⚠️ Clipboard API が使えない環境向けのフォールバックへ進む */
      }
      var textarea = document.createElement("textarea");
      textarea.value = INVITE_URL;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showFeedback("招待リンクをコピーしました");
      } catch (e) {
        showFeedback(
          "コピーできませんでした。リンクを長押し／右クリックでコピーしてください",
        );
      }
      document.body.removeChild(textarea);
    });
  }

  // ------------------------------------------
  // ✨ スクロールでセクションをふわりと表示
  // ------------------------------------------
  function initReveal() {
    var targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || targets.length === 0) {
      targets.forEach(function (el) {
        el.classList.add("in");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ------------------------------------------
  // 📅 フッターの年表示
  // ------------------------------------------
  function initYear() {
    var el = document.getElementById("currentYear");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  initTheme();
  initCopyInvite();
  initReveal();
  initYear();
})();
