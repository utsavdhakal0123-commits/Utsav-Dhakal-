// javascript-example.js
// Six small programs. Each section matches one card on the page.

document.addEventListener("DOMContentLoaded", function () {

  // ============ 1. CLICK COUNTER ============
  var count = 0;                                   // a variable holding a number
  var countValue = document.getElementById("countValue");
  function showCount() {
    countValue.textContent = count;
    countValue.style.color = count < 0 ? "#dc3545" : (count > 0 ? "#198754" : "#212529");
  }
  document.getElementById("countUp").addEventListener("click", function () { count++; showCount(); });
  document.getElementById("countDown").addEventListener("click", function () { count--; showCount(); });
  document.getElementById("countReset").addEventListener("click", function () { count = 0; showCount(); });
  showCount();

  // ============ 2. TO-DO LIST ============
  var TODO_KEY = "cet138_todos";
  var todos = [];                                  // an array of objects {text, done}
  try { todos = JSON.parse(localStorage.getItem(TODO_KEY)) || []; } catch (e) { todos = []; }

  var todoList = document.getElementById("todoList");
  var todoMsg = document.getElementById("todoMsg");

  function saveTodos() {
    try { localStorage.setItem(TODO_KEY, JSON.stringify(todos)); } catch (e) { /* storage blocked */ }
  }

  function renderTodos() {
    todoList.innerHTML = "";
    todos.forEach(function (item, index) {         // loop over every task
      var li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";

      var label = document.createElement("span");
      label.textContent = item.text;
      label.style.cursor = "pointer";
      if (item.done) { label.style.textDecoration = "line-through"; label.style.opacity = "0.6"; }
      label.title = "Click to mark done";
      label.addEventListener("click", function () { todos[index].done = !todos[index].done; saveTodos(); renderTodos(); });

      var del = document.createElement("button");
      del.className = "btn btn-sm btn-outline-danger";
      del.textContent = "Delete";
      del.setAttribute("aria-label", "Delete task " + item.text);
      del.addEventListener("click", function () { todos.splice(index, 1); saveTodos(); renderTodos(); });

      li.appendChild(label);
      li.appendChild(del);
      todoList.appendChild(li);
    });
    var left = todos.filter(function (t) { return !t.done; }).length;
    document.getElementById("todoCount").textContent = left;
  }

  document.getElementById("todoForm").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.getElementById("todoInput");
    var text = input.value.trim();
    if (text === "") { todoMsg.textContent = "Please type a task first."; return; }
    todoMsg.textContent = "";
    todos.push({ text: text, done: false });
    saveTodos();
    renderTodos();
    input.value = "";
  });
  renderTodos();

  // ============ 3. CALCULATOR ============
  // A reusable function: takes two numbers and an operator, returns the answer.
  function calculate(a, b, op) {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/":
        if (b === 0) { return "Cannot divide by zero"; }
        return a / b;
      default: return "Unknown operation";
    }
  }
  document.getElementById("calcGo").addEventListener("click", function () {
    var aText = document.getElementById("calcA").value;
    var bText = document.getElementById("calcB").value;
    var out = document.getElementById("calcResult");
    if (aText === "" || bText === "") { out.textContent = "Result: please enter both numbers"; return; }
    var answer = calculate(Number(aText), Number(bText), document.getElementById("calcOp").value);
    if (typeof answer === "number") { answer = Math.round(answer * 1000000) / 1000000; }
    out.textContent = "Result: " + answer;
  });

  // ============ 4. GUESSING GAME ============
  var secret, attempts;
  var guessMsg = document.getElementById("guessMsg");
  function newGame() {
    secret = Math.floor(Math.random() * 20) + 1;   // random whole number 1-20
    attempts = 0;
    document.getElementById("guessCount").textContent = attempts;
    document.getElementById("guessInput").value = "";
    guessMsg.textContent = "Make a guess!";
  }
  document.getElementById("guessForm").addEventListener("submit", function (event) {
    event.preventDefault();
    var guess = Number(document.getElementById("guessInput").value);
    if (!Number.isInteger(guess) || guess < 1 || guess > 20) { guessMsg.textContent = "Enter a whole number from 1 to 20."; return; }
    attempts++;
    document.getElementById("guessCount").textContent = attempts;
    if (guess === secret) { guessMsg.textContent = "Correct! You got it in " + attempts + " attempt(s). Press New game to play again."; }
    else if (guess < secret) { guessMsg.textContent = "Too low. Try higher."; }
    else { guessMsg.textContent = "Too high. Try lower."; }
  });
  document.getElementById("guessNew").addEventListener("click", newGame);
  newGame();

  // ============ 5. TEXT TOOLS ============
  document.querySelectorAll("[data-tool]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = document.getElementById("textIn").value;
      var out = document.getElementById("textOut");
      var tool = btn.getAttribute("data-tool");
      if (tool === "upper") { out.textContent = text.toUpperCase(); }
      else if (tool === "lower") { out.textContent = text.toLowerCase(); }
      else if (tool === "reverse") { out.textContent = text.split("").reverse().join(""); }
      else if (tool === "count") {
        var words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
        out.textContent = "Word count: " + words;
      } else if (tool === "palin") {
        var clean = text.toLowerCase().replace(/[^a-z0-9]/g, "");
        var same = clean !== "" && clean === clean.split("").reverse().join("");
        out.textContent = same ? "Yes, it is a palindrome." : "No, it is not a palindrome.";
      }
    });
  });

  // ============ 6. CLOCK AND THEME ============
  function tick() {
    var now = new Date();
    document.getElementById("clock").textContent = now.toLocaleTimeString();
    document.getElementById("dateLine").textContent = now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }
  tick();
  setInterval(tick, 1000);                         // run tick() every 1000 ms = 1 second

  document.getElementById("themeBtn").addEventListener("click", function () {
    var card = document.getElementById("clockCard");
    card.classList.toggle("bg-dark");
    card.classList.toggle("text-white");
  });

  console.log("javascript-example.js loaded: all six mini apps are ready.");
});
