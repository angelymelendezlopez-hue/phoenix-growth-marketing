# Private pre-application & launch checklist

**Keep private.** Do not commit bank account numbers, owner government IDs, full KYC packets, or card data to this repository. Store those in a secure offline or encrypted folder outside the public site.

Legal entity on site: **Phoenix Growth Marketing LLC**  
Public brand: **Phoenix Growth Marketing**

---

## A. Website blockers (must resolve before public launch)

| # | Item | Owner input | Done |
|---|------|-------------|------|
| A1 | Custom domain name | ________________ | ☐ |
| A2 | Domain-based support email (e.g. support@domain) | ________________ | ☐ |
| A3 | Business phone (if provider requires) | ________________ | ☐ |
| A4 | Governing jurisdiction / dispute process | ________________ | ☐ |
| A5 | Confirm four services (inbox, calendar, data entry, documents) or supply final list | ________________ | ☐ |
| A6 | Quote turnaround commitment (if any) | ________________ | ☐ |
| A7 | Cancellation eligibility, exclusions, deadlines | ________________ | ☐ |
| A8 | Refund method, processing time, funds-appear timing | ________________ | ☐ |
| A9 | Onboarding start window & typical delivery timelines | ________________ | ☐ |
| A10 | Operating location narrative (e.g. Bangladesh serving U.S. clients) | ________________ | ☐ |
| A11 | Registered office address (label correctly) | ________________ | ☐ |
| A12 | Operating / trading address if different (label correctly) | ________________ | ☐ |
| A13 | Registration / incorporation number if disclosure required | ________________ | ☐ |
| A14 | Active social profiles (only if real) | ________________ | ☐ |
| A15 | Approved payment provider + billing workflow (only if enabling checkout) | ________________ | ☐ |
| A16 | Fixed public prices (optional; omit if quote-only) | ________________ | ☐ |
| A17 | Privacy retention period if counsel/provider requires a number | ________________ | ☐ |

After A2–A3 are known: update footer, Contact, Privacy, Terms contact lines on every page.

---

## B. Provider eligibility (owner / advisor)

| # | Item | Done |
|---|------|------|
| B1 | Read current prohibited/restricted categories for the target bank/processor | ☐ |
| B2 | Confirm VA/admin support is an allowed category for that provider | ☐ |
| B3 | Note any licenses or extra questionnaires required | ☐ |
| B4 | Save policy link and date reviewed | ☐ |

---

## C. Business records folder (offline — do not upload to the public repo)

| # | Item | Ready |
|---|------|-------|
| C1 | Articles / LLC formation docs | ☐ |
| C2 | Beneficial ownership / control information (accurate %) | ☐ |
| C3 | Proof of address matching labeled website addresses | ☐ |
| C4 | Sample quote, invoice, or service agreement (redacted as needed) | ☐ |
| C5 | Fulfillment description matching Service Delivery Policy | ☐ |
| C6 | Refund handling examples matching Cancellation policy | ☐ |
| C7 | Owner ID and bank details via **provider’s secure channel only** | ☐ |

---

## D. Transaction flow (for underwriting narrative)

Describe offline (do not paste secrets here):

1. How customers find the site  
2. Quote → approval → payment method  
3. Who pays whom (customer → Phoenix Growth Marketing LLC)  
4. Typical ticket size (USD), currency, one-time vs recurring  
5. Expected monthly volume and customer countries (U.S. small businesses)  
6. How disputes/refunds are handled  

---

## E. Render + form go-live

| # | Step | Done |
|---|------|------|
| E1 | Deploy Static Site on Render (`Publish Directory` = `.`) | ☐ |
| E2 | Set `formEndpoint` in `assets/js/config.js` (Formspree or FormSubmit) | ☐ |
| E3 | Notification/inbox confirmed with a live test submission | ☐ |
| E4 | Custom domain + HTTPS verified in private window | ☐ |
| E5 | Optional CAPTCHA enabled on the form provider if spam appears | ☐ |

---

## F. Keep deployment private until

- [ ] All **A** blockers needed for your provider are resolved  
- [ ] Policies no longer show unresolved commercial SLAs that reviewers will treat as incomplete  
- [ ] Domain email works and matches the application  
- [ ] Private-window HTTPS check passed  

This checklist improves readiness. It does **not** guarantee approval by any bank, marketplace, or payment processor.
