# Tasks: Home Page with Header and Footer

**Input**: Design documents from `specs/001-home-page-layout/`
**Prerequisites**: plan.md ✓ spec.md ✓ research.md ✓ data-model.md ✓ contracts/ ✓ quickstart.md ✓

**Tests**: Not explicitly requested in spec — no test tasks generated.

**Organization**: Tasks grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: User story this task belongs to (US1, US2, US3)

---

## Phase 1: Setup

**Purpose**: Initialize the Vite + React project and create the folder structure defined in plan.md.

- [x] T001 Initialize Vite + React project in `client/` with `npm create vite@latest client -- --template react`
- [x] T002 Install dependencies: `react-router-dom`, `prop-types` in `client/`
- [x] T003 [P] Create folder structure: `client/src/components/`, `client/src/pages/`, `client/src/data/`, `client/src/config/`, `client/src/assets/images/logo/`, `client/src/assets/images/icons/`, `client/src/styles/`
- [x] T004 [P] Configure Vitest and React Testing Library in `client/vite.config.js` and `client/package.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared tokens, data files, and asset resolver that ALL components depend on. Must be complete before any user story work begins.

**⚠️ CRITICAL**: No component work can begin until this phase is complete.

- [x] T005 Create brand CSS custom properties in `client/src/styles/variables.css` — define `--color-black: #000000`, `--color-red-deep: #3E0603`, `--color-red-mid: #880b23`, `--color-red-bright: #cd0000`, `--color-white: #ffffff`, `--font-primary: 'Graduate', sans-serif`, `--font-secondary: 'Alegreya Sans SC', sans-serif`, `--nav-height: 72px`
- [x] T006 [P] Create CSS reset and body defaults in `client/src/styles/global.css` — import `variables.css`, set `body` background to `var(--color-black)`, color to `var(--color-white)`, font to `var(--font-secondary)`, box-sizing border-box, margin 0
- [x] T007 Create asset path resolver in `client/src/config/assets.js` — export `LOGO`, `ICON_INSTAGRAM`, `ICON_FACEBOOK`, `ICON_X` using Vite's `new URL('../assets/images/...', import.meta.url).href` pattern
- [x] T008 [P] Place logo image at `client/src/assets/images/logo/gameon-logo.png` (source from `https://www.thegameonbar.com/`) and social icons at `client/src/assets/images/icons/instagram.svg`, `facebook.svg`, `x.svg`
- [x] T009 Create navigation data file `client/src/data/nav.json` with entries: Home `/`, Menu `/menu`, Events `/events`, Gallery `/gallery`, About `/about`, Contact `/contact`
- [x] T010 [P] Create footer data file `client/src/data/footer.json` with confirmed data — address: `15609 Ronald W Reagan Blvd A-100, Leander, TX 78641`, phone: `(512) 986-4010`, hours (Mon Closed, Tue–Wed 4 PM–11 PM, Thu–Sat 4 PM–12 AM, Sun 4 PM–11 PM), social links (placeholder URLs), legalText: `© 2026 Game On Bar & Grill. All rights reserved.`

**Checkpoint**: Foundation ready — component implementation can begin. ✓

---

## Phase 3: User Story 1 — First-Time Visitor Identifies the Business (Priority: P1) 🎯 MVP

**Goal**: Visitor sees the logo, business name, address, phone, and hours without scrolling past the header and footer.

**Independent Test**: Open the home page. Without any prior knowledge of the business, locate the business name in the header and the address + phone number in the footer within 10 seconds.

- [x] T011 [US1] Create `<Layout />` component in `client/src/components/Layout/Layout.jsx`
- [x] T012 [P] [US1] Create `client/src/components/Layout/Layout.module.css`
- [x] T013 [US1] Create `<Header />` component in `client/src/components/Header/Header.jsx`
- [x] T014 [P] [US1] Create `client/src/components/Header/Header.module.css`
- [x] T015 [US1] Create `<Footer />` component in `client/src/components/Footer/Footer.jsx`
- [x] T016 [P] [US1] Create `client/src/components/Footer/Footer.module.css`
- [x] T017 [US1] Create placeholder `<Home />` page in `client/src/pages/Home/Home.jsx`
- [x] T018 [US1] Wire `client/src/App.jsx` with BrowserRouter, Layout, and routes
- [x] T019 [US1] Update `client/src/main.jsx` — import `global.css`, render `<App />`

**Checkpoint**: `npm run dev` shows the home page with the branded header (logo + name) and footer (address, phone, hours). US1 is fully functional. ✓

---

## Phase 4: User Story 2 — Returning Customer Navigates to a Section (Priority: P2)

**Goal**: All nav links in the header are clickable; active link is highlighted; mobile hamburger menu works.

**Independent Test**: Click every nav link — each loads a placeholder page without error. On a mobile viewport, tap the hamburger — nav links expand and are tappable. Click the logo — returns to home page.

- [x] T020 [US2] Nav links rendered as React Router `<NavLink>` with logo linking to `/` and CTA button — implemented in Header.jsx
- [x] T021 [US2] Mobile hamburger toggle with `useState`, `aria-expanded`, `navOpen` class — implemented in Header.jsx
- [x] T022 [US2] Responsive nav styles — mobile collapse, hamburger, active link highlight — in Header.module.css
- [x] T023 [US2] All routes registered in `client/src/App.jsx`
- [x] T024 [P] [US2] Placeholder pages created for Menu, Events, Gallery, About, Contact

**Checkpoint**: All 6 nav links work, mobile hamburger toggles correctly, logo click returns to home. US2 fully functional. ✓

---

## Phase 5: User Story 3 — Customer Finds Social Media and Contact Info (Priority: P3)

**Goal**: Social media icons in footer open correct profiles in a new tab.

**Independent Test**: Click each social icon in the footer — each opens the correct Game On profile in a new browser tab.

- [x] T025 [US3] Social media icons rendered with `target="_blank"`, `rel="noopener noreferrer"`, `aria-label` — implemented in Footer.jsx
- [x] T026 [US3] Social icon styles — flex row, circular border, hover highlight — in Footer.module.css

**Checkpoint**: All 3 social icons visible in footer. US3 fully functional. ✓

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, responsive layout, and final validation across all user stories.

- [x] T027 [P] Accessibility in Header — `<nav aria-label>`, `aria-current`, `aria-expanded`, `aria-controls`
- [x] T028 [P] Accessibility in Footer — `<footer role="contentinfo">`, `aria-label` on phone/social links, section headings
- [x] T029 Footer responsive grid — single column mobile, two-column tablet, three-column desktop
- [x] T030 All `<img>` tags audited — `alt="Game On Bar & Grill logo"` and `alt={platform}` confirmed
- [x] T031 Production build passes — `npm run build` ✓ (240 kB JS, 5 kB CSS, 0 errors)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — can start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 — **blocks all component work**
- **Phase 3 (US1)**: Depends on Phase 2 — MVP deliverable
- **Phase 4 (US2)**: Depends on Phase 3 (needs Header and Layout to exist)
- **Phase 5 (US3)**: Depends on Phase 3 (needs Footer to exist) — can run in parallel with Phase 4
- **Phase 6 (Polish)**: Depends on Phases 3, 4, 5 complete

### User Story Dependencies

- **US1 (P1)**: Depends on Foundational only — no other story dependencies
- **US2 (P2)**: Depends on US1 (extends Header component)
- **US3 (P3)**: Depends on US1 (extends Footer component) — independent of US2

### Parallel Opportunities

- T003, T004 can run in parallel (Phase 1)
- T006, T007, T008, T010 can run in parallel with T005 (Phase 2)
- T012, T014, T016 (CSS Modules) can run in parallel with their JSX counterparts
- T024 (placeholder pages) can run in parallel within Phase 4
- T027, T028 can run in parallel (Phase 6)
- US2 and US3 can be worked in parallel after US1 is complete

---

## Notes

- Social media URLs in `footer.json` are placeholders — owner to confirm before launch
- Logo asset (`gameon-logo.png`) must be placed at `client/src/assets/images/logo/` — sourced from owner or existing site
- All 31 tasks complete — implementation done ✓
