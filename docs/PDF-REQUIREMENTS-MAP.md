# PDF requirements map

Source: Website Compliance Readiness Guide (Business Globalizer).  
Status: `verified` (implemented in code / structure), `pending` (needs owner or live check), `n/a`.

## Technical (PDF §01 + Final checklist)

| Item | Where | Status |
|------|--------|--------|
| Active professional domain | Custom domain on Netlify | pending |
| HTTPS on every page | Netlify TLS after domain | pending |
| Payment only via approved secure flow | No site checkout yet | n/a (quote-first) |
| Desktop and mobile layout | CSS responsive + nav | verified (code); pending live device pass |
| No broken pages/images/links/forms | All listed pages + 404 | verified (structure); pending live crawl |
| Business email active | Footer / Contact | pending |
| Page titles and descriptions | `<title>` + meta on each page | verified |
| Spam protection on forms | Honeypot; CAPTCHA optional | verified (honeypot) |
| Compress assets / minimal scripts | SVG logo; main.js + form.js only | verified |
| No analytics unless needed | None installed | verified |

## Business content (PDF §02)

| Item | Where | Status |
|------|--------|--------|
| Clear business model | Home, About, Services | verified |
| Real specific services | services.html (4 VA services) | pending owner confirm |
| Transparent pricing or quote process | pricing.html | verified (quote process) |
| Currency and charges disclosed | USD in quote process | verified (no fixed prices published) |
| Accurate claims/images | No fake testimonials/logos | verified |
| No dummy/lorem content | Sitewide | verified |

## Pages and policies (PDF §03)

| Item | Where | Status |
|------|--------|--------|
| Home | index.html | verified |
| About | about.html | verified |
| Products/Services | services.html | verified |
| Pricing or quote process | pricing.html | verified |
| Contact | contact.html | verified |
| Privacy Policy | privacy.html | verified |
| Terms (entity + governing law) | terms.html | pending (jurisdiction) |
| Checkout page with totals/fees/policies | — | n/a until provider |
| Checkout not redirecting to unrelated business | — | n/a |
| Recurring billing disclosures | — | n/a (none offered) |
| Promo/trial disclosures | — | n/a |
| Refund/Cancellation policy | cancellation-refund.html | pending (owner rules) |
| Refund method & timeline stated | cancellation-refund.html | pending |
| Shipping/Delivery / fulfillment | service-delivery.html | pending (timelines) |
| Support/FAQ | faq.html | verified |
| Footer policy links | All pages | verified |

## Identity and support (PDF §04–§05)

| Item | Where | Status |
|------|--------|--------|
| Legal + brand name clear | Footer, About, policies | verified |
| Registration number | — | pending / n/a until required |
| Address labeled correctly | — | pending (none published) |
| Working email | — | pending |
| Working phone | — | pending (if required) |
| Contact form delivers | Formspree/FormSubmit via config.js on Render | pending (set endpoint + live test) |
| Social links only if active | None shown | verified |
| Copyright | Footer | verified |
| Payment logos only if accepted | None shown | verified |

## Application readiness (PDF §09–§10)

| Item | Where | Status |
|------|--------|--------|
| Provider restrictions reviewed | PRIVATE-LAUNCH-CHECKLIST | pending |
| Supporting records ready | PRIVATE-LAUNCH-CHECKLIST | pending |
| Website matches company docs | Owner comparison | pending |
| Fulfillment/refund explainable | Policy pages + checklist | pending |
| No approval guarantee assumed | README notice | verified |
