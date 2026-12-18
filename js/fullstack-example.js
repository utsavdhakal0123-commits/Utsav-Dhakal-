// fullstack-example.js
// A simplified simulation of: browser -> server -> database -> back to browser.
// The "server" and "database" are JavaScript stand-ins so it works with no installation.

var DB_KEY = "cet138_demo_notes";

// ---------- DATABASE (stores data permanently in the browser) ----------
var fakeDatabase = {
  load: function () {
    try { return JSON.parse(localStorage.getItem(DB_KEY)) || []; }
    catch (e) { return []; }
  },
  save: function (notes) {
    try { localStorage.setItem(DB_KEY, JSON.stringify(notes)); } catch (e) { /* storage blocked */ }
  },
  insert: function (text) {
    var notes = this.load();
    notes.push({ id: Date.now(), text: text });
    this.save(notes);
    return notes;
  },
  clear: function () { this.save([]); }
};

// ---------- BACK END (checks the request and answers) ----------
function fakeServer(request) {
  if (request.method === "POST" && request.path === "/notes") {
    var text = (request.body.text || "").trim();
    if (text === "") {
      return { status: 400, message: "Bad Request: note text is required" };
    }
    if (text.length > 60) {
      return { status: 400, message: "Bad Request: note is too long" };
    }
    var all = fakeDatabase.insert(text);
    return { status: 201, message: "Created: note saved", total: all.length };
  }
  return { status: 404, message: "Not Found" };
}

// ---------- helpers for showing progress ----------
function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

function setLayer(id, statusId, cls, text) {
  var box = document.getElementById(id);
  box.className = "card layer h-100 " + cls;
  document.getElementById(statusId).textContent = text;
}

function writeLog(line) {
  var log = document.getElementById("log");
  log.textContent += "\n" + line;
  log.scrollTop = log.scrollHeight;
}

function resetLayers() {
  setLayer("layerBrowser", "statusBrowser", "", "Waiting");
  setLayer("layerServer", "statusServer", "", "Waiting");
  setLayer("layerDb", "statusDb", "", "Waiting");
}

function showNotes() {
  var list = document.getElementById("notesList");
  list.innerHTML = "";
  var notes = fakeDatabase.load();
  if (notes.length === 0) {
    var empty = document.createElement("li");
    empty.className = "list-group-item text-muted";
    empty.textContent = "No notes yet.";
    list.appendChild(empty);
    return;
  }
  notes.forEach(function (n) {
    var li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = n.text;   // textContent (not innerHTML) keeps user text safe
    list.appendChild(li);
  });
}

// ---------- FRONT END (what the user does) ----------
async function browserSend(text) {
  var button = document.querySelector("#noteForm button[type=submit]");
  button.disabled = true;
  resetLayers();
  document.getElementById("log").textContent = "--- New request ---";

  setLayer("layerBrowser", "statusBrowser", "active", "Sending request...");
  writeLog("[Browser] POST /notes   body: " + JSON.stringify({ text: text }));
  await wait(700);

  setLayer("layerBrowser", "statusBrowser", "done", "Request sent");
  setLayer("layerServer", "statusServer", "active", "Checking data...");
  writeLog("[Server]  Received request. Validating...");
  await wait(700);

  var response = fakeServer({ method: "POST", path: "/notes", body: { text: text } });

  if (response.status !== 201) {
    setLayer("layerServer", "statusServer", "error", "Rejected (" + response.status + ")");
    writeLog("[Server]  Validation failed. Database not touched.");
    writeLog("[Server]  Response: " + response.status + " " + response.message);
    setLayer("layerBrowser", "statusBrowser", "error", "Shows error to user");
    writeLog("[Browser] Displaying error message.");
    button.disabled = false;
    return response;
  }

  setLayer("layerServer", "statusServer", "done", "Data valid");
  setLayer("layerDb", "statusDb", "active", "Saving...");
  writeLog("[Server]  Valid. Asking database to INSERT.");
  await wait(700);

  setLayer("layerDb", "statusDb", "done", "Saved (" + response.total + " total)");
  writeLog("[Database] Row stored.");
  writeLog("[Server]  Response: " + response.status + " " + response.message);
  await wait(500);

  setLayer("layerBrowser", "statusBrowser", "done", "Page updated");
  writeLog("[Browser] Updating the notes list on screen.");
  showNotes();
  button.disabled = false;
  return response;
}

document.addEventListener("DOMContentLoaded", function () {
  showNotes();

  document.getElementById("noteForm").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.getElementById("noteText");
    var text = input.value;
    browserSend(text).then(function (response) {
      if (response && response.status === 201) { input.value = ""; }
    });
  });

  document.getElementById("clearDb").addEventListener("click", function () {
    fakeDatabase.clear();
    showNotes();
    resetLayers();
    document.getElementById("log").textContent = "Database cleared. Ready.";
  });
});
