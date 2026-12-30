# UI/UX Design System — Vimana Construction Website

- **Document Purpose:** Authoritative record of the existing website's actual visual identity, colour tokens, typography, layout/spacing system, borders, shadows, and gradients as implemented in the CSS source code.
- **Current Project Status:** UI/UX Audit & Design System Documentation Complete (**source-code verified; live browser rendering not performed**).
- **Last Updated:** 2026-12-28

> **Reference Rule:** This document records what currently exists. Do **not** invent new colours, fonts, or design tokens without owner approval.

---

## 1. Brand Identity

- **Logo Asset:** `/src/assets/vimana_logo.jpg` (441.9 KB JPEG). Used as favicon (except `privacy.html`), header logo (`height: 100px; width: auto`), and footer logo.
- **Visual Direction:** Corporate blue (`#2F5AA8`) + green (`#18A85B`) gradient brand identity paired with crisp white cards, soft light-grey alternating sections (`#F8F9FA` / `#F4F7FB`), and deep charcoal/slate dark sections (`#111317` / `#1A2238`).
- **Observed Identity Split (Content vs. Visuals):** Header/footer/privacy policy present *Vimana Construction Chemicals* (waterproofing, blue/green palette). Body CSS/JS carries renamed `BULIDX` tokens (`--bldx-shadow-orange` actually holds blue `#113ac059`; some inline SVGs on `index.html` still use orange `#FF5E14`).

## 2. Actual Colour Palette (Verified from `:root` Tokens)

### A. Brand & Accent Colours
| Role | Token(s) | Value | Source |
|---|---|---|---|
| Primary Blue | `--vm-primary`, `--bldx-primary`, `--bldx-abt-primary` | `#2F5AA8` | `header-footer.css`, `main.css`, `about.css`, `service.css`, `project.css`, `contact.css`, `privacy.css` |
| Primary Blue Light / Glow | `--vm-primary-glow`, `--bldx-primary-light` | `#4C7BD1` | `header-footer.css`, `main.css`, `service.css`, `project.css`, `contact.css`, `privacy.css` |
| Accent Green | `--vm-accent`, `--bldx-primary-hover`, `--bldx-abt-primary-hover` | `#18A85B` | All token stylesheets |
| Accent Green Glow | `--vm-accent-glow` | `#2CC873` | `header-footer.css`, `privacy.css` |
| Legacy Neon Green *(inconsistency)* | `--bldx-abt-primary-light` | `rgba(28, 255, 20, 0.12)` | `about.css` |
| Legacy Inline SVG Orange *(inconsistency)* | Inline SVG stroke | `#FF5E14` | `index.html` (logo marquee SVG items, commented FAQ decor) |
| Legacy Mobile Button Navy | Hardcoded background | `#1c2e4e` | `header-footer.css:154` |

### B. Neutral, Dark & Surface Colours
| Role | Token(s) | Value | Source |
|---|---|---|---|
| Pure White Surface | `--vm-bg`, `--bldx-bg-card`, `--bldx-text-white` | `#FFFFFF` | All token stylesheets |
| Soft Blue-Grey Surface | `--vm-soft` | `#F4F7FB` | `header-footer.css`, `privacy.css` |
| Light Section Surface | `--bldx-bg-light` | `#F8F9FA` | `main.css`, `about.css`, `service.css`, `project.css`, `contact.css` |
| Dark Surface 100 | `--bldx-dark-100`, `--bldx-abt-dark-100` | `#1C1F26` | `main.css`, `about.css`, `service.css`, `project.css`, `contact.css` |
| Dark Surface 200 | `--bldx-dark-200`, `--bldx-abt-dark-200` | `#16191E` | Same |
| Dark Surface 300 / Heading | `--bldx-dark-300`, `--bldx-text-heading` | `#111317` | Same |
| Dark Surface 400 | `--bldx-dark-400` | `#0B0C0F` | `main.css`, `service.css`, `project.css`, `contact.css` |
| Charcoal (`vm-*`) | `--vm-charcoal` | `#1A2238` | `header-footer.css`, `privacy.css` |
| Charcoal Soft (`vm-*`) | `--vm-charcoal-soft`, `--bldx-primary-glow` | `#3C4666` | `header-footer.css`, `privacy.css`, `main.css`, `service.css`, `project.css`, `contact.css` |
| Body Text (`bldx-*`) | `--bldx-text-body`, `--bldx-abt-text-body` | `#555E6D` | `main.css`, `about.css`, `service.css`, `project.css`, `contact.css` |
| Muted Text (`vm-*`) | `--vm-muted` | `#6B7391` | `header-footer.css`, `privacy.css` |
| Light Text (`bldx-*`) | `--bldx-text-light`, `--bldx-abt-text-light` | `#8E9BAE` | `main.css`, `about.css`, `service.css`, `project.css`, `contact.css` |
| Light Border (`bldx-*`) | `--bldx-border-light`, `--bldx-abt-border-light` | `#E2E8F0` | `main.css`, `about.css`, `service.css`, `project.css`, `contact.css` |
| Border (`vm-*`) | `--vm-border` | `#E5E9F2` | `header-footer.css`, `privacy.css` |
| Dark Border | `--bldx-border-dark`, `--bldx-abt-border-dark` | `rgba(255, 255, 255, 0.1)` | `main.css`, `about.css`, `service.css`, `project.css`, `contact.css` |

### C. Gradients
| Token | Value |
|---|---|
| `--vm-gradient-brand` / `--gradient-brand` | `linear-gradient(135deg, #2F5AA8 0%, #3F6BC0 45%, #18A85B 100%)` |
| `--vm-gradient-cta` | `linear-gradient(135deg, #1E3A78 0%, #2F5AA8 50%, #18A85B 100%)` |
| `--bldx-gradient` / `--vm-gradient` (Hero Overlay) | `radial-gradient(circle at 20% 20%, rgba(37,90,168,.45), transparent 45%), radial-gradient(circle at 80% 70%, rgba(17,148,83,.35), transparent 45%), linear-gradient(180deg, rgba(5,16,34,.58), rgba(5,16,34,.82))` |

## 3. Typography System

- **Global Body Font (`header-footer.css`, `privacy.css`):** `"Plus Jakarta Sans", "Manrope", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Page Body Font (`main.css`, `service.css`, `project.css`, `contact.css`):** `"Plus Jakarta Sans", "Manrope", sans-serif` (with system fallback in `main.css`).
- **Display Font (`about.css`):** Defines `--bldx-abt-font-display: 'Syne', var(--bldx-abt-font-main);` — **note:** `about.html` does **not** load `Syne` via Google Fonts `<link>`.
- **Loaded Google Fonts:**
  - `index.html`: `Plus Jakarta Sans` (300–800, italic 400/600) + `Syne` (600, 700, 800).
  - `service.html`, `project.html`, `contact.html`: `Manrope` (600, 700, 800) + `Plus Jakarta Sans` (300–800, italic 400/600).
  - `about.html`, `privacy.html`: Rely on CSS `@import` in `header-footer.css` / `privacy.css` (`Manrope` 400–800 + `Plus Jakarta Sans` 400–800).
- **Duplicate Font `@import`:** Present on line 1 of `header-footer.css`, `main.css`, and `privacy.css`.

## 4. Layout & Container System

| Scope | Max Width Token / Value | Notes |
|---|---|---|
| Header & Footer (`.vm-container`) | `1200px` | `padding: 0 20px` |
| Home & Subpages (`--bldx-container-max` / `--bldx-abt-container-max`) | `1320px` | Standard desktop container |
| 4K Ultrawide (`--bldx-container-4k` / `--bldx-abt-container-4k`) | `1800px` | Applied at `@media (min-width: 2048px)` |
| Privacy Policy (`privacy.css`) | `1200px` / `1400px` / `1800px` | Scales via `min-width: 1600px` and `2560px` |
| Subpage Hero Text Container | `700px` / `760px` / `800px` / `860px` | Constrained measure inside `.pitabt-hero-section` |

- **Z-Index Layers (Verified):**
  - Base content / overlays: `-1`, `0`, `1`, `2`
  - Floating Action Stack (`.fab-stack`): `40`
  - Fixed Header (`#vmHeader`): `999`
  - Desktop Dropdown Menu (`.vm-dropdown-menu`): `1000`
  - Back-to-Top / Lightbox Modals: `999` / `9999`

## 5. Border Radius Tokens

| Scale | `bldx-*` / `bldx-abt-*` | `vm-*` |
|---|---|---|
| Small | `--bldx-radius-sm: 6px` | — |
| Medium | `--bldx-radius-md: 12px` | — |
| Default (`vm-*`) | — | `--vm-radius: 1rem` (`16px`) |
| Large | `--bldx-radius-lg: 20px` | — |
| Pill / Circle | `50px` (`.vm-btn-primary`), `50%` (`.fab`, `.vm-menu-btn`) | `50px` / `50%` |

## 6. Shadows

| Token | Value | Source |
|---|---|---|
| `--bldx-shadow-sm` | `0 4px 12px rgba(0, 0, 0, 0.04)` | `main.css`, subpages |
| `--bldx-shadow-md` | `0 10px 30px rgba(0, 0, 0, 0.08)` | `main.css`, subpages |
| `--bldx-shadow-lg` | `0 20px 40px rgba(0, 0, 0, 0.12)` | `main.css`, subpages |
| `--bldx-shadow-orange` *(legacy name, blue colour!)* | `0 10px 25px #113ac059` (`rgba(20,75,255,0.35)` in `about.css`) | `main.css`, subpages |
| `--bldx-abt-shadow-green` *(legacy neon green)* | `0 10px 25px rgba(20, 255, 145, 0.35)` | `about.css` |
| `--vm-shadow-card` | `0 8px 30px -12px rgba(26, 34, 56, .12)` | `header-footer.css`, `privacy.css` |
| `--vm-shadow-card-hover` | `0 24px 60px -20px rgba(26, 34, 56, .22)` | `header-footer.css`, `privacy.css` |
| `--vm-shadow-elegant` | `0 20px 60px -20px rgba(47, 90, 168, .35)` | `header-footer.css`, `privacy.css` |
| `--vm-shadow-glow` | `0 0 60px rgba(76, 123, 209, .45)` | `header-footer.css`, `privacy.css` |
| `--vm-shadow-accent` | `0 20px 50px -20px rgba(24, 168, 91, .45)` | `header-footer.css`, `privacy.css` |

## 7. Known Undefined Tokens (From Audit)
- `floating.css`: `var(--charcoal)`, `var(--border)`, `var(--bldx-shadow-accent)` (logged in `ISS-010`).
- `service.css:951`: `var(--bldx-primary-white)` (logged in `ISS-010`).

## 8. Verified vs. Pending
- **Verified:** All colours, tokens, font declarations, container widths, radii, shadows, and z-index layers extracted directly from `src/css/*.css`.
- **Pending:** Live browser computed styles and visual baseline screenshots across all 6 pages; decision on resolving legacy token mismatches (`#FF5E14`, neon green in `about.css`, `Syne` vs `Manrope`).
