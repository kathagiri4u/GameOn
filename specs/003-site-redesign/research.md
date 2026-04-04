# Research: Full Site Redesign

**Feature**: 003-site-redesign
**Phase**: 0 — Research & Unknowns Resolution
**Date**: 2026-04-04

---

## 1. Scroll-Triggered Animations (CSS Only)

**Question**: How to trigger section fade-in / slide-up animations without a third-party animation library?

**Decision**: Use `IntersectionObserver` in a small custom React hook (`useReveal`) that adds a `.visible` class when an element scrolls into view. CSS handles the actual transition (`opacity 0→1`, `translateY 20px→0`). No library needed.

**Rationale**: Already using IntersectionObserver in the Food menu for sticky nav — same pattern, zero new dependencies.

**Alternatives considered**:
- Framer Motion — adds ~50KB to bundle, overkill for simple fade-ins
- AOS (Animate On Scroll) — another library dependency, also unnecessary
- CSS `@keyframes` with `animation-play-state` — harder to trigger on scroll without JS

---

## 2. Carousel / Slideshow (No Library)

**Question**: How to build auto-advancing carousel (Slideshow, Reviews) without a library?

**Decision**: Pure React state (`useState` for active index, `useEffect` + `setInterval` for auto-advance). Pause on hover via mouse events. Dot navigation by setting index directly. CSS transitions for slide crossfade (`opacity`) or slide (`transform: translateX`).

**Rationale**: The existing codebase has zero carousel/slider libraries. The carousels are simple (3–5 items, no infinite looping requirement, no swipe physics). A 30-line React component is simpler than adding a dependency.

**Alternatives considered**:
- Swiper.js — full-featured but 40KB+ and the API is complex for simple use
- React Slick — dated API, requires CSS import conflicts to resolve
- Embla Carousel — good but still an external dependency

---

## 3. Map Embed (No API Key)

**Question**: How to embed an interactive map for GameOn's address without an API key or backend?

**Decision**: Use Google Maps embed URL (`https://maps.google.com/maps?q=ADDRESS&output=embed`) in an `<iframe>`. No API key required for the basic embed. The iframe is wrapped in a responsive container (padding-bottom percentage trick for 16:9 ratio).

**Rationale**: Simplest path. No key to manage, no Leaflet bundle (+150KB), no Mapbox billing. The basic embed is sufficient to show location with a pin.

**Alternatives considered**:
- Leaflet.js with OpenStreetMap tiles — free and good but adds ~150KB bundle and requires a JS setup
- Mapbox GL — requires API key, billing
- Static screenshot image — no interactivity, user can't click to navigate

---

## 4. Gallery Lightbox (No Library)

**Question**: How to implement a full-screen image lightbox without a library?

**Decision**: Build a minimal React `<Lightbox>` component that renders as a fixed-position overlay when an image is clicked. Props: `images[]`, `currentIndex`, `onClose`, `onPrev`, `onNext`. Keyboard listeners in `useEffect` for Escape (close) and arrow keys (prev/next). Trap focus in the overlay for accessibility. CSS: `position: fixed; inset: 0; z-index: 1000; background: rgba(0,0,0,0.92)`.

**Rationale**: A lightbox is ~60 lines of React + CSS. Adding FancyBox or react-image-lightbox just to click through photos isn't justified.

**Alternatives considered**:
- FancyBox — jQuery dependency, not compatible with React without wrapper
- react-image-lightbox — unmaintained (last release 2020)
- Yet Another React Lightbox (YARL) — well-maintained but still adds ~20KB for a feature we can build in minutes

---

## 5. Homepage Gallery Grid — Masonry vs Uniform Grid

**Question**: Masonry layout (like conejostx.com, requires JS measurement) vs uniform CSS grid?

**Decision**: Uniform CSS Grid with consistent aspect ratio (`aspect-ratio: 4/3`). Object-fit cover fills each cell cleanly. No JS layout calculation needed.

**Rationale**: Masonry requires either a library (jQuery Masonry, Masonry.js, react-masonry-css) or complex CSS column hacks. A clean, uniform grid looks professional and works perfectly with CSS alone. The /gallery full page can also use the same grid.

**Alternatives considered**:
- CSS `column-count` masonry — has ordering issues (columns flow top-to-bottom, not left-to-right)
- `grid-template-rows: masonry` — CSS native masonry is behind a flag in Firefox, not cross-browser
- react-masonry-css — adds dependency, complicates builds

---

## 6. "Our Story" Section Layout

**Question**: Text-only or with an image alongside?

**Decision**: Text + optional image side-by-side on desktop (two-column flex), stacked on mobile. The image slot shows the GameOn logo or a placeholder until a real photo is available. This mirrors the conejostx.com "Our Story" section.

**Rationale**: Pure text blocks feel thin. A two-column layout with the logo / a venue photo adds visual weight.

---

## 7. Contact Form Submission

**Question**: How to handle the contact form without a backend?

**Decision**: Client-side only. On submit, validate fields (name, email, message not empty; email format valid) and replace the form with a "Thank you" message. No `fetch`/XHR call. Owner can upgrade to a backend endpoint or Formspree later.

**Rationale**: Spec explicitly says no backend required. A static success message is honest and functional.

---

## 8. siteContent.js as Data Layer

**Decision**: Already created at `client/src/data/site/siteContent.js`. All pages (Home, About, Contact, Footer) import named exports from this single file. No duplication of address/hours/reviews across files.

**Rationale**: Owner updates one file to change hours or reviews site-wide.

---

## 9. Existing Footer Props vs. siteContent.js

**Question**: The current `<Footer />` receives props (address, phone, hours, socialLinks, legalText). Should it be refactored to read from `siteContent.js` directly, or keep receiving props?

**Decision**: Keep the props interface — `<Footer />` stays a pure presentational component (Constitution §IV). `<Layout />` reads from `siteContent.js` and passes the relevant props down. This keeps Footer testable and reusable without coupling it to a data file.

---

## 10. Cream Accent Color

**Decision**: Add `--color-cream: #f5efe0` to `variables.css`. Used for section subheadings and accent text on dark backgrounds to warm up the GameOn palette (inspired by the conejostx.com reference).

**Rationale**: The current palette (black / deep red / bright red / white) reads as "loud sports bar." Adding a warm cream softens text contrast without breaking brand identity.
