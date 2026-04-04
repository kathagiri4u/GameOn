# Quickstart: Full Site Redesign

**Branch**: `003-site-redesign`
**Date**: 2026-04-04

---

## Dev Setup

```bash
# Start client (from repo root)
cd client && npm run dev

# Start server (only needed for Events page)
cd server && npm run dev
```

Client runs at `http://localhost:5173`.

---

## New Files This Feature Adds

```text
client/src/
├── data/site/
│   └── siteContent.js              ← Single source of truth for contact, hours, reviews, story
├── components/
│   ├── Carousel/
│   │   ├── Carousel.jsx
│   │   └── Carousel.module.css
│   └── Lightbox/
│       ├── Lightbox.jsx
│       └── Lightbox.module.css
├── assets/images/
│   └── gallery/                    ← Drop gallery photos here (JPG/PNG/WEBP)
└── pages/
    ├── Home/
    │   ├── Home.jsx                ← Full multi-section homepage (replaces existing)
    │   └── Home.module.css         ← New section styles added
    ├── About/
    │   ├── About.jsx               ← Replaces placeholder
    │   └── About.module.css
    ├── Contact/
    │   ├── Contact.jsx             ← Replaces placeholder
    │   └── Contact.module.css
    └── Gallery/
        ├── Gallery.jsx             ← Replaces placeholder
        └── Gallery.module.css
```

---

## Updated Files

```text
client/src/styles/variables.css          ← Add --color-cream: #f5efe0
client/src/components/Header/Header.jsx  ← Add social icons; update Reserve CTA
client/src/components/Header/Header.module.css
client/src/components/Footer/Footer.jsx  ← Hours summary + quick links + copyright
client/src/components/Footer/Footer.module.css
client/src/components/Layout/Layout.jsx  ← Pass siteContent props to Footer
```

---

## How to Update Site Content

All business info lives in one file: `client/src/data/site/siteContent.js`

### Update hours
```js
export const HOURS = [
  { day: 'Monday', open: null, close: null, closed: true },
  { day: 'Tuesday', open: '4:00 PM', close: '11:00 PM', closed: false },
  // ... etc
]
```

### Replace placeholder reviews with real ones
```js
export const REVIEWS = [
  { id: 1, name: 'Real Name', stars: 5, text: 'Actual review text here...' },
  // ...
]
```

### Update happy hour
```js
export const HAPPY_HOUR = {
  days: 'Tuesday – Friday',
  times: '4:00 PM – 7:00 PM',
  deals: ['$2 off all drafts & signature cocktails', '$2 off select appetizers'],
}
```

---

## How to Add Gallery Photos

1. Place photos in `client/src/assets/images/gallery/`
2. Accepted formats: `.jpg`, `.jpeg`, `.png`, `.webp`
3. Recommended dimensions: at least 800×600px (4:3 ratio)
4. Photos are auto-detected via `import.meta.glob` — no code changes needed
5. Homepage preview shows the first 6 alphabetically; full gallery shows all

---

## How to Update "Our Story" / About Copy

Edit the `STORY` export in `siteContent.js`:
- `STORY.short` — appears on the homepage Story section
- `STORY.full` — appears on the /about page
- `STORY.space` — "Our Space" blurb on /about

---

## Smoke Test Checklist

After implementation, verify:
- [ ] `http://localhost:5173/` — all 9 sections visible, hero video plays
- [ ] Scroll down: Welcome → Feature Highlight → Happy Hour → Story → Slideshow → Gallery → Reviews → Location
- [ ] Slideshow auto-advances every 5s, dots work, pauses on hover
- [ ] Reviews carousel auto-advances, dots work
- [ ] Gallery preview: 6 tiles visible, clicking one opens lightbox; keyboard nav works (← → Esc)
- [ ] Location section: map iframe loads, address shows, hours table correct
- [ ] `/about` — Story, Space, Employment sections present (no "Coming soon")
- [ ] `/contact` — form, map, hours, address, phone, email present
- [ ] `/gallery` — full grid, lightbox works
- [ ] Mobile at 320px: no horizontal scroll, all sections readable, 44px touch targets
- [ ] Header: social icons visible (desktop), Reserve CTA present
- [ ] Footer: hours summary, quick links, copyright line
- [ ] All existing routes work: `/events`, `/menu/food`, `/menu/brunch`, `/menu/drinks`
