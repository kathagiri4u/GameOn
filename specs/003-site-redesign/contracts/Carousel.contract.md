# Component Contract: Carousel

**Used by**: `SlideshowSection` (3 slides), `ReviewsSection` (3–5 reviews)
**File**: `client/src/components/Carousel/Carousel.jsx`

---

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `items` | `any[]` | Yes | Array of items to display. Length ≥ 1. |
| `renderItem` | `(item, index) => ReactNode` | Yes | Render function for each slide |
| `autoPlayMs` | `number` | No | Auto-advance interval in ms. Default: `5000`. Pass `0` to disable. |
| `className` | `string` | No | CSS class applied to the carousel wrapper |

---

## Behavior

- Renders one item at a time (active index via `useState`)
- Auto-advances every `autoPlayMs` ms via `setInterval`
- Pauses auto-advance when user hovers over the carousel
- Resumes auto-advance when hover ends
- Dot indicators: one dot per item; active dot is visually distinct
- Prev/Next buttons: clicking wraps around (last → first, first → last)
- Swipe support is NOT required (buttons + dots are sufficient per spec)

## Accessibility

- Wrapper has `role="region"` and `aria-label` (caller provides via className or wrapping element)
- Dots have `aria-label="Slide N of M"` and `aria-current="true"` on active dot
- Prev/Next buttons have `aria-label="Previous"` / `aria-label="Next"`
- Auto-play pause: add `aria-live="polite"` on content area so screen readers announce changes

---

## CSS Classes (in Carousel.module.css)

| Class | Purpose |
|---|---|
| `.carousel` | Outer wrapper — `position: relative`, `overflow: hidden` |
| `.track` | Slides container — CSS transition on active item visibility |
| `.slide` | Individual slide wrapper |
| `.dots` | Dot navigation row |
| `.dot` | Individual dot — 10×10px circle |
| `.dotActive` | Active dot — filled, bright red |
| `.prevBtn`, `.nextBtn` | Prev/Next arrow buttons — 44×44px touch target |
