# Research: Home Page with Header and Footer

**Branch**: `001-home-page-layout` | **Date**: 2026-03-28

---

## 1. Brand Assets — Logo and Color Palette

**Decision**: Source logo directly from the existing Game On website (`https://www.thegameonbar.com/`) and encode the confirmed color palette as CSS custom properties in `styles/variables.css`.

**Rationale**: The owner confirmed this is a replacement for the existing site, so brand continuity is required. CSS custom properties allow the palette to be updated in one place and consumed by all component CSS Modules.

**Color palette confirmed from existing site**:

| Token | Hex | Usage |
|---|---|---|
| `--color-black` | `#000000` | Primary background (header, footer, page body) |
| `--color-red-deep` | `#3E0603` | Deep maroon — hover states, subtle accents |
| `--color-red-mid` | `#880b23` | Primary brand red — borders, active nav states |
| `--color-red-bright` | `#cd0000` | CTA button background, highlight accents |
| `--color-white` | `#ffffff` | All body text, nav links, logo text fallback |

**Alternatives considered**: Hard-coding hex values directly in CSS Modules — rejected because updating brand colors would require touching every component file.

---

## 2. Mobile Navigation — Hamburger Menu Pattern

**Decision**: Implement hamburger menu toggle using React `useState` — no external library.

**Rationale**: The constitution mandates React built-in state only (`useState`, `useEffect`) unless justified. A simple boolean `isOpen` state toggling a CSS class is sufficient for a two-state mobile menu. No animation library needed.

**Pattern**:
```jsx
const [menuOpen, setMenuOpen] = useState(false);
// Toggle button sets menuOpen; nav receives className conditionally
```

**Alternatives considered**:
- Headless UI / Radix UI — rejected; overkill for a single toggle; adds external dependency
- CSS-only checkbox hack — rejected; not accessible, not React idiomatic

---

## 3. Responsive Layout Strategy

**Decision**: Mobile-first CSS using CSS custom properties and standard media queries inside CSS Modules. Breakpoints: 320px (base), 768px (tablet), 1024px (desktop).

**Rationale**: Mobile-first ensures the smallest screens work first, then progressively enhance. No CSS framework needed — the layout is simple enough (flexbox nav row → stacked column on mobile).

**Header responsive behavior**:
- Desktop (≥1024px): Logo left, nav links center/right, CTA button far right — single flex row
- Tablet (768–1023px): Logo left, hamburger icon right — nav hidden until toggled
- Mobile (<768px): Same as tablet

**Footer responsive behavior**:
- Desktop: Three-column grid — address/hours | social links | copyright
- Mobile: Single column stack

**Alternatives considered**: Tailwind CSS — rejected; constitution mandates CSS Modules; adds build complexity without sufficient benefit for this feature scope.

---

## 4. Data Loading Pattern — Static JSON

**Decision**: Import `nav.json` and `footer.json` directly as ES module imports in `App.jsx`, then pass as props to `<Layout />` → `<Header />` / `<Footer />`.

**Rationale**: The data is static (no API call needed for nav or footer). Direct ES module import is zero-latency, works with Vite's tree-shaking, and keeps components purely presentational — they receive props, they don't fetch.

**Pattern**:
```js
import navData from './data/nav.json';
import footerData from './data/footer.json';
// Pass down as props through <Layout />
```

**Alternatives considered**:
- `useEffect` + `fetch` from a local endpoint — rejected; unnecessary async complexity for static data
- React Context for nav/footer data — rejected; only consumed by Layout, no need for global state

---

## 5. Asset Path Resolution

**Decision**: `src/config/assets.js` exports named constants for each image path, resolved relative to `src/assets/`. Vite handles the final URL transformation at build time.

**Rationale**: Constitution principle V (Dependency Inversion) requires components never hard-code `/images/` paths. Centralising paths in `assets.js` means a logo rename requires one edit, not a component change.

**Pattern**:
```js
// src/config/assets.js
export const LOGO = new URL('../assets/images/logo/gameon-logo.png', import.meta.url).href;
export const ICON_INSTAGRAM = new URL('../assets/images/icons/instagram.svg', import.meta.url).href;
```

**Alternatives considered**: Importing images directly at the component level — rejected; violates Dependency Inversion principle.

---

## 6. Testing Strategy

**Decision**: Vitest + React Testing Library. One `*.test.jsx` file per component. Tests cover: renders without crash, correct text content, nav link count, mobile toggle behavior, footer data display.

**Rationale**: Vitest integrates natively with Vite (zero additional config). RTL tests components from a user perspective (what's visible) rather than implementation details.

**Key tests per component**:

| Component | Tests |
|---|---|
| `<Header />` | Renders logo alt text; renders all nav links; CTA button visible; hamburger visible on mobile viewport; menu expands on toggle |
| `<Footer />` | Renders address; renders phone; renders all 7 days of hours; Monday shows "Closed"; social links open in `_blank`; copyright visible |
| `<Layout />` | Renders Header and Footer; renders children between them |

---

## All NEEDS CLARIFICATION Items Resolved

No NEEDS CLARIFICATION markers were present in the spec. All research items above were pre-emptive best-practice resolutions. Research phase complete.
