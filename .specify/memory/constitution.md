# GameOn Sports Bar Constitution
<!-- Austin, Texas Sports Bar Website -->

## Core Principles

### I. Single Responsibility
Each React component and Node.js module has exactly one reason to change.
- `<Header />` owns only navigation and branding — no data fetching, no layout logic
- `<Footer />` owns only contact info, social links, and legal copy
- ESPN API calls are isolated in `src/services/espn.js` — no fetch logic lives in React components
- Page components compose smaller components; they do not contain business logic
- The Node.js backend exists solely to proxy ESPN API calls — it does not serve the React app in production

### II. Open/Closed
The site is open for extension, closed for modification of core layout.
- New pages are added by creating a new component under `src/pages/` and registering a route in `src/App.jsx` — `<Header />` and `<Footer />` are inherited from the shared layout, never copy-pasted
- New menu sections are added by dropping a new data file under `src/data/menu/` without touching existing menu components
- The ESPN service accepts a config object so endpoints can be extended without rewriting fetch logic

### III. Liskov Substitution
Any page component can substitute another inside the shared layout without breaking the site.
- All page components are rendered inside `<Layout />`, which wraps them with `<Header />` and `<Footer />`
- `<Layout />` renders any page component as `children` — page components have no knowledge of the layout around them
- `<Header />` and `<Footer />` are self-contained and render correctly regardless of which page is active

### IV. Interface Segregation
Components only depend on the props they actually use.
- `<Header />` receives only: `{ siteName, logoSrc, navLinks }`
- `<Footer />` receives only: `{ address, phone, hours, socialLinks, legalText }`
- ESPN service exposes narrow, purpose-built functions — components never handle raw ESPN API payloads
- Menu components receive only their own section data, not the full menu object

### V. Dependency Inversion
Page components depend on abstractions, not concrete implementations.
- Components call the ESPN service interface (`src/services/espn.js`), not raw `fetch` calls
- Image paths are resolved through `src/config/assets.js` — components never hard-code `/images/` paths
- Environment-specific values (API base URL) live in `.env` with the `VITE_` prefix — never inline in components

---

## VI. Mobile-First & Responsive Design (NON-NEGOTIABLE)

The website must be fully functional and visually correct on every screen size and aspect ratio — from small phones to large desktop monitors. Mobile experience is given equal priority to desktop.

### Breakpoints (enforced across all components and pages)

| Name     | Width          | Target devices                        |
|----------|----------------|---------------------------------------|
| mobile   | 320px – 479px  | Small phones (iPhone SE, Galaxy A)    |
| phablet  | 480px – 767px  | Large phones, landscape phones        |
| tablet   | 768px – 1023px | Tablets (iPad, Android tablet)        |
| desktop  | 1024px – 1439px| Laptops, small monitors               |
| wide     | 1440px+        | Large monitors, TV screens            |

### Rules

1. **Mobile-first CSS** — write base styles for mobile, then use `min-width` media queries to progressively enhance for larger screens. Never use `max-width`-only queries as the sole responsive strategy.
2. **No horizontal scroll** — at no viewport width from 320px to 1920px must any page produce horizontal overflow. `overflow-x: hidden` on the root is the last resort, not the first.
3. **Touch targets** — all tappable elements (links, buttons) must have a minimum touch target of 44×44px on mobile.
4. **Fluid typography** — use `clamp()` or relative units (`rem`, `em`) for font sizes. Never use fixed `px` font sizes that don't scale.
5. **Fluid layout** — use `max-width` + `margin: auto` for centered containers. Avoid fixed pixel widths on layout elements.
6. **Images** — all images must have `max-width: 100%` and `height: auto` so they never overflow their container.
7. **No content clipping** — text must never be clipped or truncated on small screens unless an explicit ellipsis is intentional and the full content is accessible elsewhere.
8. **Aspect-ratio safe** — layouts must not break on non-standard aspect ratios (e.g. 9:16 portrait, 21:9 ultrawide). Flexbox and Grid are preferred over absolute positioning for layout.
9. **Navigation** — on mobile (< 768px) the hamburger menu must be used. Desktop nav must collapse gracefully. Dropdown menus on mobile must expand inline, never float off-screen.
10. **Testing viewport** — every new page and component must be verified at 320px, 375px, 768px, 1024px, and 1440px before considered complete.

---

## Technology Stack (NON-NEGOTIABLE)

- **Frontend**: React.js (Vite), JavaScript (ES modules)
- **Backend**: Node.js + Express — used exclusively as an ESPN API proxy to keep API keys off the client
- **Styling**: CSS Modules — one `.module.css` file per component; no inline styles; no global class name collisions
- **Routing**: React Router v6 — all routes declared in `src/App.jsx`
- **State**: React built-in state (`useState`, `useEffect`) only — no external state library unless justified and approved
- All images must have descriptive `alt` attributes and `max-width: 100%; height: auto`
- All environment variables are prefixed `VITE_` (client) or unprefixed (server `.env`) — never commit `.env` to version control
- No inline styles — all styling through CSS Modules
- No fixed pixel widths on layout containers

---

## Governance

- This constitution supersedes all other practices and patterns on this project
- Any change to `<Header />`, `<Footer />`, or `<Layout />` requires explicit owner approval
- ESPN service function signatures are locked — breaking changes require a version bump and a migration note in `specs/espn-service.md`
- Structural changes (new top-level `src/` directory, new shared component) require updating `README.md`
- All development work must reference `specs/` for component contracts before implementation
- All new pages and components must pass the responsive design rules (Section VI) before being marked complete

**Version**: 1.2.0 | **Ratified**: 2026-03-28 | **Last Amended**: 2026-03-29
