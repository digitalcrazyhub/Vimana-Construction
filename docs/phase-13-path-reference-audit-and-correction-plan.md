# Phase 13 — Complete Path Reference Audit & Correction Plan (Stage 4A)

- **Document Purpose:** Exact post-migration audit of every path across all 6 HTML, 8 CSS, and 7 JS files, reconciled with Prompt 10's counts, ready for Stage 4B implementation.
- **Status:** `Tested` (Audit & Planning Only — **zero source code files modified**).
- **Last Updated:** 2026-12-29

---

## 1. Filesystem Verification (Confirmed)
- Root HTML: **`6 / 6`** (`index`, `about`, `contact`, `privacy`, `project`, `service`)
- `assets/css/`: **`8 / 8`** | `assets/js/`: **`7 / 7`** | `assets/images/`: **`8 / 8`** (`logo`: 1, `banners`: 2, `blog`: 1, `projects`: 4)
- `src/{assets,css,js,page}/`: **`0` files remaining** (empty dirs retained)
- `components/`: **`0` files** | `backend/`: **`False`** | `dist/`: **`False`**

## 2. Exact Reconciliation vs. Prompt 10 Estimate

| Category | Count | Action in Stage 4B |
|---|---:|---|
| HTML root-relative → existing moved targets (`MOVE`) | **198** | **Update to clean relative paths** |
| HTML `../../index.html` on moved root pages (`REL-FIX`) | **5** | **Update to `index.html`** |
| CSS `url("/src/assets/about_site_1785578360375.jpg")` | **4** | **Update to `url("../images/banners/about_site_1785578360375.jpg")`** |
| **Subtotal: Outdated Migration Paths to Fix** | **207** | **Stage 4B Scope** |
| HTML pre-existing missing targets (`ISS-002`: 156 + `ISS-009`: 1) | **157** | **Leave untouched** (tracked separately: `PD-002`, `PD-007`) |
| Valid relative HTML links (`index.html`, `service.html`, `about.html`) | **3** | No change |
| HTML anchors (`#` / `#id`) | **96** | No change |
| HTML external / `mailto:` / `tel:` / empty | **104** | No change |
| CSS SVG data URI (`contact.css:569`) & Font `@import` (3 files) | **4** | No change |
| JS dynamic / asset / API paths (`assets/js/*.js`) | **0** | No change |
| **Total References Inspected** | **571** | — |

> **Reconciliation Check:** `198 (MOVE) + 157 (MISSING) + 4 (CSS url) = 359` — **exact 1:1 match** with Prompt 10's `359` root-relative total! (`product.html` dropped from `7` → `6` after Prompt 09 fixed `contact.html:548`, and `ISS-003` switched 5 links to `../../index.html`, which now become `index.html` since those 5 pages moved to root.)

---

## 3. Stage 4B Correction Inventory (**207 Total Updates**)

### A. HTML Root-Relative Navigation & Links (`125` refs)
| Existing Path | Proposed Path | Count | Target Exists | Priority |
|---|---|---:|---|---|
| `/index.html` | `index.html` | 22 | Yes | P1 |
| `/src/page/about.html` | `about.html` | 19 | Yes | P1 |
| `/src/page/service.html` | `service.html` | 21 | Yes | P1 |
| `/src/page/project.html` | `project.html` | 20 | Yes | P1 |
| `/src/page/contact.html` | `contact.html` | 34 | Yes | P1 |
| `/src/page/privacy.html` | `privacy.html` | 7 | Yes | P1 |
| *(Already `../../index.html` at `about:20`, `contact:27`, `privacy:18`, `project:27`, `service:27`)* | `index.html` | 5 | Yes | P1 |

*(Note: `about`–`privacy` count `123` + `5` `../../index.html` = `128` navigation updates.)*

### B. HTML Stylesheets (`13` refs)
| Existing Path | Proposed Path | Count | Target Exists | Priority |
|---|---|---:|---|---|
| `/src/css/header-footer.css` | `assets/css/header-footer.css` | 6 | Yes | P0 |
| `/src/css/main.css` | `assets/css/main.css` | 1 | Yes | P0 |
| `/src/css/floating.css` | `assets/css/floating.css` | 1 | Yes | P0 |
| `/src/css/about.css` | `assets/css/about.css` | 1 | Yes | P0 |
| `/src/css/service.css` | `assets/css/service.css` | 1 | Yes | P0 |
| `/src/css/project.css` | `assets/css/project.css` | 1 | Yes | P0 |
| `/src/css/contact.css` | `assets/css/contact.css` | 1 | Yes | P0 |
| `/src/css/privacy.css` | `assets/css/privacy.css` | 1 | Yes | P0 |

### C. HTML JavaScript (`12` refs)
| Existing Path | Proposed Path | Count | Target Exists | Priority |
|---|---|---:|---|---|
| `/src/js/nav-footer.js` | `assets/js/nav-footer.js` | 6 | Yes | P0 |
| `/src/js/main.js` | `assets/js/main.js` | 1 | Yes | P0 |
| `/src/js/about.js` | `assets/js/about.js` | 1 | Yes | P0 |
| `/src/js/service.js` | `assets/js/service.js` | 1 | Yes | P0 |
| `/src/js/project.js` | `assets/js/project.js` | 1 | Yes | P0 |
| `/src/js/contact.js` | `assets/js/contact.js` | 1 | Yes | P0 |
| `/src/js/privacy.js` | `assets/js/privacy.js` | 1 | Yes | P0 |

### D. HTML Images & Favicons (`50` refs)
| Existing Path | Proposed Path | Count | Target Exists | Priority |
|---|---|---:|---|---|
| `/src/assets/vimana_logo.jpg` | `assets/images/logo/vimana_logo.jpg` | 18 | Yes | P0 |
| `/src/assets/workers.png` | `assets/images/banners/workers.png` | 4 | Yes | P0 |
| `/src/assets/about_site_1785578360375.jpg` | `assets/images/banners/about_site_1785578360375.jpg` | 3 | Yes | P0 |
| `/src/assets/blog-construction-design.jpg` | `assets/images/blog/blog-construction-design.jpg` | 1 | Yes | P0 |
| `/src/assets/portfolio_bridge_1785578411745.jpg` | `assets/images/projects/portfolio_bridge_1785578411745.jpg` | 5 | Yes | P0 |
| `/src/assets/portfolio_concrete_1785578395065.jpg` | `assets/images/projects/portfolio_concrete_1785578395065.jpg` | 9 | Yes | P0 |
| `/src/assets/portfolio_rebar_1785578377716.jpg` | `assets/images/projects/portfolio_rebar_1785578377716.jpg` | 7 | Yes | P0 |
| `/src/assets/why_us_workers_1785578428035.jpg` | `assets/images/projects/why_us_workers_1785578428035.jpg` | 3 | Yes | P0 |

### E. CSS `url()` Rules (`4` refs)
| File | Line | Existing | Proposed | Target Exists | Priority |
|---|---:|---|---|---|---|
| `assets/css/about.css` | 283 | `url("/src/assets/about_site_1785578360375.jpg")` | `url("../images/banners/about_site_1785578360375.jpg")` | Yes | P0 |
| `assets/css/contact.css` | 281 | `url("/src/assets/about_site_1785578360375.jpg")` | `url("../images/banners/about_site_1785578360375.jpg")` | Yes | P0 |
| `assets/css/project.css` | 252 | `url("/src/assets/about_site_1785578360375.jpg")` | `url("../images/banners/about_site_1785578360375.jpg")` | Yes | P0 |
| `assets/css/service.css` | 244 | `url("/src/assets/about_site_1785578360375.jpg")` | `url("../images/banners/about_site_1785578360375.jpg")` | Yes | P0 |

### F. JavaScript Dynamic / API Paths (`0` refs)
- None found across all 7 files in `assets/js/`.

### G. Pre-Existing Missing Targets (Excluded from Stage 4B — `157` refs)
- **`ISS-009` / `VIS-002` (`1` ref):** `about.html:573` → `/src/assets/hero_worker_1785578330780.png` (deferred pending genuine ISO 9001 certificate scan, `PD-007`).
- **`ISS-002` (`156` refs across 13 missing pages):** `team.html` (12), `awards.html` (12), `product.html` (6), `Terrace Cementitious.html` (18), 9 `/src/page/projects/*.html` (108) — pending `PD-002`.

## 4. Stage 4B Implementation Sequence & Validation Plan
1. Apply the **203 HTML replacements** (`198` `MOVE` + `5` `../../index.html` → `index.html`) across all 6 root HTML files.
2. Apply the **4 CSS `url()` replacements** in `about.css`, `contact.css`, `project.css`, and `service.css`.
3. Re-run static scan confirming **0 remaining references to `/src/css/`, `/src/js/`, or existing `/src/assets/*` / `/src/page/*`** (only the 157 expected deferred `ISS-002`/`ISS-009` refs remain).
4. Run live Chrome verification across all 6 root pages (`index`, `about`, `service`, `project`, `contact`, `privacy`) at `1440×900` and `390×844` confirming HTTP `200`, `0` console errors, all CSS/JS/images/lightboxes/favicons/nav links working, and `0px` horizontal overflow.
