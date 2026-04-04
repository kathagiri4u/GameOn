# Feature Specification: Full Site Redesign

**Feature ID**: 003
**Branch**: `003-site-redesign`
**Date**: 2026-04-04
**Status**: Draft

---

## Overview

Redesign the GameOn Bar & Grill website to match the layout, section structure, and visual sophistication of a full-featured restaurant website (reference: conejostx.com). The redesign transforms the current single-section homepage into a rich, multi-section marketing page that tells the GameOn story, showcases the space, highlights promotions, displays customer reviews, and provides location/hours at a glance. Existing pages (Events calendar, Food/Brunch/Drinks menus), navigation, logo, menu data, and images are preserved. The brand color palette (black, deep red, bright red) is retained throughout.

---

## Business Goals

1. Give first-time visitors a complete picture of GameOn — vibe, food, events, and location — without leaving the homepage.
2. Build trust through prominent customer reviews.
3. Reduce the number of clicks needed to find essential information (hours, address, phone).
4. Present GameOn as a polished, inviting venue rather than a work-in-progress website.

---

## User Personas

- **First-time visitor**: Deciding whether to visit. Needs to feel the atmosphere, see the food, find the location and hours.
- **Returning guest**: Looking for upcoming events, happy hour times, or the menu.
- **Event planner / group organizer**: Wants to know if GameOn is suitable for a group outing.

---

## User Scenarios & Testing

### Scenario 1 — First-time visitor lands on the homepage
1. User opens the homepage.
2. Hero video plays immediately in the background.
3. User scrolls down and sees: a welcome message → a promotional feature (sports/events highlight) → Our Story → a rotating slideshow of key CTAs → a gallery preview → customer reviews → location and hours with a map.
4. User can find address, phone, and hours without navigating away from the homepage.
5. **Pass**: All sections are present, legible on mobile, and no broken images or layout shifts.

### Scenario 2 — Visitor wants to see the menu
1. User clicks "Menu" in the navigation or a CTA button.
2. Dropdown shows Food, Brunch, Drinks.
3. User reaches the Food menu page with grid of items, sticky section nav, and add-ons displayed.
4. **Pass**: Existing menu pages render correctly and are reachable from the new homepage CTAs.

### Scenario 3 — Visitor looks for hours and location
1. User scrolls to the bottom of the homepage.
2. They see a section with a map, operating hours (day-by-day), address, and phone number.
3. Clicking the address opens Google Maps in a new tab.
4. **Pass**: Hours are accurate, map loads, address link works.

### Scenario 4 — Visitor reads reviews
1. User scrolls to the Reviews section on the homepage.
2. A carousel of 3–5 customer reviews rotates automatically, showing the reviewer name, star rating, and review text.
3. User can pause/navigate manually.
4. **Pass**: Reviews display, carousel controls work, readable on 320px viewport.

### Scenario 5 — Mobile visitor browses the homepage
1. User opens the homepage on a phone (320px–480px).
2. Every section stacks to a single column, text is legible, buttons meet touch-target size (44×44px minimum), no horizontal scroll.
3. **Pass**: No overflow, no tiny text, no broken layout at 320px.

---

## Functional Requirements

### FR-1: Homepage Multi-Section Layout
The homepage must contain the following sections in order:
1. **Hero** — full-viewport video background (existing YouTube embed) with heading, tagline, and two CTA buttons.
2. **Welcome** — short hospitality message ("Welcome to GameOn Bar & Grill"), supporting paragraph, and a "Learn More" button linking to /about.
3. **Feature Highlight** — a visually prominent promotional block with a heading, subheading, short description, and a CTA button. Default content: promoting the Events calendar ("Never Miss a Game — See What's Playing").
4. **Happy Hour Promotion** — a section displaying the GameOn happy hour offer with schedule and a visual treatment (colored background or image overlay).
5. **Our Story** — a brief narrative about GameOn Bar & Grill, its identity as Leander's premier sports bar, and what makes it unique. Includes a "Read More" link to /about.
6. **Promotional Slideshow** — an auto-advancing carousel (3 slides) each containing a heading, short text, and a CTA button. Slides: (1) "See What's on Tap" → /menu/drinks, (2) "Game Day Eats" → /menu/food, (3) "Check Upcoming Events" → /events. Includes dot navigation and pause/play controls.
7. **Photo Gallery Preview** — a grid of 6 images (placeholder tiles if no images yet) with a "View Full Gallery" button linking to /gallery.
8. **Customer Reviews** — a carousel of 3–5 Google review excerpts. Each review card shows: reviewer name, star rating (5 stars displayed as filled icons), and review text (truncated at ~200 characters). Auto-advances every 5 seconds with dot navigation and pause/play control.
9. **Location, Hours & Contact** — a section showing: address (Leander, TX), operating hours (Mon–Sun with open/close times), phone number (clickable tel: link), email address (clickable mailto:), an embedded interactive map (centered on GameOn's location), and social media icon links.

### FR-2: Visual Design Refresh
- Global background remains black (`#000`).
- Section backgrounds alternate between pure black and a very dark charcoal (`#111`/`#181818`) to create visual rhythm.
- Accent color remains `--color-red-bright` (#cd0000) and `--color-red-deep` (#3e0603).
- Section headings use the `Graduate` (primary) font family, subheadings and body text use `Alegreya Sans SC`.
- Add a cream/warm white (`#f5efe0`) as a secondary text color for section subheadings and accent text to warm up the palette (inspired by conejostx.com's cream tones).
- Sections with a dark red (`--color-red-deep`) background get white text.
- Smooth fade-in or slide-up animation on scroll for each section (CSS only, using Intersection Observer triggering a CSS class).
- Consistent horizontal padding: `--space-lg` on mobile, `--space-xl` on desktop. Max content width: 1200px, centered.

### FR-3: Navigation Updates
- Add a visible "Order / Reserve" CTA button in the header (desktop and mobile menu). Links to the Contact page or a reservation/order link (placeholder if not yet available).
- Add social media icon links (Instagram, Facebook) to the desktop header beside the CTA button.
- The existing Menu dropdown (Food, Brunch, Drinks) is preserved unchanged.
- All existing nav links (Events, Gallery, About, Contact) remain.

### FR-4: Footer Enhancement
- The footer must display: address, hours summary (e.g., "Mon–Thu 11am–9pm · Fri–Sat 11am–10pm · Sun 12pm–9pm"), phone, social icons, and quick nav links.
- Current three-column Footer structure is expanded: column 1 = Find Us (address + map link), column 2 = Hours, column 3 = Follow Us (social icons + nav links).
- Copyright line: "© 2026 GameOn Bar & Grill · Leander, TX"

### FR-5: Gallery Page
The existing /gallery route is currently a placeholder. It must be updated to show a responsive masonry or uniform-grid photo gallery. Images are loaded from `client/src/assets/images/gallery/`. If no images are present, placeholder tiles with a consistent aspect ratio are shown. Each image opens in a full-screen lightbox (overlay with close button, previous/next navigation). Keyboard navigation (Escape to close, arrow keys to navigate) is required.

### FR-6: About Page
The existing /about route is currently a placeholder. It must be updated to display:
- A hero-style banner with the heading "About GameOn"
- A "Our Story" narrative section (the same content used in the homepage Our Story section, but expanded)
- A "Our Space" section describing the venue (TVs, games, atmosphere)
- A "Join Our Team" / Employment section with a brief pitch and a "Contact Us" link or email address

### FR-7: Contact Page
The existing /contact route is currently a placeholder. It must be updated to display:
- Address, phone (tel: link), email (mailto: link)
- Operating hours (same as in homepage Location section)
- Embedded map
- A simple contact form: Name, Email, Message fields, Submit button (form submission can show a "Thank you" message client-side only — no backend required)

### FR-8: Happy Hour Content
Define GameOn's Happy Hour details to be displayed consistently across the homepage promotion section and the Drinks menu:
- Days: Monday–Friday
- Times: 3:00 PM – 6:00 PM
- Offer details: TBD (placeholder text until owner provides specifics)

---

## Out of Scope

- Backend contact form processing (email sending, database storage)
- Online ordering integration
- Real reservation system
- CMS for owners to edit content through a UI
- Any analytics or tracking integrations
- Employment application form submission

---

## Content Requirements

Real data sourced from thegameonbar.com. Remaining fields use placeholder text until owner updates.

| Content | Status | Value / Placeholder |
|---|---|---|
| Address | **CONFIRMED** | 15609 Ronald W Reagan Blvd A-100, Leander, TX 78641 |
| Phone | **CONFIRMED** | (512) 986-4010 |
| Email | **CONFIRMED** | info@thegameonbar.com |
| Operating hours | **CONFIRMED** | See Hours table below |
| Happy Hour | **CONFIRMED** | Tue–Fri, 4 PM–7 PM · $2 off drafts & signature cocktails · $2 off select appetizers |
| Customer reviews | PLACEHOLDER | 3 dummy 5-star reviews to be replaced with real Google reviews |
| Gallery photos | PLACEHOLDER | 6 placeholder tiles; replace with real photos in `assets/images/gallery/` |
| About / Our Story | PLACEHOLDER | Draft copy to be replaced by owner |
| Employment contact | PLACEHOLDER | "Send resume to info@thegameonbar.com" until real link provided |

### Hours

| Day | Hours |
|---|---|
| Monday | Closed |
| Tuesday | 4:00 PM – 11:00 PM |
| Wednesday | 4:00 PM – 11:00 PM |
| Thursday | 4:00 PM – 12:00 AM |
| Friday | 4:00 PM – 12:00 AM |
| Saturday | 4:00 PM – 12:00 AM |
| Sunday | 4:00 PM – 11:00 PM |

### Placeholder Review Copy (replace with real Google reviews before launch)

1. **"Alex R." — ★★★★★** — "Best sports bar in Leander! Every game day feels like a party. The wings are unreal and the staff always makes you feel welcome."
2. **"Maria T." — ★★★★★** — "Game On has become our go-to Friday night spot. Great drink specials, tons of screens, and the nachos are absolutely loaded. Highly recommend!"
3. **"Jordan K." — ★★★★★** — "Came in for the UFC fight and stayed for the food. Awesome atmosphere, cold drafts, and the burgers are legit. Will definitely be back."

### Placeholder About / Our Story Copy (replace with owner-written copy before launch)

> GameOn Bar & Grill is Leander's home for sports, great food, and good times. Whether you're here for game day, happy hour, or just a night out with friends, we've got the screens, the drinks, and the bites to make every visit memorable. Built on Texas pride and a love for the game, we're proud to be your neighborhood sports bar.

### Placeholder "Our Space" Copy

> With [X] HDTVs and the biggest screen in Leander, you'll never miss a play. Pull up a seat at the bar, grab a booth, or bring the whole crew — we've got room for everyone. Cold drafts, creative cocktails, and a full food menu mean there's always a reason to stay a little longer.

---

## Success Criteria

1. A first-time visitor can identify GameOn's address, phone number, and today's hours within 10 seconds of opening the homepage, without clicking any links.
2. A visitor can read at least 3 customer reviews on the homepage without navigating to a review platform.
3. Every homepage section is readable and usable at 320px viewport width with no horizontal scroll.
4. The gallery page displays images in a grid and opens a full-screen lightbox when any image is clicked.
5. The About and Contact pages display real content (not "Coming soon" placeholders).
6. All existing pages (Events, Food menu, Brunch, Drinks) continue to function correctly after the redesign.
7. The homepage loads and all sections are visible within 3 seconds on a standard broadband connection.
8. All CTA buttons and navigation links lead to the correct pages with no broken routes.

---

## Assumptions

- GameOn's address is 15609 Ronald W Reagan Blvd A-100, Leander, TX 78641.
- The existing brand fonts (Graduate, Alegreya Sans SC) and color palette (black, deep red, bright red) are retained; cream accent (#f5efe0) is added.
- The YouTube hero video (ID: Ftb6PQYJJlg) is retained as the homepage hero background.
- Customer reviews will be hardcoded as static data (no live Google Reviews API).
- The map embed uses a free, no-auth tile provider (e.g., Google Maps embed URL or a Leaflet.js with OpenStreetMap tiles).
- Gallery images placed in `client/src/assets/images/gallery/` will be picked up automatically.
- No third-party carousel library is introduced; carousels are built with CSS + lightweight React state.
- The `/menu` route (currently a redirect/placeholder) will redirect to `/menu/food` by default.

---

## Dependencies

- All existing pages and routes must continue to work.
- GameOn logo at `client/src/assets/images/logo/gameon-logo.jpeg` is used throughout.
- Social media icon assets already exist at `client/src/assets/images/icons/`.
- Existing CSS variables in `variables.css` are extended (not replaced) for the new cream accent color.
