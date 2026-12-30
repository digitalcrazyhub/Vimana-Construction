# Phase 15A — Shared Component Extraction Audit & Planning (Stage 5A)

- **Document Purpose:** Programmatic comparison of all 6 headers and footers, CSS/JS dependency inventory, async `component-loader.js` architecture, exact extraction mapping, risks, and Stage 5B implementation sequence.
- **Status:** `Tested` (Audit & Planning Only — **zero source files modified, zero component files created**).
- **Last Updated:** 2026-12-29

---

## 1. Exact Line Ranges & Programmatic Diff Results

| Page | Header Line Range | Header vs `index.html` | Footer Line Range | Footer vs `index.html` |
|---|---|---|---|---|
| `index.html` | `L26–L129` (104 lines) | Reference | `L1021–L1111` (91 lines) | Reference |
| `about.html` | `L18–L121` (104 lines) | **IDENTICAL** | `L829–L920` (92 lines) | **IDENTICAL** |
| `service.html` | `L25–L128` (104 lines) | **IDENTICAL** | `L775–L865` (91 lines) | **IDENTICAL** |
| `project.html` | `L25–L128` (104 lines) | **IDENTICAL** | `L603–L693` (91 lines) | **IDENTICAL** |
| `contact.html` | `L25–L128` (104 lines) | **IDENTICAL** | `L513–L603` (91 lines) | **1-char diff:** `>Project</a>` vs `>Projects</a>` |
| `privacy.html` | `L16–L119` (104 lines) | **IDENTICAL** | `L1020–L1111` (92 lines) | **IDENTICAL** |

- **Header Sharedness:** **100% identical** across all 6 pages (zero active-page classes, zero page-specific content).
- **Footer Sharedness:** **99.98% identical** across all 6 pages (single label drift `Project` → `Projects` on `contact.html`).
- **Pre-existing Deferred Content Inside Shared Header/Footer:** Still retains the 156 `ISS-002` missing-page links (`PD-002`) — preserve verbatim during Stage 5B.

## 2. CSS Dependency Inventory (All 8 Stylesheets)

| Stylesheet | Matching Header/Footer Lines | Notes |
|---|---:|---|
| `assets/css/header-footer.css` | **71** | **Sole owner** of all `#vmHeader`, `.vm-nav-*`, `.vm-dropdown-*`, `.vm-mobile-*`, `.vm-footer*`, `.bldx-footer-cta-wrapper`, `.bldx-cta-watermark` rules |
| All other 7 CSS files (`about`, `contact`, `floating`, `main`, `privacy`, `project`, `service`) | **0** | Zero header/footer overrides or selector leaks |

## 3. JavaScript Dependency Inventory (All 7 Scripts)

| Script | Dependencies | Async Timing Impact |
|---|---|---|
| `assets/js/nav-footer.js` | `#vmHeader`, `#vmMenuBtn`, `#vmMobileMenu`, `#vmYear`, `.vm-mobile-dropdown`, `.vm-mobile-toggle`, `window.lucide.createIcons()` | **CRITICAL:** Runs immediately inside `DOMContentLoaded` (`line 1`). Must be invoked **after** `fetch()` injects `header.html` & `footer.html` (e.g., expose `window.initNavFooter()` called by `component-loader.js` with duplicate-init guard). |
| `assets/js/main.js` | `#bldx-header` (`line 11`, dead legacy selector) | None |
| `assets/js/about.js` | `#bldx-abt-header` (`line 11`, dead legacy selector) | None |
| `assets/js/service.js`, `project.js`, `contact.js`, `privacy.js` | None | None |
| Inline `<script>lucide.createIcons();</script>` (all 6 HTML) | Scans page DOM once on parse | Runs **before** async `fetch()` completes — icons inside injected header/footer will NOT render unless `lucide.createIcons()` runs again **after** injection inside `component-loader.js` / `initNavFooter()`. |

## 4. Proposed Component Structure & Container Strategy

> **Container Warning:** Do **NOT** use `<header id="navbar-container"></header>` wrapping `<header id="vmHeader">` (invalid nested `<header><header>`). Instead, place lightweight neutral placeholders and replace them via `outerHTML`:

```html
<div id="header-placeholder"></div>
<!-- page-specific content untouched -->
<div id="footer-placeholder"></div>
```

- `components/header.html` — Exact `<header id="vmHeader" class="vm-header">...</header>` block (`104` lines, pure HTML, zero PHP, root-relative-clean `index.html` / `assets/...`).
- `components/footer.html` — Exact `<footer class="vm-footer">...</footer>` block (`91` lines, standardized `"Projects"` label).
- `assets/js/component-loader.js` — Zero-dependency ES6 `fetch()` loader:
  1. Fetches `components/header.html` & `components/footer.html` in parallel (`Promise.all`).
  2. Guards against duplicate loading / duplicate event listeners.
  3. Replaces placeholders cleanly via `outerHTML` (preserving exact final DOM & all CSS/JS selectors).
  4. Calls `window.initNavFooter()` (which also runs `window.lucide.createIcons()` once).
  5. Logs clear console error if fetch fails (e.g., when opened via `file://` instead of HTTP).
- **Compatibility:** Works identically on **Hostinger**, **XAMPP** (subdirectory & vhost), **VS Code Live Server**, and **Vercel**. Requires an HTTP server (`fetch()` is blocked under `file://`).

## 5. Page-Specific Content to Preserve Untouched
- All hero banners (`.bldx-hero`, `.pitabt-hero-section`, `.vm-policy-hero`), breadcrumbs, page sections, lightboxes, `.fab-stack` + `#bldx-back-to-top` (`index.html`), per-page back-to-top buttons (`about`, `service`, `project`), `<head>` metadata, favicons, and page-specific scripts.

## 6. Extraction Inventory Summary

| Element | Existing Location | Proposed Destination | Changes Required | Risk |
|---|---|---|---|---|
| `<header id="vmHeader">` | All 6 root HTML files (6 × 104 lines) | `components/header.html` | Replace with `#header-placeholder` | Medium |
| `<footer class="vm-footer">` | All 6 root HTML files (6 × 91–92 lines) | `components/footer.html` | Replace with `#footer-placeholder`; align `contact.html` `"Projects"` | Low |
| Loader script | *(new)* | `assets/js/component-loader.js` | Fetch + inject + call `initNavFooter()` | Medium |
| Init logic | `assets/js/nav-footer.js` | `assets/js/nav-footer.js` | Wrap body in `initNavFooter()` + guard against double init | Medium |

## 7. Recommended First Test Page & Stage 5B Sequence
- **Recommended First Test Page:** **`privacy.html`** — zero hero `url()` background, zero sliders, zero lightboxes, zero filters, zero forms, zero FAB stack. Cleanest canary to verify header, footer, mobile menu, Lucide icons, and scroll class before touching the other 5 pages.
- **Stage 5B Sequence:** (1) Create `components/header.html`, (2) create `components/footer.html`, (3) create `assets/js/component-loader.js`, (4) wrap `nav-footer.js` in `initNavFooter()`, (5) test on `privacy.html` first in live Chrome, (6) verify visually & functionally, (7) roll out to remaining 5 pages, (8) run full 6-page live Chrome check, (9) update docs & `CHANGELOG.md`.

## 8. Key Risks & Preventions
- **Async init race (mobile menu / `#vmYear` / Lucide icons fail):** Solved by calling `initNavFooter()` + `lucide.createIcons()` strictly **after** `Promise.all` injects both partials.
- **Duplicate event listeners on `window` scroll/click/resize:** Solved with an `initialized` boolean guard inside `initNavFooter()`.
- **Header/footer CLS layout shift:** Reserve approximate `min-height` only if live testing shows noticeable shift (do not hardcode unnecessarily).
- **`file://` protocol failure:** Document HTTP server requirement (XAMPP / Live Server / Vercel / Hostinger).
