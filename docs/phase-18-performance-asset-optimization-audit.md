# Phase 18 — Performance & Asset Optimization Audit (Stage 6C)

- **Document Purpose:** Detailed static performance, asset weight, loading strategy, CSS/JS efficiency, third-party dependency, and Core Web Vitals audit across all six pages post-Stage 6B.
- **Status:** `Tested` (**Audit Only — zero source or asset files modified**)
- **Date:** 2026-12-29

---

## 1. Executive Summary
- **Local Image Weight (`assets/images/`):** **`7,808,149 bytes` (`7.45 MB`)** across 8 files. **7 of 8 images exceed 400 KB**, **4 exceed 1 MB**, and `workers.png` is **`1.89 MB`** (`1199×685` PNG). Only `blog-construction-design.jpg` (`69 KB`) is well-optimized.
- **Image Loading & CLS Risks:** **`0`** images across the entire site have `width` & `height`, `fetchpriority`, `srcset`, or `decoding` attributes. `about.html` (`0/11`) and `service.html` (`0/16`) have zero `loading="lazy"` attributes.
- **CSS Weight (`assets/css/`):** **`180,457 bytes` (`176.2 KB`)** across 8 files. Three files (`header-footer.css`, `main.css`, `privacy.css`) contain duplicate render-blocking `@import url(...)` Google Fonts rules on line 1.
- **JavaScript Weight (`assets/js/`):** **`47,579 bytes` (`46.5 KB`)** across 8 files. Zero scripts use `defer`/`async`. `component-loader.js` uses `{ cache: "no-cache" }` and triggers `window.lucide.createIcons()` **twice** per page load (once in `component-loader.js:51`, once in `nav-footer.js:14`). Stage 6B `service.js` `if (track && totalSlides > 0)` guard is confirmed intact.
- **Third-Party Risk:** 27 external `<img>` tags depend on Unsplash, Pixabay, and signed `media.istockphoto.com` URLs.
- **Measurement Limitations:** Lighthouse is **not installed locally** (`NOT_AVAILABLE`), and live browser `evaluate_script` resource timing timed out waiting on the browser permission prompt (60s). No scores or runtime timings have been invented.

---

## 2. Audit Scope & Exclusions
- **Audited:** `index.html`, `about.html`, `service.html`, `project.html`, `contact.html`, `privacy.html`, `components/{header,footer}.html`, 8 CSS files, 8 JS files, 8 local images.
- **Excluded / Untouched:** No source code, assets, fonts, dependencies, `/backend/`, `/dist/`, or Hostinger deployment configs were modified or created.

---

## 3. Complete Local Image Inventory & Oversized Asset Register

| Path | Format | Size (Bytes) | Size (KB / MB) | Dimensions | Aspect Ratio | Threshold Flag | Used On (HTML / CSS) |
| :--- | :---: | ---: | :---: | :---: | :---: | :---: | :--- |
| `assets/images/banners/workers.png` | PNG | `1,980,623` | `1,934.2 KB` (`1.89 MB`) | `1199×685` | `1.750` | **> 1 MB** | `index:34` (hero, eager), `about:701`, `service:648`, `project:257` |
| `assets/images/banners/about_site_1785578360375.jpg` | JPG | `1,089,238` | `1,063.7 KB` (`1.04 MB`) | `1200×896` | `1.339` | **> 1 MB** | `index:186`, `about:54`, `service:96`, CSS bg on `about:283`, `contact:281`, `project:252`, `service:244` |
| `assets/images/projects/portfolio_rebar_1785578377716.jpg` | JPG | `1,087,292` | `1,061.8 KB` (`1.04 MB`) | `1200×896` | `1.339` | **> 1 MB** | `index:420`, `service:75,204,581`, `project:69,153`, `contact:386` |
| `assets/images/projects/portfolio_concrete_1785578395065.jpg` | JPG | `1,083,482` | `1,058.1 KB` (`1.03 MB`) | `1200×896` | `1.339` | **> 1 MB** | `index:311,362`, `about:522,530`, `service:117,418,601`, `project:82,477` |
| `assets/images/projects/why_us_workers_1785578428035.jpg` | JPG | `1,031,275` | `1,007.1 KB` (`0.98 MB`) | `1200×896` | `1.339` | **> 500 KB** | `index:458`, `about:538`, `contact:211` |
| `assets/images/projects/portfolio_bridge_1785578411745.jpg` | JPG | `1,013,140` | `989.4 KB` (`0.97 MB`) | `1200×896` | `1.339` | **> 500 KB** | `index:347,377`, `about:546`, `service:621`, `project:93` |
| `assets/images/logo/vimana_logo.jpg` | JPG | `452,465` | `441.9 KB` (`0.43 MB`) | `1920×1080` | `1.778` | **Oversized px** | Favicon on all 6 pages + `header:5` (`70–100px` H) + `footer:8` (`109px` H) |
| `assets/images/blog/blog-construction-design.jpg` | JPG | `70,634` | `69.0 KB` (`0.07 MB`) | `1200×800` | `1.500` | OK | `index:712` |

- **Total:** `7,808,149 bytes` (`7.45 MB`) across 8 files.
- **> 2 MB:** None. **> 1 MB:** 4 files. **> 500 KB:** 6 files. **Unused / Duplicate files:** None (all 8 files are actively referenced).

---

## 4. Image Loading Strategy Audit

| File | Total `<img>` | `loading="lazy"` | `loading="eager"` | `width` + `height` | `fetchpriority` | `srcset` | `decoding` | External `<img>` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `index.html` | 17 | 10 | 1 | 0 | 0 | 0 | 0 | 8 |
| `about.html` | 11 | **0** | 0 | 0 | 0 | 0 | 0 | 4 |
| `service.html` | 16 | **0** | 0 | 0 | 0 | 0 | 0 | 7 |
| `project.html` | 14 | 8 | 0 | 0 | 0 | 0 | 0 | 8 |
| `contact.html` | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| `privacy.html` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `components/header.html` | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `components/footer.html` | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

- **Should stay eager:** `index.html:34` (`workers.png` hero) and `components/header.html:5` (`vimana_logo.jpg`).
- **Should add `loading="lazy"`:** Below-the-fold images on `about.html` (11), `service.html` (16), and remaining non-hero images on `index.html` / `project.html`.
- **CLS risk:** Zero images specify `width`/`height`, relying purely on CSS aspect/height rules.

---

## 5. CSS Performance Findings (`180,457 B` / `176.2 KB`)

| File | Size | Lines | `@import` | `url()` | `backdrop-filter` | `@keyframes` | `@media` |
| :--- | ---: | ---: | :---: | :---: | :---: | :---: | :---: |
| `assets/css/about.css` | `32.3 KB` | 1,494 | 0 | 1 | 2 | 2 | 7 |
| `assets/css/service.css` | `29.1 KB` | 1,347 | 0 | 1 | 1 | 1 | 9 |
| `assets/css/main.css` | `27.5 KB` | 1,351 | **1** | 1 | 3 | 2 | 3 |
| `assets/css/project.css` | `26.1 KB` | 1,244 | 0 | 1 | 1 | 1 | 8 |
| `assets/css/contact.css` | `25.5 KB` | 1,153 | 0 | 2 | 1 | 2 | 9 |
| `assets/css/privacy.css` | `22.9 KB` | 947 | **1** | 1 | **6** | 3 | 7 |
| `assets/css/header-footer.css` | `15.3 KB` | 799 | **1** | 1 | 1 | 0 | 5 |
| `assets/css/floating.css` | `1.5 KB` | 99 | 0 | 0 | 0 | 3 | 0 |

- **Duplicate `@import` (Render-blocking):** `header-footer.css:1`, `main.css:1`, and `privacy.css:1` all `@import` Google Fonts `Manrope` + `Plus Jakarta Sans` while pages also include `<link rel="stylesheet">` tags.
- **Hidden hero CSS background:** `about_site_1785578360375.jpg` (`1.04 MB`) is loaded via `background: url(...)` in 4 inner-page stylesheets, delaying discovery until CSS parses.
- **Paint cost:** 15 `backdrop-filter` declarations across 7 CSS files (6 in `privacy.css`), which can increase GPU/compositing cost on low-end mobile devices.

---

## 6. JavaScript Performance Findings (`47,579 B` / `46.5 KB`)

| File | Size | Lines | `setInterval` | `setTimeout` | `scroll` | `resize` |
| :--- | ---: | ---: | :---: | :---: | :---: | :---: |
| `assets/js/main.js` | `8.0 KB` | 238 | 3 | 2 | 1 | 0 |
| `assets/js/project.js` | `7.8 KB` | 223 | 0 | 1 | 1 | 0 |
| `assets/js/contact.js` | `7.0 KB` | 198 | 0 | 4 | 0 | 0 |
| `assets/js/service.js` | `7.0 KB` | 208 | 3 *(guarded)* | 2 | 1 | 0 |
| `assets/js/about.js` | `6.8 KB` | 198 | 1 | 2 | 1 | 0 |
| `assets/js/nav-footer.js` | `4.4 KB` | 109 | 0 | 0 | 1 *(passive)* | 1 |
| `assets/js/privacy.js` | `3.0 KB` | 83 | 0 | 0 | 0 | 0 |
| `assets/js/component-loader.js` | `2.5 KB` | 76 | 0 | 0 | 0 | 0 |

- **No `defer`/`async`:** All 24 `<script>` tags across the 6 pages are synchronous at end of `<body>`.
- **Double Lucide render:** `component-loader.js:51` calls `window.lucide.createIcons()`, then immediately calls `window.initNavFooter()`, which calls `window.lucide.createIcons()` again at `nav-footer.js:14`.
- **`cache: "no-cache"`:** `component-loader.js:11` forces conditional revalidation of `header.html` & `footer.html` on every navigation.
- **Scroll listeners:** Only `nav-footer.js` sets `{ passive: true }`; the 4 page-specific scripts omit it.
- **Stage 6B verification:** `service.js` `if (track && totalSlides > 0)` interval guard remains intact.

---

## 7. Third-Party Resource Inventory
- **Lucide CDN (`https://cdn.jsdelivr.net/npm/lucide@1.96.0/dist/umd/lucide.min.js`):** All 6 pages; essential for header/footer/UI icons; pinned in Stage 6B.
- **Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`):** All 6 pages (via `<link>` on 4 pages, duplicated `@import` in 3 CSS files). Note `index.html` loads `Syne` unnecessarily if unused.
- **Unsplash (`images.unsplash.com`):** `index.html`, `about.html`, `service.html`, `project.html` (external availability/latency dependency).
- **Pixabay (`cdn.pixabay.com`):** `service.html` (3 images at `1280px`).
- **iStock (`media.istockphoto.com`):** `service.html` (2 signed `s=2048x2048` URLs — licensing & expiration risk per `ISS-018`).

---

## 8. Lighthouse & Live Browser Resource Timing Limitations
- **Lighthouse:** Not installed locally (`NOT_AVAILABLE`). No scores fabricated.
- **Live Browser Resource Timing:** `chrome_devtools/evaluate_script` timed out waiting on the browser permission prompt (60s) on `http://127.0.0.1:8124/index.html`. No runtime transfer bytes, LCP, or CLS numbers were invented. Temporary Node.js server stopped cleanly.

---

## 9. Core Web Vitals & Shared Component Observations
- **LCP Risk:** `workers.png` (`1.89 MB`) on `index.html` lacks `fetchpriority="high"`; inner-page hero `about_site_1785578360375.jpg` (`1.04 MB`) is hidden in CSS `url()`.
- **CLS Risk:** Asynchronous `#header-placeholder` and `#footer-placeholder` are empty `<div>`s with no `min-height` reservation until `fetch()` resolves, causing a brief layout shift when the fixed header / footer inject. Zero `<img>` tags specify `width`/`height`.
- **Main-Thread / Font Risk:** Duplicate `@import` font requests + double `lucide.createIcons()` scan + non-passive scroll listeners.

---

## 10. Prioritized Optimization Recommendations

### A. Safe Low-Risk Optimizations
| ID | Target | Current Condition | Recommendation | Benefit | Visual Risk | Approval |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `PERF-001` | `header-footer.css`, `main.css`, `privacy.css` | Duplicate render-blocking `@import` Google Fonts | Remove `@import` lines and standardize single `<link>` + `preconnect` on all 6 HTML `<head>`s | Faster FCP/LCP, eliminates chained requests | None | Low (safe) |
| `PERF-002` | `about.html`, `service.html`, `index.html`, `project.html` | Missing `loading="lazy"` on below-the-fold `<img>` | Add `loading="lazy"` and `decoding="async"` only to below-the-fold images; keep hero eager with `fetchpriority="high"` | Faster initial load, lower initial bytes | None | Low (safe) |
| `PERF-003` | `component-loader.js:51`, `nav-footer.js:14` | `lucide.createIcons()` runs twice per page load | Keep a single `lucide.createIcons()` call after component injection | Lower JS work on load | None | Low (safe) |
| `PERF-004` | `main.js`, `about.js`, `service.js`, `project.js` | Non-passive `scroll` listeners | Add `{ passive: true }` to read-only scroll listeners | Smoother scroll compositing | None | Low (safe) |
| `PERF-005` | All 6 HTML `<script>` tags | No `defer` attribute | Add `defer` (preserving exact script order) | Non-blocking HTML parsing | None | Low (verify order) |

### B. Medium-Risk Optimizations (Require Testing)
| ID | Target | Current Condition | Recommendation | Benefit | Visual Risk | Approval |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `PERF-006` | `assets/images/logo/vimana_logo.jpg` | `1920×1080` (`441.9 KB`) rendered at `70–109px` height | Resize/compress logo (e.g., `400px` wide) while keeping crisp Retina display | ~90% smaller logo payload on every page | Low (check sharpness) | Owner approval |
| `PERF-007` | 5 project/banner JPEGs (`989–1,064 KB` each) | High-weight JPEGs totaling `5.06 MB` | Compress at quality `80–85` (keeping `1200px` width) and/or add WebP `<picture>` | ~65–80% smaller image payloads | Low (check visual parity) | Owner approval |
| `PERF-008` | `assets/images/banners/workers.png` (`1.89 MB`) | Large PNG used as hero on `index.html` and banners elsewhere | Convert/export optimized JPEG or WebP (retain PNG backup until verified) | ~80–90% faster hero LCP | Low (owner-approved asset) | Explicit owner approval |
| `PERF-009` | `component-loader.js:11` | `cache: "no-cache"` forces revalidation every page view | Switch to default HTTP cache (`cache: "default"`) with Hostinger cache headers | Instant repeat-page header/footer loads | None | Medium (cache strategy) |
| `PERF-010` | `#header-placeholder` / `#footer-placeholder` | Empty divs cause shift on async injection | Reserve approximate `min-height` for `#header-placeholder` (matching fixed header height) | Reduces CLS | Low (check spacing) | Medium |

### C. High-Risk Changes Requiring Explicit Approval
| ID | Target | Recommendation | Risk / Approval |
| :--- | :--- | :--- | :--- |
| `PERF-011` | `service.html` iStock/external images (`ISS-018`) | Replace signed `media.istockphoto.com` & external hotlinks with licensed local assets | Licensing/design decision (`PD-007`) |
| `PERF-012` | Shared CSS consolidation / minification | Deduplicate `.pitabt-hero-section` across 4 CSS files (`ISS-024`) | Regression risk; optional cleanup |

---

## 11. Recommended Implementation Sequence
1. **Batch 1 (Low-Risk Quick Wins):** `PERF-001` → `PERF-002` → `PERF-003` → `PERF-004` → `PERF-005`.
2. **Batch 2 (Asset Optimization — After Owner Approval):** `PERF-006` → `PERF-007` → `PERF-008` (preserving backups until verified).
3. **Batch 3 (Caching & CLS Tuning):** `PERF-009` → `PERF-010`.
4. **Deferred:** `PERF-011` (with `PD-007` / `ISS-018`), `PERF-012` (optional).

---

## 12. Safety Confirmation
- **No HTML, CSS, JavaScript, or image files were modified.**
- **No files moved, renamed, or deleted. No dependencies installed.**
- `/backend/` = `False`, `/dist/` = `False`.
- Temporary preview server (`127.0.0.1:8124`) stopped cleanly.
