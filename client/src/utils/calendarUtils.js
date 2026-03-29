// Merges GameEvent[] (from sportsEvents.json) and CustomEvent[] (from customEvents.json)
// into a Map<"YYYY-MM-DD", EventItem[]> grouped by date.
//
// Sport events are collapsed to ONE card per sport per day.
// Description priority:
//   1. Named special event  (e.g. "NFL Draft — Round 1", "Final Four", "Sunday Night Baseball")
//   2. "Playoffs"           (any game in the group is a playoff game)
//   3. "Regular Season"     (default)
//
// Within each day, sort order:
//   1. Important sport cards  (important === true)
//   2. Regular sport cards    (important === false)
//   3. Custom bar events      (type === "custom")

// Primetime broadcast patterns → display label
const PRIMETIME = [
  { pattern: /\bESPN\b(?!.*Unlmtd)/i,    sport: 'mlb', label: 'Sunday Night Baseball' },
  { pattern: /NBC|Peacock/i,              sport: 'mlb', label: 'Sunday Morning on NBC'  },
  { pattern: /\bNBC\b/i,                  sport: 'nfl', label: 'Sunday Night Football'  },
  { pattern: /\bESPN\b(?!.*Unlmtd)/i,    sport: 'nfl', label: 'Monday Night Football'  },
  { pattern: /Amazon|Prime/i,             sport: 'nfl', label: 'Thursday Night Football'},
  { pattern: /\bNBC\b/i,                  sport: 'nhl', label: 'Saturday Night Hockey'  },
]

// Returns a special label if the broadcast indicates a named primetime game
function primetimeLabel(sport, broadcast) {
  if (!broadcast) return null
  for (const rule of PRIMETIME) {
    if (rule.sport === sport && rule.pattern.test(broadcast)) return rule.label
  }
  return null
}

// Returns true if the description is just a generic "Sport — Season" string
function isGenericDescription(description) {
  return /—\s*(Regular Season|Preseason|Playoffs)$/i.test(description)
}

function collapseToSportCard(sport, games) {
  const important = games.some((g) => g.important)
  const firstGame = games[0]

  // 1. Named special events (NFL Draft, Final Four, World Tour, etc.)
  const specialDesc = games
    .map((g) => g.description)
    .find((d) => d && !isGenericDescription(d))

  // 2. Primetime broadcast detection
  const primetimeName = games
    .map((g) => primetimeLabel(sport, g.broadcast))
    .find(Boolean)

  // Build description
  let description
  if (specialDesc) {
    description = specialDesc
  } else if (primetimeName) {
    description = primetimeName
  } else if (important) {
    description = 'Playoffs'
  } else {
    description = 'Regular Season'
  }

  return {
    type:        'sport',
    id:          `sport-${sport}-${firstGame.date}`,
    emoji:       firstGame.emoji,
    label:       firstGame.label,
    description,
    important,
    state:       firstGame.state,
  }
}

function customToEventItem(customEvent, index) {
  const description = customEvent.time ?? customEvent.description ?? customEvent.name
  return {
    type:        'custom',
    id:          `custom-${customEvent.date}-${index}`,
    emoji:       '🎉',
    label:       customEvent.name,
    description,
    important:   false,
    state:       'custom',
    note:        customEvent.description,
  }
}

function sortKey(item) {
  if (item.type === 'sport' && item.important) return 0
  if (item.type === 'sport')                   return 1
  return 2
}

export function mergeAndGroupByDate(gameEvents, customEvents) {
  // Group sport events by date → sport
  const byDate = new Map()

  for (const event of gameEvents) {
    if (!byDate.has(event.date)) byDate.set(event.date, new Map())
    const bySport = byDate.get(event.date)
    if (!bySport.has(event.sport)) bySport.set(event.sport, [])
    bySport.get(event.sport).push(event)
  }

  // Collapse each sport group into one card per day
  const map = new Map()

  for (const [date, bySport] of byDate) {
    const sportCards = [...bySport.entries()].map(([sport, games]) =>
      collapseToSportCard(sport, games)
    )
    map.set(date, sportCards)
  }

  // Merge in custom events
  customEvents.forEach((event, i) => {
    const customItem = customToEventItem(event, i)
    if (!map.has(event.date)) map.set(event.date, [])
    map.get(event.date).push(customItem)
  })

  // Sort within each day
  for (const [date, items] of map) {
    items.sort((a, b) => sortKey(a) - sortKey(b))
    map.set(date, items)
  }

  // Return dates sorted chronologically
  return new Map([...map.entries()].sort(([a], [b]) => a.localeCompare(b)))
}
