# Quickstart: Events Calendar Page

**Branch**: `002-events-calendar`

---

## Run the Events Page

```bash
# Terminal 1 — backend (ESPN API proxy)
cd server && npm run dev
# Runs on http://localhost:3001

# Terminal 2 — frontend
cd client && npm run dev
# Open http://localhost:5173/events
```

The Events page fetches live game data from ESPN via the backend proxy. Both server and client must be running.

---

## How to Add a Custom Event (Karaoke, Trivia, etc.)

Edit `client/src/data/events/customEvents.json` — add an object to the array:

```json
{ "date": "2026-04-15", "name": "Karaoke Night", "time": "8:00 PM" }
```

Save the file. The dev server hot-reloads and the event appears on the calendar instantly. No code changes needed.

**Fields:**
| Field | Required | Example |
|---|---|---|
| `date` | Yes | `"2026-04-15"` (YYYY-MM-DD) |
| `name` | Yes | `"Karaoke Night"` |
| `time` | No | `"8:00 PM"` |
| `description` | No | `"Win a $50 bar tab!"` |

---

## How Sports Data Works

Sports events are fetched automatically from the ESPN public API via the Node.js backend. No manual data entry is needed for sports — the calendar always shows the next 14 days of real games.

The server fetches all 8 sports in parallel: NBA, MLB, NHL, NFL, College Basketball, MLS Soccer, UEFA Champions League, and Golf.

**Important games** (playoffs, championships, Austin FC home games) are automatically flagged and highlighted on the calendar.

---

## Key Files

| Task | File |
|---|---|
| Add / remove custom events | `client/src/data/events/customEvents.json` |
| ESPN fetch + normalization | `server/services/espnService.js` |
| ESPN API route | `server/routes/espn.js` |
| Client API helper | `client/src/services/espn.js` |
| Merge sports + custom events | `client/src/utils/calendarUtils.js` |
| Change event card styles | `client/src/components/EventCard/EventCard.module.css` |
| Change calendar layout | `client/src/pages/Events/Events.module.css` |
