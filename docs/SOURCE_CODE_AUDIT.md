# Source Code Audit — Vimana Construction Website

- **Document Purpose:** Comprehensive static audit findings across HTML, CSS, JavaScript, Backend, and Assets.
- **Current Project Status:** Phase 01 — Complete (Static source-code inspection only; runtime verification pending).
- **Last Updated:** 2026-12-28

> **Note:** All findings below are **source-code verified**. No browser runtime testing was executed in Phase 01. Cross-reference [BUGS_AND_ISSUES.md](./BUGS_AND_ISSUES.md) for prioritized issue IDs.

---

## A. Project Architecture

- Pure static HTML/CSS/JS site (6 HTML pages, 8 CSS files, 7 JS files, 7 local images).
- No package manager, bundler, backend, database, or environment config.
- Pre-existing git deletions: `temp.css`, `temp.html`, `temp.js` (not modified in Phase 01).
- Root-relative paths (`/src/...`, `/index.html`) assume deployment at domain root `/` and break under XAMPP subdirectory `/vimana-construction/`.

## B. HTML Audit

### Semantic Structure & Headings
- Each of the 6 pages has exactly **1 `<h1>` element** (good).
- `about.html`, `service.html`, `project.html`, `contact.html`, and `privacy.html` include semantic `<main>` and `<nav aria-label="Breadcrumb navigation">` (except `privacy.html` which has no breadcrumb).
- **Defect:** `index.html` does **not** wrap page sections in a `<main>` landmark element.
- **Defect:** All 6 pages have invalid HTML nesting in the mobile menu: `<a href="...">` is nested inside `<button class="vm-mobile-toggle">`. Interactive content cannot be nested inside `<button>`.

### Duplicate Elements & IDs
- **Defect:** `src/page/about.html` has **duplicate `id="contact"`** — used on both `<section class="bldx-abt-cta-section" id="contact">` (line ~800) and `<div class="bldx-footer-cta-wrapper" id="contact">` (line ~831).
- All other 5 pages have no duplicate IDs.

### Broken Links & Paths
- **Missing Internal Targets (13 unique paths, referenced in header/mobile/footer across all 6 pages):**
  - `/src/page/team.html`
  - `/src/page/awards.html`
  - `/src/page/product.html`
  - `/src/page/Terrace Cementitious.html` (also contains a space in filename!)
  - `/src/page/projects/terrace-elastomeric-coating.html`
  - `/src/page/projects/bathroom-wet-area-waterproofing.html`
  - `/src/page/projects/basement-bituminous-coating-waterproofing.html`
  - `/src/page/projects/internal-external-wall-waterproofing.html`
  - `/src/page/projects/bathroom-epoxy-grouting.html`
  - `/src/page/projects/water-tank-underground-sump-waterproofing.html`
  - `/src/page/projects/tank-structure-epoxy-coating.html`
  - `/src/page/projects/pu-injection-grouting.html`
  - `/src/page/projects/concrete-repair-rehabilitation.html`
- **Wrong Relative Logo Link on ALL 5 Subpages:** `<a href="index.html" class="vm-logo">` in `about.html`, `service.html`, `project.html`, `contact.html`, and `privacy.html` resolves to `/src/page/index.html` (404).
- **Wrong Link in `project.html` (line 552):** `href="services.html"` (actual file is `service.html`).
- **Wrong Footer Link in `contact.html`:** Links to `/src/page/product.html` ("Project") instead of `/src/page/project.html`.
- **Dead Placeholder Links (`href="#"`):** `index.html`: 17, `about.html`: 19, `service.html`: 11, `project.html`: 11, `contact.html`: 11, `privacy.html`: 13.

### Content & Contact Consistency
- **Phone Number Conflicts:**
  - Header/footer across site: `+91 78454 01301` (`tel:+917845401301`).
  - `index.html` floating Call button (line 1117): `tel:+911234567890` (dummy placeholder!).
  - `contact.html` CTA "CALL US NOW" button (line 504): `tel:+914428451190` (different number!).
- **Placeholder / Typo Copy:**
  - `index.html` contains **16 matches** for `Lorem ipsum`, `Pellentesque`, `Curabitur`, `Constraction`, `bluepr`, plus `50503+` clients, `977%` manufacturing stat, and 3 identical `Courtney Henry` testimonials and 3 identical blog post titles.
  - `service.html` also mixes waterproofing hero copy with heavy steel/conveyor cards.
- **Broken Lightbox Image Sources:**
  - `src/page/project.html` line 213: `data-img="C:/Users/digit/.gemini/antigravity/brain/79c3bd79-cf2b-4292-889b-9bd07e58d2e6/portfolio_rebar_1785578377716.jpg"` (hardcoded local filesystem path!).
  - `src/page/project.html` line 246: Unsplash URL has `q=800` instead of `q=80`.
  - `src/page/about.html` line 513: `data-img="/src/assets/hero_worker_1785578330780.png"` (wrong extension; file is `.jpg`).
- **Missing Favicon / Font `<link>`:** `privacy.html` has no `<link rel="icon">` and no Google Fonts `<link>`; `about.html` has no Google Fonts `<link>` (relying on `@import` in `header-footer.css`).
- **Accessibility:** All `<img>` tags across all 6 pages have non-empty `alt` attributes (`noAlt: 0`, `emptyAlt: 0`), though some alt texts are duplicated or mismatched. Modal/lightbox close controls in `about.html` (`<span>`) are not keyboard-focusable `<button>` elements.

## C. CSS Audit

| File | Lines | Bytes | `!important` | Breakpoints |
|---|---:|---:|---:|---|
| `about.css` | 1,493 | 33,045 | 4 | 2048↑, 1400↑, 1199↓, 1024↓, 991↓, 768↓, 767↓ |
| `contact.css` | 1,152 | 26,056 | 0 | 2048↑, 1400↑, 1200↓, 1199↓, 1024↓, 991↓, 768↓, 767↓, 480↓ |
| `floating.css` | 100 | 1,525 | 0 | *None* |
| `header-footer.css` | 782 | 15,301 | 0 | 1200↓, 1024↓, 991↓, 768↓, 480↓ |
| `main.css` | 1,346 | 28,019 | 0 | 2048↑, 1024↓, 768↓ |
| `privacy.css` | 947 | 23,452 | 0 | 2560↑, 1600↑, 1200↓, 992↓, 768↓, 576↓, 375↓ |
| `project.css` | 1,243 | 26,713 | 0 | 2048↑, 1400↑, 1200↓, 1199↓, 1024↓, 991↓, 768↓, 767↓ |
| `service.css` | 1,346 | 29,757 | 0 | 2048↑, 1400↑, 1200↓, 1199↓, 1024↓, 991↓, 768↓, 767↓, 480↓ |

- **Undefined CSS Variables (4 total):**
  - `floating.css` line 34: `var(--charcoal)`
  - `floating.css` line 35: `var(--border)`
  - `floating.css` line 54: `var(--bldx-shadow-accent)`
  - `service.css` line 951: `var(--bldx-primary-white)`
- **FAB Icon Sizing Defect (`floating.css`):** `.fab i { width: 50px; height: 50px }` inside a `50px × 50px` circular button causes oversized icons with zero padding.
- **Duplicate / Overlapping Styles:** `.pitabt-hero-section` and subpage hero rules are duplicated verbatim across `about.css`, `contact.css`, `project.css`, and `service.css`.
- **Duplicate Font Import:** `header-footer.css` line 1 uses `@import url('https://fonts.googleapis.com/...')`, duplicating `<link>` tags on 4 pages.
- **Inconsistent Breakpoints:** Mix of `991px`/`992px`, `767px`/`768px`, and `1199px`/`1200px` across files.
- **Global Style Scope:** `privacy.css` line 41 styles bare `body { ... }`, while other pages scope to `body.bldx-*`.
- **Leftover Template Headers:** `about.css`, `contact.css`, `main.css`, `project.css`, and `service.css` headers still say `BULIDX`.

## D. JavaScript Audit

- **No obvious syntax errors** found during static review.
- **Duplicate `lucide.createIcons()` Calls:** Every HTML page runs inline `<script>lucide.createIcons();</script>` **and** `nav-footer.js` runs it again on `DOMContentLoaded`.
- **Dead / Unmatched DOM Selectors (Safe via `?.` / `if` checks):**
  - `main.js` looks for `#bldx-header`, `#bldx-mobile-toggle`, `#bldx-nav-menu` (header is now `#vmHeader`, `#vmMenuBtn`, `#vmMobileMenu`).
  - `about.js` looks for `#bldx-abt-header`, `#bldx-abt-mobile-toggle`, `#bldx-abt-nav-menu`, `#bldx-abt-news-form` (none exist in `about.html`).
  - `service.js` looks for `#bldx-srv-quote-modal`, `#bldx-srv-modal-close`, `#bldx-srv-quote-form` — **the Quote modal HTML does NOT exist in `service.html`**, so clicking `#bldx-srv-modal-trigger` ("REQUEST A QUOTE") does nothing!
- **Floating `#toTop` Button Non-Functional (`index.html` + `floating.css` + `nav-footer.js`):** `.fab.light` is `opacity: 0; pointer-events: none` until `.show` is added, and **no JS ever handles `#toTop`**.
- **Division-by-Zero / `NaN` Risk (`service.js` line 138):** `currentSlide = (currentSlide + 1) % totalSlides;` runs in `setInterval` even when `totalSlides === 0` (which is true on `service.html` since the testimonial slider markup is absent!).
- **Missing Brand Updates in `alert()` Popups:**
  - `about.js` line 194: `alert('Thank you for subscribing to BULIDX updates!');`
  - `service.js` line 178: `alert('Thank you! Your proposal request has been submitted to BULIDX engineering team.');`
- **Simulated Form Submission (`contact.js` lines 183–194):** Validates fields client-side, then fakes submission with `setTimeout` and shows a success message without transmitting any data.
- **Unimplemented About Tabs (`main.js` lines 231–236):** Clicking `.bldx-tab-btn` only swaps the `.bldx-tab-active` class; it does not change any content or image.
- **Unimplemented Portfolio Card Buttons (`index.html`):** `.bldx-portfolio-btn` buttons have no click handler or link.
- **Hardcoded `gap = 32` in Testimonial Carousel (`main.js` line 169):** Does not dynamically read computed gap or adjust on window resize.
- **No `Escape` Key Close on Lightboxes (`about.js`):** Unlike `project.js`, `about.js` lightbox does not close on `Escape` and does not lock body scroll.
- **No Scroll Lock Reset / Double Scroll Listeners:** Minor listener redundancy (`window.addEventListener('scroll', ...)` without `{ passive: true }` in `main.js`, `about.js`, `service.js`, `project.js`).

## E. Backend Audit

- **Not Applicable (None Present):** There is no backend code, API endpoint, database connection, authentication, or server-side form processing anywhere in this repository.

## F. Assets Audit

- **Local Assets:** 7 `.jpg` files in `src/assets/` totaling **6.32 MB** (all 7 are referenced; 0 unused).
  - Average size of photo JPEGs: ~1.0 MB each (`about_site`, `hero_worker`, `portfolio_bridge`, `portfolio_concrete`, `portfolio_rebar`, `why_us_workers`).
  - `vimana_logo.jpg`: **441.9 KB** (excessively large for a navbar/footer logo and favicon).
- **Missing Local Asset Reference:** `/src/assets/hero_worker_1785578330780.png` (referenced in `about.html` line 513; actual file is `.jpg`).
- **External Image Hotlinking:** Multiple images are loaded directly from `images.unsplash.com`, `cdn.pixabay.com`, and `media.istockphoto.com` (licensing/watermark risk on `service.html`).

## G. Verified vs. Pending

- **Verified:** All static source-code findings documented above.
- **Pending:** Runtime console verification, visual regression baseline screenshots, and network/asset loading checks.

## H. Decisions and Constraints

- No source files were modified in Phase 01.
- Fixes will be scheduled one task at a time per [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md).
