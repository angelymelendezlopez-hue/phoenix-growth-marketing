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

    var host = window.location.hostname;
    var isLocal =
      host === "localhost" ||
      host === "127.0.0.1" ||
      window.location.protocol === "file:";

    // Local preview without a configured endpoint
    if (isLocal && !endpoint) {
      setBusy(true);
      window.setTimeout(function () {
        show(success);
        form.reset();
        setBusy(false);
        if (success) {
          success.setAttribute("tabindex", "-1");
          success.focus();
        }
      }, 400);
      return;
    }

    if (!endpoint) {
      show(error);
      if (error) {
        error.textContent =
          "Quote form is not connected yet. Set formEndpoint in assets/js/config.js (Formspree or FormSubmit), then redeploy.";
        error.setAttribute("tabindex", "-1");
        error.focus();
      }
      return;
    }

    var data = new FormData(form);
    data.delete("bot-field");
    data.delete("form-name");

    setBusy(true);

    fetch(endpoint, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Request failed");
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
            "Something went wrong sending your request. Please try again in a moment.";
          error.setAttribute("tabindex", "-1");
          error.focus();
        }
      })
      .finally(function () {
        setBusy(false);
      });
  });
})();
