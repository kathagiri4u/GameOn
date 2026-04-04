# Component Contract: Lightbox

**Used by**: `Gallery.jsx`, `GalleryPreview` section in `Home.jsx`
**File**: `client/src/components/Lightbox/Lightbox.jsx`

---

## Props

| Prop | Type | Required | Description |
|---|---|---|---|
| `images` | `{ src: string, alt: string }[]` | Yes | Array of images |
| `startIndex` | `number` | Yes | Which image to show first (0-based) |
| `onClose` | `() => void` | Yes | Called when user closes the lightbox |

---

## Behavior

- Renders as `position: fixed; inset: 0; z-index: 1000` overlay
- Shows one image at a time (current index in local state, initialized to `startIndex`)
- Prev/Next navigation: wraps around
- Close: clicking backdrop, clicking ✕ button, or pressing Escape
- Arrow keys (← →) navigate prev/next
- Keyboard listener added on mount via `useEffect`, removed on unmount
- Shows current position: "3 / 9"

## Accessibility

- `role="dialog"` on overlay, `aria-modal="true"`, `aria-label="Image lightbox"`
- Focus is trapped inside the overlay while open
- Close button has `aria-label="Close lightbox"`
- Image `alt` text passed through from `images` array

---

## CSS Classes (in Lightbox.module.css)

| Class | Purpose |
|---|---|
| `.overlay` | Full-screen fixed backdrop (`rgba(0,0,0,0.92)`) |
| `.content` | Centered image + controls container |
| `.image` | The displayed image (`max-height: 85vh; max-width: 90vw; object-fit: contain`) |
| `.closeBtn` | ✕ button — top-right corner, 44×44px |
| `.prevBtn`, `.nextBtn` | Arrow buttons — 44×44px, vertically centered on image |
| `.counter` | "3 / 9" position indicator |
