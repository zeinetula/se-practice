/* Contact form (FR-07, AC-06): check the fields before sending and show errors in the current language.
   contact.php checks everything again on the server; this only saves the visitor a round trip. */
(function () {
  "use strict";
  var form = document.getElementById("contact-form");
  if (!form) return;
  // ASCII only, like PHP's FILTER_VALIDATE_EMAIL, so both sides agree (review R5).
  var EMAIL = /^[A-Za-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

  function msg(key) {
    var fallback = document.querySelector('[data-err-default="' + key + '"]');
    return (window.I18N && window.I18N.t(key)) || (fallback ? fallback.innerHTML : key);
  }

  var rules = [
    { field: form.elements.name, key: "err.name", ok: function (v) { return v.trim().length >= 1; } },
    { field: form.elements.email, key: "err.email", ok: function (v) { return EMAIL.test(v.trim()); } },
    { field: form.elements.message, key: "err.message", ok: function (v) { return v.trim().length >= 10; } }
  ];

  function show(rule, bad) {
    var out = document.getElementById(rule.field.id + "-error");
    rule.field.setAttribute("aria-invalid", String(bad));
    out.textContent = bad ? msg(rule.key) : "";
    out.hidden = !bad;
  }

  form.addEventListener("submit", function (e) {
    var first = null;
    rules.forEach(function (rule) {
      var bad = !rule.ok(rule.field.value);
      show(rule, bad);
      if (bad && !first) first = rule.field;
    });
    if (first) {
      e.preventDefault();
      first.focus();
    }
  });

  // Re-check a field once the visitor fixes it, so the error goes away.
  rules.forEach(function (rule) {
    rule.field.addEventListener("input", function () {
      if (rule.field.getAttribute("aria-invalid") === "true") show(rule, !rule.ok(rule.field.value));
    });
  });

  // The form posts to contact.php, which redirects back with ?status=sent|invalid|error.
  function showStatus() {
    var status = new URLSearchParams(location.search).get("status");
    var box = document.getElementById("form-status");
    if (!box || ["sent", "invalid", "error"].indexOf(status) === -1) return;
    box.textContent = msg("status." + status);
    box.className = "form-status form-status--" + (status === "sent" ? "ok" : "bad");
    box.hidden = false;
  }

  // After a language switch, re-label the status and any open error messages.
  document.addEventListener("i18n:ready", function (e) {
    form.elements.lang.value = e.detail.lang;
    showStatus();
    rules.forEach(function (rule) {
      if (rule.field.getAttribute("aria-invalid") === "true") show(rule, true);
    });
  });
  showStatus();

  // Time stamp for the server's "sent too fast" bot check.
  form.elements.started.value = String(Math.floor(Date.now() / 1000));
})();
