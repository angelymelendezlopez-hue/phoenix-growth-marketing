/* Site config — update social URLs only for real, active business profiles. */
window.SITE_CONFIG = {
  formEndpoint: "https://formsubmit.co/ajax/support@digitalphoenix.store",
  /**
   * Paste full https profile URLs for active business accounts only.
   * Leave blank to hide that icon (do not invent profiles).
   */
  social: {
    linkedin: "https://www.linkedin.com/in/monirul-islam-351b8a156",
    facebook: "",
    instagram: "",
    x: ""
  },
  /** Payment methods accepted after quote approval via invoice / authorized payment link */
  paymentMethods: ["visa", "mastercard", "amex", "paypal", "bank-transfer"]
};
