# Phase 08 — Navigation & Asset Correction Plan

- **Document Purpose:** Exact verification findings and minimal correction plan for `ISS-003`, `ISS-004`, `ISS-005`, `ISS-017`, `VIS-010`, and the uncommitted `hero_worker_1785578330780.jpg` → `workers.png` asset swap.
- **Status:** `Tested` (**Prompt 09 Complete** — `ISS-003`, `ISS-004`, `ISS-005`, `ISS-017`, and `VIS-010` implemented & live-browser verified; `workers.png` approved and preserved).
- **Last Updated:** 2026-12-29

---

## 1. Confirmed Navigation Link Issues

### `ISS-003` — Subpage Header Logo Links (P1, Live HTTP 404)
All 5 subpages use `<a href="index.html" class="vm-logo">`, which resolves to `/src/page/index.html` (`HTTP 404`):
- `src/page/about.html:20`
- `src/page/service.html:27`
- `src/page/project.html:27`
- `src/page/contact.html:27`
- `src/page/privacy.html:17`
- *(Root `index.html:28` resolves cleanly to `/index.html`.)*
- **Proposed Correction:** Update all 5 subpages to `href="/index.html"` (matches current root-relative nav links) **or** `href="../../index.html"` (works on XAMPP subdirectory too, per `PD-004`).

### `ISS-004` — Broken Services CTA Link (P1, Live HTTP 404)
- **File & Line:** `src/page/project.html:594`
- **Current:** `<a href="services.html" class="bldx-pro-btn bldx-pro-btn-outline bldx-pro-btn-lg">` → `/src/page/services.html` (`HTTP 404`).
- **Actual File:** `src/page/service.html`.
- **Proposed Correction:** Change `href="services.html"` to `href="/src/page/service.html"` (or `href="service.html"`).

### `ISS-005` — Broken Project Footer Link (P1, Live HTTP 404)
- **File & Line:** `src/page/contact.html:548`
- **Current:** `<li class="vm-footer-nav-item"><a href="/src/page/product.html" class="vm-footer-nav-link">Project</a></li>` → `HTTP 404`.
- **Actual File:** `src/page/project.html`.
- **Proposed Correction:** Change to `href="/src/page/project.html"` and label `"Projects"` for consistency with the other 5 footers. *(Note: the 6 mobile menu `product.html` links remain tracked under `ISS-002`.)*

---

## 2. Unexpected Asset Change Investigation (`hero_worker_1785578330780.jpg` → `workers.png`)

- **Git Status (Uncommitted Working-Tree Changes — NOT altered in Prompt 08):**
  - `D src/assets/hero_worker_1785578330780.jpg` (deleted; previously `866,820` bytes in commit `ee6d5bb`)
  - `?? src/assets/workers.png` (untracked; **`1199×685` PNG, `1,980,623` bytes / 1.89 MB**)
  - `M index.html:137`, `M src/page/about.html:803`, `M src/page/project.html:360`, `M src/page/service.html:751` (all updated to `/src/assets/workers.png`).
- **Visual Comparison (Verified):**
  - **Old (`hero_worker_1785578330780.jpg`):** Dark night-time portrait of a single worker wearing a yellow `"SITECH"` hard hat in front of steel framing.
  - **New (`workers.png`):** Bright daytime/indoor industrial photo of **four smiling construction workers** in white/yellow hard hats, blue shirts, and high-vis yellow vests (no third-party `"SITECH"` branding).
- **Broken References Check:** **0 broken references** to `workers.png` (all 4 HTML pages point to the existing file).
- **Unrelated Stale Reference:** `src/page/about.html:573` (`ISS-009` / `VIS-002`) still points to missing `/src/assets/hero_worker_1785578330780.png` (deferred pending genuine ISO 9001 certificate).
- **Size Observation:** `workers.png` is **1.89 MB** (2.3× larger than the deleted JPG). Recommend owner confirms the swap is intentional (`PD-014`) and approves compressing/converting it to JPEG/WebP during Phase 09 (`ISS-020`).

---

## 3. `ISS-017` — Malformed Unsplash Query Parameter (P2)

- **File & Line:** `src/page/project.html:289` (Gallery Item 4: *Hamburg Mega Air Freight Hub* — PEB Buildings)
- **Card `<img>` (line 284):** `https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80` (valid)
- **Lightbox `data-img` (line 289):** `https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=800` (**typo `q=800`**)
- **Proposed Correction:** Change `q=800` → `q=80` to match line 284. *(Optional future consolidation into local `src/assets/` under `ISS-018`/`ISS-020`.)*

---

## 4. `VIS-010` — Missing Favicon on `privacy.html` (P2, Live HTTP 404)

- **Existing Favicon Links (5 of 6 pages):** `index.html:8`, `about.html:8`, `service.html:8`, `project.html:7`, `contact.html:7` all use:
  `<link rel="icon" href="/src/assets/vimana_logo.jpg" type="image/x-icon">`
- **Missing:** `src/page/privacy.html` has **no** `<link rel="icon">` tag (triggers live `GET /favicon.ico 404`).
- **On-Disk Favicon Check:** No `.ico` or `*favicon*` file exists anywhere in the repository.
- **Proposed Correction:** Add `<link rel="icon" href="/src/assets/vimana_logo.jpg" type="image/jpeg">` to `src/page/privacy.html` `<head>` *(and optionally correct `type="image/x-icon"` → `type="image/jpeg"` on the other 5 pages as minor P3 cleanup)*.

---

## 5. Master Correction Table

| Issue ID | Affected File(s) | Current Problem | Proposed Correction | Risk | Approval Required |
|---|---|---|---|---|---|
| `ISS-003` | `about.html:20`, `service.html:27`, `project.html:27`, `contact.html:27`, `privacy.html:17` | Relative `href="index.html"` resolves to `/src/page/index.html` (404) | Update to `href="/index.html"` (or `../../index.html` per `PD-004`) | Low | Approve path style (`PD-004`) |
| `ISS-004` | `src/page/project.html:594` | `href="services.html"` returns 404 | Change to `href="/src/page/service.html"` (or `service.html`) | Low | Ready for approval |
| `ISS-005` | `src/page/contact.html:548` | Footer `"Project"` links to `/src/page/product.html` (404) | Change to `/src/page/project.html` and label `"Projects"` | Low | Ready for approval |
| `ISS-017` | `src/page/project.html:289` | Lightbox `data-img` has typo `q=800` | Change `q=800` → `q=80` | Very Low | Ready for approval |
| `VIS-010` | `src/page/privacy.html` (`<head>`) | Missing `<link rel="icon">` triggers `/favicon.ico` 404 | Add `<link rel="icon" href="/src/assets/vimana_logo.jpg" type="image/jpeg">` | Very Low | Ready for approval |
| Asset swap (`PD-014`) | `index.html:137`, `about.html:803`, `project.html:360`, `service.html:751`, `src/assets/workers.png` | Uncommitted deletion of `hero_worker_1785578330780.jpg` (846 KB) & untracked `workers.png` (1.89 MB) | Confirm intentional swap, keep or restore old JPG, and optimize `workers.png` in Phase 09 (`ISS-020`) | Medium (file weight) | **Owner confirmation (`PD-014`)** |

## 7. Prompt 09 Implementation & Live Verification Results (2026-12-29)

All 5 approved fixes passed live Chrome verification at `http://127.0.0.1:8124/` (`0` console errors across all 6 pages; temporary server stopped cleanly):
- **`ISS-003` — `Tested` (PASS):** Updated `.vm-logo` to `href="../../index.html"` in `about.html:20`, `service.html:27`, `project.html:27`, `contact.html:27`, `privacy.html:17`. All 5 resolve to `http://127.0.0.1:8124/index.html` (`HTTP 200`).
- **`ISS-004` — `Tested` (PASS):** `src/page/project.html:594` changed `services.html` → `service.html` (`HTTP 200`).
- **`ISS-005` — `Tested` (PASS):** `src/page/contact.html:548` changed `/src/page/product.html` → `/src/page/project.html` (`HTTP 200`).
- **`ISS-017` — `Tested` (PASS):** `src/page/project.html:289` changed `q=800` → `q=80`. Lightbox loads `600×397` (`0` console errors).
- **`VIS-010` — `Tested` (PASS):** Added `<link rel="icon" href="/src/assets/vimana_logo.jpg" type="image/jpeg">` to `src/page/privacy.html` `<head>` (`HTTP 200`, no `/favicon.ico` 404).
- **`PD-014` (`workers.png`) — Owner Approved & Preserved:** `src/assets/workers.png` untouched and verified loading (`naturalWidth: 1199`) on `index.html`, `about.html`, `project.html`, `service.html`. Optimisation deferred to a future task (`ISS-020`).
- **Desktop/Mobile Regression — PASS:** All 6 pages HTTP `200`, `0px` horizontal overflow at `1440×900` (`1425 <= 1440`) and `390×844` (`390 === 390`).
