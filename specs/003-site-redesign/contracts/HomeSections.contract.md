# Component Contracts: Homepage Sections

All sections are rendered inline inside `Home.jsx` as named sub-components or direct JSX. No external props — each section reads from `siteContent.js` imports at the top of `Home.jsx`.

---

## HeroSection
*No props. Reads: VIDEO_ID constant (existing), CTA routes hardcoded.*

Renders:
- YouTube iframe background (existing)
- Dark overlay
- H1 heading + tagline
- Two CTA buttons: "See Upcoming Events" → `/events`, "View Menu" → `/menu/food`
- Play/Pause toggle (existing)

---

## WelcomeSection
*No props. Static copy.*

Renders:
- Section heading: "Welcome to GameOn Bar & Grill"
- 1–2 sentence hospitality copy
- "Learn More" button → `/about`

CSS: alternating dark background (`#111`), centered text, `max-width: 700px` content column.

---

## FeatureSection
*No props. Promotes the Events calendar.*

Renders:
- Background: `--color-red-deep` with subtle texture or grain overlay (CSS only)
- Eyebrow label: "LIVE SPORTS · EVERY GAME"
- H2 heading: "Never Miss a Game"
- Subheading: "Check what's playing at GameOn this week."
- CTA button: "See Upcoming Events" → `/events`

---

## HappyHourSection
*Reads: `HAPPY_HOUR` from siteContent.js*

Renders:
- Background: dark charcoal (`#111`)
- Eyebrow label: "DAILY SPECIALS"
- H2 heading: "Happy Hour"
- Days + times (from `HAPPY_HOUR.days`, `HAPPY_HOUR.times`)
- Deal list: `HAPPY_HOUR.deals[]` as bullet items
- Optional: decorative horizontal divider in `--color-red-bright`

---

## StorySection
*Reads: `STORY.short` from siteContent.js*

Renders:
- Two-column layout on desktop (≥768px): text left, image right (logo or venue photo)
- Stacked on mobile
- H2 heading: "Our Story"
- Paragraph: `STORY.short`
- "Read More" link → `/about`

---

## SlideshowSection
*Reads: `SLIDESHOW[]` from siteContent.js*

Renders:
- `<Carousel>` component with `SLIDESHOW` items
- Each slide: heading, subheading, CTA button
- Background: full-width dark section with red accent on active dot

---

## GalleryPreviewSection
*Reads: first 6 images from `import.meta.glob('../assets/images/gallery/*')`*

Renders:
- H2 heading: "A Look Inside"
- 3×2 grid (desktop) / 2×3 grid (tablet) / 2×2+scroll (mobile)
- Each image: `aspect-ratio: 4/3`, `object-fit: cover`, clickable → opens `<Lightbox>`
- "View Full Gallery" button → `/gallery`
- If 0 images: 6 placeholder tiles (dark gradient with camera icon or "Photo Coming Soon" text)

---

## ReviewsSection
*Reads: `REVIEWS[]` from siteContent.js*

Renders:
- H2 heading: "What Our Guests Say"
- `<Carousel>` component with `REVIEWS` items
- Each review card: reviewer name, 5 filled star icons (★★★★★), review text
- Background: `--color-red-deep` tint

---

## LocationSection
*Reads: `CONTACT`, `HOURS` from siteContent.js*

Renders:
- H2 heading: "Find Us"
- Two-column layout on desktop: left = address/hours/contact, right = map embed
- Address with "Get Directions" link (opens Google Maps in new tab)
- Phone: `<a href="tel:+15129864010">`
- Email: `<a href="mailto:info@thegameonbar.com">`
- Hours table: day → "Closed" or "open – close"
- Google Maps `<iframe>` embed (no API key required, responsive wrapper)
- Stacked single column on mobile

---

## Section Wrapper Pattern

Every section uses a consistent wrapper pattern:

```jsx
<section className={styles.section}>
  <div className={styles.container}>
    {/* content */}
  </div>
</section>
```

`.section`: `padding: var(--space-xl) var(--space-lg)` on mobile, `var(--space-xl)` on desktop
`.container`: `max-width: 1200px; margin: 0 auto`

Alternating backgrounds: odd sections → `#000`, even sections → `#111`.
