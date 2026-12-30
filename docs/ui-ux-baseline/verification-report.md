# Visual Baseline Verification Report — Prompt 04 (Browser Verified)

- **Document Purpose:** Complete live browser-verified results for all 6 pages across all 5 required viewport sizes, plus consolidated visual issue register (`VIS-001`–`VIS-011`).
- **Current Status:** `Tested` (Live Chrome inspection completed at `http://127.0.0.1:8124/` via temporary Node.js static server, stopped cleanly afterward).
- **Last Updated:** 2026-12-28

> **Screenshot Persistence Limitation:** Chrome DevTools MCP `take_screenshot` rejected writing PNGs directly to `docs/ui-ux-baseline/...` (`not within any of the configured workspace roots`). Genuine visual evidence captured during the run:
> - `index.html` desktop `1440×900` hero: `C:\Users\digit\.gemini\antigravity\brain\3e502f5a-7616-443b-8245-b019db30e05f\.system_generated\steps\60\media_0.png`
> - Full session recording: `C:\Users\digit\.gemini\antigravity\brain\3e502f5a-7616-443b-8245-b019db30e05f\recording.mp4`

---

## 1. Page × Viewport Overflow Matrix (`scrollWidth / innerWidth`, Live Verified)

| Page | `1440×900` | `1920×1080` | `768×1024` | `390×844` | `375×812` |
|---|---|---|---|---|---|
| `index.html` | `1425 / 1440` (Clean) | `1905 / 1920` (Clean) | **`784 / 784` (+16px)** | **`439 / 439` (+49px)** | **`438 / 438` (+63px)** |
| `about.html` | `1425 / 1440` (Clean) | `1905 / 1920` (Clean) | **`784 / 784` (+16px)** | **`439 / 439` (+49px)** | **`432 / 432` (+57px)** |
| `service.html` | `1425 / 1440` (Clean) | `1905 / 1920` (Clean) | **`784 / 784` (+16px)** | **`439 / 439` (+49px)** | **`432 / 432` (+57px)** |
| `project.html` | `1440 / 1440` (Clean) | `1920 / 1920` (Clean) | **`784 / 784` (+16px)** | **`439 / 439` (+49px)** | **`432 / 432` (+57px)** |
| `contact.html` | `1425 / 1440` (Clean) | `1905 / 1920` (Clean) | **`784 / 784` (+16px)** | **`439 / 439` (+49px)** | **`432 / 432` (+57px)** |
| `privacy.html` | `1425 / 1440` (Clean) | `1905 / 1920` (Clean) | `768 / 768` (Clean) | **`439 / 439` (+49px)** | **`432 / 432` (+57px)** |

**Shared Root Cause (`VIS-007`):** Unclipped decorative/animated elements extend past the mobile viewport edge — primarily `.bldx-cta-watermark` (`w=489px`) in the shared footer CTA, plus `.bldx-animate-fade-left` on `index.html`, and unclipped hero/contact orbs on `privacy.html` (`.vm-policy-hero-grid` `w=475px`, `.vm-policy-contact-orb` `w=600px`, `.vm-policy-hero-orb--green`, `.vm-policy-hero-icon-wrap`).

## 2. Live Typography & Console Summary

| Page | Rendered `h1` Font / Size (1440 → 390) | Console / Network Errors |
|---|---|---|
| `index.html` | `Plus Jakarta Sans` (`88px` → `49.92px` @768 → `44px`) — *`Syne` loaded but unused on `h1`* | `ERR_BLOCKED_BY_ORB` / CORB on Unsplash blog img `photo-1541888946425-d0fbb186a5b3` |
| `about.html` | `Plus Jakarta Sans` (`72px` → `42px`) | Clean on load; **404** on ISO 9001 cert lightbox click (`.png`) |
| `service.html` | `Plus Jakarta Sans` (`72px` → `36px`) | Clean (2 hotlinked `media.istockphoto.com` images loaded) |
| `project.html` | `Plus Jakarta Sans` (`72px` → `42px`) | Clean on load; **blocked local `file:///C:/Users/digit/...`** on Item 1 lightbox click |
| `contact.html` | `Plus Jakarta Sans` (`72px` → `42px`) | No errors; console issue: 3 form inputs missing `autocomplete` |
| `privacy.html` | `Plus Jakarta Sans` (`56px` → `32px`) | **404** `GET /favicon.ico` (missing `<link rel="icon">`) |

## 3. Live Interactive Verification Results

| Page | Interaction Tested | Result |
|---|---|---|
| `index.html` | Scroll to bottom (`scrollY: 7676`) | **PARTIAL FAIL (`VIS-003`):** `#toTop` FAB stays `opacity: 0`; `#bldx-back-to-top` shows (`opacity: 1`) |
| `index.html` | FAQ accordion toggle | **PASS** (toggles `.bldx-faq-open`) |
| `index.html` | Testimonial slider dot click | **PASS** (moves `.bldx-dot-active`) |
| `index.html` | Mobile menu & accordion (`390×844`) | **PASS** (opens `.vm-open` and toggles `.vm-open-sub`) |
| `about.html` | ISO 9001 cert card lightbox | **FAIL (`VIS-002`):** Opens with 404 broken `.png` (`naturalWidth: 0`) |
| `service.html` | "REQUEST A QUOTE" button click | **FAIL (`ISS-008`):** Silent no-op (`modals: []`) |
| `project.html` | Category filter ("Bulk Material Handling") | **PASS** (filters `8 → 1`, sets `.bldx-pro-filter-active`) |
| `project.html` | Gallery Item 1 "Inspect Project" lightbox | **FAIL (`VIS-001`):** Opens with blocked `file:///C:/Users/digit/...` (`naturalWidth: 0`) |
| `contact.html` | Empty form submit validation | **PASS** (displays errors for all 7 required fields) |
| `privacy.html` | Data table horizontal scroll (`390×844`) | **PASS** (`.vm-policy-table-wrap`: `283px` visible / `800px` scrollable) |

## 4. Correction to Prior Static Observation
- **`.fab i` Icon Sizing (`index.html`):** Prior static CSS review flagged `.fab i { width: 50px; height: 50px }`. Live rendering shows **Lucide replaces `<i>` with `24×24px` `<svg>` icons** inside `50×50px` circles — **clean sizing, no visual distortion**.

## 5. Consolidated Visual Issues Register (`VIS-001`–`VIS-011`)

| ID | Priority | Verification | Page(s) | Summary & Evidence | Related `ISS` | Approval |
|---|---|---|---|---|---|---|
| `VIS-001` | **P0** | **Browser Verified** | `project.html` | Item 1 lightbox fails (`file:///C:/Users/digit/...`, `naturalWidth: 0`) | `ISS-001` | Approve fix |
| `VIS-002` | **P1** | **Browser Verified** | `about.html` | ISO 9001 cert lightbox 404 (`.png` missing; file is `.jpg`) | `ISS-009` | Confirm asset |
| `VIS-003` | **P2** | **Browser Verified** | `index.html` | Duplicate back-to-top bug: `#toTop` stays `opacity: 0` while `#bldx-back-to-top` appears; undefined vars in `floating.css` | `ISS-010`, `ISS-011` | Approve fix |
| `VIS-004` | **P2** | Source Verified | `service.html` | Undefined `var(--bldx-primary-white)` at `service.css:951` | `ISS-010` | Visual check |
| `VIS-005` | **P2** | **Browser Verified** | `index.html`, `about.html` | `Syne` loaded on `index.html` but unused on `h1` (`Plus Jakarta Sans`); `about.css` sets `Syne` without loading it | `ISS-022` | Design decision |
| `VIS-006` | **P3** | Source Verified | `index.html`, `about.html` | Legacy `#FF5E14` inline SVG strokes & neon green `about.css` tokens vs `#2F5AA8` / `#18A85B` | `ISS-016` | Design decision |
| `VIS-007` | **P1** | **Browser Verified** | **All 6 pages** | Mobile/tablet horizontal layout expansion (`784px` @768, `439px` @390, `432–438px` @375) from unclipped `.bldx-cta-watermark`, `.bldx-animate-fade-left`, and `privacy.html` orbs | New | Approve overflow fix |
| `VIS-008` | **P1** | **Browser Verified** | `index.html` | Blog Post 1 image fails with `net::ERR_BLOCKED_BY_ORB` (`photo-1541888946425-d0fbb186a5b3`, `naturalWidth: 0`) | New | Replace image |
| `VIS-009` | **P2** | **Browser Verified** | `index.html` | ~`106px` blank space below footer (`8470px` vs `scrollHeight: 8576px`); `"Join our 50503 +"` raised `+` | `ISS-016` | Visual check |
| `VIS-010` | **P2** | **Browser Verified** | `privacy.html` | Missing `<link rel="icon">` causes live `GET /favicon.ico 404` | `ISS-022` | Approve fix |
| `VIS-011` | **P2** | **Browser Verified** | All 6 pages | `vimana_logo.jpg` shows solid white rectangular box against light-gray `136px` header bar | New | Design decision (transparent PNG/logo bg) |

## 6. Minor Additional Browser Observations
- `contact.html`: 3 form inputs missing `autocomplete` attributes (browser DevTools notice).
- `privacy.html`: `<h1>` contains non-breaking space (`"Privacy\u00a0 Policy"`); page height is `11,450px` at `1440px`.
- `index.html`: Portfolio cards aligned (`460px` each); blog cards aligned (`437px` each).
- `project.html`: Gallery Item 4 has query typo `q=800` (`ISS-017`).

## 7. Recommended Next Individual Task
Approve fixing the confirmed **P0/P1** defects (`VIS-001` / `ISS-001`, `VIS-002` / `ISS-009`, `VIS-007` mobile overflow, `VIS-008` broken blog image) **or** confirm `PD-004` & `PD-011` to begin the incremental Phase 04 folder restructuring first.
