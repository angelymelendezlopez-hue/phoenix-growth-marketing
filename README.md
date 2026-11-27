# Phoenix Growth Marketing — website

Static HTML/CSS/JS site for **Phoenix Growth Marketing LLC** (public brand: Phoenix Growth Marketing). Quote-first remote virtual assistant and administrative support for U.S. small businesses. Aligned with the Website Compliance Readiness Guide.

**Live domain:** [digitalphoenix.store](https://digitalphoenix.store)  
**Support email:** support@digitalphoenix.store  
**Primary host:** [Render](https://render.com) Static Site (free tier).

## Local preview

```bash
python -m http.server 8080
```

Open `http://127.0.0.1:8080`.

## Deploy to Render (free)

1. Upload the flat files from `phoenix-upload/` (or push the repo) to GitHub.
2. Render Static Site → **Publish Directory:** `.` → Deploy.
3. Quote form uses FormSubmit → `support@digitalphoenix.store` (`config.js`). Confirm the first FormSubmit activation email.
4. Create Namecheap email forwarder: `support@digitalphoenix.store` → your real inbox.

### Custom domain + HTTPS on Render

1. Render → your Static Site → **Settings** → **Custom Domains**.
2. Add `yourdomain.com` and `www`.
3. Create the DNS records Render shows.
4. Wait for HTTPS (automatic).
5. Verify in a private browser window.

Keep the site private/unlisted until launch blockers in `docs/PRIVATE-LAUNCH-CHECKLIST.md` are resolved.

## Post-launch verification

- [ ] Desktop and mobile navigation, CTAs, footer policy links
- [ ] Keyboard tab order and visible focus
- [ ] Quote form delivers to the monitored inbox
- [ ] LLC name, services, and policies consistent across pages
- [ ] Domain email published in footer/contact when confirmed
- [ ] No checkout unless an approved provider is configured

## Documentation

| File | Purpose |
|------|---------|
| [docs/PDF-REQUIREMENTS-MAP.md](docs/PDF-REQUIREMENTS-MAP.md) | PDF checklist → feature status |
| [docs/PRIVATE-LAUNCH-CHECKLIST.md](docs/PRIVATE-LAUNCH-CHECKLIST.md) | Owner inputs (no secrets) |
| [docs/QA-REPORT.md](docs/QA-REPORT.md) | Local vs live checks |

## Payment

Online checkout is **not** enabled. Do not add dummy checkout.

## Stack

- Static HTML/CSS/JS (no framework)
- Render Static Site
- Formspree or FormSubmit via `assets/js/config.js`
- Honeypot spam field; no analytics by default
