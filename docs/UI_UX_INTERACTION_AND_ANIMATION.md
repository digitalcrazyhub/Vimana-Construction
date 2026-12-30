# UI/UX Interaction and Animation Specifications — Vimana Construction Website

- **Document Purpose:** Documents all existing CSS transitions, `@keyframes` animations, and JavaScript interaction patterns.
- **Current Project Status:** Source-code verified (**runtime animation smoothness not tested**).
- **Last Updated:** 2026-12-28

---

## 1. Transition Tokens (Verified)
- `--bldx-transition-fast` / `--bldx-abt-transition-fast`: `0.25s cubic-bezier(0.4, 0, 0.2, 1)`
- `--bldx-transition-normal` / `--bldx-abt-transition-normal`: `0.4s cubic-bezier(0.16, 1, 0.3, 1)`
- `--bldx-transition-bounce`: `0.5s cubic-bezier(0.34, 1.56, 0.64, 1)`
- Header/Nav transitions: `0.3s ease` / `0.35s ease`; dropdown fade/slide `0.25s ease` (`translateY(10px) → 0`).

## 2. CSS `@keyframes` Inventory (Verified)

| Animation Name | File(s) | Purpose |
|---|---|---|
| `pitabtZoom` | `about.css`, `contact.css`, `project.css`, `service.css` | Subtle background zoom on `.pitabt-hero-bg` |
| `bldx-marquee` | `main.css` | Infinite horizontal client logo marquee |
| `bldx-abt-marquee` | `about.css` | Infinite horizontal client logo marquee (About page) |
| `bldx-ripple-anim` | `main.css` | Button click ripple expansion |
| `bldx-contact-ripple-anim` | `contact.css` | Button click ripple expansion (Contact page) |
| `float-slow` / `float-med` | `floating.css` | Ambient floating motion (`translateY`/`rotate`) |
| `pulse-ring` | `floating.css` | Pulsing shadow ring on primary Call FAB (`2s ease-out infinite`) |
| `vmFadeUp` | `privacy.css` | Scroll reveal fade-up animation |
| `vmFloat` / `vmGridMove` | `privacy.css` | Animated hero orbs & grid background motion |

## 3. JavaScript Interactions & Triggers

| Interaction | Script | Trigger & Behaviour | Known Issue |
|---|---|---|---|
| **Header Scroll Effect** | `nav-footer.js` | `scrollY > 40` adds `.vm-scrolled` (`passive: true`) | None |
| **Mobile Menu Toggle** | `nav-footer.js` | Click `#vmMenuBtn`, outside click, `Escape`, resize `> 991px`, link click | `<a>` inside `<button>` (`ISS-013`) |
| **Mobile Accordions** | `nav-footer.js` | Click `.vm-mobile-toggle` (single-open accordion) | Same (`ISS-013`) |
| **Scroll Reveals** | `main.js`, `about.js`, `service.js`, `project.js`, `contact.js`, `privacy.js` | `IntersectionObserver` (`threshold: 0.1`–`0.15`), optional `data-delay` | Only `privacy.js` has fallback when `IntersectionObserver` missing |
| **Number Counters** | `main.js`, `about.js`, `service.js`, `project.js` | `IntersectionObserver` (`threshold: 0.3`–`0.5`), `1.5s`–`2s` count-up | `main.js` displays `977%` (`ISS-016`) |
| **FAQ Accordions** | `main.js`, `about.js`, `service.js`, `project.js`, `contact.js` | Click trigger → collapses others, sets `maxHeight = scrollHeight` | None |
| **Testimonial Slider** | `main.js`, `service.js`, `project.js` | Dot click + `5s` `setInterval` + hover pause | `main.js` hardcodes `gap = 32`; `service.js` modulo-0 `NaN` (`ISS-014`) |
| **Button Ripple** | `main.js`, `about.js`, `service.js`, `contact.js` | Click inserts `<span>`, removes after `600ms` | None |
| **About Tabs** | `main.js` | Click `.bldx-tab-btn` swaps `.bldx-tab-active` | Does not swap content (`ISS-023`) |
| **Project Category Filter** | `project.js` | Click `.bldx-pro-filter-btn` toggles `.bldx-pro-hide` | None |
| **Lightboxes** | `about.js`, `project.js` | Click card/btn opens modal; close button/backdrop | `about.js` lacks `Escape` close & scroll lock; `project.html:213` broken path (`ISS-001`) |
| **Hero Orb Mouse Parallax** | `privacy.js` | `mousemove` translates `.vm-policy-hero-orb`; resets on `mouseleave` | None |
| **Contact Form Submit** | `contact.js` | `blur`/`input` validation + submit | Simulated with `setTimeout` (`ISS-007`) |
| **Floating `#toTop` FAB** | *Missing* | `.fab.light` expects `.show` class | No JS attached (`ISS-011`) |
| **Services Quote Modal** | `service.js` | Click `#bldx-srv-modal-trigger` | Modal HTML missing (`ISS-008`) |

## 4. Verified vs. Pending
- **Verified:** All `@keyframes`, transition tokens, and JS event bindings from source code.
- **Pending:** Runtime testing of animation smoothness, `prefers-reduced-motion` support, and modal/slider edge cases.
