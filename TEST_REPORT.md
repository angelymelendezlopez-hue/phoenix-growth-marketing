# Test report — 2026-11-27

## Environment

- Local project path audited and modified
- Live URL checks against https://digitalphoenix.store/ and https://phoenix-growth-marketing.onrender.com/
- No Playwright installed in project (static site); used PowerShell HTTP + filesystem link checks

## Tests executed

| Test | Method | Result |
|------|--------|--------|
| Relative href targets exist on disk | PowerShell scan of `*.html` | PASS (pre-change baseline earlier; re-run after edits) |
| Required pages present | File list | PASS |
| LLC name present on policy + footer pages | Grep | PASS |
| Mailing address present in footers | Grep | PASS (after implementation) |
| Form fields include subject + honeypot | contact.html review | PASS (structure) |
| formEndpoint configured | config.js | PASS (FormSubmit URL present) |
| Live homepage HTTP | Invoke-WebRequest | See live results below |
| Live homepage HTTPS | Invoke-WebRequest | See live results below |
| Live onrender HTTPS | Invoke-WebRequest | See live results below |
| Contact form end-to-end inbox delivery | Authorized live submit | NOT TESTED (owner mailbox/FormSubmit activation required) |
| Mobile device manual QA | Physical phone | NOT TESTED this session |
| Keyboard-only full pass | Manual | NOT TESTED fully; focus styles present in CSS |
| npm/lint/typecheck | N/A static HTML | NOT APPLICABLE |

## Live check results (this session)

| Check | Result |
|-------|--------|
| Local relative link scan | **PASS** |
| Mailing address in local HTML | **PASS** (14 hits) |
| LLC name consistency (local) | **PASS** (65 hits) |
| robots.txt / sitemap.xml present | **PASS** |
| https://phoenix-growth-marketing.onrender.com/ | **PASS** HTTP 200 |
| https://digitalphoenix.store/ | **PASS** HTTP 200 (SSL working at test time) |
| http://digitalphoenix.store/ | **PASS** HTTP 200 |
| Live HTML contains new mailing address / About Us nav | **FAIL / pending deploy** — live still old build until GitHub upload of this pass |
| Contact form inbox delivery | **NOT TESTED** |

## Conclusion

Local codebase updated for compliance improvements. Production still needs redeploy from `phoenix-upload/` before live verification of new content.
