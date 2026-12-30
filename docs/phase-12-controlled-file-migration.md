# Phase 12 — Controlled File Migration (Stage 3)

- **Document Purpose:** Records the exact pre-migration state, image classification reasoning, 28/28 SHA-256 verified file moves, and preserved directories for Stage 3.
- **Status:** `Implemented` / `Tested` (File integrity verified; **Stage 4 path updates NOT started**).
- **Last Updated:** 2026-12-29

> **Note:** Paths inside HTML/CSS files were **deliberately NOT updated** in Stage 3. Temporary broken references are expected until Stage 4.

---

## 1. Pre-Migration State
- `index.html` baseline: `54,431` bytes, SHA-256 `4AF289035644C4C40C53044B42A2F528BA1844812CC4A1AA23E446CEACAF986C`.
- Destination conflict check: **0 conflicts** across root HTML targets and all `assets/` subdirectories.
- Pre-existing git changes preserved untouched (`temp.*` deletions, Prompts 06/09 edits, `.gitignore`, `docs/`, `workers.png`, `blog-construction-design.jpg`).

## 2. Image Classification Reasoning (Visual + Usage Verified)
- `vimana_logo.jpg` → `assets/images/logo/` (brand logo & favicon on all 6 pages).
- `blog-construction-design.jpg` → `assets/images/blog/` (compass on blueprints, Pexels `6615086`, Blog Post 1).
- `workers.png` → `assets/images/banners/` (4 smiling workers in industrial facility; main Hero banner + CTA banners on `about`, `service`, `project`).
- `about_site_1785578360375.jpg` → `assets/images/banners/` (wide daytime high-rise construction site; `.pitabt-hero-bg` banner background on 4 subpages + About/Service/Home intro).
- `why_us_workers_1785578428035.jpg` → `assets/images/projects/` (two ironworkers bolting steel beams; used in Why Us, facility gallery, contact project media).
- `portfolio_bridge_1785578411745.jpg`, `portfolio_concrete_1785578395065.jpg`, `portfolio_rebar_1785578377716.jpg` → `assets/images/projects/` (portfolio/project showcases & lightbox).

## 3. Complete Migration Table (28 / 28 PASS — Size & SHA-256 Identical)

| Group | Source Path | Destination Path | Bytes | SHA-256 (prefix) | Status |
|---|---|---|---:|---|---|
| HTML | `src/page/about.html` | `about.html` | 44,535 | `D40964655B07` | PASS |
| HTML | `src/page/contact.html` | `contact.html` | 33,861 | `91471F9D45D6` | PASS |
| HTML | `src/page/privacy.html` | `privacy.html` | 67,930 | `08F719CEA452` | PASS |
| HTML | `src/page/project.html` | `project.html` | 38,562 | `D060C8EE11C9` | PASS |
| HTML | `src/page/service.html` | `service.html` | 45,202 | `B73ED298B295` | PASS |
| CSS | `src/css/about.css` | `assets/css/about.css` | 33,087 | `33781160395F` | PASS |
| CSS | `src/css/contact.css` | `assets/css/contact.css` | 26,077 | `6B694DDD27EF` | PASS |
| CSS | `src/css/floating.css` | `assets/css/floating.css` | 1,525 | `9CD1A08BA123` | PASS |
| CSS | `src/css/header-footer.css` | `assets/css/header-footer.css` | 15,322 | `9F6AB330BC86` | PASS |
| CSS | `src/css/main.css` | `assets/css/main.css` | 28,145 | `CD055F4A02B6` | PASS |
| CSS | `src/css/privacy.css` | `assets/css/privacy.css` | 23,452 | `402A4D0DE926` | PASS |
| CSS | `src/css/project.css` | `assets/css/project.css` | 26,734 | `12F7DC667D61` | PASS |
| CSS | `src/css/service.css` | `assets/css/service.css` | 29,780 | `4DF3455A7419` | PASS |
| JS | `src/js/about.js` | `assets/js/about.js` | 6,915 | `885C68792CD8` | PASS |
| JS | `src/js/contact.js` | `assets/js/contact.js` | 7,199 | `F011F76DF75D` | PASS |
| JS | `src/js/main.js` | `assets/js/main.js` | 8,212 | `358763EDF210` | PASS |
| JS | `src/js/nav-footer.js` | `assets/js/nav-footer.js` | 4,118 | `224BABDB0446` | PASS |
| JS | `src/js/privacy.js` | `assets/js/privacy.js` | 3,031 | `9DD389189423` | PASS |
| JS | `src/js/project.js` | `assets/js/project.js` | 7,937 | `CBBC23294D6A` | PASS |
| JS | `src/js/service.js` | `assets/js/service.js` | 7,083 | `7BFD4A6D79F9` | PASS |
| Image | `src/assets/vimana_logo.jpg` | `assets/images/logo/vimana_logo.jpg` | 452,465 | `DA0D1CC7CB37` | PASS |
| Image | `src/assets/workers.png` | `assets/images/banners/workers.png` | 1,980,623 | `435F0332DE91` | PASS |
| Image | `src/assets/about_site_1785578360375.jpg` | `assets/images/banners/about_site_1785578360375.jpg` | 1,089,238 | `CD2CED639188` | PASS |
| Image | `src/assets/blog-construction-design.jpg` | `assets/images/blog/blog-construction-design.jpg` | 70,634 | `50B4B823D11C` | PASS |
| Image | `src/assets/portfolio_bridge_1785578411745.jpg` | `assets/images/projects/portfolio_bridge_1785578411745.jpg` | 1,013,140 | `59F7A3E7CCE9` | PASS |
| Image | `src/assets/portfolio_concrete_1785578395065.jpg` | `assets/images/projects/portfolio_concrete_1785578395065.jpg` | 1,083,482 | `0DC8FE5A4038` | PASS |
| Image | `src/assets/portfolio_rebar_1785578377716.jpg` | `assets/images/projects/portfolio_rebar_1785578377716.jpg` | 1,087,292 | `FF7495399A87` | PASS |
| Image | `src/assets/why_us_workers_1785578428035.jpg` | `assets/images/projects/why_us_workers_1785578428035.jpg` | 1,031,275 | `4EDDD3D5BC4E` | PASS |

## 4. Verification & Preserved Items
- **Moved:** `5` HTML + `8` CSS + `7` JS + `8` images = **`28 / 28` files**.
- **Not moved / untouched:** `index.html` (SHA-256 unchanged: `4AF289035644C4C40C53044B42A2F528BA1844812CC4A1AA23E446CEACAF986C`), `README.md`, `.gitignore`, `docs/`.
- **Empty `src/` directories retained:** `src/assets/`, `src/css/`, `src/js/`, `src/page/` (`0` files remaining).
- **Paths modified:** **None** (all 359 root-relative + 8 relative references await Stage 4).
- **Not created:** `backend/`, `dist/`, `component-loader.js`, shared HTML components.
