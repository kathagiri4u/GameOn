# Implementation Plan: Events Calendar Page

**Branch**: `002-events-calendar` | **Date**: 2026-03-28 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `specs/002-events-calendar/spec.md`

---

## Summary

Build the Events page for GameOn Bar & Grill — a date-organized calendar showing sporting events and custom bar events. Sports data is fetched live from the ESPN public API via a Node.js/Express backend proxy. The server normalizes all 8 sport feeds into a unified `GameEvent` shape, converts times to Central Time, and returns `GameEvent[]` to the React client via `GET /api/espn/events`. Custom events (Karaoke, trivia, etc.) live in a static `customEvents.json` file the owner edits directly. The client merges both sources and renders a scrollable date-grouped calendar inside the existing `<Layout />` shell.

---

## Technical Context

**Language/Version**: JavaScript ES2022+
**Primary Dependencies**: React 18, Vite 5, CSS Modules (client) + Express (server — already present)
**Data Sources**:
  - Live: ESPN public API (no API key) — proxied through `server/routes/espn.js`
  - Static: `client/src/data/events/customEvents.json` — owner-managed custom events
**Testing**: Vitest + React Testing Library (already configured)
**Target Platform**: Web browser, mobile-first — same as existing site
**Project Type**: New Express route (`server/`) + new React page (`client/`)
**Performance Goals**: Events page renders within 3 seconds; calendar readable at all breakpoints
**Constraints**: 320px–1440px responsive; CSS Modules only; no inline styles; all images must have `alt` attributes; ESPN API calls must never come from the client directly
**Scale/Scope**: 14-day rolling window (today + 13 days); typically 1–6 sport entries per day; expected <20 custom events per month

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

| Principle | Check | Status |
|---|---|---|
| I. Single Responsibility | `<Events />` page composes components only — no data logic; `espnService.js` handles normalization; `calendarUtils.js` handles grouping/sorting; `<EventCard />` renders one event | PASS |
| II. Open/Closed | New sports added by extending `espnService.js` sport config — no component changes; new months require no changes at all | PASS |
| III. Liskov Substitution | `<Events />` renders inside existing `<Layout />` as `children` — no layout changes needed | PASS |
| IV. Interface Segregation | `<EventCard />` receives only the props for one event; `<CalendarDay />` receives only its day's events | PASS |
| V. Dependency Inversion | React client depends on `client/src/services/espn.js` abstraction, not directly on the API URL; server route depends on `espnService.js`, not raw fetch calls | PASS |
| Tech Stack | React + Vite, CSS Modules + Express (already in stack) | PASS |
| No inline styles | CSS Modules only | PASS |
| ESPN proxy rule | All ESPN fetches go through `server/routes/espn.js` — client never calls ESPN directly | PASS |

No violations.

---

## Project Structure

### Documentation (this feature)

```text
specs/002-events-calendar/
├── plan.md              ← this file
├── research.md          ← Phase 0 output
├── data-model.md        ← Phase 1 output
├── quickstart.md        ← Phase 1 output
├── contracts/           ← Phase 1 output
│   ├── EventCard.contract.md
│   └── CalendarDay.contract.md
└── tasks.md             ← Phase 2 output (/speckit.tasks)
```

### Source Code

```text
server/
└── routes/
    └── espn.js                  # Express route: GET /api/espn/events?from=YYYYMMDD&to=YYYYMMDD
└── services/
    └── espnService.js           # Fetches all 8 sport endpoints in parallel, normalizes to GameEvent[]

client/
└── src/
    ├── pages/
    │   └── Events/
    │       ├── Events.jsx               # Page component — fetches from API, renders CalendarDay list
    │       └── Events.module.css        # Page layout, month heading, loading/error states
    ├── components/
    │   ├── CalendarDay/
    │   │   ├── CalendarDay.jsx          # One day row — date heading + list of EventCards
    │   │   └── CalendarDay.module.css   # Day row layout, date badge styles
    │   └── EventCard/
    │       ├── EventCard.jsx            # Single event entry — sport/custom, highlighted or regular
    │       └── EventCard.module.css     # Card styles: regular, highlighted, custom variants
    ├── services/
    │   └── espn.js                      # Client API helper: fetchEvents(from, to) → GameEvent[]
    ├── data/
    │   └── events/
    │       └── customEvents.json        # Custom bar events (owner adds/removes freely)
    └── utils/
        └── calendarUtils.js             # mergeAndGroupByDate(), sortByDate(), isToday()
```

**Structure Decision**: New Express route + service module in `server/` handle all ESPN API communication. The React client consumes a single clean endpoint (`GET /api/espn/events`) and never imports ESPN URLs or calls ESPN directly. `calendarUtils.js` merges `GameEvent[]` (from API) with `CustomEvent[]` (from JSON) and groups by date. Components receive only normalized `EventItem` props.

---

## Data Flow

```
ESPN API (8 endpoints)
    └─► server/services/espnService.js   ← parallel fetch + normalize to GameEvent[]
            └─► server/routes/espn.js    ← GET /api/espn/events?from=&to=
                    └─► client/src/services/espn.js   ← fetchEvents()
                            └─► calendarUtils.js       ← merge + group by date
                                    └─► Events.jsx     ← render CalendarDay list
                                            └─► EventCard.jsx
```

`customEvents.json` is imported directly by `calendarUtils.js` and merged with the API results before grouping.

---

## Visual Tiers

| Tier | Condition | Style |
|---|---|---|
| Highlighted sport | `type === "sport" && important === true` | Bold border + ★ badge |
| Regular sport | `type === "sport" && important === false` | Standard card |
| Custom bar event | `type === "custom"` | Accent card + 🎉 emoji |

Within each day: highlighted sport events first → regular sport events → custom events.
