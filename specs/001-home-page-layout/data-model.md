# Data Model: Home Page with Header and Footer

**Branch**: `001-home-page-layout` | **Date**: 2026-03-28

All data for this feature is static — stored in JSON files under `client/src/data/`. No database or API is involved.

---

## Entities

### NavLink

Represents a single navigation item in the header.

| Field | Type | Required | Validation |
|---|---|---|---|
| `label` | string | yes | Non-empty; max 20 chars |
| `href` | string | yes | Valid relative path (e.g. `/menu`) |
| `active` | boolean | yes | True for the currently active route |

**Source file**: `client/src/data/nav.json`

```json
[
  { "label": "Home",    "href": "/",        "active": true  },
  { "label": "Menu",    "href": "/menu",    "active": false },
  { "label": "Events",  "href": "/events",  "active": false },
  { "label": "Gallery", "href": "/gallery", "active": false },
  { "label": "About",   "href": "/about",   "active": false },
  { "label": "Contact", "href": "/contact", "active": false }
]
```

**State transitions**: The `active` field is not read from the JSON at runtime — React Router's `<NavLink>` component applies an active class automatically based on the current URL. The `active` field in the JSON is documentation only.

---

### SocialLink

Represents one social media entry in the footer.

| Field | Type | Required | Validation |
|---|---|---|---|
| `platform` | string | yes | Human-readable name (e.g. `"Instagram"`) |
| `url` | string | yes | Full external URL |
| `icon` | string | yes | Asset key — resolved via `config/assets.js` |

---

### FooterData

The complete data shape consumed by `<Footer />`. Sourced from `client/src/data/footer.json`.

| Field | Type | Required | Notes |
|---|---|---|---|
| `address` | string | yes | Full street address |
| `phone` | string | yes | Formatted as `(NXX) NXX-XXXX` |
| `hours` | object | yes | Keys are full day names (Monday–Sunday); values are time range strings or `"Closed"` |
| `socialLinks` | SocialLink[] | yes | Ordered array |
| `legalText` | string | yes | Copyright line |

**Confirmed data** (`client/src/data/footer.json`):

```json
{
  "address": "15609 Ronald W Reagan Blvd A-100, Leander, TX 78641",
  "phone": "(512) 986-4010",
  "hours": {
    "Monday":    "Closed",
    "Tuesday":   "4:00 PM – 11:00 PM",
    "Wednesday": "4:00 PM – 11:00 PM",
    "Thursday":  "4:00 PM – 12:00 AM",
    "Friday":    "4:00 PM – 12:00 AM",
    "Saturday":  "4:00 PM – 12:00 AM",
    "Sunday":    "4:00 PM – 11:00 PM"
  },
  "socialLinks": [
    { "platform": "Instagram", "url": "https://www.instagram.com/gameonbaratx?igsh=dzMzMWNoZTM2dG1i", "icon": "ICON_INSTAGRAM" },
    { "platform": "Facebook",  "url": "https://facebook.com/gameonaustintx",  "icon": "ICON_FACEBOOK"  },
    { "platform": "X",         "url": "https://x.com/gameonaustintx",         "icon": "ICON_X"         }
  ],
  "legalText": "© 2026 Game On Bar & Grill. All rights reserved."
}
```

> **Note**: Social media URLs are placeholders. Owner to confirm final profile URLs before launch.

---

### BrandAssets

Managed via `client/src/config/assets.js`. Not a runtime data entity — a compile-time path registry.

| Key | Asset | Status |
|---|---|---|
| `LOGO` | `assets/images/logo/gameon-logo.png` | To be sourced from existing site |
| `ICON_INSTAGRAM` | `assets/images/icons/instagram.svg` | Standard SVG icon |
| `ICON_FACEBOOK` | `assets/images/icons/facebook.svg` | Standard SVG icon |
| `ICON_X` | `assets/images/icons/x.svg` | Standard SVG icon |

---

## CSS Design Tokens

Defined once in `client/src/styles/variables.css`, consumed by all CSS Modules.

| Token | Value | Usage |
|---|---|---|
| `--color-black` | `#000000` | Header/footer background |
| `--color-red-deep` | `#3E0603` | Hover states, subtle accents |
| `--color-red-mid` | `#880b23` | Active nav indicator, borders |
| `--color-red-bright` | `#cd0000` | CTA button, highlight accents |
| `--color-white` | `#ffffff` | All text, nav links |
| `--font-primary` | `'Graduate', sans-serif` | Headings, nav, CTA |
| `--font-secondary` | `'Alegreya Sans SC', sans-serif` | Body, footer text |
| `--nav-height` | `72px` | Consistent header height across breakpoints |
