// bootstrap-example.js
// Most Bootstrap components work from HTML attributes alone.
// Three things need a little JavaScript: tooltips, toasts and form validation styling.

document.addEventListener("DOMContentLoaded", function () {
  // Tooltips must be switched on manually
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
    new bootstrap.Tooltip(el);
  });

  // Toast: show when the button is clicked
  var toastEl = document.getElementById("demoToast");
  document.getElementById("toastBtn").addEventListener("click", function () {
    bootstrap.Toast.getOrCreateInstance(toastEl).show();
  });

  // Form: add Bootstrap's green/red validation styles on submit
  var form = document.getElementById("bsForm");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) { event.stopPropagation(); }
    form.classList.add("was-validated");
  });
});
