// main.js - shared behaviour for every page
// Theme toggle, active menu link, reading progress, scroll reveal,
// copy buttons, back-to-top button, typing effect, splash screen.

(function () {
  "use strict";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", function () {
    // ---------- footer year ----------
    var y = document.getElementById("year");
    if (y) { y.textContent = new Date().getFullYear(); }

    // ---------- highlight the current page in the menus ----------
    var here = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".side-nav a").forEach(function (a) {
      if (a.getAttribute("href") === here) { a.classList.add("active"); a.setAttribute("aria-current", "page"); }
    });

    // ---------- dark / light theme ----------
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-bs-theme", next);
        try { localStorage.setItem("ud_theme", next); } catch (e) { /* storage blocked */ }
      });
    });

    // ---------- reading progress bar ----------
    var bar = document.getElementById("progress");
    var toTop = document.getElementById("toTop");
    function onScroll() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      if (bar) { bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%"; }
      if (toTop) { toTop.classList.toggle("show", h.scrollTop > 500); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (toTop) { toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); }); }

    // ---------- reveal on scroll ----------
    var items = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && !reduceMotion) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { threshold: 0.12 });
      items.forEach(function (el) { io.observe(el); });
    } else { items.forEach(function (el) { el.classList.add("in"); }); }

    // ---------- copy buttons on code blocks ----------
    document.querySelectorAll(".code-block").forEach(function (block) {
      var pre = block.querySelector("pre");
      if (!pre) { return; }
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "copy-btn"; btn.textContent = "Copy";
      btn.addEventListener("click", function () {
        var text = pre.innerText;
        function done() { btn.textContent = "Copied!"; setTimeout(function () { btn.textContent = "Copy"; }, 1500); }
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, function () { btn.textContent = "Press Ctrl+C"; }); }
        else { btn.textContent = "Select + Ctrl+C"; }
      });
      block.appendChild(btn);
    });

    // ---------- typing effect on the home page ----------
    var typed = document.getElementById("typed");
    if (typed) {
      var words = ["HTML that is structured and accessible.", "CSS that is responsive and clean.", "Bootstrap layouts that adapt to any screen.", "JavaScript that makes pages interactive.", "full stack thinking, front to back."];
      var w = 0, c = 0, deleting = false;
      if (reduceMotion) { typed.textContent = words[0]; }
      else {
        (function tick() {
          var word = words[w];
          typed.textContent = word.substring(0, c);
          if (!deleting && c < word.length) { c++; setTimeout(tick, 55); }
          else if (!deleting) { deleting = true; setTimeout(tick, 1600); }
          else if (c > 0) { c--; setTimeout(tick, 25); }
          else { deleting = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
        })();
      }
    }

    // ---------- splash screen (home page, once per browser tab session) ----------
    var splash = document.getElementById("splash");
    if (splash && document.documentElement.classList.contains("splash-on")) {
      var closed = false;
      var close = function () {
        if (closed) { return; }
        closed = true;
        splash.classList.add("leaving");
        document.documentElement.classList.add("splash-done");
        setTimeout(function () { document.documentElement.classList.remove("splash-on"); }, 1000);
      };
      var skip = document.getElementById("splashSkip");
      if (skip) { skip.addEventListener("click", close); }
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); } });
      setTimeout(close, reduceMotion ? 600 : 2900);
    }
  });
})();
