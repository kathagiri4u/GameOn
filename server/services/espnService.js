// ESPN public API — no API key required
const ESPN_BASE = 'https://site.api.espn.com/apis/site/v2'

const SPORTS = [
  { sport: 'nba',                label: 'NBA',                   emoji: '🏀', path: 'sports/basketball/nba/scoreboard',                       dateParam: 'dates' },
  { sport: 'mlb',                label: 'MLB',                   emoji: '⚾', path: 'sports/baseball/mlb/scoreboard',                         dateParam: 'dates' },
  { sport: 'nhl',                label: 'NHL',                   emoji: '🏒', path: 'sports/hockey/nhl/scoreboard',                           dateParam: 'dates' },
  { sport: 'nfl',                label: 'NFL',                   emoji: '🏈', path: 'sports/football/nfl/scoreboard',                         dateParam: 'week'  },
  { sport: 'college-basketball', label: 'College Basketball',    emoji: '🏀', path: 'sports/basketball/mens-college-basketball/scoreboard',   dateParam: 'dates' },
  { sport: 'soccer-mls',        label: 'MLS Soccer',             emoji: '⚽', path: 'sports/soccer/usa.1/scoreboard',                         dateParam: 'dates' },
  { sport: 'soccer-uefa',       label: 'UEFA Champions League',  emoji: '⚽', path: 'sports/soccer/uefa.champions/scoreboard',                dateParam: 'dates' },
  { sport: 'golf',              label: 'Golf',                   emoji: '⛳', path: 'sports/golf/leaderboard',                                dateParam: null    },
]

const IMPORTANT_KEYWORDS = ['Championship', 'Final', 'Semifinal', 'Playoff', 'Elite', 'Draft', 'Masters', 'MLS']

// Convert UTC ISO string to Central Time date string "YYYY-MM-DD" and time string "H:MM AM/PM CDT/CST"
function toCentralTime(isoString) {
  const date = new Date(isoString)
  const dateStr = date.toLocaleDateString('en-CA', { timeZone: 'America/Chicago' }) // "YYYY-MM-DD"
  const timeStr = date.toLocaleTimeString('en-US', {
    timeZone: 'America/Chicago',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  })
  return { date: dateStr, time: timeStr }
}

function isImportant(event, competitors) {
  if (event.season?.type === 3) return true

  const headline = event.competitions?.[0]?.notes?.[0]?.headline ?? ''
  if (IMPORTANT_KEYWORDS.some((kw) => headline.includes(kw))) return true

  // Austin FC (MLS) home games
  const homeTeam = competitors?.find((c) => c.homeAway === 'home')
  if (homeTeam?.team?.abbreviation === 'ATX') return true

  return false
}

function buildDescription(sport, event, important) {
  const seasonType = event.season?.type
  const headline = event.competitions?.[0]?.notes?.[0]?.headline ?? ''

  if (headline) return headline

  if (sport === 'golf') return event.name ?? 'Golf Tournament'

  const seasonLabel =
    seasonType === 1 ? 'Preseason'
    : seasonType === 3 ? 'Playoffs'
    : 'Regular Season'

  return `${sport === 'nba' ? 'NBA' : sport === 'mlb' ? 'MLB' : sport === 'nhl' ? 'NHL' : sport === 'nfl' ? 'NFL' : sport === 'college-basketball' ? 'College Basketball' : sport === 'soccer-mls' ? 'MLS Soccer' : sport === 'soccer-uefa' ? 'UEFA Champions League' : 'Sport'} — ${seasonLabel}`
}

function normalizeEvent(rawEvent, sportConfig) {
  const { sport, label, emoji } = sportConfig
  const competitors = rawEvent.competitions?.[0]?.competitors ?? []
  const important = isImportant(rawEvent, competitors)

  // Golf has a different date structure
  const isoDate = rawEvent.date ?? rawEvent.competitions?.[0]?.startDate ?? new Date().toISOString()
  const { date, time } = toCentralTime(isoDate)

  // Golf broadcast comes from broadcasts array
  let broadcast = rawEvent.competitions?.[0]?.broadcast ?? ''
  if (!broadcast) {
    const broadcasts = rawEvent.competitions?.[0]?.broadcasts?.[0]?.names ?? []
    broadcast = broadcasts.join(', ')
  }

  return {
    id:          rawEvent.id,
    sport,
    label,
    emoji,
    date,
    time,
    name:        rawEvent.name ?? label,
    shortName:   rawEvent.shortName ?? rawEvent.name ?? label,
    state:       rawEvent.status?.type?.state ?? 'pre',
    important,
    description: buildDescription(sport, rawEvent, important),
    broadcast:   broadcast || undefined,
    note:        rawEvent.competitions?.[0]?.notes?.[0]?.headline ?? undefined,
  }
}

async function fetchSport(sportConfig, fromDate, toDate) {
  const { path, dateParam, sport } = sportConfig
  const events = []

  try {
    if (dateParam === null) {
      // Golf — single request, no date filter
      const url = `${ESPN_BASE}/${path}`
      const res = await fetch(url)
      if (!res.ok) return []
      const data = await res.json()
      const rawEvents = data.events ?? []
      return rawEvents.map((e) => normalizeEvent(e, sportConfig))
    }

    if (dateParam === 'week') {
      // NFL — fetch current season; date range isn't directly supported
      const year = fromDate.slice(0, 4)
      const url = `${ESPN_BASE}/${path}?seasontype=2&year=${year}`
      const res = await fetch(url)
      if (!res.ok) return []
      const data = await res.json()
      const rawEvents = data.events ?? []
      // Filter to events within our date range
      return rawEvents
        .map((e) => normalizeEvent(e, sportConfig))
        .filter((e) => e.date >= fromDate && e.date <= toDate)
    }

    // Standard sports — fetch each date in range
    const start = new Date(fromDate + 'T00:00:00Z')
    const end   = new Date(toDate   + 'T00:00:00Z')
    const fetches = []

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const yyyymmdd = d.toISOString().slice(0, 10).replace(/-/g, '')
      fetches.push(
        fetch(`${ESPN_BASE}/${path}?dates=${yyyymmdd}`)
          .then((r) => (r.ok ? r.json() : { events: [] }))
          .then((data) => (data.events ?? []).map((e) => normalizeEvent(e, sportConfig)))
          .catch(() => [])
      )
    }

    const results = await Promise.all(fetches)
    return results.flat()
  } catch {
    return []
  }
}

// Deduplicate by event id
function dedupe(events) {
  const seen = new Set()
  return events.filter((e) => {
    if (seen.has(e.id)) return false
    seen.add(e.id)
    return true
  })
}

export async function getEvents(fromDate, toDate) {
  const results = await Promise.all(
    SPORTS.map((s) => fetchSport(s, fromDate, toDate))
  )
  const all = dedupe(results.flat())
  all.sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date)
    return a.time.localeCompare(b.time)
  })
  return all
}
