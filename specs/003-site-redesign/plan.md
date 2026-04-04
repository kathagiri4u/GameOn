# Implementation Plan: Full Site Redesign

**Branch**: `003-site-redesign` | **Date**: 2026-04-04 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `specs/003-site-redesign/spec.md`

---

## Summary

Transform GameOn Bar & Grill's website from a single-section homepage into a full multi-section marketing site inspired by conejostx.com. The homepage gains 8 new sections (Welcome, Feature Highlight, Happy Hour, Our Story, Promotional Slideshow, Gallery Preview, Customer Reviews, Location + Map). Three placeholder pages (About, Contact, Gallery) are fully implemented. Two new shared components are added (Carousel, Lightbox). All content is centralized in a single `siteContent.js` data file for easy owner maintenance. The brand palette, existing menu pages, Events calendar, and all routes are preserved.

---

## Technical Context

**Language/Version**: JavaScript ES2022+
**Primary Dependencies**: React 18, Vite 5, CSS Modules (client only — no new npm packages)
**Storage**: Static JS data file (`siteContent.js`) + file-system images (`assets/images/gallery/`)
**Testing**: Vitest + React Testing Library (already configured)
**Target Platform**: Web browser, mobile-first — 320px to 1440px+
**Project Type**: Client-side React only — no new server routes
**Performance Goals**: Homepage renders all sections above the fold in < 3s; gallery grid lazy-loads images
**Constraints**: 320px–1440px responsive; CSS Modules only; no inline styles; no new npm dependencies; all images need `alt` attributes; 44×44px touch targets; no horizontal scroll
**Scale/Scope**: 9 homepage sections, 3 new pages, 2 new shared components, 1 data file

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Check | Status |
|---|---|---|
| I. Single Responsibility | `<Home />` composes section sub-components — no data fetching; `<Carousel />` handles only slide state; `<Lightbox />` handles only image overlay; `siteContent.js` is pure data | PASS |
| II. Open/Closed | New homepage sections added by appending to `Home.jsx`; new gallery photos added by dropping files — no component changes | PASS |
| III. Liskov Substitution | All new pages render inside existing `<Layout />` as children — no layout changes needed | PASS |
| IV. Interface Segregation | `<Carousel />` receives only items + renderItem + autoPlayMs; `<Lightbox />` receives only images + startIndex + onClose; `<Footer />` props interface preserved | PASS |
| V. Dependency Inversion | Components read from `siteContent.js` via `<Layout />` props or direct named imports — not from API calls or raw DOM | PASS |
| Tech Stack | React 18 + Vite 5 + CSS Modules — no new dependencies | PASS |
| No inline styles | CSS Modules only | PASS |
| Mobile-First (§VI) | All sections use min-width media queries, clamp() typography, 44×44px touch targets, max-width containers | PASS |

No violations.

---

## Project Structure

### Documentation (this feature)

```text
specs/003-site-redesign/
├── plan.md              ← this file
├── research.md          ← Phase 0 output ✓
├── data-model.md        ← Phase 1 output ✓
├── quickstart.md        ← Phase 1 output ✓
├── contracts/           ← Phase 1 output ✓
│   ├── Carousel.contract.md
│   ├── Lightbox.contract.md
│   └── HomeSections.contract.md
└── tasks.md             ← Phase 2 output (/speckit.tasks — NOT yet created)
```

### Source Code

```text
client/src/
├── data/site/
│   └── siteContent.js              ← NEW: contact, hours, reviews, story, slideshow
│
├── components/
│   ├── Carousel/
│   │   ├── Carousel.jsx            ← NEW: reusable auto-advancing carousel
│   │   └── Carousel.module.css
│   ├── Lightbox/
│   │   ├── Lightbox.jsx            ← NEW: full-screen image overlay
│   │   └── Lightbox.module.css
│   ├── Header/
│   │   ├── Header.jsx              ← UPDATE: add social icons + Reserve CTA
│   │   └── Header.module.css       ← UPDATE: icon styles
│   ├── Footer/
│   │   ├── Footer.jsx              ← UPDATE: hours summary + quick links + copyright
│   │   └── Footer.module.css       ← UPDATE: updated layout
│   └── Layout/
│       └── Layout.jsx              ← UPDATE: pass siteContent props to Footer
│
├── pages/
│   ├── Home/
│   │   ├── Home.jsx                ← REWRITE: 9-section homepage
│   │   └── Home.module.css         ← REWRITE: all section styles
│   ├── About/
│   │   ├── About.jsx               ← REWRITE: replaces placeholder
│   │   └── About.module.css        ← REWRITE
│   ├── Contact/
│   │   ├── Contact.jsx             ← REWRITE: replaces placeholder
│   │   └── Contact.module.css      ← REWRITE
│   └── Gallery/
│       ├── Gallery.jsx             ← REWRITE: replaces placeholder
│       └── Gallery.module.css      ← REWRITE
│
├── styles/
│   └── variables.css               ← UPDATE: add --color-cream: #f5efe0
│
└── assets/images/
    └── gallery/                    ← NEW directory: owner drops photos here
        └── .gitkeep
```

**Structure Decision**: Client-only changes. No new server routes. `siteContent.js` is the single source of truth for all business data consumed across Home, About, Contact, Footer.

---

## Data Flow

```
siteContent.js
    ├─► Layout.jsx → Footer.jsx (address, phone, hours, socialLinks)
    │
    └─► Home.jsx (direct imports)
            ├── WelcomeSection     (static copy)
            ├── FeatureSection     (static copy + /events link)
            ├── HappyHourSection   (HAPPY_HOUR)
            ├── StorySection       (STORY.short)
            ├── SlideshowSection   (SLIDESHOW[]) → <Carousel />
            ├── GalleryPreview     (import.meta.glob) → <Lightbox />
            ├── ReviewsSection     (REVIEWS[]) → <Carousel />
            └── LocationSection    (CONTACT, HOURS + Google Maps iframe)

    └─► About.jsx (direct imports: STORY, EMPLOYMENT)
    └─► Contact.jsx (direct imports: CONTACT, HOURS)
    └─► Gallery.jsx (import.meta.glob → <Lightbox />)
```

---

## Visual Design Decisions

| Decision | Choice | Reason |
|---|---|---|
| Section backgrounds | Alternating `#000` / `#111` | Creates visual rhythm without adding new colors |
| Accent color | `--color-cream: #f5efe0` added to variables.css | Warms up the palette for subheadings/eyebrow text |
| Section animations | `IntersectionObserver` + CSS `.visible` class (opacity + translateY) | Zero dependencies, same pattern as existing sticky nav |
| Carousel implementation | Pure React state + setInterval | Zero dependencies, simple enough to build inline |
| Lightbox implementation | Pure React component | ~60 lines, no library needed |
| Map embed | Google Maps iframe (no API key) | Simplest path, no billing, no key management |
| Gallery grid | Uniform CSS Grid, `aspect-ratio: 4/3`, `object-fit: cover` | Avoids masonry JS measurement, works with CSS alone |
| Contact form | Client-side validation + "Thank you" message, no backend | Spec explicitly calls this out of scope |

---

## Complexity Tracking

No constitution violations. No complexity justification required.
