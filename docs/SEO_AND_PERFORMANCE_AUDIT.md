# SEO and Performance Audit — Vimana Construction Website

- **Document Purpose:** Documents on-page SEO coverage, technical SEO gaps, asset weights, and performance opportunities.
- **Current Project Status:** Phase 01 — Static audit complete (Lighthouse / runtime Web Vitals not yet measured).
- **Last Updated:** 2026-12-28

---

## 1. SEO Audit Matrix (Verified from HTML Source)

| Page | `<title>` | Meta Description | `<html lang>` | Single `<h1>` | Favicon | Canonical | Open Graph | JSON-LD |
|---|---|---|---|---|---|---|---|---|
| `index.html` | Yes | Yes | `en` | Yes (1) | Yes | **Missing** | **Missing** | **Missing** |
| `src/page/about.html` | Yes | Yes | `en` | Yes (1) | Yes | **Missing** | **Missing** | **Missing** |
| `src/page/service.html` | Yes | Yes | `en` | Yes (1) | Yes | **Missing** | **Missing** | **Missing** |
| `src/page/project.html` | Yes | Yes | `en` | Yes (1) | Yes | **Missing** | **Missing** | **Missing** |
| `src/page/contact.html` | Yes | Yes | `en` | Yes (1) | Yes | **Missing** | **Missing** | **Missing** |
| `src/page/privacy.html` | Yes | Yes | `en` | Yes (1) | **Missing** | **Missing** | **Missing** | **Missing** |

### Site-Wide SEO Gaps
- **`robots.txt`:** Missing from repository root.
- **`sitemap.xml`:** Missing from repository root (and footer "Sitemap" link is `href="#"` on all 6 pages).
- **Structured Data (Schema.org):** No `LocalBusiness` / `Organization` / `BreadcrumbList` JSON-LD anywhere.
- **Content / Keyword Consistency:** Mixed waterproofing vs. heavy steel/global industrial copy and `Lorem ipsum` on `index.html` severely harm search relevance (`ISS-016`).
- **Internal Linking:** 13 broken internal nav links (`ISS-002`) and broken subpage logo links (`ISS-003`) waste crawl budget and hurt user trust.
- **Image Alt Attributes:** All `<img>` tags have non-empty `alt` text (`noAlt: 0`, `emptyAlt: 0`), though some alt attributes repeat identically (e.g., all 3 blog posts on `index.html`).

## 2. Performance Findings (Static Source Inspection)

### Local Image Weight (`src/assets/` — 6.32 MB total)
| File | Size (KB) | Opportunity |
|---|---:|---|
| `about_site_1785578360375.jpg` | 1,063.7 | Compress / convert to WebP (`ISS-020`) |
| `portfolio_rebar_1785578377716.jpg` | 1,061.8 | Compress / convert to WebP (`ISS-020`) |
| `portfolio_concrete_1785578395065.jpg` | 1,058.1 | Compress / convert to WebP (`ISS-020`) |
| `why_us_workers_1785578428035.jpg` | 1,007.1 | Compress / convert to WebP (`ISS-020`) |
| `portfolio_bridge_1785578411745.jpg` | 989.4 | Compress / convert to WebP (`ISS-020`) |
| `workers.png` | 846.5 | Hero LCP candidate — optimize & keep `loading="eager"` |
| `vimana_logo.jpg` | 441.9 | Very large for logo/favicon — resize & optimize |

### Lazy Loading Coverage
- `index.html`: 10 of 19 images use `loading="lazy"` (hero uses `eager`).
- `about.html`: 0 of 13 images use `loading="lazy"`.
- `service.html`: 0 of 18 images use `loading="lazy"`.
- `project.html`: 8 of 16 images use `loading="lazy"`.
- `contact.html`: 2 of 4 images use `loading="lazy"`.
- `privacy.html`: 0 of 2 images use `loading="lazy"`.

### Render-Blocking & Duplicate Requests
- `src/css/header-footer.css:1` uses `@import url('https://fonts.googleapis.com/...')`, duplicating `<link>` tags already in `index.html`, `service.html`, `project.html`, and `contact.html` (`ISS-022`).
- `lucide@latest` is loaded synchronously from jsDelivr CDN at the bottom of every page without `defer` or pinned version, and `lucide.createIcons()` runs **twice** per page (`ISS-021`, `ISS-025`).
- Scroll event handlers in `main.js`, `about.js`, `service.js`, and `project.js` do not pass `{ passive: true }`.
- External hotlinked images (`unsplash`, `pixabay`, `istockphoto`) add third-party DNS/TLS overhead and risk cache misses or broken URLs (`ISS-018`).

### Core Web Vitals Opportunities (Not Yet Runtime Measured)
- **LCP:** Compress `workers.png` (846.5 KB) and consider `fetchpriority="high"`.
- **CLS:** Add explicit `width`/`height` or `aspect-ratio` attributes on images where missing.
- **INP / Main Thread:** Remove duplicate `lucide.createIcons()` call and add `{ passive: true }` to scroll listeners.

## 3. Verified vs. Pending

- **Verified:** Meta tags, missing SEO files, image file sizes, `loading="lazy"` counts, and duplicate font/icon calls.
- **Pending:** Actual Lighthouse scores, Core Web Vitals (LCP, CLS, INP), network waterfall, and live domain URL (`PD-008`).

## 4. Decisions and Constraints

- Image compression or WebP conversion must preserve visual fidelity and be approved before modifying `src/assets/`.
