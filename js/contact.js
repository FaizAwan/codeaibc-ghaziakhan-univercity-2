/* Contact page: validate and save demo messages to localStorage. */
(function () {
  "use strict";
  var form = document.getElementById("contactForm");
  var status = document.getElementById("contactStatus");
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

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var msg = form.message.value.trim();

    if (!name) { setError("cName", true); valid = false; } else setError("cName", false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("cEmail", true); valid = false; } else setError("cEmail", false);
    if (msg.length < 10) { setError("cMsg", true); valid = false; } else setError("cMsg", false);

    if (!valid) {
      status.textContent = "Please fix the highlighted fields.";
      status.className = "form-status err";
      return;
    }

    try {
      var msgs = JSON.parse(localStorage.getItem("nu_messages") || "[]");
      msgs.push({
        name: name, email: email, topic: form.topic.value, message: msg,
        sentAt: new Date().toISOString()
      });
      localStorage.setItem("nu_messages", JSON.stringify(msgs));
      status.textContent = "Message sent (demo — stored in this browser only). We'll be in touch soon!";
      status.className = "form-status ok";
      form.reset();
    } catch (err) {
      status.textContent = "Could not send your message. Please try again.";
      status.className = "form-status err";
    }
  });
})();