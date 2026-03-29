# Research: Events Calendar Page

**Branch**: `002-events-calendar` | **Date**: 2026-03-28

---

## 1. ESPN API — Confirmed Endpoints (All Public, No Auth Required)

All 8 endpoints return HTTP 200 with no API key.

| Sport | Endpoint |
|---|---|
| NBA | `https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard` |
| MLB | `https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard` |
| NHL | `https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard` |
| NFL | `https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard` |
| College Basketball (Men's) | `https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/scoreboard` |
| MLS Soccer | `https://site.api.espn.com/apis/site/v2/sports/soccer/usa.1/scoreboard` |
| UEFA Champions League | `https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/scoreboard` |
| Golf (PGA) | `https://site.api.espn.com/apis/site/v2/sports/golf/leaderboard` |

### Date Query Parameter
- All sports except NFL: append `?dates=YYYYMMDD` (e.g. `?dates=20260401`)
- NFL: use `?week=N&seasontype=2&year=2026` (season type: 1=preseason, 2=regular, 3=playoffs)

---

## 2. ESPN API Response Structure

### Standard Event Object (NBA, MLB, NHL, NFL, Soccer, College Basketball)

```json
{
  "id":        "401810931",
  "date":      "2026-03-28T19:00Z",
  "name":      "San Antonio Spurs at Milwaukee Bucks",
  "shortName": "SA @ MIL",
  "season":    { "year": 2026, "type": 2, "slug": "regular-season" },
  "status": {
    "type": {
      "name":        "STATUS_SCHEDULED",
      "state":       "pre",
      "completed":   false,
      "description": "Scheduled",
      "detail":      "Sat, March 28th at 7:00 PM EDT",
      "shortDetail": "3/28 - 7:00 PM EDT"
    }
  },
  "competitions": [{
    "startDate": "2026-03-28T19:00Z",
    "broadcast": "ESPN",
    "venue":    { "fullName": "Fiserv Forum", "address": { "city": "Milwaukee", "state": "WI" } },
    "competitors": [
      {
        "homeAway": "home",
        "team": {
          "displayName":      "Milwaukee Bucks",
          "shortDisplayName": "Bucks",
          "abbreviation":     "MIL",
          "logo":             "https://a.espncdn.com/i/teamlogos/nba/500/scoreboard/mil.png",
          "color":            "00471b"
        },
        "score": "95",
        "records": [{ "name": "overall", "summary": "29-44" }]
      }
    ],
    "notes": [{ "headline": "NCAA Men's Basketball Championship - Elite 8" }]
  }]
}
```

### Golf Event Object (Different Schema)

```json
{
  "id":       "401580363",
  "date":     "2026-03-26T04:00Z",
  "endDate":  "2026-03-29T04:00Z",
  "name":     "Texas Children's Houston Open",
  "status":   { "type": { "name": "STATUS_IN_PROGRESS", "state": "in" } },
  "tournament": { "major": false, "numberOfRounds": 4 },
  "competitions": [{ "broadcasts": [{ "names": ["NBC", "ESPN+"] }] }]
}
```

### Status State Reference

| `status.type.state` | Meaning |
|---|---|
| `"pre"` | Scheduled — use `status.type.detail` for display time |
| `"in"` | Live right now |
| `"post"` | Completed |

### Season Type Reference (used to label events)

| `season.type` | Meaning |
|---|---|
| `1` | Preseason |
| `2` | Regular Season |
| `3` | Postseason / Playoffs |

---

## 3. Normalization Strategy — `espnService.js` (server) + `calendarUtils.js` (client)

**Decision**: Server normalizes raw ESPN responses into a unified `GameEvent` shape before sending to the client. The client's `calendarUtils.js` merges `GameEvent[]` with `CustomEvent[]` and groups by date.

### Normalized `GameEvent` Shape (server output, same for all sports):

```js
{
  id:          string,           // ESPN event id
  sport:       string,           // "nba" | "mlb" | "nhl" | "nfl" | "college-basketball" | "soccer-mls" | "soccer-uefa" | "golf"
  label:       string,           // "NBA" | "MLB" | "NHL" etc.
  emoji:       string,           // "🏀" | "⚾" | "🏒" etc.
  date:        string,           // "YYYY-MM-DD" extracted from event.date UTC
  time:        string,           // "7:00 PM CDT" — converted from UTC to Central Time
  name:        string,           // "Spurs at Bucks" or "The Masters"
  shortName:   string,           // "SA @ MIL"
  state:       "pre"|"in"|"post",
  important:   boolean,          // true for playoffs, championships, named tournaments
  description: string,           // "NBA Playoffs — Round 1" | "Regular Season" | etc.
  broadcast:   string,           // "ESPN" | "TNT" | ""
  note:        string,           // optional qualifier
}
```

**`important` flag logic** (server-side, per sport):
- `season.type === 3` (Postseason) → `important: true`
- `competition.notes[0].headline` contains "Championship", "Final", "Semifinal", "Playoff", "Elite", "Draft", "Masters", "MLS" → `important: true`
- All `season.type === 2` regular season with no special notes → `important: false`

---

## 4. Calendar Layout — Date-Grouped List View

**Decision**: Chronological list grouped by date. Events sorted within each day: highlighted first, then regular sport events, then custom events.

**Rationale**: Confirmed in original research — a monthly grid overflows on mobile at 4–6 events per day. The list view scrolls cleanly on all screen sizes. Sticky month headers (`March 2026`, `April 2026`) provide orientation.

---

## 5. Data Loading — Server Proxy Architecture

**Decision**: Node.js/Express backend fetches from ESPN API for a configurable date range (default: today + 14 days), normalizes the response, and returns `GameEvent[]` to the React client. No ESPN API key needed.

**Rationale**: Per constitution, all external API calls must go through the Node.js proxy, even if no API key is required. This prevents CORS errors and ensures the client never has direct ESPN dependencies. It also allows caching to be added later without touching the React code.

**Server endpoint**: `GET /api/espn/events?from=YYYYMMDD&to=YYYYMMDD`
- Fetches all 8 sport scoreboards in parallel for each date in range
- Normalizes and deduplicates
- Returns `GameEvent[]` sorted by date

---

## 6. Custom Events — Still File-Based

**Decision**: `client/src/data/events/customEvents.json` remains owner-managed. The client merges ESPN `GameEvent[]` (from API) with `CustomEvent[]` (from JSON file) in `calendarUtils.js`.

**Rationale**: ESPN API covers all the sports. Custom events (Karaoke, trivia) are bar-specific and need zero-friction editing by the owner. File-based is the right tool — no API or admin UI needed.

---

## 7. Display Time — Central Time Conversion

**Decision**: Server converts all ESPN UTC timestamps to Central Time (America/Chicago) before sending to client. The `time` field in `GameEvent` is a pre-formatted display string (`"7:00 PM CDT"`).

**Rationale**: Leander, TX is Central Time. Customers expect game times in local time. Doing conversion on the server once is cleaner than doing it per-card in React.

---

## All NEEDS CLARIFICATION Items Resolved

All ESPN API endpoints confirmed working and response structures documented. No open questions remain.
