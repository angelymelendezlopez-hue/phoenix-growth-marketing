# Phoenix Growth Marketing — website

Static HTML/CSS/JS site for **Phoenix Growth Marketing LLC** (public brand: Phoenix Growth Marketing). Quote-first remote virtual assistant and administrative support for U.S. small businesses. Aligned with the Website Compliance Readiness Guide.

**Primary host:** [Render](https://render.com) Static Site (free tier).

## Local preview

```bash
python -m http.server 8080
```

Open `http://127.0.0.1:8080`. On localhost the quote form simulates success until you set `formEndpoint` in `assets/js/config.js`.

## Deploy to Render (free)

### A) Dashboard (easiest)

1. Push this folder to a GitHub repository.
2. Go to [render.com](https://render.com) → **New** → **Static Site**.
3. Connect the repo.
4. Settings:
   - **Build Command:** leave empty
   - **Publish Directory:** `.`
5. Create Static Site → wait for deploy.
6. Open the `*.onrender.com` URL (HTTPS included).

`render.yaml` is included if you prefer Blueprint deploy.

### B) Connect the quote form (required for live submissions)

Render does not provide Netlify Forms. Set a free form backend in [`assets/js/config.js`](assets/js/config.js):

**Option 1 — Formspree**
1. Create a form at [formspree.io](https://formspree.io).
2. Copy the endpoint, e.g. `https://formspree.io/f/xxxxxxxx`.
3. Set:
   ```js
   formEndpoint: "https://formspree.io/f/xxxxxxxx"
   ```
4. Commit and push (Render redeploys).

**Option 2 — FormSubmit**
```js
formEndpoint: "https://formsubmit.co/support@yourdomain.com"
```
Confirm the email when FormSubmit sends the first activation message.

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
