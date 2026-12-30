# Phase 04a — Critical & High-Priority Defect Correction Plan

- **Document Purpose:** Exact root-cause analysis, minimal technical correction plan, risk assessment, and regression test checklist for the 4 approved defects (`VIS-001`, `VIS-002`, `VIS-007`, `VIS-008`).
- **Status:** `Tested` (`VIS-001`, `VIS-007`, and `VIS-008` **Implemented & Live-Browser Verified**; `VIS-002` explicitly **Deferred** pending genuine ISO 9001 certificate scan).
- **Last Updated:** 2026-12-28

> **Strict Preservation Guarantee:** No redesign, no new components, no global `overflow-x: hidden` hack, no folder restructuring, and no changes outside these 4 defects.

---

## 1. Executive Summary & Scope

This plan covers **only** the four critical/high-priority defects verified live during Prompt 04:
1. **`VIS-001`** (`ISS-001`, **P0**) — Broken Project Gallery Item 1 lightbox image (`src/page/project.html:256`).
2. **`VIS-002`** (`ISS-009`, **P1**) — Broken ISO 9001 certificate lightbox image (`src/page/about.html:573`).
3. **`VIS-007`** (**P1**) — Tablet & mobile horizontal layout expansion across all 6 pages (`src/css/header-footer.css` + scroll-reveal `translateX` containers).
4. **`VIS-008`** (**P1**) — Blog Post 1 image blocked by browser ORB (`index.html:815`).

---

## 2. Issue-Wise Technical Findings & Minimal Corrections

### `VIS-001` — Project Gallery Item 1 Lightbox Image (P0, `ISS-001`)
- **File & Line:** `src/page/project.html:256`
- **Element / JS:** `<button class="bldx-pro-gal-btn" data-img="...">` consumed by `src/js/project.js` (`openLightbox(src, alt)`).
- **Existing Implementation:**
  `data-img="C:/Users/digit/.gemini/antigravity/brain/79c3bd79-cf2b-4292-889b-9bd07e58d2e6/portfolio_rebar_1785578377716.jpg"`
- **Confirmed Root Cause:** Hardcoded local Windows filesystem path. Browsers block `file:///` loads from HTTP origins (`naturalWidth: 0`), and the path leaks developer directory metadata publicly.
- **Verified Local Asset:** `src/assets/portfolio_rebar_1785578377716.jpg` (`1,087,292` bytes, confirmed on disk).
- **Recommended Minimal Correction:** Replace the `data-img` value with `/src/assets/portfolio_rebar_1785578377716.jpg` (matches the site's current root-relative convention; will update cleanly to `assets/images/projects/...` if Phase 04 folder migration is later approved under `PD-004`).
- **Side Effects:** None.
- **Regression Test:** Click Item 1 "Inspect Project" on `project.html` in Chrome; confirm lightbox opens with `naturalWidth > 0`, zero console errors, and `Escape` closes cleanly.

---

### `VIS-002` — ISO 9001 Certificate Lightbox Image (P1, `ISS-009`)
- **File & Line:** `src/page/about.html:573`
- **Element / JS:** `<div class="bldx-abt-cert-card bldx-abt-animate-scale-in" data-img="/src/assets/hero_worker_1785578330780.png">` consumed by `src/js/about.js`.
- **Confirmed Root Cause:** Wrong file extension (`.png` instead of `.jpg`) causes 404 (`naturalWidth: 0`).
- **CRITICAL Visual Inspection Finding:** Visually inspecting `src/assets/workers.png` confirms it is a **night-time construction worker portrait** (wearing a `"SITECH"` hard hat), **NOT a genuine ISO 9001 certificate**.
- **Updated Recommendation (Integrity Rule):** Do **NOT** change `.png` → `.jpg` to display a worker photo as an ISO 9001 certificate. Never substitute a generated or unrelated image for a genuine certificate.
  - **Required Action:** Wait for the owner to supply Vimana's **authentic scanned ISO 9001:2015 certificate** (`PD-007`), or temporarily disable the lightbox trigger / note `"Certificate copy available on request"` if approved.
- **Side Effects:** None until genuine asset is provided.
- **Regression Test:** Once the genuine certificate image is supplied and wired, verify lightbox opens with `naturalWidth > 0` and zero 404 errors.

---

### `VIS-007` — Tablet & Mobile Horizontal Overflow (P1, All 6 Pages)
- **Live Browser Evidence (Prompt 04):**
  - `1440×900` & `1920×1080`: Clean (0 overflow) on all 6 pages.
  - `768×1024`: `784 / 784` (**+16px**) on 5 of 6 pages (`privacy.html` clean at `768 / 768`).
  - `390×844`: `439 / 439` (**+49px**) on **all 6 pages**.
  - `375×812`: `432–438px` (**+57px to +63px**) on **all 6 pages**.
- **Primary Root Cause (ALL 6 pages at `390px` & `375px`):**
  - `src/css/header-footer.css:555–560` (`.bldx-footer-cta-wrapper`) does **not** set `overflow: hidden;`.
  - Child `.bldx-cta-watermark` (`lines 563–575`) declares `font-size: clamp(8rem, 20vw, 22rem); white-space: nowrap;`. At `375px`/`390px`, `8rem` (`128px`) `"VIMANA"` renders at `~489px` wide and expands the entire document layout viewport on every page.
- **Secondary Root Cause (5 non-privacy pages at `768px` `+16px` & `index.html` `375px` `+63px`):**
  - Pre-reveal horizontal transforms on `.bldx-animate-fade-left` / `-right` (and `.bldx-abt-*`, `.bldx-srv-*`, `.bldx-pro-*`, `.bldx-contact-*` equivalents) momentarily extend past the right/left edges of their parent `<section>` containers when those sections do not clip horizontal overflow.
  - **Clarification on `privacy.html`:** Source inspection confirms `.vm-policy-hero` (`privacy.css:109`) and `.vm-policy-contact-card` (`privacy.css:624`) **already** declare `overflow: hidden;`. They are **not** unclipped; `.bldx-footer-cta-wrapper` is the primary cause on `privacy.html` mobile.
- **Recommended Minimal Correction (No Global `overflow-x: hidden`):**
  1. Add `overflow: hidden;` to `.bldx-footer-cta-wrapper` in `src/css/header-footer.css` (clips decorative watermark only; does not affect header, dropdowns, modals, or footer content).
  2. Add `overflow-x: clip;` on the specific animated sections whose `.bldx-*-animate-fade-left` / `-right` children push width at `768px`/`375px` (note: `overflow-x: clip` preserves `position: sticky` and does not create a scroll container). Verify live before keeping any extra rule.
- **Side Effects:** Zero visual change on desktop (`1440px`/`1920px`); decorative `"VIMANA"` watermark stays cleanly clipped inside the dark footer CTA band on narrow screens.
- **Regression Test:** Re-measure `scrollWidth / innerWidth` on all 6 pages at `1920`, `1440`, `768`, `390`, and `375` — target `scrollWidth <= innerWidth` across every cell.

---

### `VIS-008` — Blog Post 1 Image Blocked by Browser ORB (P1)
- **File & Line:** `index.html:815`
- **Blog Context:** Title: `"Designing A Construction Is Both An Art And Science."` | Author: `Alex Michel` | Category: `Construction`
- **Existing Implementation:**
  `<img src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=600&q=80" alt="Designing A Construction Is Both An Art And Science" class="bldx-blog-img" loading="lazy">`
- **Confirmed Root Cause:** Unsplash returns a response blocked by Chrome's **Opaque Response Blocking (ORB)** (`net::ERR_BLOCKED_BY_ORB`, `CORB count: 1`), resulting in `naturalWidth: 0`.
- **Selected Replacement Asset (Downloaded Locally — Pending Final Approval):**
  - **Local Path:** `src/assets/blog-construction-design.jpg` (`70,634` bytes / **70.6 KB**, lowercase kebab-case, Linux/Hostinger-safe)
  - **Subject:** Precision metal drafting compass poised over architectural blueprints / floor plans (landscape orientation matching existing blog card framing)
  - **Source:** Pexels (Photo ID `6615086`) — *"Close Up Photo of a Diagram with Drawing Compass"*
  - **Photographer:** Tima Miroshnichenko
  - **Original Photo Page URL:** `https://www.pexels.com/photo/close-up-photo-of-a-diagram-with-drawing-compass-6615086/`
  - **Download URL:** `https://images.pexels.com/photos/6615086/pexels-photo-6615086.jpeg?auto=compress&cs=tinysrgb&w=1200`
  - **Licence:** **Pexels License** — free for commercial and personal use, attribution not required (no selling unaltered copies, no implied endorsement, no trademark use, no redistribution on competing stock platforms)
  - **Optimisation Recommendation:** Already JPEG compressed at `1200px` wide (`70.6 KB`). Optional WebP copy can be evaluated during Phase 09 performance optimisation.
  - **No Hotlinking / No Deletion:** Stored locally in `src/assets/`; no existing asset deleted; `index.html` **not modified yet**.
- **Recommended Minimal Correction (Upon Approval):** Update `index.html:815` `src` to `/src/assets/blog-construction-design.jpg` (preserving `alt`, `class="bldx-blog-img"`, `loading="lazy"`, and card dimensions).
- **Side Effects:** Keeps exact card dimensions (`437px` height) and eliminates external ORB failure.
- **Regression Test:** Scroll to Blog section on `index.html`; confirm all 3 blog images load with `naturalWidth > 0`, zero ORB/CORB console warnings, and equal card heights.

---

## 3. Exact Files Requiring Modification (Upon Approval)

| File | Issue(s) | Change Summary |
|---|---|---|
| `src/page/project.html` (line 256) | `VIS-001` | Replace local Windows path with `/src/assets/portfolio_rebar_1785578377716.jpg` |
| `src/page/about.html` (line 573) | `VIS-002` | **Blocked on real certificate** — do NOT substitute `hero_worker_*.jpg` (`PD-007`) |
| `src/css/header-footer.css` (line 555) | `VIS-007` | Add `overflow: hidden;` to `.bldx-footer-cta-wrapper` |
| `src/css/main.css` (and page CSS if still >viewport @768px) | `VIS-007` | Scoped `overflow-x: clip;` only on sections verified to overflow after fix #1 |
| `index.html` (line 815) | `VIS-008` | Update `src` to `/src/assets/blog-construction-design.jpg` (downloaded, pending approval) |

## 4. Proposed Implementation Sequence (One Authorised Batch)
1. Fix `VIS-001` (`project.html:256`) and `VIS-002` (`about.html:573`).
2. Fix `VIS-008` (`index.html:815`) after confirming which local asset to use.
3. Fix `VIS-007` primary cause (`header-footer.css:555`), then re-measure live in Chrome at `768`/`390`/`375` before adding any secondary `overflow-x: clip;` rule.
4. Run full live browser regression check across all 6 pages × 5 viewports and record results in `BUGS_AND_ISSUES.md` & `CHANGELOG.md`.

## 6. Prompt 06 Implementation & Live Verification Results (2026-12-28)

- **`VIS-001` (`src/page/project.html:256`) — `Tested` (PASS):** Replaced hardcoded Windows path with `/src/assets/portfolio_rebar_1785578377716.jpg`. Lightbox opens cleanly (`naturalWidth: 1200`, `naturalHeight: 896`, `0` console errors, `Escape` closes, category filter `8 → 1`).
- **`VIS-008` (`index.html:815`) — `Tested` (PASS):** Replaced ORB-blocked Unsplash URL with local `/src/assets/blog-construction-design.jpg` (Pexels `6615086`, Tima Miroshnichenko, Pexels License, 70.6 KB). Loads at `1200×800`, equal blog card heights (`437 / 437 / 437`), `0` ORB/CORB warnings.
- **`VIS-007` (All 6 pages) — `Tested` (30/30 PASS):**
  - Primary fix: `overflow: hidden;` added to `.bldx-footer-cta-wrapper` (`src/css/header-footer.css:555`). Immediately resolved `privacy.html` (`439→390`, `432→375`) and reduced 4 inner pages from `439→406` / `432→391`.
  - Secondary surgical fix: `overflow-x: clip;` added **only** to verified overflowing sections:
    - `src/css/main.css`: `.bldx-hero`, `.bldx-about-section`, `.bldx-services-section`, `.bldx-portfolio-section`, `.bldx-why-us-section`, `.bldx-testimonials-section`
    - `src/css/about.css`: `.bldx-abt-intro-section`, `.bldx-abt-timeline-section`
    - `src/css/service.css`: `.bldx-srv-why`
    - `src/css/project.css`: `.bldx-pro-case-study`
    - `src/css/contact.css`: `.bldx-contact-form-section`
  - Final hard-reload Chrome matrix: **`1425/1440`, `1905/1920`, `768/768`, `390/390`, `375/375` across all 6 pages (0px overflow).**
- **`VIS-002` (`src/page/about.html:573`) — Explicitly Deferred (`PD-007`):** Not modified. Existing `workers.png` is a worker portrait, not a genuine ISO 9001 certificate.
