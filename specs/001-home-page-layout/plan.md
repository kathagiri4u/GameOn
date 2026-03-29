# Implementation Plan: Home Page with Header and Footer

**Branch**: `001-home-page-layout` | **Date**: 2026-03-28 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `specs/001-home-page-layout/spec.md`

---

## Summary

Build the `<Header />`, `<Footer />`, and `<Layout />` React components that form the shared shell of the GameOn Sports Bar website. The header displays the Game On brand logo, navigation links, and a "Reserve a Table" CTA. The footer displays the confirmed Leander, TX address, phone number, operating hours, social media links, and copyright. Both components use the Game On black-and-red brand palette, are driven by static JSON data files, and are rendered exclusively through a `<Layout />` wrapper so they appear consistently on every page without duplication.

---

## Technical Context

**Language/Version**: JavaScript ES2022+ (no TypeScript for this feature)
**Primary Dependencies**: React 18, Vite 5, React Router v6, CSS Modules (Vite built-in)
**Storage**: Static JSON data files (`src/data/nav.json`, `src/data/footer.json`) — no database
**Testing**: Vitest + React Testing Library
**Target Platform**: Web browser — modern browsers (Chrome, Safari, Firefox, Edge); mobile-first responsive layout
**Project Type**: React SPA (single-page application) — `client/` directory per README structure
**Performance Goals**: Header and footer visible within 3 seconds on standard broadband (SC-005)
**Constraints**: Renders correctly 320px–1440px; no inline styles; no hard-coded asset paths; all images must have `alt` attributes
**Scale/Scope**: Single-location small business website; low-to-moderate traffic expected

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Check | Status |
|---|---|---|
| I. Single Responsibility | `<Header />` handles only nav/branding; `<Footer />` handles only contact info; `<Layout />` handles only wrapping | PASS |
| II. Open/Closed | New pages added via routes in `App.jsx` — Header/Footer untouched | PASS |
| III. Liskov Substitution | All pages rendered as `children` inside `<Layout />` | PASS |
| IV. Interface Segregation | Header receives only `{ siteName, logoSrc, navLinks }`; Footer receives only `{ address, phone, hours, socialLinks, legalText }` | PASS |
| V. Dependency Inversion | Data sourced from JSON files; image paths via `config/assets.js`; no hard-coded values in components | PASS |
| Tech Stack | React + Vite, CSS Modules, React Router v6 | PASS |
| No inline styles | CSS Modules only | PASS |
| Alt attributes | All `<img>` tags will include descriptive `alt` | PASS |

No violations. Complexity Tracking section not required.

---

## Project Structure

### Documentation (this feature)

```text
specs/001-home-page-layout/
├── plan.md              ← this file
├── research.md          ← Phase 0 output
├── data-model.md        ← Phase 1 output
├── quickstart.md        ← Phase 1 output
├── contracts/           ← Phase 1 output
│   ├── Header.contract.md
│   └── Footer.contract.md
└── tasks.md             ← Phase 2 output (/speckit.tasks — not created here)
```

### Source Code

```text
client/
└── src/
    ├── App.jsx                          # Route definitions — wraps all routes in <Layout />
    ├── main.jsx                         # React entry point
    ├── config/
    │   └── assets.js                    # Centralized image/asset path resolver
    ├── data/
    │   ├── nav.json                     # Navigation link data consumed by <Header />
    │   └── footer.json                  # Footer content consumed by <Footer />
    ├── components/
    │   ├── Layout/
    │   │   ├── Layout.jsx               # Wraps children with <Header /> + <Footer />
    │   │   └── Layout.module.css
    │   ├── Header/
    │   │   ├── Header.jsx               # Logo, nav links, CTA button
    │   │   ├── Header.module.css        # Brand colors, nav layout, mobile styles
    │   │   └── Header.test.jsx          # Vitest + RTL unit tests
    │   └── Footer/
    │       ├── Footer.jsx               # Address, hours, social links, copyright
    │       ├── Footer.module.css        # Brand colors, footer grid layout
    │       └── Footer.test.jsx          # Vitest + RTL unit tests
    ├── pages/
    │   └── Home/
    │       └── Home.jsx                 # Placeholder home page (shell only for this feature)
    ├── assets/
    │   └── images/
    │       ├── logo/
    │       │   └── gameon-logo.png      # Sourced from existing website
    │       └── icons/
    │           ├── instagram.svg
    │           ├── facebook.svg
    │           └── x.svg
    └── styles/
        ├── global.css                   # CSS reset, body defaults
        └── variables.css               # Brand color custom properties (--color-black, --color-red, etc.)
```

**Structure Decision**: Single `client/` web application per README and constitution. No backend work needed for this feature — Header and Footer are purely static; no ESPN API involvement.
