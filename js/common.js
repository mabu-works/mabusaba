"use strict";

// ============================================================
// 🌐 まぶ鯖 公式サイト 共通土台（common.js）
// テーマ切り替え / 招待リンクコピー / スクロール表示 / 年表示。
// v1.2.0 から夜の海テーマの演出（星空と泡 / 月明かり / 波紋 /
// 進捗バー / ページ遷移）もここに集約する。
// テーマの解釈規則は lib/theme.mjs（テスト対象）と同一に保つ。
// ============================================================

(function () {
  var THEME_KEY = "mabusaba-theme";
  var INVITE_URL = "https://discord.gg/GKkW4wCAVp";
  var MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.6 14.2A8.5 8.5 0 0 1 9.8 3.4a.6.6 0 0 0-.8-.8 10.5 10.5 0 1 0 12.4 12.4.6.6 0 0 0-.8-.8z"/></svg>';
  var SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  // ---------------------------
  // 🌙 動きを控える設定かどうか
  // ---------------------------
  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  // ------------------------------------
  // 🎨 テーマ切り替え（ダーク / ライト）
  // ------------------------------------
  function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    function render() {
      btn.innerHTML = root.getAttribute("data-theme") === "light" ? SUN_SVG : MOON_SVG;
    }
    render();
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      // ---------------------------------------------------------
      // 🌗 切り替えの間だけ色の遷移を効かせ、なめらかに移ろわせる
      // ---------------------------------------------------------
      if (!prefersReducedMotion()) {
        root.classList.add("theme-anim");
        window.setTimeout(function () {
          root.classList.remove("theme-anim");
        }, 500);
      }
      root.setAttribute("data-theme", next);
      render();
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {
        // ---------------------------------------------
        // ⚠️ 保存に失敗しても、今回の切り替え自体は有効
        // ---------------------------------------------
      }
    });
  }

  // ---------------------------
  // 💬 招待リンクのコピーボタン
  // ---------------------------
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
        // ---------------------------------------------------------
        // ⚠️ Clipboard API が使えない環境向けのフォールバックへ進む
        // ---------------------------------------------------------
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
        showFeedback("コピーできませんでした。リンクを長押し／右クリックでコピーしてください");
      }
      document.body.removeChild(textarea);
    });
  }

  // ---------------------------------------
  // ✨ スクロールでセクションをふわりと表示
  // ---------------------------------------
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

  // -------------------
  // 📅 フッターの年表示
  // -------------------
  function initYear() {
    var el = document.getElementById("currentYear");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  // ---------------------
  // 📊 スクロール進捗バー
  // ---------------------
  function initScrollProgress() {
    var bar = document.getElementById("scrollProgress");
    if (!bar) return;
    var ticking = false;
    // ---------------------------------------------------
    // 📏 ページ全体に対する読み進み具合をバーの伸びにする
    // ---------------------------------------------------
    function update() {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? window.scrollY / max : 0;
      var clamped = Math.min(1, Math.max(0, ratio));
      bar.style.transform = "scaleX(" + clamped + ")";
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    update();
  }

  // ---------------------------------------
  // 🚪 ページ遷移フェード（内部リンクのみ）
  // ---------------------------------------
  function initPageTransitions() {
    // ------------------------------------------------------------
    // 🔙 戻る / 進むでキャッシュから戻ったら、退場状態を必ず解除する
    // ------------------------------------------------------------
    window.addEventListener("pageshow", function () {
      document.body.classList.remove("page-leaving");
    });
    if (prefersReducedMotion()) return;
    document.addEventListener("click", function (event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      var link = event.target.closest ? event.target.closest("a[href]") : null;
      if (!link) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;
      var url;
      try {
        url = new URL(link.href, window.location.href);
      } catch (e) {
        return;
      }
      if (url.origin !== window.location.origin) return;
      // ------------------------------------------------------------
      // ⚓ 同一ページ内リンク（アンカー等）は通常のスクロールに任せる
      // ------------------------------------------------------------
      if (url.pathname === window.location.pathname) return;
      event.preventDefault();
      document.body.classList.add("page-leaving");
      window.setTimeout(function () {
        window.location.href = url.href;
      }, 180);
    });
  }

  // -------------------------------------------
  // ✨ 星空と泡の粒子（ヒーロー背景キャンバス）
  // -------------------------------------------
  function initHeroSea() {
    var hero = document.querySelector(".hero");
    var canvas = document.getElementById("heroCanvas");
    if (!hero || !canvas || prefersReducedMotion()) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    // --------------------------
    // 上限 1.5（描画負荷の抑制）
    // --------------------------
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var width = 0;
    var height = 0;
    var stars = [];
    var bubbles = [];
    var running = false;
    var heroVisible = true;
    var rafId = null;

    // ---------------------------------------------------------
    // 🫧 泡を1つ作る（anywhere のときは画面内の任意の高さから）
    // ---------------------------------------------------------
    function newBubble(anywhere) {
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : height + 6,
        r: 1.2 + Math.random() * 2.8,
        v: 0.25 + Math.random() * 0.5,
        p: Math.random() * Math.PI * 2,
      };
    }

    // -------------------------------------------
    // 📐 ヒーローの大きさに合わせて粒子を作り直す
    // -------------------------------------------
    function build() {
      width = hero.clientWidth;
      height = hero.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var starCount = Math.min(90, Math.floor(width / 14));
      stars = [];
      for (var i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.75,
          r: 0.6 + Math.random() * 1.1,
          p: Math.random() * Math.PI * 2,
          s: 0.4 + Math.random() * 0.8,
        });
      }
      var bubbleCount = Math.min(20, Math.max(8, Math.floor(width / 70)));
      bubbles = [];
      for (var j = 0; j < bubbleCount; j++) {
        bubbles.push(newBubble(true));
      }
    }

    // ---------------------------
    // 🎞️ 星の瞬きと泡の上昇を描く
    // ---------------------------
    function frame(now) {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      var light = document.documentElement.getAttribute("data-theme") === "light";
      var i;
      var star;
      for (i = 0; i < stars.length; i++) {
        star = stars[i];
        var alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin((now / 1000) * star.s + star.p));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = light
          ? "rgba(90, 120, 200, " + (alpha * 0.5).toFixed(3) + ")"
          : "rgba(215, 230, 255, " + alpha.toFixed(3) + ")";
        ctx.fill();
      }
      for (i = 0; i < bubbles.length; i++) {
        var bubble = bubbles[i];
        bubble.y -= bubble.v;
        bubble.x += Math.sin(now / 1400 + bubble.p) * 0.15;
        if (bubble.y < -8) {
          bubbles[i] = newBubble(false);
          continue;
        }
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, bubble.r, 0, Math.PI * 2);
        ctx.strokeStyle = light ? "rgba(51, 85, 170, 0.35)" : "rgba(142, 240, 221, 0.35)";
        ctx.stroke();
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function start() {
      if (running || !heroVisible) return;
      running = true;
      rafId = window.requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = null;
    }

    build();
    var resizeTimer = null;
    window.addEventListener(
      "resize",
      function () {
        if (resizeTimer) window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(build, 200);
      },
      { passive: true },
    );
    // ---------------------------------------
    // 👁️ ヒーローが画面外に出たら描画を止める
    // ---------------------------------------
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            heroVisible = entry.isIntersecting;
            if (heroVisible) {
              start();
            } else {
              stop();
            }
          });
        },
        { threshold: 0 },
      ).observe(hero);
    } else {
      start();
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });
  }

  // -------------------------------------------------
  // 🌕 月明かりグラデーションとヒーローのパララックス
  // -------------------------------------------------
  function initHeroParallax() {
    var hero = document.querySelector(".hero");
    if (!hero || prefersReducedMotion()) return;
    // -------------------------------------------------------
    // 🖱️ マウス操作の環境でのみ有効（タッチ・小画面では無効）
    // -------------------------------------------------------
    if (!window.matchMedia("(pointer: fine)").matches) return;
    var layers = hero.querySelectorAll("[data-parallax]");
    var title = hero.querySelector("h1");
    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;
    var lightTarget = 50;
    var lightCurrent = 50;
    var running = false;
    var rafId = null;

    // -----------------------------------------------
    // 🎞️ 目標値へ補間で寄せながら、光と奥行きを動かす
    // -----------------------------------------------
    function loop(now) {
      if (!running) return;
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      layers.forEach(function (el) {
        var depth = parseFloat(el.getAttribute("data-parallax")) || 0;
        el.style.transform =
          "translate3d(" +
          (currentX * depth).toFixed(2) +
          "px," +
          (currentY * depth * 0.6).toFixed(2) +
          "px,0)";
      });
      if (title) {
        // -------------------------------------------------------
        // 🌊 マウスに寄りつつ、放っておいてもゆっくり漂う月明かり
        // -------------------------------------------------------
        var drift = Math.sin(now / 4500) * 10;
        lightCurrent += (lightTarget + drift - lightCurrent) * 0.05;
        title.style.backgroundPosition = lightCurrent.toFixed(2) + "% 50%";
      }
      rafId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      rafId = window.requestAnimationFrame(loop);
    }

    function stop() {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = null;
    }

    hero.addEventListener(
      "pointermove",
      function (event) {
        var rect = hero.getBoundingClientRect();
        var relX = (event.clientX - rect.left) / rect.width - 0.5;
        var relY = (event.clientY - rect.top) / rect.height - 0.5;
        targetX = relX * 2;
        targetY = relY * 2;
        lightTarget = 50 + relX * 70;
      },
      { passive: true },
    );
    hero.addEventListener("pointerleave", function () {
      targetX = 0;
      targetY = 0;
      lightTarget = 50;
    });
    // -----------------------------------------
    // 👁️ ヒーローが見えている間だけループを回す
    // -----------------------------------------
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              start();
            } else {
              stop();
            }
          });
        },
        { threshold: 0 },
      ).observe(hero);
    } else {
      start();
    }
  }

  // -------------------------------
  // 💧 波紋ホバー（カードとボタン）
  // -------------------------------
  function initRipple() {
    if (prefersReducedMotion()) return;
    var targets = document.querySelectorAll(".btn, a.media-card, .cards li, .feature-list li");
    targets.forEach(function (el) {
      el.classList.add("ripple-host");
      var last = 0;
      // ----------------------------------------------------------
      // 🌊 指した位置から波紋を1つ広げる（連打は 250ms に1回まで）
      // ----------------------------------------------------------
      function spawn(event) {
        var now = Date.now();
        if (now - last < 250) return;
        last = now;
        var rect = el.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height) * 2.2;
        var ink = document.createElement("span");
        ink.className = "ripple-ink";
        ink.style.width = size + "px";
        ink.style.height = size + "px";
        ink.style.left = event.clientX - rect.left + "px";
        ink.style.top = event.clientY - rect.top + "px";
        ink.addEventListener("animationend", function () {
          ink.remove();
        });
        el.appendChild(ink);
        // ------------------------------------------------------
        // ⚠️ animationend が来ない環境でも残らないよう保険で除去
        // ------------------------------------------------------
        window.setTimeout(function () {
          if (ink.parentNode) ink.remove();
        }, 900);
      }
      el.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "mouse") spawn(event);
      });
      el.addEventListener("pointerdown", spawn);
    });
  }

  initTheme();
  initCopyInvite();
  initReveal();
  initYear();
  initScrollProgress();
  initPageTransitions();
  initHeroSea();
  initHeroParallax();
  initRipple();
})();
