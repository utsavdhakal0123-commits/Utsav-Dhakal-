// dashboard.js - builds the dashboard from the list in data.js.
// Because it reads the same list the home page uses, the numbers can never go out of date.

document.addEventListener("DOMContentLoaded", function () {
  var sections = window.PORTFOLIO.sections;
  var KEY = "ud_progress";

  // ---------- small helpers ----------
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (text !== undefined) { e.textContent = text; }   // textContent keeps text safe
    return e;
  }
  function loadDone() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function saveDone(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage blocked */ }
  }
  function countUp(node, target, suffix) {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    suffix = suffix || "";
    if (reduce || target === 0) { node.textContent = target + suffix; return; }
    var start = null, duration = 900;
    function step(ts) {
      if (start === null) { start = ts; }
      var p = Math.min((ts - start) / duration, 1);
      node.textContent = Math.round(target * p) + suffix;
      if (p < 1) { requestAnimationFrame(step); }
    }
    requestAnimationFrame(step);
  }

  // ---------- numbers ----------
  var totalConcepts = 0, maxConcepts = 0;
  sections.forEach(function (s) {
    totalConcepts += s.concepts.length;
    if (s.concepts.length > maxConcepts) { maxConcepts = s.concepts.length; }
  });
  countUp(document.getElementById("dTopics"), sections.length);
  countUp(document.getElementById("dConcepts"), totalConcepts);
  countUp(document.getElementById("dExamples"), sections.length);

  // ---------- coverage bars ----------
  var bars = document.getElementById("bars");
  sections.forEach(function (s) {
    var row = el("div", "bar-row");
    var label = el("a", "fw-semibold text-decoration-none", s.title);
    label.href = s.page;
    var track = el("div", "bar-track");
    var fill = el("div", "bar-fill");
    fill.dataset.width = Math.round((s.concepts.length / maxConcepts) * 100);
    track.appendChild(fill);
    track.setAttribute("role", "img");
    track.setAttribute("aria-label", s.title + ": " + s.concepts.length + " concepts");
    row.appendChild(label); row.appendChild(track); row.appendChild(el("strong", "", String(s.concepts.length)));
    bars.appendChild(row);
  });
  setTimeout(function () {
    document.querySelectorAll(".bar-fill").forEach(function (f) { f.style.width = f.dataset.width + "%"; });
  }, 150);

  // ---------- progress tracker ----------
  var tracker = document.getElementById("tracker");
  function refreshProgress() {
    var done = loadDone();
    var pct = Math.round((done.length / sections.length) * 100);
    document.getElementById("dProgress").textContent = pct + "%";
  }
  sections.forEach(function (s) {
    var wrap = el("div", "form-check mb-2");
    var input = document.createElement("input");
    input.type = "checkbox"; input.className = "form-check-input"; input.id = "done-" + s.key;
    input.checked = loadDone().indexOf(s.key) !== -1;
    input.addEventListener("change", function () {
      var done = loadDone().filter(function (k) { return k !== s.key; });
      if (input.checked) { done.push(s.key); }
      saveDone(done);
      refreshProgress();
    });
    var label = el("label", "form-check-label", s.title + " section");
    label.htmlFor = input.id;
    wrap.appendChild(input); wrap.appendChild(label);
    tracker.appendChild(wrap);
  });
  document.getElementById("resetProgress").addEventListener("click", function () {
    saveDone([]);
    tracker.querySelectorAll("input").forEach(function (i) { i.checked = false; });
    refreshProgress();
  });
  refreshProgress();

  // ---------- section table ----------
  var tbody = document.getElementById("sectionTable");
  sections.forEach(function (s, i) {
    var tr = document.createElement("tr");
    tr.appendChild(el("td", "", String(i + 1)));
    var name = el("td", "fw-semibold"); name.appendChild(el("span", "", s.title)); tr.appendChild(name);
    tr.appendChild(el("td", "muted d-none d-md-table-cell", s.what));
    tr.appendChild(el("td", "text-end", String(s.concepts.length)));
    var go = el("td", "text-end"); var a = el("a", "btn btn-sm btn-accent", "Open"); a.href = s.page; go.appendChild(a); tr.appendChild(go);
    tbody.appendChild(tr);
  });

  // ---------- concept explorer (filter + search) ----------
  var activeKey = "all";
  var list = document.getElementById("conceptList");
  var search = document.getElementById("conceptSearch");
  var btns = document.getElementById("filterBtns");

  function renderConcepts() {
    var q = search.value.trim().toLowerCase();
    list.innerHTML = "";
    var shown = 0;
    sections.forEach(function (s) {
      if (activeKey !== "all" && activeKey !== s.key) { return; }
      s.concepts.forEach(function (c) {
        if (q !== "" && c.toLowerCase().indexOf(q) === -1 && s.title.toLowerCase().indexOf(q) === -1) { return; }
        var chip = el("a", "chip text-decoration-none", s.title + ": " + c);
        chip.href = s.page; chip.style.borderLeft = "4px solid " + s.color;
        list.appendChild(chip); shown++;
      });
    });
    if (shown === 0) { list.appendChild(el("p", "muted mb-0", "No concepts match your search.")); }
  }
  function addFilter(key, text) {
    var b = el("button", "btn btn-sm " + (key === "all" ? "btn-accent" : "btn-outline-secondary"), text);
    b.type = "button"; b.setAttribute("aria-pressed", key === "all" ? "true" : "false");
    b.addEventListener("click", function () {
      activeKey = key;
      btns.querySelectorAll("button").forEach(function (x) { x.className = "btn btn-sm btn-outline-secondary"; x.setAttribute("aria-pressed", "false"); });
      b.className = "btn btn-sm btn-accent"; b.setAttribute("aria-pressed", "true");
      renderConcepts();
    });
    btns.appendChild(b);
  }
  addFilter("all", "All (" + totalConcepts + ")");
  sections.forEach(function (s) { addFilter(s.key, s.title + " (" + s.concepts.length + ")"); });
  search.addEventListener("input", renderConcepts);
  renderConcepts();

  // ---------- jump cards ----------
  var jump = document.getElementById("jumpCards");
  sections.forEach(function (s, i) {
    var col = el("div", "col-6 col-lg");
    var a = el("a", "topic-card", ""); a.href = s.page; a.style.padding = "18px";
    a.appendChild(el("span", "no", String(i + 1)));
    a.appendChild(el("h3", "h5 mb-1", s.title));
    a.appendChild(el("span", "go", "Open \u2192"));
    col.appendChild(a); jump.appendChild(col);
  });
});
