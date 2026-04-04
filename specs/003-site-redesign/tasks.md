# Tasks: Full Site Redesign

**Input**: Design documents from `/specs/003-site-redesign/`
**Prerequisites**: plan.md ✓ spec.md ✓ research.md ✓ data-model.md ✓ contracts/ ✓

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1–US5)

---

## User Story Map

| Story | FR | Goal |
|---|---|---|
| US1 | FR-1, FR-2, FR-8 | First-time visitor sees full multi-section homepage |
| US2 | FR-3, FR-4 | Header social icons + CTA; Footer with hours summary |
| US3 | FR-5 | Gallery page with grid + lightbox |
| US4 | FR-6 | About page (Story, Space, Employment) |
| US5 | FR-7 | Contact page (form, map, hours) |

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create new directories and stub files required before any implementation begins.

- [x] T001 [P] Create `client/src/assets/images/gallery/` directory with `.gitkeep`
- [x] T002 [P] Create `client/src/components/Carousel/` directory with empty `Carousel.jsx` and `Carousel.module.css` stubs
- [x] T003 [P] Create `client/src/components/Lightbox/` directory with empty `Lightbox.jsx` and `Lightbox.module.css` stubs

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared design tokens, data layer, and reusable components. MUST be complete before any user story work.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T004 Add `--color-cream: #f5efe0` to `client/src/styles/variables.css` — append after `--color-white` in the `:root` block

- [x] T005 Verify `client/src/data/site/siteContent.js` is complete — confirm all exports exist: `CONTACT`, `HOURS`, `HOURS_SUMMARY`, `HAPPY_HOUR`, `REVIEWS`, `STORY`, `SLIDESHOW`, `EMPLOYMENT`. File was pre-created; read and confirm shape matches `specs/003-site-redesign/data-model.md` before proceeding.

- [x] T006 [P] Implement `client/src/components/Carousel/Carousel.jsx` — accept props: `items` (array), `renderItem(item, index)` (render function), `autoPlayMs` (default 5000, 0 = disabled). Internal state: `activeIndex`. `useEffect` + `setInterval` for auto-advance. Pause on mouse enter, resume on mouse leave. Render: one item at a time (active item only visible via CSS class), prev/next buttons (44×44px, aria-label), dot indicators (one per item, `aria-current` on active). Wraps around at edges. Add PropTypes validation.

- [x] T007 [P] Implement `client/src/components/Carousel/Carousel.module.css` — `.carousel` (position relative, overflow hidden); `.slide` (hidden by default, `opacity: 0, transition: opacity 0.4s`); `.slideActive` (opacity 1, visible); `.dots` (flex row, gap 8px, justify center, margin-top 1rem); `.dot` (10×10px circle, bg rgba(255,255,255,0.3), border-radius 50%, cursor pointer, 44px min tap area via padding); `.dotActive` (bg var(--color-red-bright)); `.prevBtn`, `.nextBtn` (44×44px, background none, border 1px solid rgba(255,255,255,0.3), color white, border-radius 50%, position absolute, top 50%, transform translateY(-50%)); `.prevBtn` (left 0.5rem); `.nextBtn` (right 0.5rem)

- [x] T008 [P] Implement `client/src/components/Lightbox/Lightbox.jsx` — accept props: `images` (`{src, alt}[]`), `startIndex` (number), `onClose` (function). Internal state: `currentIndex` (initialized to `startIndex`). `useEffect` adds `keydown` listener: Escape → `onClose()`, ArrowLeft → prev, ArrowRight → next. Render: `position: fixed; inset: 0; z-index: 1000` overlay, backdrop click → `onClose()`, centered `<img>` (max-height 85vh, max-width 90vw, object-fit contain), close button (top-right, ✕, 44×44px, aria-label="Close lightbox"), prev/next buttons (44×44px, vertically centered), counter ("3 / 9"). `role="dialog"` `aria-modal="true"`. Wraps at edges. Add PropTypes validation.

- [x] T009 [P] Implement `client/src/components/Lightbox/Lightbox.module.css` — `.overlay` (position fixed, inset 0, z-index 1000, background rgba(0,0,0,0.92), display flex, align-items center, justify-content center); `.content` (position relative, display flex, align-items center, gap 1rem); `.image` (max-height 85vh, max-width 90vw, object-fit contain, border-radius 4px); `.closeBtn` (position absolute, top -2.5rem, right 0, 44×44px, background none, border none, color white, font-size 1.5rem, cursor pointer); `.prevBtn`, `.nextBtn` (44×44px, background rgba(0,0,0,0.5), border 1px solid rgba(255,255,255,0.3), color white, border-radius 50%, cursor pointer); `.counter` (position absolute, bottom -2rem, left 50%, transform translateX(-50%), color rgba(255,255,255,0.6), font-size 0.85rem)

- [x] T010 Create shared `useReveal` hook at `client/src/hooks/useReveal.js` — accepts a `ref` and optional `threshold` (default 0.15). Uses `IntersectionObserver` to add class `.revealed` when element enters viewport. Returns `{ ref, revealed }`. Used by homepage sections for fade-in animation. Export as default.

**Checkpoint**: Carousel auto-advances when rendered with dummy items; Lightbox opens/closes/navigates with keyboard; `--color-cream` visible in browser DevTools.

---

## Phase 3: User Story 1 — First-time Visitor Sees Full Multi-Section Homepage (Priority: P1) 🎯 MVP

**Goal**: Homepage has 9 complete sections. First-time visitor can understand GameOn's identity, see the menu/events CTAs, read reviews, and find location/hours — all without leaving the homepage.

**Independent Test**: Start client. Open `/`. Scroll from top to bottom and confirm all 9 sections present in order: Hero → Welcome → Feature Highlight → Happy Hour → Our Story → Slideshow → Gallery Preview → Reviews → Location. Each section readable at 320px. No horizontal scroll.

- [x] T011 [US1] Rewrite `client/src/pages/Home/Home.jsx` — keep existing HeroSection (YouTube iframe + overlay + heading + 2 CTAs + play/pause) unchanged. Import `HAPPY_HOUR`, `STORY`, `SLIDESHOW`, `REVIEWS`, `CONTACT`, `HOURS` from `siteContent.js`. Add 8 new sections below hero in this order:
  1. **WelcomeSection**: heading "Welcome to GameOn Bar & Grill", 1-sentence copy, "Learn More" button → `/about`
  2. **FeatureSection**: eyebrow "LIVE SPORTS · EVERY GAME", h2 "Never Miss a Game", subtext, "See Upcoming Events" button → `/events`
  3. **HappyHourSection**: eyebrow "DAILY SPECIALS", h2 "Happy Hour", `HAPPY_HOUR.days` + `HAPPY_HOUR.times`, `HAPPY_HOUR.deals` as `<ul>`
  4. **StorySection**: two-column (text + logo img) on desktop, stacked on mobile; h2 "Our Story", `STORY.short`, "Read More" link → `/about`
  5. **SlideshowSection**: h2 "Explore GameOn", `<Carousel items={SLIDESHOW} autoPlayMs={5000} renderItem={...}>` each slide = heading + subheading + CTA button
  6. **GalleryPreviewSection**: h2 "A Look Inside", `import.meta.glob` to load up to 6 images from `../assets/images/gallery/*`, 3×2 CSS grid, each image clickable → `<Lightbox>`, "View Full Gallery" button → `/gallery`. If 0 images: 6 placeholder `<div>` tiles with "Photo Coming Soon" text.
  7. **ReviewsSection**: h2 "What Our Guests Say", `<Carousel items={REVIEWS} autoPlayMs={5000} renderItem={...}>` each card = reviewer name + 5 ★ + review text
  8. **LocationSection**: h2 "Find Us", two-column on desktop (info left, map right); address + "Get Directions" link (opens Google Maps URL from `CONTACT.address.googleMapsUrl` in new tab), `<a href={CONTACT.phone.tel}>` phone, `<a href="mailto:...">` email, HOURS table (day → "Closed" or "open – close"), Google Maps `<iframe>` embed (src: `https://maps.google.com/maps?q=15609+Ronald+W+Reagan+Blvd+A-100+Leander+TX+78641&output=embed`, wrapped in responsive container)

- [x] T012 [US1] Rewrite `client/src/pages/Home/Home.module.css` — keep existing hero styles. Add:
  - `.section` (padding: clamp(3rem, 8vw, 5rem) var(--space-lg)); `.container` (max-width: 1200px, margin: 0 auto)
  - Alternating backgrounds: even sections `.sectionAlt` → background #111; odd → #000
  - `.sectionRedBg` → background var(--color-red-deep), used for FeatureSection
  - Eyebrow label `.eyebrow` (font-family var(--font-primary), font-size clamp(0.65rem, 1.5vw, 0.75rem), letter-spacing 0.12em, text-transform uppercase, color var(--color-cream), margin-bottom 0.5rem)
  - Section heading `.sectionHeading` (font-family var(--font-primary), font-size clamp(1.5rem, 4vw, 2.5rem), color var(--color-white), text-transform uppercase, letter-spacing 0.04em, margin-bottom var(--space-md))
  - WelcomeSection: `.welcomeContent` (max-width 700px, margin 0 auto, text-align center)
  - FeatureSection: `.featureContent` (max-width 800px, margin 0 auto, text-align center), text color white
  - HappyHourSection: `.happyDealList` (list-style disc inside, color var(--color-cream), margin-top var(--space-sm), line-height 2)
  - StorySection: `.storyGrid` (display grid, grid-template-columns 1fr on mobile, 1fr 1fr on ≥768px, gap var(--space-xl), align-items center); `.storyLogo` (max-width 260px, margin 0 auto)
  - SlideshowSection: `.slideContent` (text-align center, padding 1rem var(--space-lg))
  - GalleryPreviewSection: `.galleryGrid` (display grid, grid-template-columns repeat(2,1fr) on mobile, repeat(3,1fr) on ≥768px, gap var(--space-sm)); `.galleryThumb` (aspect-ratio 4/3, overflow hidden, cursor pointer, border-radius 6px); `.galleryThumb img` (width 100%, height 100%, object-fit cover, transition transform 0.3s); `.galleryThumb:hover img` (transform scale(1.05)); `.galleryPlaceholder` (aspect-ratio 4/3, background #1a1a1a, border-radius 6px, display flex, align-items center, justify-content center, color rgba(255,255,255,0.25), font-size 0.8rem)
  - ReviewsSection: `.reviewCard` (background rgba(255,255,255,0.05), border-radius 8px, padding var(--space-lg), text-align center, max-width 600px, margin 0 auto); `.reviewStars` (color var(--color-red-bright), font-size 1.2rem, letter-spacing 0.1em, margin-bottom var(--space-sm)); `.reviewName` (font-family var(--font-primary), font-size 0.85rem, text-transform uppercase, color var(--color-cream), margin-top var(--space-md))
  - LocationSection: `.locationGrid` (display grid, grid-template-columns 1fr on mobile, 1fr 1fr on ≥768px, gap var(--space-xl), align-items start); `.mapWrap` (position relative, padding-bottom 56.25%, height 0, overflow hidden, border-radius 8px); `.mapWrap iframe` (position absolute, inset 0, width 100%, height 100%, border 0); `.hoursTable` (width 100%, border-collapse collapse); `.hoursTable td` (padding 0.4rem 0, border-bottom 1px solid rgba(255,255,255,0.07), font-size 0.9rem); `.hoursClosed` (color rgba(255,255,255,0.35), font-style italic)
  - Scroll reveal: `.reveal` (opacity 0, transform translateY(20px), transition opacity 0.5s ease, transform 0.5s ease); `.reveal.revealed` (opacity 1, transform none)
  - Responsive mobile (≤479px): all sections padding var(--space-lg) var(--space-md)

**Checkpoint**: User Story 1 fully functional. Open `/`, scroll through all 9 sections. Reviews carousel and slideshow auto-advance. Gallery grid shows 6 placeholder tiles. Location shows map + correct hours.

---

## Phase 4: User Story 2 — Header Social Icons + Footer Enhancement (Priority: P2)

**Goal**: Header shows social links and a Reserve CTA. Footer displays hours summary, quick nav links, and copyright.

**Independent Test**: Open any page. Confirm: Instagram + Facebook icons visible in desktop header beside the CTA button. Footer shows hours summary line, quick links (Food, Events, Contact), copyright "© 2026 GameOn Bar & Grill · Leander, TX".

- [x] T013 [US2] Update `client/src/components/Header/Header.jsx` — add Instagram and Facebook `<a>` tags (using existing SVG icons from `assets/images/icons/`) to the desktop nav beside the existing Reserve CTA button. On mobile, add social links inside the expanded hamburger menu below the nav links. Keep all existing nav links and Menu dropdown unchanged.

- [x] T014 [P] [US2] Update `client/src/components/Header/Header.module.css` — add `.socialLinks` (display flex, gap var(--space-sm), align-items center) and `.socialIcon` (width 20px, height 20px, opacity 0.7, transition opacity 0.2s; hover: opacity 1). On mobile (< 768px): `.socialLinks` display flex with gap var(--space-md), margin-top var(--space-md), justify-content center.

- [x] T015 [US2] Update `client/src/components/Layout/Layout.jsx` — import `CONTACT`, `HOURS`, `HOURS_SUMMARY` from `siteContent.js`. Pass to `<Footer />` as props: `address={CONTACT.address.full}`, `phone={CONTACT.phone}`, `email={CONTACT.email}`, `hours={HOURS}`, `hoursSummary={HOURS_SUMMARY}`, `socialLinks={CONTACT.social}`, `legalText="© 2026 GameOn Bar & Grill · Leander, TX"`.

- [x] T016 [US2] Update `client/src/components/Footer/Footer.jsx` — accept new props: `hoursSummary` (string), `email` (string), `legalText` (string). Render updated three-column layout: col 1 = "Find Us" (address + phone + email); col 2 = "Hours" (full HOURS list as day/time rows + `hoursSummary` line); col 3 = "Follow Us" (social icons) + quick nav links (Food → `/menu/food`, Events → `/events`, Contact → `/contact`, Gallery → `/gallery`). Bottom bar: copyright `legalText`. Add PropTypes for new props.

- [x] T017 [P] [US2] Update `client/src/components/Footer/Footer.module.css` — add `.hoursSummary` (font-size 0.75rem, color rgba(255,255,255,0.4), margin-top var(--space-sm), line-height 1.6); `.quickLinks` (list-style none, margin-top var(--space-md), display flex, flex-direction column, gap 0.5rem); `.quickLink` (font-size 0.85rem, color rgba(255,255,255,0.6), transition color 0.2s; hover: color var(--color-red-bright)); `.legalBar` (border-top 1px solid rgba(255,255,255,0.08), margin-top var(--space-lg), padding-top var(--space-md), text-align center, font-size 0.75rem, color rgba(255,255,255,0.3))

**Checkpoint**: User Story 2 functional. Header shows social icons on desktop. Footer shows full hours list, quick links, copyright. Mobile layout verified at 320px.

---

## Phase 5: User Story 3 — Full Gallery Page (Priority: P3)

**Goal**: `/gallery` shows all photos in a responsive grid. Clicking any photo opens a full-screen lightbox with keyboard navigation.

**Independent Test**: Add any 2 JPG files to `client/src/assets/images/gallery/`. Open `/gallery`. Confirm: images appear in grid, clicking one opens lightbox, Escape closes, arrow keys navigate, counter shows "1 / 2". If no images: placeholder tiles shown with "Photos Coming Soon" message.

- [x] T018 [US3] Rewrite `client/src/pages/Gallery/Gallery.jsx` — use `import.meta.glob('../../../assets/images/gallery/*.{jpg,jpeg,png,webp}', { eager: true })` to load all gallery images. Map to `{ src, alt }` array (derive alt from filename: replace hyphens/underscores with spaces, capitalize). Render: page heading "Gallery", responsive CSS grid of images (aspect-ratio 4/3, object-fit cover), each image wrapped in a `<button>` that opens `<Lightbox>` at that index. If 0 images: render a centered "Photos Coming Soon" message with a placeholder grid of 6 dark tiles. State: `lightboxOpen` (bool), `lightboxIndex` (number). PropTypes not required (no props).

- [x] T019 [P] [US3] Rewrite `client/src/pages/Gallery/Gallery.module.css` — `.page` (max-width 1200px, margin 0 auto, padding calc(var(--nav-height) + var(--space-xl)) var(--space-lg) var(--space-xl)); `.pageHeading` (font-family var(--font-primary), font-size clamp(1.75rem, 5vw, 2.5rem), color var(--color-red-bright), text-transform uppercase, letter-spacing 0.04em, margin-bottom var(--space-xl)); `.grid` (display grid, grid-template-columns repeat(2,1fr) on mobile, repeat(3,1fr) on ≥768px, repeat(4,1fr) on ≥1024px, gap var(--space-sm)); `.thumb` (aspect-ratio 4/3, overflow hidden, border-radius 6px, cursor pointer, border none, padding 0, background none); `.thumb img` (width 100%, height 100%, object-fit cover, transition transform 0.3s); `.thumb:hover img` (transform scale(1.05)); `.placeholder` (aspect-ratio 4/3, background #1a1a1a, border-radius 6px, display flex, align-items center, justify-content center, color rgba(255,255,255,0.2), font-size 0.8rem); `.emptyMessage` (text-align center, color rgba(255,255,255,0.4), margin-top var(--space-xl))

**Checkpoint**: User Story 3 functional. Gallery grid visible, lightbox keyboard-navigable, mobile layout correct at 320px.

---

## Phase 6: User Story 4 — About Page (Priority: P4)

**Goal**: `/about` shows the full GameOn story, venue description, and employment pitch — replacing the "Coming Soon" placeholder.

**Independent Test**: Open `/about`. Confirm: three sections present (Our Story full copy, Our Space copy, Join Our Team section with email CTA). No "Coming soon" text. Readable on 320px.

- [x] T020 [US4] Rewrite `client/src/pages/About/About.jsx` — import `STORY`, `EMPLOYMENT` from `siteContent.js`. Render three sections:
  1. **Hero banner**: dark red background (`--color-red-deep`), h1 "About GameOn", tagline "Leander's Premier Sports Bar"
  2. **Our Story**: logo image left + `STORY.full` text right on desktop, stacked on mobile
  3. **Our Space**: `STORY.space` paragraph with decorative section styling
  4. **Join Our Team** (`EMPLOYMENT`): heading, body paragraph, CTA button (`EMPLOYMENT.cta.label` → `EMPLOYMENT.cta.href`)

- [x] T021 [P] [US4] Rewrite `client/src/pages/About/About.module.css` — `.heroBanner` (background var(--color-red-deep), padding clamp(3rem, 8vw, 5rem) var(--space-lg), text-align center); `.heroHeading` (font-family var(--font-primary), font-size clamp(2rem, 6vw, 3.5rem), color white, text-transform uppercase); `.heroTagline` (color var(--color-cream), margin-top var(--space-sm)); `.section` (padding clamp(3rem, 8vw, 5rem) var(--space-lg)); `.container` (max-width 1000px, margin 0 auto); `.storyGrid` (display grid, grid-template-columns 1fr on mobile, 240px 1fr on ≥768px, gap var(--space-xl), align-items center); `.storyLogo` (max-width 200px); `.sectionHeading` (font-family var(--font-primary), font-size clamp(1.4rem, 3vw, 2rem), color var(--color-red-bright), text-transform uppercase, margin-bottom var(--space-lg)); `.body` (color rgba(255,255,255,0.8), line-height 1.8, font-size clamp(0.95rem, 1.5vw, 1.05rem)); `.employmentSection` (background #111, padding clamp(3rem, 8vw, 5rem) var(--space-lg), text-align center); `.ctaBtn` (display inline-block, background var(--color-red-bright), color white, font-family var(--font-primary), font-size 0.85rem, text-transform uppercase, letter-spacing 0.06em, padding 0.875rem var(--space-lg), border-radius 4px, margin-top var(--space-lg), min-height 44px, border none, cursor pointer)

**Checkpoint**: User Story 4 functional. All three sections visible on `/about`. Logo image loads, employment CTA links correctly.

---

## Phase 7: User Story 5 — Contact Page (Priority: P5)

**Goal**: `/contact` shows address, hours, map, and a working client-side contact form — replacing the "Coming Soon" placeholder.

**Independent Test**: Open `/contact`. Confirm: address, phone (tel: link), email (mailto: link), hours table, and map iframe all visible. Fill in the contact form and click Submit — confirm "Thank you" message replaces the form. No page reload. Mobile layout at 320px.

- [x] T022 [US5] Rewrite `client/src/pages/Contact/Contact.jsx` — import `CONTACT`, `HOURS` from `siteContent.js`. Render:
  1. **Page heading**: "Contact Us"
  2. **Two-column layout** (stacked on mobile): left col = contact info + hours; right col = map + form
  3. **Contact info block**: address (with "Get Directions" link), `<a href={CONTACT.phone.tel}>` phone, `<a href="mailto:...">` email
  4. **Hours table**: map `HOURS` → rows of day + ("Closed" or "open – close")
  5. **Map embed**: same Google Maps iframe as LocationSection in Home.jsx
  6. **Contact form**: controlled inputs for Name (text), Email (email), Message (textarea). `useState` for fields + `submitted` flag. On submit: validate (all fields non-empty, email contains @), if valid set `submitted = true` and show "Thank you for reaching out! We'll be in touch soon." message. If invalid: show inline error message below the offending field.

- [x] T023 [P] [US5] Rewrite `client/src/pages/Contact/Contact.module.css` — `.page` (max-width 1100px, margin 0 auto, padding calc(var(--nav-height) + var(--space-xl)) var(--space-lg) var(--space-xl)); `.pageHeading` (same style as Gallery pageHeading); `.grid` (display grid, grid-template-columns 1fr on mobile, 1fr 1fr on ≥768px, gap var(--space-xl), align-items start); `.infoBlock` (display flex, flex-direction column, gap var(--space-md)); `.infoLabel` (font-family var(--font-primary), font-size 0.75rem, text-transform uppercase, letter-spacing 0.08em, color var(--color-cream), margin-bottom 0.25rem); `.infoValue` (color rgba(255,255,255,0.85), line-height 1.6); `.hoursTable` (width 100%, border-collapse collapse, margin-top var(--space-sm)); `.hoursTable td` (padding 0.4rem 0, border-bottom 1px solid rgba(255,255,255,0.07), font-size 0.85rem); `.hoursClosed` (color rgba(255,255,255,0.3), font-style italic); `.mapWrap` (same as Home.module.css `.mapWrap`, margin-bottom var(--space-lg)); `.form` (display flex, flex-direction column, gap var(--space-md)); `.formField` (display flex, flex-direction column, gap 0.4rem); `.label` (font-size 0.85rem, color rgba(255,255,255,0.7)); `.input`, `.textarea` (background #111, border 1px solid rgba(255,255,255,0.15), border-radius 4px, color white, font-family var(--font-secondary), font-size 1rem, padding 0.75rem var(--space-md); focus: border-color var(--color-red-bright), outline none); `.textarea` (min-height 140px, resize vertical); `.fieldError` (font-size 0.8rem, color var(--color-red-bright)); `.submitBtn` (background var(--color-red-bright), color white, font-family var(--font-primary), font-size 0.85rem, text-transform uppercase, letter-spacing 0.06em, padding 0.875rem var(--space-lg), border none, border-radius 4px, cursor pointer, min-height 44px, align-self flex-start); `.thankYou` (background rgba(255,255,255,0.05), border-left 4px solid var(--color-red-bright), padding var(--space-lg), border-radius 4px, color var(--color-cream))

**Checkpoint**: User Story 5 functional. Contact page fully populated, form validation works, "Thank you" appears on successful submit, map loads.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Scroll animations, responsive edge cases, and final integration.

- [x] T024 [P] Apply `useReveal` hook to all homepage sections in `Home.jsx` — wrap each section's outer `<section>` with `ref` from `useReveal`, add `styles.reveal` + (revealed ? `styles.revealed` : '') classes. Sections should fade-in + slide-up (opacity + translateY) as they enter the viewport.

- [x] T025 [P] Add `loading="lazy"` attribute to all `<img>` tags in `GalleryPreviewSection` (Home.jsx) and `Gallery.jsx` — prevents gallery images from blocking initial page load.

- [x] T026 [P] Verify all pages at 320px — open each route in browser DevTools at 320px width and confirm: no horizontal scroll, all text readable (no overflow or clipping), all buttons ≥44px tap target, maps/iframes don't overflow. Fix any issues found in the respective `.module.css` files.

- [x] T027 [P] Update `client/src/pages/Menu/Menu.jsx` (or the `/menu` route in `App.jsx`) to redirect `/menu` to `/menu/food` — use `<Navigate to="/menu/food" replace />` from react-router-dom so clicking "Menu" without a submenu routes somewhere useful.

- [x] T028 Smoke test full integration end-to-end: start client (`cd client && npm run dev`), open `http://localhost:5173`, confirm per quickstart checklist: all 9 homepage sections visible, slideshow and reviews auto-advance, gallery preview tiles click to lightbox, location map loads, footer hours + copyright present, Header social icons visible, `/about` shows 3 sections, `/contact` form works, `/gallery` grid + lightbox works, all existing routes (`/events`, `/menu/food`, `/menu/brunch`, `/menu/drinks`) still function, no console errors.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 — BLOCKS all user stories
- **Phase 3 (US1)**: Depends on Phase 2 (needs Carousel, Lightbox, siteContent, color variables)
- **Phase 4 (US2)**: Depends on Phase 2 (needs siteContent for Layout→Footer props) — can run alongside Phase 3
- **Phase 5 (US3)**: Depends on Phase 2 (needs Lightbox) — independent of Phases 3–4
- **Phase 6 (US4)**: Depends on Phase 2 (needs siteContent) — independent of Phases 3–5
- **Phase 7 (US5)**: Depends on Phase 2 (needs siteContent) — independent of Phases 3–6
- **Phase 8 (Polish)**: Depends on Phases 3–7 complete

### Parallel Opportunities Per Phase

**Phase 1**: T001, T002, T003 all parallel (different directories).

**Phase 2**: T006/T007 (Carousel jsx+css) parallel. T008/T009 (Lightbox jsx+css) parallel. T004 and T010 parallel with all of the above. T005 sequential (verify before coding against it).

**Phase 3**: T011 (Home.jsx) and T012 (Home.module.css) can be written together but Home.jsx depends on the CSS classes being defined.

**Phase 4**: T013 (Header.jsx) and T014 (Header.module.css) parallel. T016 (Footer.jsx) and T017 (Footer.module.css) parallel. T015 (Layout.jsx) depends on T016 being done first.

**Phase 5**: T018 and T019 parallel (Gallery.jsx and Gallery.module.css).

**Phase 6**: T020 and T021 parallel (About.jsx and About.module.css).

**Phase 7**: T022 and T023 parallel (Contact.jsx and Contact.module.css).

**Phase 8**: T024, T025, T026, T027 all parallel.

---

## Implementation Strategy

### MVP (User Story 1 only)

1. Phase 1: Setup stubs
2. Phase 2: Carousel, Lightbox, siteContent, variables
3. Phase 3: Full homepage (US1)
4. **STOP AND VALIDATE**: All 9 sections visible, carousels working, reviews + slideshow auto-advancing

### Incremental Delivery

1. Phases 1–2 → Shared components ready
2. Phase 3 → Full homepage (biggest visible win)
3. Phase 4 → Header + Footer polished
4. Phases 5–7 → Inner pages (Gallery, About, Contact)
5. Phase 8 → Scroll animations, lazy loading, smoke test

---

## Task Summary

| Phase | Tasks | Story | Can Parallel |
|---|---|---|---|
| Phase 1: Setup | T001–T003 | — | All |
| Phase 2: Foundational | T004–T010 | — | T004,T006–T010 |
| Phase 3: US1 (P1) | T011–T012 | US1 | T011+T012 together |
| Phase 4: US2 (P2) | T013–T017 | US2 | T013–T014, T016–T017 |
| Phase 5: US3 (P3) | T018–T019 | US3 | T018+T019 |
| Phase 6: US4 (P4) | T020–T021 | US4 | T020+T021 |
| Phase 7: US5 (P5) | T022–T023 | US5 | T022+T023 |
| Phase 8: Polish | T024–T028 | — | T024–T027 |

**Total tasks**: 28
**MVP scope**: Phases 1–3 (T001–T012, 12 tasks)
