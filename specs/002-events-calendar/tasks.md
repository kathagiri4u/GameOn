# Tasks: Events Calendar Page

**Input**: Design documents from `/specs/002-events-calendar/`
**Prerequisites**: plan.md ✓ spec.md ✓ research.md ✓ data-model.md ✓ contracts/ ✓

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the directory structure and stub files required before any implementation begins.

- [x] T001 Create `server/services/` directory and empty `espnService.js` stub
- [x] T002 Create `server/routes/` directory and empty `espn.js` stub
- [x] T003 [P] Create `client/src/services/` directory and empty `espn.js` stub
- [x] T004 [P] Create `client/src/utils/` directory and empty `calendarUtils.js` stub
- [x] T005 [P] Create `client/src/data/events/customEvents.json` with empty array `[]`
- [x] T006 [P] Create `client/src/pages/Events/` directory with empty `Events.jsx` and `Events.module.css`
- [x] T007 [P] Create `client/src/components/CalendarDay/` directory with empty `CalendarDay.jsx` and `CalendarDay.module.css`
- [x] T008 [P] Create `client/src/components/EventCard/` directory with empty `EventCard.jsx` and `EventCard.module.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Server ESPN proxy + client data pipeline. MUST be complete before any React component work.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T009 Implement `server/services/espnService.js` — fetch all 8 ESPN sport scoreboards in parallel for a date range, normalize each raw ESPN event into the `GameEvent` shape defined in `specs/002-events-calendar/data-model.md` (id, sport, label, emoji, date as YYYY-MM-DD in Central Time, time as "H:MM AM/PM CDT", name, shortName, state, important, description, broadcast, note). Handle NFL's `?week=N` date param and Golf's different schema. Convert all UTC timestamps to `America/Chicago`. Apply `important` flag logic: season.type === 3 → true; notes headline containing "Championship"/"Final"/"Semifinal"/"Playoff"/"Elite"/"Draft"/"Masters" → true; home team abbreviation "ATX" → true; otherwise false. Return `GameEvent[]` sorted by date then time.

- [x] T010 Implement `server/routes/espn.js` — Express router for `GET /api/espn/events`. Accept `from` (YYYYMMDD, default today) and `to` (YYYYMMDD, default today + 13 days) query params. Call `espnService.js`, return `{ events: GameEvent[], fetchedAt: ISO string }`. Add CORS header for local dev (`Access-Control-Allow-Origin: *`).

- [x] T011 Register the ESPN route in `server/index.js` (or `server/app.js`) — mount `espn.js` router at `/api/espn`.

- [x] T012 Implement `client/src/services/espn.js` — export `fetchEvents(from, to)` that calls `GET /api/espn/events?from=YYYYMMDD&to=YYYYMMDD` via the Node proxy. `from` defaults to today formatted as YYYYMMDD; `to` defaults to today + 13 days. Returns `GameEvent[]`.

- [x] T013 Implement `client/src/utils/calendarUtils.js` — export `mergeAndGroupByDate(gameEvents, customEvents)`. Converts `CustomEvent[]` (from `customEvents.json`) into `EventItem[]` with `type: "custom"`, `emoji: "🎉"`, `label` = event name, `description` = time or name, `important: false`, `state: "custom"`. Converts `GameEvent[]` into `EventItem[]` with `type: "sport"`, all fields mapped per `data-model.md`. Merges both arrays and groups by `date` key. Within each day sorts: `important === true` sport events first → regular sport events → custom events. Returns `Map<string, EventItem[]>` keyed by "YYYY-MM-DD".

**Checkpoint**: ESPN proxy is running, `fetchEvents()` returns normalized data, `calendarUtils.js` correctly merges and groups — verify with `curl "http://localhost:3001/api/espn/events"` before proceeding.

---

## Phase 3: User Story 1 — Customer Views Upcoming Sporting Events (Priority: P1) 🎯 MVP

**Goal**: Render a scrollable date-grouped list of all upcoming sport events. Customer can identify what's showing on any day within 10 seconds.

**Independent Test**: Start both server and client. Open `/events`. Confirm: (1) events appear grouped by date with date headings, (2) each entry shows sport emoji + label + description, (3) multiple sports on the same day all appear, (4) page is readable at 320px wide.

- [x] T014 [P] [US1] Implement `client/src/components/EventCard/EventCard.jsx` — render one event item. Accept props per `specs/002-events-calendar/contracts/EventCard.contract.md` (type, emoji, label, description, important, note). For this phase render only the regular sport tier: `[emoji] [label] · [description]` with optional note below. Apply `.cardRegular` CSS class from `EventCard.module.css`. Add PropTypes validation.

- [x] T015 [P] [US1] Implement `client/src/components/EventCard/EventCard.module.css` — `.cardRegular` styles: dark background matching site palette (`--color-black`/`--color-red-deep`), white text, padding `0.75rem 1rem`, border-radius `6px`, flex row layout for emoji + content.

- [x] T016 [P] [US1] Implement `client/src/components/CalendarDay/CalendarDay.jsx` — accept props per `specs/002-events-calendar/contracts/CalendarDay.contract.md` (date: "YYYY-MM-DD", events: EventItem[]). Render a date heading badge (formatted as "Weekday, Month D" e.g. "Saturday, March 28") followed by a list of `<EventCard />` for each event. Do not render if `events` is empty. Add PropTypes validation.

- [x] T017 [P] [US1] Implement `client/src/components/CalendarDay/CalendarDay.module.css` — `.daySection` wrapper with `margin-bottom: 2rem`; `.dateHeading` badge styled with `--color-red-mid` background, white text, `font-family: var(--font-heading)`, padding `0.4rem 1rem`, border-radius `4px`, `display: inline-block`, `margin-bottom: 0.75rem`; `.eventList` as vertical flex column with `gap: 0.5rem`.

- [x] T018 [US1] Implement `client/src/pages/Events/Events.jsx` — on mount call `fetchEvents()` from `client/src/services/espn.js`, import `customEvents` from `client/src/data/events/customEvents.json`, pass both to `mergeAndGroupByDate()`. Store result in state. Render: page heading "Upcoming Events", loading state while fetching, error state if fetch fails, then a list of `<CalendarDay />` for each date in the grouped map (sorted chronologically). Wrap in a `<main>` with class `.eventsPage`.

- [x] T019 [US1] Implement `client/src/pages/Events/Events.module.css` — `.eventsPage` max-width `800px`, centered with `margin: 0 auto`, padding `1.5rem`. `.pageHeading` using `--font-heading`, `--color-red-bright`, `font-size: 2rem`, `margin-bottom: 2rem`. `.loadingMessage` and `.errorMessage` centered muted text.

- [x] T020 [US1] Register `/events` route in `client/src/App.jsx` — add `<Route path="/events" element={<Events />} />` inside the existing Router. Import `Events` page component.

- [x] T021 [US1] Add "Events" navigation link in `client/src/components/Header/Header.jsx` — add `<NavLink to="/events">Events</NavLink>` alongside the existing nav links.

**Checkpoint**: User Story 1 fully functional. Open `/events`, see date-grouped sport events, multiple sports per day all visible, mobile readable.

---

## Phase 4: User Story 2 — Customer Spots Highlighted Important Games (Priority: P2)

**Goal**: Important games (playoffs, championships, special events) are visually distinct and immediately noticeable without reading every entry.

**Independent Test**: Open `/events`. Within 5 seconds, identify a highlighted event by its visual treatment — red left border + ★ badge — without needing to read every card.

- [x] T022 [US2] Update `client/src/components/EventCard/EventCard.module.css` — add `.cardHighlighted` class: bright red left border (`border-left: 4px solid var(--color-red-bright)`), slightly lighter background (`--color-red-deep`), bolder label text (`font-weight: 700`), and a ★ badge positioned top-right. Regular `.cardRegular` styles remain unchanged.

- [x] T023 [US2] Update `client/src/components/EventCard/EventCard.jsx` — apply conditional CSS class based on `type` and `important` props: `important === true && type === "sport"` → `.cardHighlighted`; `important === false && type === "sport"` → `.cardRegular`. Render ★ badge element when `important === true`.

**Checkpoint**: User Story 2 functional. Important events visually stand out. Regular events unaffected.

---

## Phase 5: User Story 3 — Customer Sees Custom Bar Events (Priority: P3)

**Goal**: Custom bar events (Karaoke, trivia, etc.) appear on the calendar alongside sport events, visually distinct.

**Independent Test**: Add `{ "date": "2026-04-01", "name": "Karaoke Night", "time": "8:00 PM" }` to `client/src/data/events/customEvents.json`. Reload `/events`. Confirm: event appears on April 1 alongside any sport events, shows 🎉 and the event name and time, visually different from sport cards.

- [x] T024 [US3] Update `client/src/components/EventCard/EventCard.module.css` — add `.cardCustom` class: deep red tint background, accent border or left stripe in `--color-red-bright`, `font-style` slightly distinct. Must be visually different from both `.cardRegular` and `.cardHighlighted`.

- [x] T025 [US3] Update `client/src/components/EventCard/EventCard.jsx` — add third conditional: `type === "custom"` → `.cardCustom`. Render as `🎉 [label] · [description]` (description will contain time when present, per `calendarUtils.js` mapping). `important` is always `false` for custom — no ★ badge.

- [x] T026 [US3] Populate `client/src/data/events/customEvents.json` with two sample custom events so the calendar visually demonstrates the feature from day one:
  ```json
  [
    { "date": "2026-04-01", "name": "Karaoke Night", "time": "8:00 PM" },
    { "date": "2026-04-08", "name": "Trivia Night", "time": "7:30 PM", "description": "Win a $50 bar tab!" }
  ]
  ```

**Checkpoint**: User Story 3 functional. Custom events appear on correct dates, visually distinct from sport events.

---

## Phase 6: User Story 4 — Owner Adds a Custom Event (Priority: P4)

**Goal**: Owner can add/edit/remove custom events by editing only `customEvents.json` — no code changes or deployments needed.

**Independent Test**: Edit `customEvents.json` to add a new entry with a future date, name, and time. Reload `/events`. Confirm the new event appears on the correct date. Remove it — confirm it disappears. No code was changed beyond the JSON file.

- [x] T027 [US4] Verify `client/src/pages/Events/Events.jsx` imports `customEvents.json` with a static import (Vite hot-reloads on JSON file save during dev). Confirm the import is `import customEvents from '../data/events/customEvents.json'` — this enables Vite HMR in dev and static bundling in prod.

- [x] T028 [US4] Update `specs/002-events-calendar/quickstart.md` — confirm "How to Add a Custom Event" section is accurate and complete with the correct file path, all fields documented, and a note that Vite hot-reloads on save during dev.

**Checkpoint**: User Story 4 functional. Owner workflow is zero-code — JSON edit → reload → event appears.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Responsive behavior, empty states, and final integration.

- [x] T029 [P] Add responsive CSS to `client/src/pages/Events/Events.module.css` — ensure layout holds at 320px (min-width tested), cards don't overflow, heading sizes scale down on mobile.

- [x] T030 [P] Add empty state to `client/src/pages/Events/Events.jsx` — when grouped map has no entries for a date range, render "No upcoming events" message rather than a blank page.

- [x] T031 [P] Add sticky month headings to `client/src/pages/Events/Events.jsx` — detect when a new month starts in the sorted date list and insert a sticky `<h2>` section heading ("March 2026", "April 2026") above the first `CalendarDay` of each month. Style in `Events.module.css`.

- [x] T032 Smoke test full integration end-to-end: start server (`cd server && npm run dev`), start client (`cd client && npm run dev`), open `http://localhost:5173/events`, confirm: ESPN events load, custom events appear, highlighted games are visually distinct, mobile layout at 320px, Header nav "Events" link works, no console errors.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 — BLOCKS all user stories
- **Phase 3 (US1)**: Depends on Phase 2 — can start once server proxy and calendarUtils are working
- **Phase 4 (US2)**: Depends on Phase 3 — extends EventCard; US1 must be rendering first
- **Phase 5 (US3)**: Depends on Phase 3 — extends EventCard with custom tier
- **Phase 6 (US4)**: Depends on Phase 5 — validates the custom events owner workflow
- **Phase 7 (Polish)**: Depends on Phases 3–6 — all stories complete

### Parallel Opportunities Per Phase

**Phase 1**: T003–T008 can all run in parallel (different directories).

**Phase 2**: T009 (espnService) and T012 (client service stub) can start in parallel; T010 depends on T009; T011 depends on T010; T013 can start in parallel with T009–T011.

**Phase 3**: T014 (EventCard.jsx) and T015 (EventCard.module.css) can run in parallel. T016 (CalendarDay.jsx) and T017 (CalendarDay.module.css) can run in parallel. T018 (Events.jsx) depends on T014–T017. T020 and T021 can run in parallel after T018.

**Phase 7**: T029, T030, T031 can all run in parallel.

---

## Parallel Execution Example: Phase 3

```
Parallel batch 1:
  T014 — EventCard.jsx (regular tier)
  T015 — EventCard.module.css (regular styles)
  T016 — CalendarDay.jsx
  T017 — CalendarDay.module.css

Then:
  T018 — Events.jsx (depends on T014–T017)
  T019 — Events.module.css (can parallel with T018)

Then:
  T020 — App.jsx route registration (depends on T018)
  T021 — Header nav link (parallel with T020)
```

---

## Implementation Strategy

### MVP (User Story 1 only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (server proxy + calendarUtils)
3. Complete Phase 3: US1 — basic sport event calendar
4. **STOP AND VALIDATE**: Start server + client, confirm events display correctly

### Incremental Delivery

1. Phases 1–2 → Data pipeline confirmed working
2. Phase 3 → Basic sport calendar visible (MVP)
3. Phase 4 → Important games highlighted
4. Phase 5 → Custom events visible
5. Phase 6 → Owner workflow validated
6. Phase 7 → Polished, responsive, production-ready

---

## Task Summary

| Phase | Tasks | Story | Can Parallel |
|---|---|---|---|
| Phase 1: Setup | T001–T008 | — | T003–T008 |
| Phase 2: Foundational | T009–T013 | — | T009, T012, T013 |
| Phase 3: US1 (P1) | T014–T021 | US1 | T014–T017, T020–T021 |
| Phase 4: US2 (P2) | T022–T023 | US2 | — |
| Phase 5: US3 (P3) | T024–T026 | US3 | — |
| Phase 6: US4 (P4) | T027–T028 | US4 | — |
| Phase 7: Polish | T029–T032 | — | T029–T031 |

**Total tasks**: 32
**MVP scope**: Phases 1–3 (T001–T021, 21 tasks)
