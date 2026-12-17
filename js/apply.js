/* Admissions page: validate and save demo applications to localStorage. */
(function () {
  "use strict";
  var form = document.getElementById("applyForm");
  var status = document.getElementById("applyStatus");
  if (!form) return;

  function setError(id, show) {
    var input = document.getElementById(id);
    var err = form.querySelector('.field-error[data-for="' + id + '"]');
    if (input) input.setAttribute("aria-invalid", show ? "true" : "false");
    if (err) err.hidden = !show;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var valid = true;

    var name = form.fullName.value.trim();
    var email = form.email.value.trim();
    var program = form.program.value;
    var term = form.startTerm.value;
    var statement = form.statement.value.trim();

    if (!name) { setError("fullName", true); valid = false; } else setError("fullName", false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", true); valid = false; } else setError("email", false);
    if (!program) { setError("program", true); valid = false; } else setError("program", false);
    if (!term) { setError("startTerm", true); valid = false; } else setError("startTerm", false);
    if (statement.length < 40) { setError("statement", true); valid = false; } else setError("statement", false);

    if (!valid) {
      status.textContent = "Please fix the highlighted fields.";
      status.className = "form-status err";
      return;
    }

    try {
      var apps = JSON.parse(localStorage.getItem("nu_applications") || "[]");
      apps.push({
        name: name, email: email, program: program, term: term,
        statement: statement, submittedAt: new Date().toISOString()
      });
      localStorage.setItem("nu_applications", JSON.stringify(apps));
      status.textContent = "Application saved (demo — stored in this browser only). Thank you, " + name.split(" ")[0] + "!";
      status.className = "form-status ok";
      form.reset();
    } catch (err) {
      status.textContent = "Could not save your application. Please try again.";
      status.className = "form-status err";
    }
  });
})();