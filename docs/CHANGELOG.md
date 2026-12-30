# Changelog — Vimana Construction Website

- **Document Purpose:** Chronological record of audits, documentation updates, and future approved source-code changes.
- **Current Project Status:** Global Navbar & Footer Rewritten & Verified (**`114/114` Playwright PASS** across `360px`–`1440px`).
- **Last Updated:** 2026-12-30

---

## [Complete Navbar & Footer Rewrite] — 2026-12-30

### Rewritten (4 Shared Files — Zero Unrelated Page Changes)
- `components/header.html`: Clean semantic HTML5 `<header>`, desktop `nav` (`Home`, `About Us` dropdown, `Services`, `Products`, `Projects` 2-col dropdown, `Contact`), highlighted **`Get a Quote`** CTA (`contact.html`), touch-friendly `48×48px` hamburger toggle, accessible mobile drawer with phone + quote CTAs and zero nested interactive elements. Added explicit logo `width="178" height="100"`.
- `components/footer.html`: Clean 4-column semantic `<footer>` with logo (`width="194" height="109"`), short description, valid social links (Facebook, Instagram, WhatsApp), Quick Links (8 pages), Quick Services (all 10 waterproofing/repair pages), official contact info (`+91 90877 56407`, `vimanaconstructions@gmail.com`, full West Tambaram address), dynamic `&copy; <span id="vm-year"></span>`, and CSS `::before` watermark (preserving `100/100` A11y). Fixed 2 mojibake characters (`â€”` → `&mdash;`, `Â©` → `&copy;`).
- `assets/css/header-footer.css`: Rewritten modularly using `assets/css/root.css` variables, active-page indicator underline (`.is-active`), `body.vm-no-scroll` lock, smooth dropdown/drawer transitions, responsive breakpoints (`1120px`, `1024px`, `991px`, `640px`).
- `assets/js/nav-footer.js`: Single-initialization ES6 controller with automatic active-page detection (`aria-current="page"` + `.is-active`), scroll shadow state (`{ passive: true }`), mobile drawer open/close, body scroll lock, close on link click / outside click / `Escape` / resize `> 991px`, accordion submenu toggles, dynamic year, and single `lucide.createIcons()` call.

### Verified (Playwright in Headless Chrome)
- **Matrix (`19` pages × `6` widths: `360px`, `375px`, `430px`, `768px`, `1024px`, `1440px`):** **`114 / 114 PASS`** (`0` failures, `0` console errors, `0` failed local requests, `0` overflow, `0` nested interactive elements, `1/1` header/footer, `#vm-year = 2026`).
- **Mobile Drawer Functional Test (`375×812`):** `open=true`, `lock=true`, `accOpen=true`, `escClosed=true`, `unlock=true`, `activeOk=true`.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Final Production-Readiness Audit] — 2026-12-30

### Caught & Fixed During Audit
- Removed 2 stale duplicate lines in `about.html` (`id="vimana-about-lightbox"` and `id="vimana-about-lightbox-close"`) caught by the final Playwright matrix run.

### Verified
- **Static & Hostinger Linux Compatibility:** `19` HTML, `4` components, `13` CSS, `9` JS, `rootBlocks: 1`, `brokenLinks: 0`, `missingAssets: 0`, `mojibake: 0`, `oldInfo: 0`, `bldxLeft: 0`, `dupT: 0`, `dupD: 0`, `jsonOk: 14`, `jsonErr: 0`, `sitemapLocs: 19`, `smMissing: 0`, `robots: true`, `oldSrcFiles: 0`.
- **Playwright (Post-Fix):** **`114/114` viewport checks PASS**, **`9/9` functional E2E tests PASS**.
- **Lighthouse `13.9.1` (38 runs):** A11y **`100.0`**, SEO **`100.0`**, BP **`100.0`**, Desktop Perf **`99.1`**, Mobile Perf **`88.4`**.
- Created `/reports/production-readiness/README.md` with full PASS / PENDING checklist and Hostinger deployment steps.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Accessibility Upgrade — 100/100 Across All 19 Pages] — 2026-12-30

### Fixed
- **Footer watermark contrast (`38/38` warnings):** Moved decorative `VIMANA` text from DOM (`components/footer.html`) into `.vimana-cta-watermark::before { content: "VIMANA"; }` (`assets/css/header-footer.css`) — identical visual design, zero low-contrast DOM text node.
- **`privacy.html` `label-content-name-mismatch` (`1/38` warning):** Removed overriding `aria-label` attributes on `tel:+919087756407` and `mailto:vimanaconstructions@gmail.com` links so accessible names match visible text.
- **Keyboard & Lightbox A11y:** Converted `#vimana-about-lightbox-close` (`about.html`) to `<button type="button" aria-label="Close certificate lightbox">` with `Escape` close, `aria-hidden`, and focus management (`assets/js/about.js`); added global `:focus-visible` outline (`assets/css/global.css`).

### Verified Results (Before → After)
- **Lighthouse `13.9.1` Accessibility (all 38 runs):**
  - **Mobile:** `95.2` → **`100.0`** (**`19/19` at `100`**)
  - **Desktop:** `95.1` → **`100.0`** (**`19/19` at `100`**)
  - **Remaining warnings:** **`0`**
- **Playwright Functional E2E:** **`9/9 PASS`** (zero regressions).
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Fix Playwright Overflow & Lighthouse CLS/LCP/SEO Issues] — 2026-12-30

### Root-Cause Fixes Applied
- **`project.html` `10,146px` horizontal overflow + mojibake cleanup (`index.html`, `privacy.html`):** Earlier non-UTF-8 encoding had corrupted 10 industry emojis in `.vimana-project-ind-card` into 2,000-character strings. Replaced with clean labels (`mojibake: 0` across all 19 pages + components).
- **CLS (`0.129` on `homepage`/`privacy`, `0.30–0.48` on inner pages):** Removed `#header-placeholder` height reservation in `assets/css/global.css` (`.vm-header` is `position: fixed`, so reserving `136px` caused a full-page shift on injection) and reserved exact `#inner-banner-placeholder` `min-height` (`400px` desktop / `320px` tablet / `270px` mobile).
- **LCP discovery (`34/38`):** Added `<link rel="preload" as="image" href="assets/images/banners/about_site_1785578360375.jpg">` to all **17** inner pages.
- **Color Contrast & Homepage SEO:** Added `aria-hidden="true"` to decorative footer watermark in `components/footer.html`, darkened `.vimana-about-logo-item` in `assets/css/about.css`, and replaced the 2 generic homepage link labels (`Learn More About Us`, `Explore Our Projects`).

### Verified Results (Before → After)
- **Playwright Matrix (`19` pages × `6` viewports):** `108/114` → **`114/114 PASS`** (`0` console errors, `0` failed local requests, `0` broken local images, `0` duplicate IDs, `0px` overflow).
- **Playwright Functional E2E:** **`9/9 PASS`**.
- **Google Lighthouse `13.9.1` (38/38 runs):**
  - **Mobile Performance:** `71.1` → **`88.4`** (**`+17.3`**)
  - **Desktop Performance:** `84.6` → **`99.1`** (**`+14.5`**)
  - **Mobile & Desktop SEO:** `99.6` → **`100.0`** (**`19/19` pages at `100`**)
  - **Best Practices:** **`100.0`** (`38/38` runs)
  - **Accessibility:** **`95.2` mobile / `95.1` desktop**
- Updated `/reports/playwright/` and `/reports/lighthouse/README.md`.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Playwright Automated E2E & Responsive Testing] — 2026-12-29

### Executed (Test-Only — Zero Website Source Code Modified)
- Ran `playwright-core` (installed only in scratch dir; zero project dependencies added) driving existing Google Chrome across all **19 root HTML pages × 6 viewports (`1440×900`, `1366×768`, `768×1024`, `390×844`, `375×667`, `430×932`)**.
- Saved full HTML report (`reports/playwright/index.html`), JSON results (`results.json`), Markdown summary (`README.md`), and failure screenshots (`reports/playwright/screenshots/`).

### Results
- **Matrix (`114` checks):** **`108 / 114 PASS`** (**18/19 pages passed ALL 6 viewports** with `0` console errors, `0` failed local requests, `0` broken local images, `0` duplicate IDs, and `0px` horizontal overflow).
- **Functional E2E Tests:** **`9 / 9 PASS`** (mobile menu/accordion/`Escape`, homepage FAQ, `service.html` modal open/`Escape`/validation/redirect prefill to `contact.html`, `contact.html` validation + WhatsApp enquiry preserving user data, `project.html` filter `8 → 1` & lightbox open/`Escape`).
- **Single Genuine Defect Caught (`6` failures):** `project.html` has severe horizontal overflow on all 6 viewports (`10146/1440` desktop, `10109/1366` laptop, `2866/768` tablet, `2866/390–430–375` mobile). Failure screenshots saved for inspection.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Google Lighthouse `13.9.1` Audit — All 19 Pages (Mobile & Desktop)] — 2026-12-29

### Executed (Audit Only — Zero Website Source Code Modified)
- Ran **38 / 38 genuine Google Lighthouse `13.9.1` audits** via headless Chrome against `http://127.0.0.1:8130/` (deployed live URL unavailable pending Hostinger domain confirmation, `PD-008`).
- Saved all 38 individual HTML reports + consolidated summary in `/reports/lighthouse/` (`README.md`).

### Category Averages
- **Mobile (19/19):** Performance **`71.1`** | Accessibility **`95.2`** | Best Practices **`100.0`** | SEO **`99.6`**
- **Desktop (19/19):** Performance **`84.6`** | Accessibility **`95.1`** | Best Practices **`100.0`** | SEO **`99.6`**

### Top Findings Ranked by Impact
1. **CLS (`33/38` failing; `0.295–0.479` inner pages):** `#inner-banner-placeholder` lacks reserved `min-height`.
2. **Mobile LCP / Discovery (`15/38` > 4s, `34/38` discovery):** CSS background hero image hidden from preload scanner.
3. **Color Contrast (`38/38`)**, **Unsized Images (`38/38`)**, **Cache Headers (`38/38`, local dev server)**, **Render-Blocking CSS (`38/38`)**.
4. **Homepage SEO `92` (`link-text`, `2/38`)** — 2 generic link labels on `index.html`.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Full Project-Wide `bldx-*` → `vimana-*` Naming Refactor] — 2026-12-29

### Changed (20 Files Updated, Zero Collisions, Zero Visual Change)
- Pre-checked all **737** unique `bldx-*` identifiers against **238** existing `vm-*` identifiers (caught 33 collisions if mapped to `vm-*`, confirmed **`0` collisions** with `vimana-*`).
- Atomically migrated every prefix across all HTML, shared components, CSS (including `root.css` aliases), and JS:
  - `bldx-abt-*` → `vimana-about-*`
  - `bldx-srv-*` → `vimana-service-*`
  - `bldx-pro-*` → `vimana-project-*`
  - `bldx-contact-*` → `vimana-contact-*`
  - `bldx-*` → `vimana-*`
- Also automatically updated all form anchor links (`#bldx-contact-form` → `#vimana-contact-form`) across the 10 service detail pages and `service.js`.

### Verified
- `REMAINING bldx-* REFS: 0` across all HTML, components, CSS, and JS.
- `JS SYNTAX ERRORS: 0` (all 9 JS files).
- `UNDEFINED var(--*): 0` across all CSS files.
- `DUPLICATE IDs: 0` across all 19 root HTML pages.
- `HTTP 200 ALL FILES: 45/45 PASS`.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [HTML, CSS & JS Naming Standardization] — 2026-12-29

### Renamed (Lowercase kebab-case, Zero Visual Change)
- **Shared Header / Footer IDs** (`components/header.html`, `components/footer.html`, `assets/js/nav-footer.js`):
  - `vmHeader` → `vm-header`, `vmMenuBtn` → `vm-menu-btn`, `vmMobileMenu` → `vm-mobile-menu` (incl. `aria-controls`), `vmYear` → `vm-year`.
- **Floating Back-to-Top ID** (`index.html`): `toTop` → `fab-back-to-top` (plus `aria-label="Scroll to top"`).
- **Inner-Page Banner Component** (`components/inner-banner.html`, `assets/css/inner-banner.css`, `assets/js/inner-banner.js`):
  - Renamed cryptic legacy `pitabt-*` classes to descriptive `.inner-banner-*` (`section`, `bg`, `overlay`, `container`, `content`, `breadcrumb`, `divider`, `title`, `description`).
  - Renamed camelCase IDs (`innerBanner`, `innerBannerBreadcrumb`, `innerBannerTitle`, `innerBannerDescription`) to `inner-banner`, `inner-banner-breadcrumb`, `inner-banner-title`, `inner-banner-description`.
  - Updated `inner-banner.css` to reference `--vm-header-height-*`, `--vm-container-narrow`, and `--vm-gradient` from `root.css` (preserving user's removal of `max-width: 780px`).

### Verified
- Old names remaining across all HTML/components/CSS/JS: **`0`**.
- JS syntax errors (all 9 JS files): **`0`**.
- Duplicate IDs across all 19 HTML files: **`0`**.
- Undefined `var(--*)` refs: **`0`**.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Global Design System & Centralized `:root` Refactor] — 2026-12-29

### Added
- `assets/css/root.css`: Single source of truth for **all** CSS custom properties (canonical `--vm-*` palette, gradients, typography, container sizes, border-radius, shadows, transitions, z-index + backward-compatible `--bldx-*` and `--bldx-abt-*` aliases so zero visual regressions occur).
- `assets/css/global.css`: Shared lightweight utilities (`picture { display: contents; }`, `#header-placeholder` CLS height reservation using `--vm-header-height-*`, `.vm-sr-only`).

### Changed
- Removed all **7 duplicate `:root` blocks** from `about.css`, `contact.css`, `header-footer.css`, `main.css`, `privacy.css`, `project.css`, and `service.css` (and moved `picture` / `#header-placeholder` out of `header-footer.css` into `global.css`).
- Linked `assets/css/root.css` and `assets/css/global.css` first (exactly once each) on all **19 root HTML pages**.

### Verified
- Total `:root` blocks across all CSS files: **`1`** (only `assets/css/root.css`).
- Per-page check: **`19/19`** have exactly `1` `root.css` + `1` `global.css` loaded first (`bad=0`).
- All undefined `var(--*)` references audited; HTTP `200` check passed across **all HTML, CSS, JS, and component files**.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Fix `about.html` Missing `:root` & Base Styles] — 2026-12-29

### Root Cause
- The top 202 lines of `assets/css/about.css` (`:root` `--bldx-abt-*` design tokens, base reset, `.bldx-abt-container`, `.bldx-abt-section-title`, `.bldx-abt-text-center`, `.bldx-abt-section-head`, `.bldx-abt-tag*`, and `.bldx-abt-btn*`) were missing after the earlier banner extraction, causing the Work Methodology section, 5-step process timeline, client-logo marquee strip, and section spacing to lose their intended styling and layout.

### Fixed
- Restored the exact original `:root` tokens and base layout/typography/button rules from `git show HEAD:src/css/about.css` at the top of `assets/css/about.css` (without duplicating the extracted `.pitabt-*` banner styles, which remain cleanly in `assets/css/inner-banner.css`).
- Verified `about.css`, `service.css`, `project.css`, and `contact.css` all now have `:root=1` and `animate-fade-up=1`.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Reusable Inner-Page Banner Component Refactor] — 2026-12-29

### Added
- `components/inner-banner.html`: Shared `.pitabt-hero-section` markup with neutral breadcrumb, title, and description slots.
- `assets/css/inner-banner.css`: Centralized styles preserving the approved dark banner, overlay gradient, typography, spacing, and mobile/tablet breakpoints.
- `assets/js/inner-banner.js`: Single centralized `INNER_BANNER_CONTENT` data object (covering all **17** inner pages including optional parent breadcrumbs) and safe `initInnerBanner()` DOM renderer (`textContent` / `createElement`, zero `innerHTML`).

### Changed
- `assets/js/component-loader.js`: Extended `Promise.all` loader to fetch `components/inner-banner.html` into `#inner-banner-placeholder` and invoke `window.initInnerBanner()` after injection.

### Verified
- `node --check assets/js/inner-banner.js` & `assets/js/component-loader.js`: **PASS**.
- `COVERED KEYS: 17/17 (missing=0)` across all pages containing `#inner-banner-placeholder` (`index.html` and `privacy.html` untouched).
- HTTP `200` check: **`8/8 PASS`** on core banner & asset files.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Global Shared CTA Component (All 19 Pages)] — 2026-12-29

### Added
- `components/cta.html`: Shared reusable blue rounded two-column CTA component featuring Vimana's exact copy, `Contact Us` button (`contact.html`), and local construction image (`assets/images/projects/portfolio_bridge_1785578411745.jpg`, `loading="lazy" decoding="async"`).
- `assets/css/cta.css`: Single centralized stylesheet for the global CTA across desktop, tablet, and mobile.

### Changed
- `assets/js/component-loader.js`: Extended existing `Promise.all` loader to inject `components/cta.html` into `#cta-placeholder` immediately above the footer.
- All **19 root HTML pages**: Linked `assets/css/cta.css` once and added `<div id="cta-placeholder"></div>` immediately before `<div id="footer-placeholder"></div>`.
- Removed duplicated `.vm-sub-cta` markup from the 13 subpages and unused `.vm-sub-cta*` styles from `assets/css/subpages.css`.
- Existing shared `header.html` and `footer.html` untouched.

### Verified
- Static check: `ctaCss=19/19`, `ctaPlaceholder=19/19`, `dupPh=0`, `oldSubCtaLeft=0`, `node --check component-loader.js` PASS.
- HTTP `200` check: **`24/24 PASS`** (19 HTML + `header.html` + `cta.html` + `footer.html` + `cta.css` + `component-loader.js`).
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Content & Asset Presentation Polish (All 19 Pages)] — 2026-12-29

### Changed
- `index.html`: Replaced `Lorem ipsum`, `50503+` fake client count, 3 repeated `Constraction`/`bluepr` typos, `AUro Villa` casing, and 3 Latin `Pellentesque` placeholder quotes with honest, accurate Vimana Planners & Construction waterproofing copy and a neutral placeholder note for future verified reviews.
- `service.html` (`ISS-018` Resolved): Replaced both signed `media.istockphoto.com` URLs with verified local optimized images (`about_site_1785578360375.jpg` and `why_us_workers_1785578428035.jpg`), and fixed `AUro Villa` casing.
- `project.html`: Fixed `AUro Villa` → `Auro Villa` casing.
- All **10 waterproofing/repair detail pages**: Added **Common Customer Problems** and **Key Benefits** cards plus prefilled enquiry CTAs (`contact.html?service=...#bldx-contact-form`) so every page covers what the service covers, common problems, process approach, key benefits, and a prefilled CTA.
- Preserved honest pending placeholders on `team.html`, `awards.html`, and the deferred ISO 9001 certificate (`ISS-009` / `VIS-002`).

### Verified
- `pages=19`, `brokenHtml=0`, `missingAsset=0`, `headSkips=0`, `istock=0`, `oldInfo=0`, `prefillLinks=10`, `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 25 — Complete SEO Optimization for All 19 Pages (`ISS-019`)] — 2026-12-29

### Added / Changed
- Standardized unique `<title>`, `<meta name="description">` (`≤160` chars), `<meta name="robots" content="index, follow">`, favicon (`type="image/jpeg"`), Open Graph (`og:*`), and Twitter/X Card (`twitter:*`) tags across all **19 root HTML pages** using existing verified local images.
- Added valid JSON-LD structured data (`HomeAndConstructionBusiness` on `index`/`about`/`contact`; `Service` on `service` + all 10 waterproofing/repair detail pages) using verified company details only (no fabricated ratings, reviews, awards, or opening hours).
- Created `robots.txt` and 19-page `sitemap.xml` using the single replaceable placeholder `https://REPLACE-WITH-DOMAIN.example/` (pending final Hostinger domain confirmation, `PD-008`). No fake canonical URLs published.

### Verified
- `19/19` unique titles, `19/19` unique descriptions (`0` over 160 chars), `0` missing OG images, `14/14` JSON-LD blocks valid (`0` parse errors, `0` fake fields), `19/19` sitemap entries match actual files, `robots.txt` present, `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 24 — Full Website Live Verification & Final Checks] — 2026-12-29

### Verified (Live Chrome at `http://127.0.0.1:8124/`, server stopped cleanly)
- **Check A — All 19/19 Root HTML Pages (`1440×900`): PASS** — `1/1` header/footer, `0` placeholders, `#vmYear = "2026"`, `1` `<main>`, `6/3` Lucide `1.96.0` SVGs, `0` duplicate IDs, `0` heading skips, `0` broken local images, official contact details (`+91 90877 56407`, `vimanaconstructions@gmail.com`, `Vimana Planners & Construction`) confirmed on all 19 pages, `0` failed local requests, `0px` overflow.
- **Check B — 66/66 Viewport Matrix (`11` pages × `6` viewports): PASS** (`0` overflow failures).
- **Check C — Interactive Tests:**
  - `index.html` (`390×844`) mobile menu, accordion, `Escape` close & FAQ toggle: **PASS**.
  - `service.html` modal E2E, `contact.html` validation/buttons, `project.html` filter/lightbox: **Blocked** (60s `chrome_devtools/evaluate_script` permission timeout).
- **Static Audit:** `0` JS syntax errors, `0` `/src/page/` refs, `0` old details, `0` broken `.html` links, `0` missing assets, `0` heading skips.
- Promoted `ISS-002` and `ISS-006` to `Tested (Resolved — Prompt 24)` in `docs/BUGS_AND_ISSUES.md`.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 23 — Complete Service Quote Enquiry Flow (`ISS-008`)] — 2026-12-29

### Added / Changed
- `service.html`: Added accessible `#bldx-srv-quote-modal` (`role="dialog"`, `aria-modal="true"`) reusing existing `.bldx-srv-modal*` classes with `name`, `phone`, Vimana's 10 waterproofing/repair services + `Other`, and short project description (zero invented pricing/timelines).
- `assets/js/service.js`: Added `Escape` key close, accessible focus management, required field & phone validation, inline error display, and safe `URLSearchParams` redirect to `contact.html?...#bldx-contact-form` (removed fake `alert()`).
- `assets/css/service.css`: Added `.bldx-srv-sr-only`, close button reset, and mobile modal padding.
- `assets/js/contact.js`: Added `prefillFromQuery()` using `URLSearchParams` to safely populate `fullName`, `phone`, `service` (validated against existing `<option>` values), `message`, and default `subject` (`Quote Enquiry: <service>`) without breaking validation or either WhatsApp/Email button.

### Verified
- `node --check assets/js/service.js` & `node --check assets/js/contact.js` PASS.
- `URLSearchParams` round-trip encoding test (`&`, `?`, `#`, `+`, `!`) PASS (`roundTrip=true`).
- `modalExists=1`; `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 22 — Fix Contact Form & Enable WhatsApp + Email Enquiries (`ISS-007`)] — 2026-12-29

### Changed
- `contact.html`: Replaced unrelated steel-fabrication dropdown options with Vimana's 10 waterproofing/repair services + `Other`, added proper `autocomplete` attributes (`name`, `organization`, `email`, `tel`), replaced single submit button with **Send via WhatsApp** and **Send via Email** buttons, and added accessible `role="status" aria-live="polite"` feedback box.
- `assets/css/contact.css`: Added responsive `.bldx-contact-actions` (side-by-side desktop / stacked mobile) and `.bldx-contact-btn-whatsapp` styling matching `--vm-accent`.
- `assets/js/contact.js`: Removed simulated `setTimeout` success and `form.reset()`. Added full validation for both channels, safe `encodeURIComponent()` formatting for `https://wa.me/919087756407?text=...` and `mailto:vimanaconstructions@gmail.com?subject=...&body=...`, honest status messages (never claiming email was sent automatically), preserved customer form data, and documented future PHP backend integration hook.

### Verified
- `node --check assets/js/contact.js` PASS; URL encoding round-trip test with special characters (`&`, `?`, `#`, `+`, `%`, newlines) PASS (`waOk=true`, `mlOk=true`).
- `fakeSuccessMatches=0`; `/backend/` = `False`, `/dist/` = `False`.
- *(Live Chrome interactive check requires `chrome_devtools/evaluate_script` permission prompt approval if requested.)*

---

## [Prompt 21 — Standardize Official Company Details (`ISS-006`)] — 2026-12-29

### Changed
- Standardized across all 19 root HTML pages, `components/header.html`, `components/footer.html`, and `assets/js/privacy.js`:
  - **Company Name:** `Vimana Planners & Construction`
  - **Phone / WhatsApp:** `+91 90877 56407` (`tel:+919087756407` ×9, `wa.me/919087756407`)
  - **Email:** `vimanaconstructions@gmail.com` (`mailto:vimanaconstructions@gmail.com` ×6)
  - **Address:** `49, Mudichur Rd, Shanmuga Nagar, West Tambaram, Mannivakkam, Tamil Nadu 600048`
  - Removed unconfirmed `www.vimana.co` links from `contact.html` and `privacy.html` (no website URL invented).

### Verified
- `0` remaining old phone numbers, emails, `www.vimana.co`, or old company names (`Vimana Industrial Construction` / `Vimana Construction Chemicals`).
- `21/21` HTTP `200` checks PASS (19 root HTML pages + `header.html` + `footer.html`).
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 20 — Fix Missing Pages & Broken Navigation (`ISS-002`)] — 2026-12-29

### Added
- Shared subpage design system: `assets/css/subpages.css` (`6,833 B`, reusing approved tokens from `header-footer.css`).
- 13 new responsive root HTML pages (with shared header/footer, single `<main>`, `h1→h2→h3`, deferred `lucide@1.96.0`, SEO titles/descriptions, and honest neutral/placeholder copy — zero invented names, awards, or specs):
  - `team.html`, `awards.html`, `product.html`, `terrace-cementitious.html` *(URL-safe lowercase rename of `Terrace Cementitious.html`)*
  - `terrace-elastomeric-coating.html`, `bathroom-wet-area-waterproofing.html`, `basement-bituminous-coating-waterproofing.html`, `internal-external-wall-waterproofing.html`, `bathroom-epoxy-grouting.html`, `water-tank-underground-sump-waterproofing.html`, `tank-structure-epoxy-coating.html`, `pu-injection-grouting.html`, `concrete-repair-rehabilitation.html`

### Changed
- Updated all `/src/page/` links in `components/header.html` (25 refs) and `components/footer.html` (1 ref + linked 9 `#` Quick Services items) to the new root-level HTML pages.
- Fixed spacing typos in dropdown/footer labels (`PUWaterproofing`, `AreaWaterproofing`, `CoatingWaterproofing`, `WallWaterproofing`, `UndergroundSump`, `RehabilitationServices`).

### Verification
- **Static & HTTP `200` Verified:** `19/19` root HTML pages HTTP `200`, `subpages.css` HTTP `200`, `0` remaining `/src/page/` references, `0` broken internal `.html` links, `0` heading skips across all 13 new pages.
- **Live Chrome Verification:** **Blocked** — `chrome_devtools/evaluate_script` timed out waiting on the browser permission prompt (60s). Not marked `Tested`.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 19 — Website Performance Optimization & Code Cleanup] — 2026-12-29

### Performance & Code Improvements Completed
- **Image Optimization (`-81.5%` delivered payload: `7.45 MB` → `~1.38 MB`):**
  - `assets/images/logo/vimana_logo.jpg`: `441.9 KB` → `32.2 KB` (`-92.7%`, resized to `640px` wide).
  - `assets/images/banners/about_site_1785578360375.jpg`: `1,063.7 KB` → `261.1 KB` (`-75.5%`).
  - `assets/images/projects/portfolio_bridge_1785578411745.jpg`: `989.4 KB` → `225.1 KB` (`-77.2%`).
  - `assets/images/projects/portfolio_concrete_1785578395065.jpg`: `1,058.1 KB` → `262.9 KB` (`-75.2%`).
  - `assets/images/projects/portfolio_rebar_1785578377716.jpg`: `1,061.8 KB` → `259.2 KB` (`-75.6%`).
  - `assets/images/projects/why_us_workers_1785578428035.jpg`: `1,007.1 KB` → `222.3 KB` (`-77.9%`).
  - Created `assets/images/banners/workers.webp` (`80.2 KB`, **`-95.9%`** vs untouched `1.89 MB` `workers.png` fallback) and wired `<picture>` on `index`, `about`, `service`, `project` with `picture { display: contents; }` in `header-footer.css`.
- **Batch 1 Loading & JS Cleanup:** Removed 3 duplicate CSS `@import`s & standardized Google Fonts `<link>`s; added `loading="lazy"` (`35` imgs), `decoding="async"` (`54` imgs), hero `fetchpriority="high"`; removed duplicate `lucide.createIcons()` in `component-loader.js`; added `{ passive: true }` to all 4 remaining scroll listeners; added `defer` to all 24 classic `<script>` tags.
- **Caching, CLS & CSS/JS Hygiene:** Switched `component-loader.js` to `cache: "default"`, reserved `#header-placeholder` height (`136px` desktop / `106px` mobile), fixed 4 undefined CSS variables in `floating.css` (`--vm-charcoal`, `--vm-border`, `--vm-shadow-accent`) and `service.css` (`#ffffff`), and updated the last `BULIDX` comment in `assets/js/main.js`.

### Verified (Live Chrome at `http://127.0.0.1:8124/`, server stopped cleanly)
- **6/6 pages PASS:** `1/1` header/footer, `0` placeholders, `#vmYear = "2026"`, `6/3` Lucide `1.96.0` SVGs, `0` console errors, `0` failed local requests, `workers.webp` loaded cleanly (`1199×685`, `complete: true`).
- **36/36 viewports PASS:** `0px` horizontal overflow across all 6 pages × `1920×1080`, `1440×900`, `1366×768`, `768×1024`, `390×844`, `375×812`.
- **Interactions PASS:** Mobile menu/accordion/`Escape`, homepage FAQ toggle, `service.html` proposal modal, `project.html` filter (`8 → 1`) & lightbox, `contact.html` form validation (`7/7`).
- Recording: `C:\Users\digit\.gemini\antigravity\brain\6b5c66cc-8664-4ada-9a81-a3254277c038\recording_9.mp4`.
- `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 19 — Stage 6D: Batch 1 Safe Performance Optimization (`PERF-001`–`PERF-005`)] — 2026-12-29

### Changed
- `PERF-001`: Removed all 3 duplicate CSS `@import` Google Fonts rules (`header-footer.css`, `main.css`, `privacy.css`); added Google Fonts `<link>` + `preconnect` to `about.html` & `privacy.html` and added `Manrope` to `index.html` (preserving `Syne`).
- `PERF-002`: Added `loading="lazy"` (`35` images) and `decoding="async"` (`54` images) to below-the-fold `<img>` tags across `index`, `about`, `service`, `project`, `contact`; added `fetchpriority="high"` to `index.html` hero `workers.png` (kept `loading="eager"`).
- `PERF-003`: Removed duplicate `window.lucide.createIcons()` in `assets/js/component-loader.js:51–53` (single call remains inside `window.initNavFooter()`).
- `PERF-004`: Added `{ passive: true }` to all 4 remaining non-passive `scroll` listeners (`main.js`, `about.js`, `service.js`, `project.js`).
- `PERF-005`: Added `defer` to all 24 classic `<script>` tags across all 6 HTML pages (preserving exact execution order).

### Verification Status
- **Static Verified:** `0` CSS `@import`s, `1` Lucide render call path, `5/5` passive scroll listeners, `24/24` deferred scripts, `cache: "no-cache"` untouched.
- **Live Browser Regression:** **Blocked** — `chrome_devtools/evaluate_script` timed out waiting on the browser permission prompt (60s). Not marked `Tested`.
- Temporary Node.js server (`127.0.0.1:8124`) stopped cleanly.

### Documentation Updated
- Created `docs/phase-19-batch-1-safe-performance-optimization.md`.
- Updated `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (43 indexed entries), and `docs/CHANGELOG.md`.

### Scope Safety
- No image assets modified (`workers.png`, `vimana_logo.jpg`, etc. untouched). No Batch 2/3 changes. `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 18 — Stage 6C: Performance & Asset Optimization Audit] — 2026-12-29

### Added (Documentation Only)
- Created `docs/phase-18-performance-asset-optimization-audit.md` covering complete 8-image inventory (`7.45 MB`), loading attributes, CSS (`176.2 KB`), JS (`46.5 KB`), third-party resources, Core Web Vitals observations, and prioritized `PERF-001`–`PERF-012` recommendations.

### Key Findings (Source Verified)
- `workers.png` is `1.89 MB` (`1199×685` PNG); 5 JPEGs are `989–1,064 KB` each; `vimana_logo.jpg` is `1920×1080` (`441.9 KB`) for `70–109px` display.
- `0` images have `width`/`height`, `fetchpriority`, `srcset`, or `decoding`; `about.html` (`0/11`) & `service.html` (`0/16`) lack `loading="lazy"`.
- Duplicate render-blocking Google Fonts `@import` on line 1 of `header-footer.css`, `main.css`, `privacy.css`.
- `component-loader.js` uses `cache: "no-cache"` and triggers `lucide.createIcons()` twice (`component-loader.js:51` + `nav-footer.js:14`).
- Stage 6B `service.js` interval guard remains intact.
- Limitations honestly noted: Lighthouse unavailable locally; live `evaluate_script` timed out waiting on permission prompt (60s). Temporary server stopped cleanly.

### Documentation Updated
- Updated `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (42 indexed entries), and `docs/CHANGELOG.md`.

### Source Code / Assets Modified
- **None.** `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 17 — Stage 6B: Approved HTML, Accessibility & JS Quick-Fixes] — 2026-12-29

### Changed
- `ISS-012`: Renamed `about.html` duplicate CTA section ID from `id="contact"` to `id="about-cta"`; `components/footer.html` retains `id="contact"`.
- `ISS-013`: Separated nested `<a>` tags from `<button class="vm-mobile-toggle">` inside `.vm-mobile-toggle-row` in `components/header.html` with minimal flex/`focus-visible` rules in `assets/css/header-footer.css`.
- `ISS-014`: Guarded `service.js` testimonial auto-slide and hover listeners with `if (track && totalSlides > 0)`.
- `ISS-015`: Replaced `BULIDX` with `Vimana` in `about.js:194` and `service.js:178` user-facing `alert()` messages and those two file headers.
- `ISS-025`: Added missing `<main>` landmarks on `index.html` and `about.html` (`about.html` lightbox close `<span>` noted for future pass).
- `QA-001`: Fixed all heading hierarchy skips across `index`, `about`, `service`, `project`, `contact`, and `components/footer.html` preserving exact CSS classes (zero heading element selectors existed).
- **Lucide CDN Pin:** Replaced `lucide@latest` with verified stable `lucide@1.96.0` on all 6 root HTML pages.

### Verified (Live Chrome at `http://127.0.0.1:8124/`, server stopped cleanly)
- **6/6 pages PASS:** `0` duplicate IDs, `0` `button a, a button`, `1` `<main>`, `0` heading skips, `window.lucide` `1.96.0` (`6/3` SVGs), `#vmYear = 2026`, `0` console errors, `0` failed local requests.
- **36/36 viewports PASS** (`0px` overflow across all 6 pages × 6 viewports).
- Mobile menu, `.vm-mobile-toggle-row` layout, accordion expand/collapse, and `Escape` close PASS on `index.html` & `about.html` (`390×844`); `service.html` proposal modal PASS (`hasNaN: false`).
- Recording: `C:\Users\digit\.gemini\antigravity\brain\6b5c66cc-8664-4ada-9a81-a3254277c038\recording_6.mp4`.

### Documentation Updated
- Created `docs/phase-16b-html-accessibility-quick-fixes.md`.
- Updated `docs/BUGS_AND_ISSUES.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (41 indexed entries), and `docs/CHANGELOG.md`.

### Scope Safety
- Excluded items untouched (`ISS-002`, `ISS-006`, `ISS-007`, `ISS-008`, `ISS-009`/`VIS-002`, SEO, image compression, PHP/MySQL). `/backend/` = `False`, `/dist/` = `False`.

---

## [Prompt 16 — Stage 6A: Comprehensive Full Website QA Audit] — 2026-12-29

### Added (Documentation Only)
- Created `docs/phase-16a-comprehensive-website-qa-audit.md` covering structure, shared components, 36-viewport responsive matrix, SEO, accessibility, performance (`7.45 MB` images; Lighthouse unavailable locally), security hygiene, and console/network health.

### Verified (Live Chrome at `http://127.0.0.1:8124/`, server stopped cleanly)
- **36/36 viewports PASS** (`0px` overflow across all 6 pages × `1920`, `1440`, `1366`, `768`, `390`, `375`).
- `0` JS console errors, `0` failed local requests, `0` CORS/ORB/mixed-content warnings, `0` empty accessible names, `0` security sinks.
- Newly recorded: `QA-001` (heading skips on all 6 pages) & `about.html` missing `<main>` (`ISS-025`).

### Changed (Documentation Only)
- Updated `docs/BUGS_AND_ISSUES.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (41 total docs), and `docs/CHANGELOG.md`.

### Source Code / Assets Modified
- **None.** `/backend/` and `/dist/` remain absent.

---

## [Prompt 15C — Stage 5C: Shared Header & Footer Rollout (All 6 Pages)] — 2026-12-29

### Changed
- Migrated `index.html`, `about.html`, `service.html`, `project.html`, and `contact.html` to `#header-placeholder` / `#footer-placeholder` + `assets/js/component-loader.js` (removed duplicate inline headers, footers, and redundant inline `lucide.createIcons()`).
- Static check confirmed all 6/6 root HTML pages have `0` inline `<header>`/`<footer>`, `1` each placeholder, `1` `component-loader.js`, `0` inline `lucide.createIcons()`.

### Verified (Live Chrome at `http://127.0.0.1:8124/`, server stopped cleanly)
- **6/6 pages PASS:** HTTP `200`, `1/1` header/footer (zero nesting), `#vmYear` = `2026`, `6/3` Lucide SVGs, `0` console errors, `0` failed local req, `0px` overflow (`1440×900` & `390×844`), mobile menu/accordions single-init verified, all page-specific interactions verified.

### Documentation Updated
- Created `docs/phase-15c-shared-component-rollout.md`.
- Updated `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (40 total docs), and `docs/CHANGELOG.md`.

---

## [Prompt 15B — Stage 5B: Shared Component Canary (`privacy.html`)] — 2026-12-29

### Added
- `components/header.html` (pure HTML, 104 lines, verbatim shared header).
- `components/footer.html` (pure HTML, 91 lines, verbatim shared footer with `>Projects</a>`).
- `assets/js/component-loader.js` (zero-dependency ES6 `fetch()` loader with `Promise.all`, `outerHTML` replacement, `!response.ok` error throwing, Lucide icon render, single `initNavFooter()` call).
- `docs/phase-15b-privacy-canary-implementation.md`.

### Changed
- `assets/js/nav-footer.js`: Refactored into guarded `window.initNavFooter()` while preserving automatic `DOMContentLoaded` init for the 5 untouched pages that still have inline markup.
- `privacy.html`: Replaced inline header/footer with `#header-placeholder` / `#footer-placeholder`, added `assets/js/component-loader.js`, removed redundant inline `lucide.createIcons()`.

### Verified (Live Chrome at `http://127.0.0.1:8124/`, server stopped cleanly)
- `privacy.html`: Both partials HTTP `200`, no nested header/footer, `#vmYear` = `2026`, `6` header + `3` footer Lucide SVGs, desktop (`1440×900`) & mobile (`390×844`) `0px` overflow, mobile menu & accordion single-init verified, deliberate `404` failure path verified, untouched `index.html` backward-compat PASS.

### Documentation Updated
- `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (39 total docs), `docs/CHANGELOG.md`.

---

## [Prompt 15A — Stage 5A: Shared Component Extraction Audit & Planning] — 2026-12-29

### Added (Documentation Only)
- Created `docs/phase-15a-shared-component-extraction-audit.md` documenting 6/6 identical headers, 5/6 identical footers (1-char `Project`/`Projects` diff on `contact.html`), CSS isolation (`71` lines exclusively in `header-footer.css`), JS isolation (`nav-footer.js`), async `initNavFooter()` timing requirement, `privacy.html` canary recommendation, and risk plan.

### Changed (Documentation Only)
- Updated `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (38 total docs), and `docs/CHANGELOG.md`.

### Source Code / Components Created
- **None.** Zero HTML/CSS/JS edits; `components/` remains empty; `/backend/` and `/dist/` remain absent.

---

## [Prompt 14 — Stage 4B: Path Correction Implementation] — 2026-12-29

### Changed (Path Values Only — Zero Redesign / Zero JS Logic Edits)
- Applied **207/207** exact path corrections across 10 files (`index.html`, `about.html`, `contact.html`, `privacy.html`, `project.html`, `service.html`, and `assets/css/{about,contact,project,service}.css`):
  - Group A: `128` HTML navigation/link updates (`123` root-relative + `5` `../../index.html` → `index.html`).
  - Group B: `75` HTML resource updates (`13` CSS + `12` JS + `50` images/favicons).
  - Group C: `4` CSS `url()` hero background updates (`../images/banners/about_site_1785578360375.jpg`).
- Preserved all **157** excluded refs (`156` `ISS-002` + `1` `ISS-009`), all Prompt 06/09 fixes, and `workers.png`.

### Verified (Live Chrome at `http://127.0.0.1:8124/`, server stopped cleanly)
- **6/6 root pages:** HTTP `200`, `0` console errors, `0` failed local requests, `6/6` favicons `200`, `4/4` CSS hero backgrounds `200`, `0px` overflow at `1440×900` & `390×844`.
- Static check confirmed **0 unexpected `/src/` references** remain.

### Documentation Updated
- Created `docs/phase-14-path-correction-implementation.md`.
- Updated `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (37 total docs), and `docs/CHANGELOG.md`.

---

## [Prompt 13 — Stage 4A: Path Reference Audit & Correction Planning] — 2026-12-29

### Added (Documentation Only)
- Created `docs/phase-13-path-reference-audit-and-correction-plan.md` auditing all 21 source files (571 total references; exact **207** outdated migration paths to update in Stage 4B: 198 HTML root-relative + 5 `../../index.html` + 4 CSS `url()`).
- Reconciled exactly with Prompt 10's 359 root-relative count (`198 MOVE + 157 MISSING + 4 CSS url = 359`).

### Changed (Documentation Only)
- Updated `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (36 total docs), and `docs/CHANGELOG.md`.

### Source Code / Folders Modified
- **None.** No HTML, CSS, JS, asset, `/backend/`, or `/dist/` changes made.

---

## [Prompt 12 — Stage 3: Controlled File Migration] — 2026-12-29

### Changed (File Moves Only — Zero Content Edits)
- Moved **28/28 files** with 100% size & SHA-256 verification:
  - **5 HTML** (`src/page/*.html` → root `about.html`, `contact.html`, `privacy.html`, `project.html`, `service.html`).
  - **8 CSS** (`src/css/*.css` → `assets/css/`).
  - **7 JS** (`src/js/*.js` → `assets/js/`).
  - **8 Images** (`src/assets/*` → `assets/images/{logo,banners,blog,projects}/`; `workers.png` preserved unchanged in `banners/`).
- Retained empty `src/{assets,css,js,page}/` directories and left `index.html` untouched (SHA-256 verified identical).
- **Paths NOT updated** — deferred to Stage 4.

### Documentation Updated
- Created `docs/phase-12-controlled-file-migration.md`.
- Updated `docs/PENDING_DECISIONS.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/README.md` (35 total docs), and `docs/CHANGELOG.md`.

---

## [Prompt 11 — Stage 2: Destination Folders & `.gitignore` Created] — 2026-12-29

### Added
- Created 9 empty approved destination directories (0 placeholder files): `assets/`, `assets/css/`, `assets/js/`, `assets/images/`, `assets/images/logo/`, `assets/images/banners/`, `assets/images/blog/`, `assets/images/projects/`, `components/`.
- Created minimal root `.gitignore` (secrets/env, OS/editor files, logs/temp backups, optional future `node_modules/`/`vendor/`, DB dumps; no `/dist/`).
- Created `docs/phase-11-destination-folders-creation.md`.

### Changed (Documentation Only)
- Updated `docs/PENDING_DECISIONS.md` (`PD-004`, `PD-011` marked Approved), `docs/DEVELOPMENT_ROADMAP.md` (Stage 1 & 2 marked complete), and `docs/README.md` (34 total docs in `docs/`).

### Preserved / Not Created
- Zero existing website files moved, copied, renamed, edited, or deleted (`workers.png`, `index.html`, `src/**` untouched).
- Neither `backend/` nor `/dist/` was created.

---

## [Prompt 10 — Final Folder Structure Review & Migration Planning] — 2026-12-29

### Added (Documentation Only)
- Created `docs/phase-10-final-folder-structure-and-migration-plan.md` with complete 30-file migration mapping, post-Prompt-09 audit (359 root-relative refs, 8 relative links, 0 unused assets, 0 JS dynamic paths), `nav-footer.js` recommendation, and 7-stage migration plan.

### Changed (Documentation Only)
- Updated `docs/PENDING_DECISIONS.md` (`PD-011` singular/plural + `nav-footer.js` notes), `docs/DEVELOPMENT_ROADMAP.md`, and `docs/README.md` (33 total docs in `docs/`).

### Source Code / Folders Modified
- **None.** No folders created, no files moved/renamed/edited/deleted, no PHP/DB created, no `/dist/`.

---

## [Prompt 09 — Approved Navigation & Broken Link Fixes Implemented] — 2026-12-29

### Changed (Source Code — Minimal Targeted Edits Only)
- **`ISS-003` (P1):** Updated `.vm-logo` to `href="../../index.html"` in `src/page/about.html:20`, `service.html:27`, `project.html:27`, `contact.html:27`, `privacy.html:17`.
- **`ISS-004` (P1):** Updated `src/page/project.html:594` from `services.html` to `service.html`.
- **`ISS-005` (P1):** Updated `src/page/contact.html:548` from `/src/page/product.html` to `/src/page/project.html`.
- **`ISS-017` (P2):** Updated `src/page/project.html:289` from `q=800` to `q=80`.
- **`VIS-010` (P2):** Added `<link rel="icon" href="/src/assets/vimana_logo.jpg" type="image/jpeg">` to `src/page/privacy.html` `<head>`.

### Preserved (Owner Approved)
- Kept `src/assets/workers.png` (`PD-014`) untouched across `index.html`, `about.html`, `project.html`, `service.html`.

### Verified (Live Chrome at `http://127.0.0.1:8124/`)
- All 5 fixes **PASS** (HTTP `200`, lightbox `600×397`, favicon `200`, `0` console errors across all 6 pages, `0px` horizontal overflow at `1440×900` and `390×844`, `workers.png` loads at `naturalWidth: 1199`).

### Documentation Updated
- `docs/phase-08-navigation-and-asset-correction-plan.md`, `docs/BUGS_AND_ISSUES.md`, `docs/PENDING_DECISIONS.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/CHANGELOG.md`.

---

## [Prompt 08 — Navigation & Broken Link Correction Planning] — 2026-12-29

### Added (Documentation Only)
- Created `docs/phase-08-navigation-and-asset-correction-plan.md` covering `ISS-003`, `ISS-004`, `ISS-005`, `ISS-017`, `VIS-010`, and the uncommitted `hero_worker_1785578330780.jpg` → `workers.png` asset swap.

### Changed (Documentation Only)
- Updated `docs/BUGS_AND_ISSUES.md` (corrected `ISS-017` line to `project.html:289`, updated `ISS-017`/`VIS-010` status), `docs/PENDING_DECISIONS.md` (added `PD-014`), `docs/DEVELOPMENT_ROADMAP.md`, and `docs/README.md` (32 total docs in `docs/`).

### Source Code / Assets Modified
- **None.** No HTML, CSS, JS, asset, Git history, or `/dist/` changes made.

---

## [Prompt 07 — Remaining Critical & High-Priority Issues Audit] — 2026-12-28

### Added (Documentation Only)
- Created `docs/phase-07-remaining-issues-audit.md` consolidating fresh static + live Chrome verification of all remaining `ISS-002`–`ISS-025`, `VIS-002`–`VIS-011`, and security hygiene.

### Verified
- Prompt 06 fixes (`VIS-001`, `VIS-007`, `VIS-008`) confirmed **PASS** (zero regressions).
- Confirmed **163 broken internal link occurrences** returning HTTP `404` (`ISS-002`: 157, `ISS-003`: 5, `ISS-004`: 1).
- Confirmed `index.html` About tab and `.bldx-portfolio-btn` are live **NO-OP**s (`ISS-023`).
- Security scan clean: `0` secrets, `0` `eval()`/`document.write()`/`innerHTML`, `0` insecure `http://` links, `0` `target="_blank"` missing `noopener`.

### Changed (Documentation Only)
- Updated `docs/BUGS_AND_ISSUES.md` (corrected exact lines `project.html:594`, `contact.html:548`, `about.html:573`, updated verified statuses), `docs/DEVELOPMENT_ROADMAP.md`, and `docs/README.md` (31 total docs in `docs/`).

### Source Code / Assets Modified
- **None.** No HTML, CSS, JS, asset, PHP, DB, or `/dist/` changes made.

---

## [Prompt 06 — Approved Critical & High-Priority Fixes Implemented] — 2026-12-28

### Changed (Source Code — Minimal Targeted Fixes Only)
- **`VIS-001` (`ISS-001`, P0):** `src/page/project.html:256` — Replaced hardcoded Windows path with `/src/assets/portfolio_rebar_1785578377716.jpg`.
- **`VIS-008` (P1):** `index.html:815` — Replaced ORB-blocked Unsplash URL with local `/src/assets/blog-construction-design.jpg` (Pexels `6615086`, Tima Miroshnichenko, Pexels License).
- **`VIS-007` (P1):**
  - `src/css/header-footer.css:555` — Added `overflow: hidden;` to `.bldx-footer-cta-wrapper`.
  - Added surgical `overflow-x: clip;` only to verified overflowing sections in `src/css/main.css` (6 sections), `about.css` (2), `service.css` (1), `project.css` (1), `contact.css` (1).

### Deferred
- **`VIS-002` (`ISS-009`, P1):** Intentionally not modified — `workers.png` is a worker portrait, not a genuine ISO 9001 certificate (`PD-007`).

### Verified (Live Chrome at `http://127.0.0.1:8124/`)
- `VIS-001`: Lightbox loads `1200×896`, `0` console errors, `Escape` closes, filter `8 → 1`.
- `VIS-008`: Blog Post 1 loads `1200×800`, equal cards `437 / 437 / 437`, `0` ORB/CORB warnings.
- `VIS-007`: **30/30 PASS — `0px` horizontal overflow** on all 6 pages × `1440`, `1920`, `768`, `390`, `375`.

### Documentation Updated
- `docs/phase-04a-defect-correction-plan.md`, `docs/BUGS_AND_ISSUES.md`, `docs/UI_UX_RESPONSIVE_SPECIFICATIONS.md`, `docs/UI_UX_PRESERVATION.md`, `docs/PENDING_DECISIONS.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/CHANGELOG.md`.

---

## [VIS-008 Stock Asset Downloaded & VIS-002 Certificate Check] — 2026-12-28

### Added (Asset Only — Not Yet Wired)
- Downloaded licensed local replacement for `VIS-008`: `src/assets/blog-construction-design.jpg` (`70,634` bytes / 70.6 KB), Pexels Photo ID `6615086` (*"Close Up Photo of a Diagram with Drawing Compass"*), photographer **Tima Miroshnichenko**, **Pexels License** (free for commercial use, no attribution required).

### Changed (Documentation Only)
- Updated `docs/phase-04a-defect-correction-plan.md`, `docs/PENDING_DECISIONS.md` (`PD-007`, `PD-013`), and `docs/BUGS_AND_ISSUES.md` (`VIS-002`, `VIS-008`).
- Documented visual confirmation that `src/assets/workers.png` is a **construction worker portrait**, not a genuine ISO 9001 certificate — `VIS-002` is therefore held pending the owner's genuine scanned certificate.

### Source Code Modified / Deleted
- **None.** No HTML, CSS, or JS files modified; no existing assets deleted.

---

## [Prompt 05 — Phase 04a Defect Audit & Correction Plan] — 2026-12-28

### Added (Documentation Only)
- Created `docs/phase-04a-defect-correction-plan.md` with exact line numbers, verified root causes, minimal fixes, and regression test plans for `VIS-001` (`project.html:256`), `VIS-002` (`about.html:573`), `VIS-007` (`header-footer.css:555` + fade-left/right sections), and `VIS-008` (`index.html:815`).

### Changed (Documentation Only)
- Updated `docs/BUGS_AND_ISSUES.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/PENDING_DECISIONS.md` (`PD-013`), `docs/UI_UX_PRESERVATION.md`, `docs/UI_UX_RESPONSIVE_SPECIFICATIONS.md`, and `docs/README.md` (30 total docs in `docs/`).
- Corrected earlier note about `privacy.html` orbs: `.vm-policy-hero` (`privacy.css:109`) and `.vm-policy-contact-card` (`privacy.css:624`) already declare `overflow: hidden;`.

### Source Code / Assets Modified
- **None.** No HTML, CSS, JS, asset, dependency, or `/dist/` changes made.

---

## [Prompt 04 — Live Browser Verification Complete] — 2026-12-28

### Verified (Live Chrome at `http://127.0.0.1:8124/`, Node.js static server stopped cleanly)
- Completed live inspection of all 6 pages (`index`, `about`, `service`, `project`, `contact`, `privacy`) across all 5 viewports (`1440×900`, `1920×1080`, `768×1024`, `390×844`, `375×812`).
- Confirmed interactive checks: FAQ accordion, testimonial dots, mobile menu/accordion, project filter (`8 → 1`), contact empty-form validation, and `privacy.html` table scroll all **PASS**; `project.html` Item 1 lightbox, `about.html` ISO 9001 lightbox, `service.html` quote button, and `#toTop` FAB **FAIL** as expected.
- Discovered 5 new runtime issues (`VIS-007` mobile/tablet horizontal expansion across all 6 pages, `VIS-008` ORB-blocked Unsplash blog image, `VIS-009` footer gap & raised `+`, `VIS-010` `privacy.html` `/favicon.ico` 404, `VIS-011` white logo box against header bar).
- Corrected prior static assumption: `.fab i` renders cleanly as `24×24px` Lucide SVG inside `50×50px` circles.

### Changed (Documentation Only)
- Updated `docs/ui-ux-baseline/README.md`, `docs/ui-ux-baseline/verification-report.md`, `docs/UI_UX_PRESERVATION.md`, `docs/UI_UX_RESPONSIVE_SPECIFICATIONS.md`, `docs/BUGS_AND_ISSUES.md`, and `docs/README.md`.

### Limitations
- Chrome DevTools MCP `take_screenshot` could not write PNGs directly into `docs/ui-ux-baseline/` (`not within any of the configured workspace roots`). Genuine captures remain in the browser subagent artifacts (`media_0.png` and `recording.mp4`).

### Source Code Modified
- **None.**

---

## [Prompt 04 — UI/UX Visual Baseline Verification] — 2026-12-28

### Added (Documentation Only)
- Created `docs/ui-ux-baseline/` directory structure (`desktop/`, `tablet/`, `mobile/`, `interactions/`).
- Created `docs/ui-ux-baseline/README.md` and `docs/ui-ux-baseline/verification-report.md`.
- Logged `VIS-001`–`VIS-006` (source-code verified, pending browser confirmation).

### Changed (Documentation Only)
- Updated `docs/UI_UX_PRESERVATION.md`, `docs/UI_UX_RESPONSIVE_SPECIFICATIONS.md`, `docs/BUGS_AND_ISSUES.md`, and `docs/README.md` with Prompt 04 status and exact blocker details.

### Limitations / Blockers
- **0 screenshots captured:** Chrome DevTools MCP could not connect (`ENOENT: C:\Users\digit\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`). Temporary Python preview server (`127.0.0.1:8123`) was stopped cleanly after the check.

### Source Code Modified
- **None.**

---

## [Phase 03 — Full-Stack Architecture & Project Folder Structure] — 2026-12-28

### Added (Documentation Only)
- Created `docs/FOLDER_STRUCTURE_SPECIFICATION.md` (complete 29-file inventory, evaluated target structure, file-by-file migration plan).
- Created `docs/FRONTEND_ARCHITECTURE.md` (HTML5/CSS3/Vanilla JS, pure-HTML `/components/` Fetch loading spec).
- Created `docs/BACKEND_ARCHITECTURE.md` (isolated `/backend/` PHP architecture, JSON API contract, PDO & security rules).
- Created `docs/DATABASE_ARCHITECTURE.md` (MySQL candidate `contact_inquiries` + deferred future entities).
- Created `docs/ENVIRONMENT_AND_PATH_STRATEGY.md` (relative path strategy for XAMPP, Live Server, Vercel, Hostinger).

### Changed (Documentation Only)
- Updated `docs/PROJECT_ARCHITECTURE.md`, `docs/COMPONENT_INVENTORY.md`, `docs/DEVELOPMENT_ROADMAP.md`, `docs/PENDING_DECISIONS.md` (`PD-011`, `PD-012`), and `docs/README.md` (now 27 total docs in `docs/`).

### Source Code / Folders Modified
- **None.** No proposed folders created, no files moved/renamed/edited, no PHP/DB created, no dependencies changed.

---

## [Global Project Documentation Governance] — 2026-12-28

### Changed (Documentation Only)
- Updated `docs/PROJECT_GOVERNANCE.md` to establish the mandatory **10-step Global Documentation & Development Workflow**, side-by-side update rules, conflict management rules, and standard status vocabulary (`Proposed`, `Pending Approval`, `Approved`, `In Progress`, `Implemented`, `Tested`, `Rejected`, `Superseded`).
- Updated `docs/README.md` to reference the global 10-step workflow and synchronised documentation model.
- Updated `docs/UI_UX_REFERENCE_RULES.md` (Rule H) to align with the global 10-step workflow (removing the narrower 7-step phrasing to prevent conflict).

### Source Code Modified
- **None.**

---

## [UI/UX Audit & Design System Documentation] — 2026-12-28

### Added (Documentation Only)
- Created 6 detailed UI/UX reference documents under `docs/`:
  - `docs/UI_UX_DESIGN_SYSTEM.md`
  - `docs/UI_UX_COMPONENT_SPECIFICATIONS.md`
  - `docs/UI_UX_PAGE_SPECIFICATIONS.md`
  - `docs/UI_UX_RESPONSIVE_SPECIFICATIONS.md`
  - `docs/UI_UX_INTERACTION_AND_ANIMATION.md`
  - `docs/UI_UX_REFERENCE_RULES.md`

### Changed (Documentation Only)
- Updated `docs/README.md` index to include all 6 new UI/UX documents (22 total docs in `docs/`).
- Updated `docs/UI_UX_PRESERVATION.md` to cross-reference the detailed design system specifications.

### Source Code Modified
- **None.** No HTML, CSS, JavaScript, image, asset, or dependency files were modified.

---

## [Phase 02] — 2026-12-28

### Changed (Documentation Only)
- Updated `docs/PROJECT_OVERVIEW.md` with confirmed hosting and preview environments (**XAMPP**, **VS Code Live Server**, **Vercel**, and **Hostinger** for final production).
- Updated `docs/PROJECT_ARCHITECTURE.md` with exact hosting path audit (356 root-relative references, 8 relative links, 3 CSS Google Font `@import` files, missing `.htaccess`/`vercel.json`/`robots.txt`/`sitemap.xml`/`CNAME`, and Hostinger Linux case-sensitivity matrix).
- Updated `docs/PROJECT_GOVERNANCE.md` with mandatory environment policy and 8-point Hostinger final deployment gate.
- Updated `docs/DEVELOPMENT_ROADMAP.md` to record Phase 02 complete and shift implementation phases to Phases 03–08.
- Updated `docs/PENDING_DECISIONS.md` (`PD-004`) to **Partially Resolved** — Hostinger confirmed as final production destination; domain-root target subject to final domain and deployment-path verification. All other pending decisions (`PD-001`–`PD-003`, `PD-005`–`PD-010`) preserved unchanged.

### Source Code Modified
- **None.** No HTML, CSS, JavaScript, asset, or deployment configuration files were modified.

---

## [Phase 01] — 2026-12-28

### Added
- Created permanent Markdown documentation system under `docs/`:
  - `docs/README.md`
  - `docs/PROJECT_OVERVIEW.md`
  - `docs/PROJECT_GOVERNANCE.md`
  - `docs/PROJECT_ARCHITECTURE.md`
  - `docs/SOURCE_CODE_AUDIT.md`
  - `docs/BUGS_AND_ISSUES.md` (25 issues logged: 1 P0, 8 P1, 9 P2, 7 P3)
  - `docs/UI_UX_PRESERVATION.md`
  - `docs/COMPONENT_INVENTORY.md`
  - `docs/DATABASE_AND_API_DOCUMENTATION.md`
  - `docs/SEO_AND_PERFORMANCE_AUDIT.md`
  - `docs/RESPONSIVE_AND_COMPATIBILITY.md`
  - `docs/SECURITY_AUDIT.md`
  - `docs/TESTING_STRATEGY.md`
  - `docs/DEVELOPMENT_ROADMAP.md`
  - `docs/CHANGELOG.md`
  - `docs/PENDING_DECISIONS.md`

### Changed
- **None.** Strictly audit and documentation only — no existing source code files, assets, or dependencies were modified.

### Notes
- Pre-existing working tree deletions (`temp.css`, `temp.html`, `temp.js`) were left untouched.
- Latest existing git commit prior to Phase 01: `ee6d5bb` (`create privacy policy page`).
