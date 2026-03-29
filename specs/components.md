# Component Contracts

## `<Layout />` (`src/components/Layout/Layout.jsx`)

### Responsibility
Wraps every page with `<Header />` and `<Footer />`. This is the only place those two components are rendered — never inside a page component directly.

### Usage
```jsx
// src/App.jsx
<Layout>
  <Routes>
    <Route path="/"        element={<Home />} />
    <Route path="/menu"    element={<Menu />} />
    <Route path="/events"  element={<Events />} />
    <Route path="/gallery" element={<Gallery />} />
    <Route path="/about"   element={<About />} />
    <Route path="/contact" element={<Contact />} />
  </Routes>
</Layout>
```

### Props
| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | Page component rendered between Header and Footer |

---

## `<Header />` (`src/components/Header/Header.jsx`)

### Responsibility
Renders the site logo, primary navigation links, and a "Reserve a Table" CTA button. Handles mobile hamburger menu toggle internally.

### Props
| Prop | Type | Description |
|---|---|---|
| `siteName` | `string` | Display name shown next to the logo |
| `logoSrc` | `string` | Path to the logo image (resolved via `config/assets.js`) |
| `navLinks` | `NavLink[]` | Array of navigation items |

```js
// NavLink shape
{ label: string, href: string, active: boolean }
```

### Data source
Props are populated from `src/data/nav.json`. Update nav links there — no component change needed.

### Rules
- Rendered only inside `<Layout />` — never imported into a page component
- Changes to markup or behavior require owner approval (see constitution)

---

## `<Footer />` (`src/components/Footer/Footer.jsx`)

### Responsibility
Renders the bar's address, phone number, operating hours, social media links, and copyright line.

### Props
| Prop | Type | Description |
|---|---|---|
| `address` | `string` | Street address |
| `phone` | `string` | Phone number |
| `hours` | `object` | `{ [day: string]: string }` |
| `socialLinks` | `SocialLink[]` | Array of social media entries |
| `legalText` | `string` | Copyright line |

```js
// SocialLink shape
{ platform: string, url: string, icon: string }
```

### Data source
Props are populated from `src/data/footer.json`. Update address, hours, phone, or social links there — no component change needed.

### Example data (`src/data/footer.json`)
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
    { "platform": "Instagram", "url": "https://instagram.com/gameonaustintx", "icon": "icons/instagram.svg" },
    { "platform": "Facebook",  "url": "https://facebook.com/gameonaustintx",  "icon": "icons/facebook.svg"  },
    { "platform": "X",         "url": "https://x.com/gameonaustintx",         "icon": "icons/x.svg"         }
  ],
  "legalText": "© 2026 GameOn Sports Bar. All rights reserved."
}
```

### Rules
- Rendered only inside `<Layout />` — never imported into a page component
- Changes to markup require owner approval (see constitution)
