# Phase 07 — Remaining Critical & High-Priority Issues Audit

- **Document Purpose:** Fresh static + live-browser verification of all remaining issues after Prompt 06 (`VIS-001`, `VIS-007`, `VIS-008` resolved).
- **Status:** `Tested` (Audit & Documentation Only — **zero source code or asset changes made**).
- **Last Updated:** 2026-12-28

---

## 1. Prompt 06 Regression Check (Live Verified — PASS)

| Fixed Issue | Live Result | Evidence |
|---|---|---|
| `VIS-001` (`ISS-001`, P0) | **PASS** | `project.html:256` Item 1 lightbox loads `/src/assets/portfolio_rebar_1785578377716.jpg` (`1200×896`, `complete: true`) |
| `VIS-007` (P1) | **PASS** | `index.html` at `390×844` confirmed `scrollWidth: 390` (0px overflow) |
| `VIS-008` (P1) | **PASS** | `index.html:815` loads `/src/assets/blog-construction-design.jpg` (`1200×800`, `complete: true`) |

---

## 2. High-Priority Open Issues (`P1` — Confirmed Unresolved)

| ID | Priority | Exact Location(s) | Verification | Evidence & Count | Dependency / Approval | Fixable in Current Architecture? |
|---|---|---|---|---|---|---|
| `ISS-002` | **P1** | All 6 HTML files (header/mobile/footer) | **Live HTTP 404** | **157 broken link references** to 13 missing pages: `team.html` (12), `awards.html` (12), `product.html` (7), `Terrace Cementitious.html` (18), 9 `/src/page/projects/*.html` files (108). All returned HTTP `404`. | `PD-002` (create pages vs. hide/redirect links) | Yes (update links) or create pages |
| `ISS-003` | **P1** | `about.html:20`, `service.html:27`, `project.html:27`, `contact.html:27`, `privacy.html:17` | **Live HTTP 404** | All 5 subpage header logos link to relative `href="index.html"` → `/src/page/index.html` (`404`). | `PD-004` (path convention) | Yes |
| `ISS-004` | **P1** | `src/page/project.html:594` | **Live HTTP 404** | `"BROWSE DOCUMENTATION"` button links to `services.html` → `/src/page/services.html` (`404`; real file is `service.html`). | None | Yes |
| `ISS-005` | **P1** | `src/page/contact.html:548` | **Live HTTP 404** | Footer `"Project"` link points to `/src/page/product.html` (`404`; real file is `project.html`). | None | Yes |
| `ISS-006` | **P1** | `index.html:1117`, `src/page/contact.html:504` | **Static Verified** | Conflicting `tel:` numbers: `+91 1234567890` (`index.html` Call FAB), `+91 44 2845 1190` (`contact.html` CTA), `+91 78454 01301` (header/footer/privacy/WhatsApp). | `PD-003` (owner confirmation) | Yes |
| `ISS-007` | **P1** | `src/page/contact.html:234`, `src/js/contact.js:185–194` | **Static Verified** *(live submit timed out)* | Form runs `// Simulate submission (replace with real endpoint integration)` via `setTimeout`; zero `fetch`/`POST` calls exist. | `PD-005`, `PD-012` (PHP + MySQL backend phase) | No (requires approved `/backend/` phase) |
| `ISS-008` | **P1** | `src/page/service.html:764`, `src/js/service.js:154–180` | **Prior Live Verified (NO-OP)** *(re-check timed out)* | `#bldx-srv-modal-trigger` exists; `#bldx-srv-quote-modal` HTML does **not** exist in `service.html`. Clicking is a silent no-op. | `PD-006` (restore modal vs. link to `contact.html`) | Yes |

> **Grand Total Broken Internal Links Confirmed:** `157` (`ISS-002`) + `5` (`ISS-003`) + `1` (`ISS-004`) = **`163` broken link occurrences** (note `contact.html:548` is already counted inside the 7 `product.html` hits).

---

## 3. Deferred Issue (`P1` — Held on Authentic Asset)

- **`ISS-009` / `VIS-002` (`src/page/about.html:573`):** **Intentionally Deferred** (`PD-007`). Visually confirmed `src/assets/hero_worker_1785578330780.jpg` is a construction worker portrait, **NOT** a genuine ISO 9001 certificate. Must wait for business owner's authentic scanned certificate.

---

## 4. Remaining P2 / P3 & Visual Issues Status

| ID | Priority | Exact Location | Status / Verification |
|---|---|---|---|
| `ISS-010` / `VIS-004` | P2 | `floating.css:34,35,54`, `service.css:952` | **Unresolved (Static):** 4 undefined CSS custom properties (`--charcoal`, `--border`, `--bldx-shadow-accent`, `--bldx-primary-white`). |
| `ISS-011` / `VIS-003` | P2 | `index.html`, `floating.css`, `nav-footer.js` | **Unresolved (Live Verified):** `#toTop` stays `opacity: 0` while `#bldx-back-to-top` shows (duplicate button bug). |
| `ISS-012` | P2 | `src/page/about.html:800,830` | **Unresolved (Static):** Duplicate `id="contact"`. |
| `ISS-013` | P2 | All 6 HTML files (mobile menu) | **Unresolved (Static):** Invalid `<a>` nested inside `<button class="vm-mobile-toggle">`. |
| `ISS-014` | P2 | `src/js/service.js:119,140,148` | **Unresolved (Static):** Auto-slide modulo `0` (`NaN`) when `totalSlides === 0`. |
| `ISS-015` | P2 | `src/js/about.js:194`, `src/js/service.js:178` (+ file headers) | **Unresolved (Static):** Legacy `BULIDX` strings in `alert()` popups & JS/CSS comments. |
| `ISS-016` / `VIS-006` / `VIS-009` | P2 | `index.html`, inner pages | **Unresolved (Live + Static):** `Lorem ipsum`, typos, `50503+` raised `+`, `~106px` footer gap, conflicting brand narratives (`PD-001`). |
| `ISS-017` | P2 | `src/page/project.html:289` | **Unresolved (Static):** Unsplash query typo `q=800`. |
| `ISS-018` | P2 | `src/page/service.html` | **Unresolved (Live + Static):** 2 hotlinked `media.istockphoto.com` images (`PD-007`). |
| `ISS-019` | P3 | All 6 HTML files | **Unresolved:** Missing canonicals, Open Graph, JSON-LD, `robots.txt`, `sitemap.xml` (`PD-008`). |
| `ISS-020` | P3 | `src/assets/*.jpg` | **Unresolved:** 6.32 MB (+ 70.6 KB new blog image) unoptimized originals. |
| `ISS-021` / `ISS-022` / `VIS-005` / `VIS-010` | P3/P2 | All 6 HTML + `header-footer.css`/`main.css`/`privacy.css` | **Unresolved:** Duplicate `lucide.createIcons()`, duplicate font `@import`, `Syne` unused on `index.html` / unloaded on `about.html`, `privacy.html` missing favicon (live `/favicon.ico 404`). |
| `ISS-023` | P3 | `index.html`, `main.js`, `about.js` | **Unresolved (Live Verified):** About tab `"Full-Service Offering"` changes only active class (`textChanged: false, imgChanged: false`); `.bldx-portfolio-btn` is a complete **NO-OP** (`PD-009`). |
| `ISS-024` | P3 | `src/css/*.css` | **Unresolved:** Duplicated `.pitabt-hero-section` rules & breakpoint drift (`991/992`, `767/768`, `1199/1200`). |
| `ISS-025` | P3 | `index.html`, `about.html`, all 6 HTML | **Unresolved:** Missing `<main>` on `index.html`, `<span>` close button in `about.html` lightbox, unpinned `lucide@latest` CDN without SRI. |
| `VIS-011` | P2 | All 6 pages (header) | **Unresolved (Live Verified):** `vimana_logo.jpg` shows solid white box against `136px` light-gray header bar. |

---

## 5. Security & Hygiene Scan (Clean Result)
- **Secrets / Credentials / API Keys:** **0 found.**
- **`eval()` / `document.write()` / `innerHTML`:** **0 found** in `src/js/*.js`.
- **Insecure `http://` external URLs:** **0 found** (only `http://www.w3.org` SVG namespaces).
- **`target="_blank"` missing `noopener`:** **0 found.**
- **Remaining Security Hygiene:** Unpinned `lucide@latest` CDN without SRI (`ISS-025`), hotlinked `media.istockphoto.com` (`ISS-018`), and future backend validation/CSRF/rate-limiting requirements (`ISS-007`).

---

## 6. Live Testing Limitations (Prompt 07)
- Two browser `evaluate_script` calls (`service.html` modal re-check and `contact.html` valid submit network trace) hit a 60s MCP permission prompt timeout and were stopped without retrying. Both issues remain backed by prior live check (`service.html` Prompt 04) and direct static code evidence (`contact.js:185–194`).

## 7. Recommended Next Implementation Priority
1. **Quick-Win P1 Navigation & Link Fixes (zero design change, zero backend):** `ISS-003` (5 subpage logo links), `ISS-004` (`project.html:594`), `ISS-005` (`contact.html:548`), `ISS-017` (`project.html:289`), `VIS-010` (`privacy.html` favicon).
2. **Phone & Quote Button (`PD-003`, `PD-006`):** `ISS-006`, `ISS-008`.
3. **Missing Pages Strategy (`PD-002`):** `ISS-002` (157 broken links).
4. **Approved Folder Restructuring / Relative Paths (`PD-004`, `PD-011`)** → **PHP + MySQL Backend (`PD-005`, `PD-012` for `ISS-007`)**.
