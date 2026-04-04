# Data Model: Full Site Redesign

**Feature**: 003-site-redesign
**Phase**: 1 — Design & Contracts
**Date**: 2026-04-04

---

## Entities

All entities below are defined in `client/src/data/site/siteContent.js` and consumed by page components via named imports.

---

### ContactInfo

| Field | Type | Description |
|---|---|---|
| `name` | `string` | Business name ("GameOn Bar & Grill") |
| `address.street` | `string` | Street address |
| `address.city` | `string` | City |
| `address.state` | `string` | State abbreviation |
| `address.zip` | `string` | ZIP code |
| `address.full` | `string` | Full formatted address (single string) |
| `address.googleMapsUrl` | `string` | Google Maps deep link for "Get Directions" |
| `phone.display` | `string` | Human-readable phone ("(512) 986-4010") |
| `phone.tel` | `string` | `tel:` href value ("+15129864010") |
| `email` | `string` | Contact email address |
| `social.instagram` | `string` | Instagram profile URL |
| `social.facebook` | `string` | Facebook profile URL |

---

### HoursEntry

One entry per day of the week.

| Field | Type | Description |
|---|---|---|
| `day` | `string` | Day name ("Monday" … "Sunday") |
| `open` | `string \| null` | Opening time ("4:00 PM") or `null` if closed |
| `close` | `string \| null` | Closing time ("11:00 PM") or `null` if closed |
| `closed` | `boolean` | `true` if the business is closed that day |

**Array**: `HOURS` — `HoursEntry[]` (7 entries, Monday first)

---

### HappyHour

| Field | Type | Description |
|---|---|---|
| `days` | `string` | Human-readable day range ("Tuesday – Friday") |
| `times` | `string` | Time window ("4:00 PM – 7:00 PM") |
| `deals` | `string[]` | Array of deal descriptions |

---

### Review

| Field | Type | Description |
|---|---|---|
| `id` | `number` | Unique identifier |
| `name` | `string` | Reviewer's name |
| `stars` | `number` | Rating (always 5 for displayed reviews) |
| `text` | `string` | Review body text (kept under 200 chars for carousel display) |

**Array**: `REVIEWS` — `Review[]` (3–5 entries)

---

### SlideshowSlide

| Field | Type | Description |
|---|---|---|
| `id` | `number` | Unique identifier |
| `heading` | `string` | Primary slide heading |
| `subheading` | `string` | Supporting line below heading |
| `cta.label` | `string` | Button label |
| `cta.href` | `string` | Internal route (e.g., `/menu/food`) |

**Array**: `SLIDESHOW` — `SlideshowSlide[]` (3 entries)

---

### Story

| Field | Type | Description |
|---|---|---|
| `short` | `string` | 1–2 sentence version for homepage section |
| `full` | `string` | Multi-paragraph version for /about page |
| `space` | `string` | "Our Space" blurb for /about page |

---

### Employment

| Field | Type | Description |
|---|---|---|
| `heading` | `string` | Section heading |
| `body` | `string` | Recruitment pitch paragraph |
| `cta.label` | `string` | Button label |
| `cta.href` | `string` | Link (mailto: or external jobs page) |

---

## Gallery Images

Gallery images are file-system driven — no data model needed. The `<Gallery />` page component uses Vite's `import.meta.glob` to load all images from `client/src/assets/images/gallery/`. Each resolved entry provides a URL string used as the `src` in `<img>` tags.

**Shape used at runtime**:

| Field | Type | Description |
|---|---|---|
| `src` | `string` | Resolved asset URL |
| `alt` | `string` | Derived from filename (snake_case → "Snake Case") or generic fallback |

---

## Component Data Flow

```
siteContent.js (CONTACT, HOURS, HAPPY_HOUR, REVIEWS, STORY, SLIDESHOW, EMPLOYMENT)
    │
    ├─► Layout.jsx
    │       └─► Footer.jsx (address, phone, hours, socialLinks, legalText)
    │
    ├─► Home.jsx
    │       ├─► HeroSection       — YouTube video, CTA buttons
    │       ├─► WelcomeSection    — static copy
    │       ├─► FeatureSection    — events CTA (SLIDESHOW[2])
    │       ├─► HappyHourSection  — HAPPY_HOUR
    │       ├─► StorySection      — STORY.short
    │       ├─► SlideshowSection  — SLIDESHOW[]
    │       ├─► GalleryPreview    — first 6 gallery images (import.meta.glob)
    │       ├─► ReviewsSection    — REVIEWS[]
    │       └─► LocationSection   — CONTACT, HOURS
    │
    ├─► About.jsx
    │       ├─► AboutHero
    │       ├─► StorySection      — STORY.full
    │       ├─► SpaceSection      — STORY.space
    │       └─► EmploymentSection — EMPLOYMENT
    │
    └─► Contact.jsx
            ├─► ContactInfo       — CONTACT, HOURS
            ├─► MapEmbed          — CONTACT.address
            └─► ContactForm       — client-side only, no data model
```
