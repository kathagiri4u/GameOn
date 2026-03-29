# Contract: `<Header />`

**File**: `client/src/components/Header/Header.jsx`
**Locked**: Yes — changes require owner approval (see constitution)

---

## Props Interface

```js
Header.propTypes = {
  siteName: PropTypes.string.isRequired,
  logoSrc:  PropTypes.string.isRequired,
  navLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href:  PropTypes.string.isRequired,
    })
  ).isRequired,
}
```

## Rendered Output (contract)

| Element | Condition | Behaviour |
|---|---|---|
| Logo `<img>` | Always | `src={logoSrc}`, `alt="Game On Bar & Grill logo"` |
| Business name | Always | Visible text — also serves as logo fallback if image fails |
| Nav links | Always | One `<NavLink>` per item in `navLinks`; React Router applies active class automatically |
| "Reserve a Table" CTA | Always | `<a>` or `<button>` linking to `/contact` |
| Hamburger icon | Viewport < 768px | Toggles nav visibility via `useState` |
| Nav list | Desktop: always visible; Mobile: hidden until hamburger tapped | |

## CSS Module Classes (contract)

| Class | Purpose |
|---|---|
| `.header` | Root element — black background, full width, fixed or sticky |
| `.nav` | Flex container for nav links |
| `.navOpen` | Applied to `.nav` when mobile menu is open |
| `.cta` | "Reserve a Table" button — red background, white text |
| `.hamburger` | Mobile-only toggle button |

## Accessibility Requirements

- Logo image must have `alt="Game On Bar & Grill logo"`
- Hamburger button must have `aria-label="Toggle navigation"` and `aria-expanded={menuOpen}`
- Nav must be a `<nav>` element with `aria-label="Main navigation"`
- Active nav link must have `aria-current="page"`
