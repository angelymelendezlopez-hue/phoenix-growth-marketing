(function () {
  var yearEl = document.getElementById("y");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var config = window.SITE_CONFIG || {};

  function renderPayments() {
    var host = document.getElementById("site-payments");
    if (!host) return;
    var methods = config.paymentMethods || [];
    if (!methods.length) {
      host.hidden = true;
      return;
    }
    var map = {
      visa: { src: "pay-visa.svg", label: "Visa" },
      mastercard: { src: "pay-mastercard.svg", label: "Mastercard" },
      amex: { src: "pay-amex.svg", label: "American Express" },
      paypal: { src: "pay-paypal.svg", label: "PayPal" },
      "bank-transfer": { src: "", label: "Bank transfer" }
    };
    var html =
      '<p class="footer-heading">Accepted payment methods</p>' +
      '<p class="payment-note">After written quote approval, invoices may be paid by the methods below through an authorized payment link, invoice processor, or bank transfer. Card and bank details are never collected on this website form.</p>' +
      '<ul class="payment-logos" aria-label="Accepted payment methods">';
    methods.forEach(function (key) {
      var item = map[key];
      if (!item) return;
      if (item.src) {
        html +=
          '<li><img src="' +
          item.src +
          '" width="72" height="28" alt="' +
          item.label +
          '"></li>';
      } else {
        html += '<li><span class="pay-chip">' + item.label + "</span></li>";
      }
    });
    html += "</ul>";
    host.innerHTML = html;
  }

  function renderSocial() {
    var host = document.getElementById("site-social");
    if (!host) return;
    var social = config.social || {};
    var entries = [
      { key: "linkedin", label: "LinkedIn" },
      { key: "facebook", label: "Facebook" },
      { key: "instagram", label: "Instagram" },
      { key: "x", label: "X" }
    ];
    var links = [];
    entries.forEach(function (entry) {
      var url = (social[entry.key] || "").trim();
      if (!url) return;
      if (!/^https:\/\//i.test(url)) return;
      links.push(
        '<li><a href="' +
          url +
          '" rel="noopener noreferrer" target="_blank">' +
          entry.label +
          "</a></li>"
      );
    });
    if (!links.length) {
      host.hidden = true;
      host.innerHTML = "";
      return;
    }
    host.hidden = false;
    host.innerHTML =
      '<p class="footer-heading">Social</p><ul class="footer-links">' +
      links.join("") +
      "</ul>";
  }

  renderPayments();
  renderSocial();

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // #region agent log
  (function auditBankReadiness() {
    var anchors = Array.from(document.querySelectorAll("a[href]"));
    var linkedinA = document.querySelector('#site-social a[href*="linkedin.com"]');
    var payImgs = Array.from(document.querySelectorAll(".payment-logos img"));
    var summary = {
      totalLinks: anchors.length,
      emptyHash: 0,
      mailto: 0,
      tel: 0,
      external: 0,
      socialVisible: !!(document.getElementById("site-social") && !document.getElementById("site-social").hidden),
      paymentLogos: !!document.querySelector(".payment-logos"),
      paymentImgCount: payImgs.length,
      paymentImgSrcs: payImgs.map(function (img) { return img.getAttribute("src") || ""; }),
      businessActivity: !!document.querySelector("[data-business-activity]"),
      hasPhone: !!document.querySelector('a[href^="tel:"]'),
      hasEmail: !!document.querySelector('a[href^="mailto:"]'),
      linkedinHref: linkedinA ? linkedinA.getAttribute("href") : "",
      linkedinConfigured: !!(config.social && (config.social.linkedin || "").trim()),
      socialConfigured: Object.keys(config.social || {}).filter(function (k) {
        return !!(config.social[k] || "").trim();
      }).length
    };
    anchors.forEach(function (a) {
      var href = (a.getAttribute("href") || "").trim();
      if (!href || href === "#") summary.emptyHash += 1;
      if (href.indexOf("mailto:") === 0) summary.mailto += 1;
      if (href.indexOf("tel:") === 0) summary.tel += 1;
      if (/^https?:\/\//i.test(href)) summary.external += 1;
    });
    fetch("http://127.0.0.1:7539/ingest/85cda0a3-a7be-4e75-9b83-f310819a8ec3", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Debug-Session-Id": "a42aeb"
      },
      body: JSON.stringify({
        sessionId: "a42aeb",
        runId: "bank-readiness-linkedin",
        hypothesisId: "A-E",
        location: "main.js:auditBankReadiness",
        message: "Bank-readiness DOM audit",
        data: summary,
        timestamp: Date.now()
      })
    }).catch(function () {});

    payImgs.forEach(function (img) {
      var src = img.getAttribute("src") || "";
      fetch(src, { method: "HEAD" })
        .then(function (res) {
          fetch("http://127.0.0.1:7539/ingest/85cda0a3-a7be-4e75-9b83-f310819a8ec3", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Debug-Session-Id": "a42aeb"
            },
            body: JSON.stringify({
              sessionId: "a42aeb",
              runId: "bank-readiness-linkedin",
              hypothesisId: "A",
              location: "main.js:paymentImgCheck",
              message: "Payment logo asset check",
              data: { src: src, ok: res.ok, status: res.status },
              timestamp: Date.now()
            })
          }).catch(function () {});
        })
        .catch(function (err) {
          fetch("http://127.0.0.1:7539/ingest/85cda0a3-a7be-4e75-9b83-f310819a8ec3", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Debug-Session-Id": "a42aeb"
            },
            body: JSON.stringify({
              sessionId: "a42aeb",
              runId: "bank-readiness-linkedin",
              hypothesisId: "A",
              location: "main.js:paymentImgCheck",
              message: "Payment logo asset check failed",
              data: { src: src, ok: false, error: String(err && err.message ? err.message : err) },
              timestamp: Date.now()
            })
          }).catch(function () {});
        });
    });

    if (linkedinA) {
      fetch("http://127.0.0.1:7539/ingest/85cda0a3-a7be-4e75-9b83-f310819a8ec3", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Debug-Session-Id": "a42aeb"
        },
        body: JSON.stringify({
          sessionId: "a42aeb",
          runId: "bank-readiness-linkedin",
          hypothesisId: "B",
          location: "main.js:linkedinCheck",
          message: "LinkedIn link present in DOM",
          data: { href: linkedinA.getAttribute("href") },
          timestamp: Date.now()
        })
      }).catch(function () {});
    }
  })();
  // #endregion
})();
