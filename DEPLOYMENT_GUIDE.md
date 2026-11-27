# Deployment guide

## Stack

Static HTML/CSS/JS on **Render** Static Site. Domain: **digitalphoenix.store**.

## Deploy updated files

1. Upload contents of `phoenix-upload/` (flat files) to GitHub repo `phoenix-growth-marketing`, **or** push git remote when credentials work.
2. Render auto-deploys from `main` (Publish Directory = `.`).
3. Confirm deploy log: empty build command, site live.

## Domain / HTTPS

1. Namecheap Advanced DNS:
   - A `@` → `216.24.57.1`
   - CNAME `www` → `phoenix-growth-marketing.onrender.com`
2. Render Custom Domains: both hostnames Verified + **Certificate Issued**.
3. Test in private window: `https://digitalphoenix.store`

## Email

1. Namecheap: forward `support@digitalphoenix.store` to a monitored inbox.
2. Submit one test quote form.
3. Confirm FormSubmit activation email if prompted.
4. Verify message arrives.

## Do not deploy publicly until

- SSL certificate issued (no cipher mismatch).
- Support mailbox works.
- Form delivery tested.
- Owner review of `REQUIRED_OWNER_INFORMATION.md`.

## Rollback

Git checkpoint before audit: commit `6296a8f`.
