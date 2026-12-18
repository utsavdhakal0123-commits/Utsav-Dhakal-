// home.js - fills in the concept count on the home page from data.js
document.addEventListener("DOMContentLoaded", function () {
  var total = 0;
  window.PORTFOLIO.sections.forEach(function (s) { total += s.concepts.length; });
  var el = document.getElementById("homeConcepts");
  if (el) { el.textContent = total; }
});
