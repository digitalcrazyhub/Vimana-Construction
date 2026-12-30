# Security Audit — Vimana Construction Website

- **Document Purpose:** Static security review covering path exposure, external scripts/links, form handling, and privacy.
- **Current Project Status:** Phase 01 — Static audit complete.
- **Last Updated:** 2026-12-28

---

## 1. Security Findings Summary

Because this is a pure **static HTML/CSS/JS website** with no backend, database, authentication, or server-side execution, classic server vulnerabilities (SQL injection, auth bypass, CSRF on server endpoints) are **Not Applicable** at present. However, several client-side security and privacy issues exist:

| Severity | Finding | Location | Evidence & Risk | Mitigation |
|---|---|---|---|---|
| **P0 – Critical** | Local Windows Path Exposure (`ISS-001`) | `src/page/project.html:213` | `data-img="C:/Users/digit/.gemini/antigravity/brain/..."` leaks local username and internal tooling directory path in public HTML | Replace with `/src/assets/portfolio_rebar_1785578377716.jpg` |
| **P2 – Medium** | Unpinned External CDN Script (`ISS-025`) | All 6 HTML files | `https://cdn.jsdelivr.net/npm/lucide@latest/dist/umd/lucide.min.js` has no pinned version and no Subresource Integrity (`integrity`) hash | Pin a specific Lucide version and add `integrity` + `crossorigin="anonymous"` |
| **P2 – Medium** | Hotlinked Third-Party Stock Assets (`ISS-018`) | `src/page/service.html` | Signed `media.istockphoto.com` URLs risk copyright/licensing exposure and external tracking/breakage | Replace with locally hosted, licensed assets |
| **P3 – Low** | Missing `rel="noopener noreferrer"` on Some External Links | Header/footer social links (`facebook`, `instagram`) | Target opens normally (no `target="_blank"` on footer social links; WhatsApp link on `index.html:1118` properly has `rel="noopener"`) | Audit any future `target="_blank"` links to include `rel="noopener noreferrer"` |
| **P3 – Low** | Privacy Policy Claims vs. Actual Implementation | `src/page/privacy.html` | Policy references SSL/TLS, ISO 27001 hosting, cookies, analytics, and payment processors — actual static site has no analytics/cookies/payments implemented yet | Confirm hosting security headers (HTTPS, CSP, HSTS, X-Frame-Options) at deployment time |
| **N/A** | `innerHTML` / `eval()` / XSS Sinks | `src/js/*.js` | No `eval()`, `document.write()`, or raw user-input `innerHTML` sinks found in inspected JS files | Maintain safe DOM APIs (`textContent` as already used in `contact.js`) |

## 2. Backend Security (Currently N/A)

- No PHP/Node endpoints, database queries, file uploads, cookies, tokens, or secrets exist in this repo.
- **Future Requirement:** When a real contact form endpoint is added (`ISS-007`), implement server-side validation, input sanitization, output escaping, rate limiting / spam protection, and secure SMTP credentials stored outside the web root.

## 3. Verified vs. Pending

- **Verified:** All HTML and JS files inspected statically for path leaks, external scripts, DOM sinks, and `target="_blank"` usage.
- **Pending:** Hosting-level HTTP response headers (HTTPS redirect, CSP, HSTS, X-Content-Type-Options, Referrer-Policy) must be verified on the live server.

## 4. Decisions and Constraints

- Do not commit API keys, SMTP passwords, or `.env` files to git in future phases.
