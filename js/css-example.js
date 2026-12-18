// css-example.js
// Connects the sliders and drop-downs to the CSS of the demo boxes.

document.addEventListener("DOMContentLoaded", function () {
  var box = document.getElementById("boxDemo");

  function updateBox() {
    var pad = document.getElementById("padRange").value;
    var border = document.getElementById("borderRange").value;
    var margin = document.getElementById("marginRange").value;
    var radius = document.getElementById("radiusRange").value;
    var color = document.getElementById("colorPick").value;

    box.style.padding = pad + "px";
    box.style.borderWidth = border + "px";
    box.style.margin = margin + "px";
    box.style.borderRadius = radius + "px";
    box.style.backgroundColor = color;

    document.getElementById("padOut").textContent = pad;
    document.getElementById("borderOut").textContent = border;
    document.getElementById("marginOut").textContent = margin;
    document.getElementById("radiusOut").textContent = radius;

    document.getElementById("boxCode").textContent =
      "#boxDemo {\n  padding: " + pad + "px;\n  border: " + border + "px solid #14213d;\n  margin: " + margin +
      "px;\n  border-radius: " + radius + "px;\n  background-color: " + color + ";\n}";
  }
  ["padRange", "borderRange", "marginRange", "radiusRange", "colorPick"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", updateBox);
  });
  updateBox();

  var flex = document.getElementById("flexDemo");
  function updateFlex() {
    var dir = document.getElementById("flexDir").value;
    var just = document.getElementById("flexJustify").value;
    var align = document.getElementById("flexAlign").value;
    flex.style.flexDirection = dir;
    flex.style.justifyContent = just;
    flex.style.alignItems = align;
    document.getElementById("flexCode").textContent =
      ".flex-stage {\n  display: flex;\n  flex-direction: " + dir + ";\n  justify-content: " + just + ";\n  align-items: " + align + ";\n}";
  }
  ["flexDir", "flexJustify", "flexAlign"].forEach(function (id) {
    document.getElementById(id).addEventListener("change", updateFlex);
  });
  updateFlex();

  var grid = document.getElementById("gridDemo");
  function updateGrid() {
    var n = document.getElementById("gridCols").value;
    grid.style.gridTemplateColumns = "repeat(" + n + ", 1fr)";
    document.getElementById("gridOut").textContent = n;
    document.getElementById("gridCode").textContent =
      ".grid-stage {\n  display: grid;\n  grid-template-columns: repeat(" + n + ", 1fr);\n  gap: 10px;\n}";
  }
  document.getElementById("gridCols").addEventListener("input", updateGrid);
  updateGrid();

  var ball = document.getElementById("ball");
  var toggle = document.getElementById("animToggle");
  toggle.addEventListener("click", function () {
    var running = ball.classList.toggle("running");
    toggle.textContent = running ? "Stop animation" : "Start animation";
    toggle.setAttribute("aria-pressed", running ? "true" : "false");
  });

  // ---- 7. CSS variables: one change updates many elements ----
  var varDemo = document.getElementById("varDemo");
  function updateHue() {
    var hue = document.getElementById("hueRange").value;
    varDemo.style.setProperty("--demo-hue", hue);
    document.getElementById("hueOut").textContent = hue;
    document.getElementById("varCode").textContent =
      "#varDemo {\n  --demo-hue: " + hue + ";\n  --demo-accent: hsl(var(--demo-hue) 70% 40%);\n}\n.var-btn   { background: var(--demo-accent); }\n.var-badge { background: var(--demo-accent); }";
  }
  document.getElementById("hueRange").addEventListener("input", updateHue);
  updateHue();
});
