(function () {
  var form = document.getElementById("quote-form");
  if (!form) return;

  var success = document.getElementById("form-success");
  var error = document.getElementById("form-error");
  var submitBtn = form.querySelector('[type="submit"]');
  var config = window.SITE_CONFIG || {};
  var endpoint = (config.formEndpoint || "").trim();

  function show(el) {
    if (!el) return;
    el.classList.add("is-visible");
    el.setAttribute("role", "status");
  }

  function hide(el) {
    if (!el) return;
    el.classList.remove("is-visible");
  }

  function setBusy(busy) {
    if (!submitBtn) return;
    submitBtn.disabled = busy;
    submitBtn.textContent = busy ? "Sending…" : "Send quote request";
  }

  var params = new URLSearchParams(window.location.search);
  if (params.get("submitted") === "true") {
    show(success);
    form.reset();
    if (success) success.focus();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    hide(success);
    hide(error);

    var honeypot = form.querySelector('[name="bot-field"]');
    if (honeypot && honeypot.value) return;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!endpoint) {
      show(error);
      if (error) {
        error.textContent =
          "Quote form is not connected yet. Please email support@digitalphoenix.store.";
        error.setAttribute("tabindex", "-1");
        error.focus();
      }
      return;
    }

    var data = new FormData(form);
    data.delete("bot-field");
    var subjectField = form.querySelector('[name="subject"]');
    var subjectText =
      (subjectField && subjectField.value.trim()) ||
      "New quote request — Phoenix Growth Marketing";
    data.append("_subject", subjectText);
    data.append("_template", "table");
    data.append("_captcha", "false");
    data.append("_replyto", (form.querySelector('[name="email"]') || {}).value || "");

    setBusy(true);

    fetch(endpoint, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        return res.json().then(function (body) {
          if (!res.ok) throw new Error((body && body.message) || "Request failed");
          return body;
        });
      })
      .then(function () {
        show(success);
        form.reset();
        if (success) {
          success.setAttribute("tabindex", "-1");
          success.focus();
        }
      })
      .catch(function () {
        show(error);
        if (error) {
          error.textContent =
            "Something went wrong sending your request. Please email support@digitalphoenix.store or try again.";
          error.setAttribute("tabindex", "-1");
          error.focus();
        }
      })
      .finally(function () {
        setBusy(false);
      });
  });
})();
