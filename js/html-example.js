// html-example.js
// The form is checked by the browser using HTML attributes.
// This tiny script only runs when the browser says the form is valid,
// and shows a success message instead of reloading the page.

document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("regForm");
  var result = document.getElementById("formResult");

  form.addEventListener("submit", function (event) {
    event.preventDefault();               // stay on this page
    var name = document.getElementById("fullname").value;
    var course = document.getElementById("course").value;
    result.textContent = "Thank you " + name + "! Your registration for " + course + " passed all HTML validation rules.";
    result.classList.remove("d-none");
  });

  form.addEventListener("reset", function () {
    result.classList.add("d-none");
  });
});
