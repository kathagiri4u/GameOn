# Feature Specification: Events Calendar Page

**Feature Branch**: `002-events-calendar`
**Created**: 2026-03-28
**Status**: Draft
**Input**: Events page showing upcoming sporting events organized by date, with highlighted important games, and the ability to add custom bar events such as Karaoke nights.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Customer Views Upcoming Sporting Events (Priority: P1)

A customer is deciding whether to visit GameOn this week. They open the Events page and can quickly scan what sports are showing on which days — NBA playoffs, baseball, hockey, college basketball, soccer, golf, and MotoGP. They can see the full picture for the current month at a glance and plan their visit around the games they care about.

**Why this priority**: The primary purpose of the Events page is to answer "what's on tonight?" The calendar view of sports is the core value — without this, no other feature on the page matters.

**Independent Test**: Open the Events page. A tester should be able to identify which sports are showing on any given day, including the sport name and any relevant game description (e.g. "March Madness", "NBA Playoffs", "Sunday Night Baseball"), without any additional context.

**Acceptance Scenarios**:

1. **Given** a customer opens the Events page, **When** they view a day, **Then** they see all sports events scheduled for that day with the sport name and event description
2. **Given** a customer views the calendar, **When** they look at a day with no events, **Then** the day clearly appears empty or shows "No events"
3. **Given** the calendar shows multiple months, **When** a customer views the page, **Then** events are organized by date in chronological order
4. **Given** a customer views the page on mobile, **When** they scroll through the calendar, **Then** all events are readable without horizontal scrolling

---

### User Story 2 - Customer Spots Highlighted Important Games (Priority: P2)

A customer wants to know which nights are the biggest game nights — finals, championships, playoffs, and special matchups worth making a trip for. Important games are visually distinct from regular season entries so they stand out at a glance.

**Why this priority**: Highlighted events drive foot traffic on the nights that matter most. Regular season entries are informational; highlighted games are a call to action.

**Independent Test**: Open the Events page. A tester should be able to identify "important" events visually within 5 seconds without reading every entry — they should stand out through color, size, or a badge.

**Acceptance Scenarios**:

1. **Given** a day has an important game (e.g. March Madness Championship, NBA Playoffs, Masters final round), **When** a customer views that day, **Then** the event is visually highlighted and distinguishable from regular season entries
2. **Given** a day has both regular and highlighted events, **When** a customer views that day, **Then** highlighted events appear more prominently than regular ones
3. **Given** a customer scans the full calendar, **When** looking for big game nights, **Then** highlighted events are immediately visible without reading every row

---

### User Story 3 - Customer Sees Custom Bar Events (Priority: P3)

A customer wants to know about special nights at GameOn beyond sports — Karaoke, trivia nights, live music, happy hour specials, or themed events. These appear on the same calendar alongside sporting events so customers see the full picture of what's happening at the bar.

**Why this priority**: Custom events differentiate GameOn from a generic sports listing and drive visits on non-peak sports nights. They share the calendar but are visually distinct from sports entries.

**Independent Test**: Add a custom event (e.g. "Karaoke Night" on a Tuesday) to the events data. Open the Events page and confirm the custom event appears on the correct date, is visually distinct from sports events, and includes the event name.

**Acceptance Scenarios**:

1. **Given** a custom event (e.g. Karaoke) is scheduled on a date, **When** a customer views that date, **Then** the custom event appears alongside any sports events for that day
2. **Given** a custom event has a time, **When** it appears on the calendar, **Then** the time is displayed
3. **Given** a day has only a custom event and no sports, **When** a customer views it, **Then** the custom event is clearly visible and the day does not appear empty

---

### User Story 4 - Owner Adds a Custom Event (Priority: P4)

The bar owner or manager wants to add a Karaoke night, trivia event, or special promotion to the calendar without touching any code. They edit a single data file, and the new event appears on the Events page automatically.

**Why this priority**: Easy management is a stated requirement. If adding events requires a developer, the calendar will go stale. Self-service content management is essential.

**Independent Test**: Edit the custom events data file to add a new entry. Reload the Events page and confirm the new event appears on the correct date without any code changes.

**Acceptance Scenarios**:

1. **Given** the owner adds a new entry to the custom events data file, **When** the page loads, **Then** the new event appears on the correct date
2. **Given** the owner removes an entry from the custom events data file, **When** the page loads, **Then** the event no longer appears
3. **Given** the owner edits an event's name or time, **When** the page loads, **Then** the updated details are shown

---

### Edge Cases

- What happens when two sports events fall on the same day? All events for that day must be shown — no event is hidden due to space.
- What happens when a custom event and a highlighted game fall on the same day? Both must appear; the highlighted game takes visual priority.
- What happens when the calendar has no events for the current week? The page should not appear broken — empty days are shown clearly.
- What happens on mobile when a day has 4+ events? Events must remain readable — no overflow or clipped text.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The page MUST display sporting events organized by date, showing sport name and event description for each entry
- **FR-002**: The page MUST cover the current and upcoming month(s) of events
- **FR-003**: Events marked as "important" (playoffs, finals, championships, special matchups) MUST be visually highlighted to distinguish them from regular season entries
- **FR-004**: Custom bar events (Karaoke, trivia, live music, etc.) MUST appear on the same calendar as sporting events
- **FR-005**: Custom events MUST display a name and, when provided, a time
- **FR-006**: Custom events MUST be visually distinct from sporting events
- **FR-007**: Adding, editing, or removing a custom event MUST require only editing a data file — no code changes
- **FR-008**: The calendar MUST support multiple sports on the same day without hiding any entries
- **FR-009**: The page MUST be fully readable on mobile screens (320px and above)
- **FR-010**: The sports event data MUST reflect the provided scheduling spreadsheet covering the sports: College Basketball, NBA, MLB, NHL, NFL, Golf, Soccer (MLS Austin, UEFA), MotoGP

### Key Entities

- **SportingEvent**: A scheduled game or series entry for a specific sport on a specific date. Has a sport name, description (e.g. "March Madness", "Regular Season"), date, and an importance flag.
- **CustomEvent**: A bar-managed event on a specific date. Has a name, optional time, and optional description. Stored in a separate editable data file.
- **CalendarDay**: A single day on the calendar. Contains zero or more SportingEvents and zero or more CustomEvents.
- **ImportanceFlag**: A marker on a SportingEvent indicating it should be visually highlighted (e.g. playoffs, finals, championships, special broadcasts).

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A customer can identify what sports are showing on any given day within 10 seconds of opening the Events page
- **SC-002**: Important/highlighted games are visually distinguishable from regular season entries within 5 seconds of viewing the calendar
- **SC-003**: A custom event added to the data file appears on the Events page within one page reload — no code deployment required
- **SC-004**: The calendar displays correctly on screens from 320px to 1440px wide with no clipped or hidden event text
- **SC-005**: All events from the provided March–April 2026 spreadsheet are accurately represented on the page

---

## Assumptions

- Sports event data for March–April 2026 is sourced from the provided Google Spreadsheet and stored as a static JSON data file; it will be updated manually each month or season
- The following sports are tracked: College Basketball, NBA, MLB (Baseball), NHL, NFL, Golf (Masters), Soccer (MLS Austin, UEFA), MotoGP (Austin)
- "Important" events are pre-flagged in the data by the owner — examples from the spreadsheet: March Madness championship games, NBA Playoffs, Masters golf rounds, NFL Draft, MLS Austin home games, UEFA matches, MotoGP Austin weekend
- Custom events (Karaoke, trivia, etc.) are stored in a separate `customEvents.json` file that the owner edits directly
- No admin interface or authentication is required — file-based management is sufficient
- The page does not need real-time data; a static data file updated monthly is acceptable
- ESPN API integration for live scores is out of scope for this feature
