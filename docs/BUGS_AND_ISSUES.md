# Bugs and Issues Register — Vimana Construction Website

- **Document Purpose:** Master prioritized register of all defects, broken links, inconsistencies, and improvements identified in Phase 01.
- **Current Project Status:** Stage 6B (HTML, Accessibility & JS Quick-Fixes) Complete & Live-Verified.
- **Last Updated:** 2026-12-29

> **Traceability Rule:** Every future fix commit must reference its `ISS-XXX` ID and update the Status column here.

---

## Summary Counts

| Priority | Count | Description |
|---|---:|---|
| **P0 – Critical** | 1 | Local absolute filesystem path exposure / broken lightbox |
| **P1 – High** | 8 | Broken navigation, wrong phone numbers, non-functional forms/modals/buttons, missing assets |
| **P2 – Medium** | 9 | Undefined CSS variables, duplicate IDs, invalid HTML nesting, JS bugs, placeholder/brand copy |
| **P3 – Low** | 7 | SEO metadata, image optimization, duplicate font/script loads, code cleanup |
| **Total** | **25** | All source-code verified (runtime testing pending) |

---

## P0 – Critical

| ID | File & Location | Problem | Evidence | Impact | Recommended Correction | Dependencies / Approval | Status |
|---|---|---|---|---|---|---|---|
| `ISS-001` | `src/page/project.html:256` | Hardcoded local Windows path inside `data-img` attribute | `data-img="C:/Users/digit/.gemini/antigravity/brain/..."` | Leaks developer machine path & breaks lightbox | Replaced with `/src/assets/portfolio_rebar_1785578377716.jpg` (`VIS-001`) | None | Tested (Resolved — Prompt 06) |

---

## P1 – High

| ID | File & Location | Problem | Evidence | Impact | Recommended Correction | Dependencies / Approval | Status |
|---|---|---|---|---|---|---|---|
| `ISS-002` | `components/header.html`, `components/footer.html` + 13 new root HTML pages | 13 missing internal pages (156 broken refs originally across 6 pages) | Created 13 root pages + `assets/css/subpages.css`; updated all header/footer links (`0` `/src/page/` refs, `0` broken `.html` links) | Live Chrome **19/19 PASS** (`1/1` header/footer, `0` dup IDs, `0` heading skips, `0` failed local req, `0px` overflow) | Resolved (`PD-002`) | None | Tested (Resolved — Prompt 24) |
| `ISS-003` | `src/page/*.html` (`about:20`, `service:27`, `project:27`, `contact:27`, `privacy:17`) | Logo link pointed to relative `index.html` instead of root | Updated to `href="../../index.html"` on all 5 subpages | Live verified HTTP `200` → `/index.html` | Fixed in Prompt 09 | None | Tested (Resolved — Prompt 09) |
| `ISS-004` | `src/page/project.html:594` | Broken link to `services.html` | Updated to `href="service.html"` | Live verified HTTP `200` → `/src/page/service.html` | Fixed in Prompt 09 | None | Tested (Resolved — Prompt 09) |
| `ISS-005` | `src/page/contact.html:548` | Wrong footer link for "Project" | Updated to `href="/src/page/project.html"` | Live verified HTTP `200` → `/src/page/project.html` | Fixed in Prompt 09 | None | Tested (Resolved — Prompt 09) |
| `ISS-006` | `header.html`, `footer.html`, `index.html`, `contact.html`, `privacy.html`, 13 subpages | Standardized all phone, email, address & company name details | Updated to `Vimana Planners & Construction`, `tel:+919087756407` (9 links + WhatsApp), `mailto:vimanaconstructions@gmail.com` (6 links), `49, Mudichur Rd, Shanmuga Nagar, West Tambaram, Mannivakkam, Tamil Nadu 600048`; removed unconfirmed `www.vimana.co` | Live Chrome **19/19 PASS** (official details confirmed in live DOM, `0` old hits remaining) | Resolved (`PD-003`) | None | Tested (Resolved — Prompt 24) |
| `ISS-007` | `contact.html`, `assets/js/contact.js`, `assets/css/contact.css` | Contact form replaced simulated `setTimeout` with validated WhatsApp & Email dispatch | Dual actions: **Send via WhatsApp** (`https://wa.me/919087756407?text=...`) & **Send via Email** (`mailto:vimanaconstructions@gmail.com?subject=...&body=...`); preserves entered values; honest status messaging (no fake "sent" claim); future PHP hook documented | Working client-side enquiry flow without `/backend/` | Future PHP/MySQL integration when approved (`PD-005`) | None | Implemented (Prompt 22) |
| `ISS-008` | `service.html`, `assets/js/service.js`, `assets/css/service.css`, `assets/js/contact.js` | Service quote modal restored & connected to `contact.html` prefill | Added `#bldx-srv-quote-modal` HTML (Vimana's 10 waterproofing/repair services + `Other`, `name`/`phone`/`service`/`message`), validation, `Escape` close, and `URLSearchParams` redirect to `contact.html`; `contact.js` safely prefills fields for WhatsApp/Email dispatch | Working end-to-end quote enquiry flow without fake `alert()` | Resolved (`PD-006`) | None | Implemented (Prompt 23) |
| `ISS-009` | `src/page/about.html:573` | Broken certificate lightbox image path (wrong extension); existing `.jpg` is a **worker portrait, NOT a genuine ISO 9001 certificate** | `data-img="/src/assets/hero_worker_1785578330780.png"` | Clicking ISO 9001 certificate returns 404 | **Deferred** — supply genuine scanned ISO 9001 certificate (`PD-007`) | Owner genuine certificate (`PD-007`) | Deferred (`PD-007`) |

---

## P2 – Medium

| ID | File & Location | Problem | Evidence | Impact | Recommended Correction | Dependencies / Approval | Status |
|---|---|---|---|---|---|---|---|
| `ISS-010` | `src/css/floating.css:34,35,54`, `src/css/service.css:951` | Undefined CSS custom properties | `--charcoal`, `--border`, `--bldx-shadow-accent`, `--bldx-primary-white` are never defined in any CSS file | Missing colors/borders/shadows on floating action buttons and Services page element | Map to existing tokens (`--vm-charcoal`/`--vm-border` or `--bldx-*`) or define explicitly | Visual preservation check | Open |
| `ISS-011` | `src/css/floating.css:28-31` & `src/js/nav-footer.js` | Floating `#toTop` button never activates & `.fab i` is oversized (`50px`) | `.fab.light` has `opacity: 0; pointer-events: none` waiting for `.show`; no JS toggles `.show` or handles click; `.fab i { width: 50px; height: 50px }` inside `50px` circle | Back-to-top FAB never works; Call/WhatsApp icons fill the entire circle with no padding | Wire `#toTop` scroll/click handler in `nav-footer.js`; check icon sizing visually before adjusting | Visual check | Open |
| `ISS-012` | `about.html` + injected `components/footer.html` | Duplicate HTML `id="contact"` in live DOM | Renamed `about.html` CTA section to `id="about-cta"`; `components/footer.html` retains `id="contact"` | Live verified: `0` duplicate IDs across all 6 pages | None | None | Tested (Resolved — Stage 6B) |
| `ISS-013` | `components/header.html`, `assets/css/header-footer.css` | Invalid HTML nesting: `<a>` inside `<button>` | Separated `<a>` and `<button class="vm-mobile-toggle" aria-label="Toggle ... submenu">` inside `.vm-mobile-toggle-row` | Live verified: `0` `button a, a button`; mobile accordion & `Escape` PASS | None | Visual check | Tested (Resolved — Stage 6B) |
| `ISS-014` | `assets/js/service.js` | Testimonial auto-slide ran modulo 0 (`NaN`) | Guarded `setInterval` and hover handlers with `if (track && totalSlides > 0)` | Live verified: `0` console errors, `hasNaN: false` | None | None | Tested (Resolved — Stage 6B) |
| `ISS-015` | `assets/js/about.js`, `assets/js/service.js` | Leftover `BULIDX` brand name in user-facing `alert()` messages | Replaced `BULIDX` with `Vimana` in both `alert()` messages and JS file headers (`main.js:2` comment left untouched) | Eliminated wrong brand name from user-facing alerts | None | None | Tested (Resolved — Stage 6B) |
| `ISS-016` | `index.html`, `service.html`, `project.html` | Replaced `Lorem ipsum`, `Pellentesque` placeholder quotes, `Constraction`/`bluepr`/`AUro Villa` typos, and fake `50503+` count | Clean Vimana Planners & Construction copy + honest testimonial placeholder note | `0` lorem/typo/fake-stat hits remaining on `index.html`; `about`/`service`/`project` copy review ongoing for owner-provided business facts | Owner business copy (`PD-001`) | None | Partially Resolved (Content Polish) |
| `ISS-017` | `src/page/project.html:289` | Malformed Unsplash quality parameter (`q=800` on Item 4 lightbox) | Changed `q=800` to `q=80` | Live verified `600×397`, `0` console errors | Fixed in Prompt 09 | None | Tested (Resolved — Prompt 09) |
| `ISS-018` | `service.html` | Replaced 2 signed `media.istockphoto.com` hotlinks with verified local assets | Replaced with `assets/images/banners/about_site_1785578360375.jpg` and `assets/images/projects/why_us_workers_1785578428035.jpg` | `0` `istockphoto` URLs remaining across all 19 pages; no licensing/expiration risk | None | None | Tested (Resolved — Content Polish) |

---

## P3 – Low

| ID | File & Location | Problem | Evidence | Impact | Recommended Correction | Dependencies / Approval | Status |
|---|---|---|---|---|---|---|---|
| `ISS-019` | All 19 HTML files, `robots.txt`, `sitemap.xml` | Implemented complete SEO, Open Graph, Twitter Card, JSON-LD, `robots.txt`, and `sitemap.xml` | Unique titles/descriptions (`≤160` chars), OG/Twitter tags using local assets, valid `HomeAndConstructionBusiness`/`Service` JSON-LD (no fake ratings/awards/hours), `robots.txt`, 19-page `sitemap.xml` with single domain placeholder | `0` duplicates, `0` JSON-LD errors, `19/19` sitemap entries | Add final canonicals & replace placeholder domain once Hostinger domain is confirmed (`PD-008`) | Final domain (`PD-008`) | Partially Resolved (Prompt 25) |
| `ISS-020` | `src/assets/*.jpg` | Large unoptimized local images (6.32 MB for 7 files) | 6 photos ~0.85–1.06 MB each; `vimana_logo.jpg` is 441.9 KB | Slow LCP / page load on mobile connections | Compress JPEGs and/or provide WebP versions; resize logo | Approval before replacing assets | Open |
| `ISS-021` | All 6 HTML files + `src/js/nav-footer.js` | Duplicate `lucide.createIcons()` calls | Called both inline in HTML and in `nav-footer.js` `DOMContentLoaded` | Redundant DOM scan on every page load | Call once reliably in `nav-footer.js` | None | Open |
| `ISS-022` | `src/css/header-footer.css:1` + HTML `<head>` | Duplicate Google Fonts loading via `@import` and `<link>`; missing favicon/fonts `<link>` in `privacy.html` and fonts `<link>` in `about.html` | `@import url(...)` blocks CSS parsing while pages also load `<link>` | Extra render-blocking network chain; inconsistent font/favicon loading | Standardize font `<link>` and favicon across all 6 pages; remove redundant `@import` | Visual check | Open |
| `ISS-023` | `src/js/main.js`, `src/js/about.js` | Dead legacy code & unmatched selectors; non-interactive About tabs and Portfolio buttons | `#bldx-header`, `#bldx-abt-header`, `#bldx-abt-news-form` do not exist; `.bldx-tab-btn` changes only active class; `.bldx-portfolio-btn` has no click action | Maintenance noise and partially inert UI controls | Clean up dead handlers; decide intended behavior for tabs & portfolio buttons | Owner decision (`PD-009`) | Open |
| `ISS-024` | `src/css/*.css` | Duplicated `.pitabt-hero-section` rules across 4 CSS files & inconsistent breakpoints (`991/992`, `767/768`, `1199/1200`) | Identical selectors in `about.css`, `contact.css`, `project.css`, `service.css` | Maintenance drift when updating shared hero styles | Optionally consolidate shared hero CSS in a future cleanup phase | Low priority; optional | Open |
| `ISS-025` | `index.html`, `about.html`, all 6 HTML | Minor accessibility & CDN gaps (`about.html` lightbox close `<span>` remains open for future pass) | Added `<main>` to `index.html` & `about.html`; pinned Lucide CDN to `1.96.0` on all 6 pages | Live verified: `1` `<main>` per page; `window.lucide` `1.96.0` (`6/3` SVGs) | Lightbox `<button>` close refactor deferred | Visual preservation check | Partially Resolved (Stage 6B) |
| `QA-001` | All 6 pages (incl. `components/footer.html`) | Heading hierarchy skips (`h1→h3`, `h2→h4`) | Adjusted heading levels (`h1→h2` on `index` stats; `h2→h3` across skipped headings & footer) preserving visual CSS classes | Live verified: `0` heading skips across all 6 pages | None | Visual preservation check | Tested (Resolved — Stage 6B) |

---

## Visual Baseline Issues (`VIS-XXX` — Prompt 04, Live Browser Verified)

Cross-referenced with [ui-ux-baseline/verification-report.md](./ui-ux-baseline/verification-report.md):

| ID | Priority | Related `ISS` | Page(s) | Summary | Status |
|---|---|---|---|---|---|
| `VIS-001` | P0 | `ISS-001` | `project.html:256` | Replaced hardcoded Windows path with `/src/assets/portfolio_rebar_1785578377716.jpg`; verified `1200×896`, `0` errors, `Escape` closes | Tested (Resolved — Prompt 06) |
| `VIS-002` | P1 | `ISS-009` | `about.html:573` | ISO 9001 cert lightbox 404 (`.png` missing); existing `.jpg` is a **worker photo, NOT a genuine certificate** — **deferred** pending real scan (`PD-007`) | Pending Approval (`PD-007` Deferred) |
| `VIS-003` | P2 | `ISS-010`, `ISS-011` | `index.html` | `#toTop` stays `opacity: 0` while `#bldx-back-to-top` shows (duplicate button); undefined CSS vars. *(Note: `.fab i` renders cleanly as `24×24px` SVG in live Chrome.)* | Tested (Confirmed Defect) |
| `VIS-004` | P2 | `ISS-010` | `service.html` | Undefined `var(--bldx-primary-white)` at `service.css:951` | Proposed (Source Verified) |
| `VIS-005` | P2 | `ISS-022` | `index.html`, `about.html` | `Syne` loaded on `index.html` but unused on `h1`; `about.css` sets `Syne` without loading it | Pending Approval |
| `VIS-006` | P3 | `ISS-016` | `index.html`, `about.html` | Legacy `#FF5E14` inline SVG strokes & neon green `about.css` tokens vs `#2F5AA8`/`#18A85B` | Pending Approval |
| `VIS-007` | P1 | New | **All 6 pages** | Fixed via `.bldx-footer-cta-wrapper { overflow: hidden; }` (`header-footer.css:555`) + scoped `overflow-x: clip;` on 11 verified sections across 5 CSS files. **30/30 live pass (`0px` overflow).** | Tested (Resolved — Prompt 06) |
| `VIS-008` | P1 | New | `index.html:815` | Replaced ORB-blocked Unsplash URL with local `/src/assets/blog-construction-design.jpg` (Pexels `6615086`, Tima Miroshnichenko); verified `1200×800`, `437px` equal cards, `0` ORB warnings | Tested (Resolved — Prompt 06) |
| `VIS-009` | P2 | `ISS-016` | `index.html` | ~`106px` blank space below footer + raised `+` in `"Join our 50503 +"` badge | Tested (Confirmed Defect) |
| `VIS-010` | P2 | `ISS-022` | `privacy.html` | Added `<link rel="icon" href="/src/assets/vimana_logo.jpg" type="image/jpeg">`; live verified HTTP `200`, no `/favicon.ico` 404 | Tested (Resolved — Prompt 09) |
| `VIS-011` | P2 | New | All 6 pages | `vimana_logo.jpg` solid white rectangle contrasts against `136px` light-gray header bar | Pending Approval |

---

## Verified vs. Pending

- **Verified:** Every issue above cites exact file paths, line numbers, or code evidence from static source inspection.
- **Pending:** Runtime testing may uncover additional console errors, CSS overflow issues, or visual defects once executed in Phase 02+.
