# ESPN Service Interface

## Architecture

ESPN API calls flow through two layers:

```
React component
  → src/services/espn.js        (client — calls Node proxy)
    → server/routes/espn.js     (Node/Express — calls ESPN API with secret key)
      → ESPN API
```

The ESPN API key lives only on the Node.js server. It is never sent to the browser.

---

## Client Service (`client/src/services/espn.js`)

Calls the Node.js proxy. No ESPN API key required here.

### `getUpcomingGames(sport, limit)`
Returns upcoming scheduled games for a given sport.

| Parameter | Type | Description |
|---|---|---|
| `sport` | `string` | Sport slug — `"football"`, `"basketball"`, `"baseball"`, `"hockey"` |
| `limit` | `number` | Max number of games to return |

**Returns**: `Promise<Game[]>`

---

### `getTodayGames(sport)`
Returns all games scheduled for today for a given sport.

| Parameter | Type | Description |
|---|---|---|
| `sport` | `string` | Sport slug |

**Returns**: `Promise<Game[]>`

---

## `Game` Object Shape

All functions return normalized `Game` objects. Raw ESPN API response fields are never exposed to React components.

```js
{
  id:        string,
  sport:     string,
  homeTeam:  { name: string, logo: string },
  awayTeam:  { name: string, logo: string },
  startTime: string,   // ISO 8601
  network:   string,
  status:    "scheduled" | "in_progress" | "final"
}
```

---

## Server Proxy (`server/routes/espn.js`)

Express routes that forward requests to the ESPN API and return normalized `Game[]` responses.

| Route | Handler |
|---|---|
| `GET /api/espn/upcoming?sport=&limit=` | Calls `getUpcomingGames` logic server-side |
| `GET /api/espn/today?sport=` | Calls `getTodayGames` logic server-side |

### Configuration (`server/.env`)
```
ESPN_API_BASE_URL=
ESPN_API_KEY=
```

Never commit `server/.env` to version control. The server reads these directly from `process.env`.

---

## Rules

- Function signatures above are **locked** — breaking changes require a version bump and a migration note in this file
- The ESPN API key must only exist in `server/.env` — never in `client/.env` or any client-side file
- Add new sports by passing a new `sport` slug — no new functions needed unless the response shape differs significantly
