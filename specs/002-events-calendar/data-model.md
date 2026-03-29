# Data Model: Events Calendar Page

**Branch**: `002-events-calendar` | **Date**: 2026-03-28

Sports events are fetched live from the ESPN public API via the Node.js backend proxy.
Custom events are owner-managed via a static JSON file.

---

## Live Data Source — ESPN API

All endpoints are public (no API key required).

| Sport | ESPN Endpoint | Date Param |
|---|---|---|
| NBA | `/sports/basketball/nba/scoreboard` | `?dates=YYYYMMDD` |
| MLB | `/sports/baseball/mlb/scoreboard` | `?dates=YYYYMMDD` |
| NHL | `/sports/hockey/nhl/scoreboard` | `?dates=YYYYMMDD` |
| NFL | `/sports/football/nfl/scoreboard` | `?week=N&seasontype=2&year=YYYY` |
| College Basketball | `/sports/basketball/mens-college-basketball/scoreboard` | `?dates=YYYYMMDD` |
| MLS Soccer | `/sports/soccer/usa.1/scoreboard` | `?dates=YYYYMMDD` |
| UEFA Champions League | `/sports/soccer/uefa.champions/scoreboard` | `?dates=YYYYMMDD` |
| Golf (PGA) | `/sports/golf/leaderboard` | N/A (current tournament) |

ESPN base URL: `https://site.api.espn.com/apis/site/v2`

---

## Entities

### Raw ESPN Event (input to server normalizer)

Key fields extracted from ESPN response:

| Field | Path in ESPN Response | Type | Notes |
|---|---|---|---|
| `id` | `event.id` | string | Unique ESPN event ID |
| `date` | `event.date` | string | ISO 8601 UTC — `"2026-03-28T19:00Z"` |
| `name` | `event.name` | string | `"San Antonio Spurs at Milwaukee Bucks"` |
| `shortName` | `event.shortName` | string | `"SA @ MIL"` |
| `seasonType` | `event.season.type` | number | `1`=pre, `2`=regular, `3`=post/playoffs |
| `statusState` | `event.status.type.state` | string | `"pre"` / `"in"` / `"post"` |
| `statusDetail` | `event.status.type.detail` | string | `"Sat, March 28th at 7:00 PM EDT"` |
| `broadcast` | `event.competitions[0].broadcast` | string | `"ESPN"`, `"TNT"`, etc. |
| `notes` | `event.competitions[0].notes[0].headline` | string | `"NCAA Championship - Elite 8"` |
| `homeTeam` | `event.competitions[0].competitors[homeAway=home].team` | object | name, abbreviation, logo, color |
| `awayTeam` | `event.competitions[0].competitors[homeAway=away].team` | object | name, abbreviation, logo, color |

---

### GameEvent (normalized — output of server `espnService.js`)

The unified shape returned by `GET /api/espn/events` to the React client.

| Field | Type | Required | Notes |
|---|---|---|---|
| `id` | string | yes | ESPN event id |
| `sport` | string | yes | Sport key — see Sport Keys table |
| `label` | string | yes | Display name e.g. `"NBA"`, `"College Basketball"` |
| `emoji` | string | yes | Sport emoji |
| `date` | string | yes | `"YYYY-MM-DD"` in Central Time |
| `time` | string | yes | `"7:00 PM CDT"` — pre-converted to Central Time |
| `name` | string | yes | Full matchup name |
| `shortName` | string | yes | Short matchup e.g. `"SA @ MIL"` |
| `state` | string | yes | `"pre"` / `"in"` / `"post"` |
| `important` | boolean | yes | `true` for playoffs, championships, named events |
| `description` | string | yes | Human-readable context e.g. `"NBA Playoffs — Round 1"` |
| `broadcast` | string | no | Network name e.g. `"ESPN"` |
| `note` | string | no | Additional qualifier |

**Sport Keys and Emojis**:

| `sport` | `label` | `emoji` |
|---|---|---|
| `nba` | NBA | 🏀 |
| `mlb` | MLB | ⚾ |
| `nhl` | NHL | 🏒 |
| `nfl` | NFL | 🏈 |
| `college-basketball` | College Basketball | 🏀 |
| `soccer-mls` | MLS Soccer | ⚽ |
| `soccer-uefa` | UEFA Champions League | ⚽ |
| `golf` | Golf | ⛳ |

**`important` flag logic** (applied server-side during normalization):
- `season.type === 3` (any postseason / playoffs) → `true`
- `notes` headline contains any of: `"Championship"`, `"Final"`, `"Semifinal"`, `"Playoff"`, `"Elite"`, `"Draft"`, `"Masters"` → `true`
- MLS Austin FC home games → `true` (team abbreviation `"ATX"` as home competitor)
- All other regular season events → `false`

---

### CustomEvent (owner-managed — `client/src/data/events/customEvents.json`)

| Field | Type | Required | Notes |
|---|---|---|---|
| `date` | string | yes | `"YYYY-MM-DD"` |
| `name` | string | yes | e.g. `"Karaoke Night"` |
| `time` | string | no | e.g. `"8:00 PM"` |
| `description` | string | no | e.g. `"Win a $50 bar tab!"` |

Example file:
```json
[
  { "date": "2026-04-01", "name": "Karaoke Night", "time": "8:00 PM" },
  { "date": "2026-04-08", "name": "Trivia Night",  "time": "7:30 PM", "description": "Win a $50 bar tab!" }
]
```

---

### EventItem (runtime — output of `calendarUtils.js` merge)

Unified shape used by `<EventCard />`. Created by merging `GameEvent[]` (from API) and `CustomEvent[]` (from JSON).

| Field | Type | Notes |
|---|---|---|
| `type` | `"sport"` \| `"custom"` | Drives visual tier |
| `id` | string | ESPN id for sports; generated key for custom |
| `emoji` | string | Sport emoji or `"🎉"` for custom |
| `label` | string | Sport label or event name |
| `description` | string | Matchup, season context, or time |
| `important` | boolean | Always `false` for custom events |
| `state` | string | `"pre"` / `"in"` / `"post"` / `"custom"` |
| `broadcast` | string \| undefined | Network if available |
| `note` | string \| undefined | Optional qualifier |

---

### Server API Contract

**Endpoint**: `GET /api/espn/events`

| Query Param | Type | Required | Notes |
|---|---|---|---|
| `from` | string | no | `YYYYMMDD` — defaults to today |
| `to` | string | no | `YYYYMMDD` — defaults to today + 13 days |

**Response**:
```json
{
  "events": [ ...GameEvent[] ],
  "fetchedAt": "2026-03-28T19:00:00Z"
}
```

All 8 sport endpoints are fetched in parallel on the server. Events are sorted by date then by time within each date.
