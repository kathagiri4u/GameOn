#!/usr/bin/env node
// One-time script: fetch sports events from ESPN and write to sportsEvents.json
//
// Usage:
//   node scripts/fetch-espn-events.js                        # fetches April 2026
//   node scripts/fetch-espn-events.js 2026-05-01 2026-05-31 # custom date range
//
// Output: client/src/data/events/sportsEvents.json
// Requires: Node 18+ (built-in fetch)

import { writeFileSync, mkdirSync } from 'fs'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OUTPUT_PATH = resolve(__dirname, '../client/src/data/events/sportsEvents.json')

// ── Date range ────────────────────────────────────────────────────────────────
const [fromArg, toArg] = process.argv.slice(2)
const FROM = fromArg ?? '2026-04-01'
const TO   = toArg   ?? '2026-04-30'

// ── Sport config ──────────────────────────────────────────────────────────────
const ESPN_BASE = 'https://site.api.espn.com/apis/site/v2'

const SPORTS = [
  { sport: 'nba',                label: 'NBA',                  emoji: '🏀', path: 'sports/basketball/nba/scoreboard',                      dateParam: 'dates' },
  { sport: 'mlb',                label: 'MLB',                  emoji: '⚾', path: 'sports/baseball/mlb/scoreboard',                        dateParam: 'dates' },
  { sport: 'nhl',                label: 'NHL',                  emoji: '🏒', path: 'sports/hockey/nhl/scoreboard',                          dateParam: 'dates' },
  { sport: 'nfl',                label: 'NFL',                  emoji: '🏈', path: 'sports/football/nfl/scoreboard',                        dateParam: 'week'  },
  { sport: 'college-basketball', label: 'College Basketball',   emoji: '🏀', path: 'sports/basketball/mens-college-basketball/scoreboard',  dateParam: 'dates' },
  { sport: 'soccer-mls',        label: 'MLS Soccer',            emoji: '⚽', path: 'sports/soccer/usa.1/scoreboard',                        dateParam: 'dates' },
  { sport: 'soccer-uefa',       label: 'UEFA Champions League', emoji: '⚽', path: 'sports/soccer/uefa.champions/scoreboard',               dateParam: 'dates' },
  { sport: 'golf',              label: 'Golf',                  emoji: '⛳', path: 'sports/golf/leaderboard',                               dateParam: null    },
]

const IMPORTANT_KEYWORDS = ['Championship', 'Final', 'Semifinal', 'Playoff', 'Elite', 'Draft', 'Masters', 'MLS']

// ── Helpers ───────────────────────────────────────────────────────────────────
function toCentralTime(isoString) {
  const date = new Date(isoString)
  const dateStr = date.toLocaleDateString('en-CA', { timeZone: 'America/Chicago' })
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
  const homeTeam = competitors?.find((c) => c.homeAway === 'home')
  if (homeTeam?.team?.abbreviation === 'ATX') return true
  return false
}

function buildDescription(sport, event) {
  const headline = event.competitions?.[0]?.notes?.[0]?.headline ?? ''
  if (headline) return headline
  if (sport === 'golf') return event.name ?? 'Golf Tournament'

  const seasonType = event.season?.type
  const seasonLabel =
    seasonType === 1 ? 'Preseason'
    : seasonType === 3 ? 'Playoffs'
    : 'Regular Season'

  const labelMap = {
    nba: 'NBA', mlb: 'MLB', nhl: 'NHL', nfl: 'NFL',
    'college-basketball': 'College Basketball',
    'soccer-mls': 'MLS Soccer', 'soccer-uefa': 'UEFA Champions League',
  }
  return `${labelMap[sport] ?? sport} — ${seasonLabel}`
}

function normalizeEvent(rawEvent, { sport, label, emoji }) {
  const competitors = rawEvent.competitions?.[0]?.competitors ?? []
  const important   = isImportant(rawEvent, competitors)
  const isoDate     = rawEvent.date ?? rawEvent.competitions?.[0]?.startDate ?? new Date().toISOString()
  const { date, time } = toCentralTime(isoDate)

  let broadcast = rawEvent.competitions?.[0]?.broadcast ?? ''
  if (!broadcast) {
    const names = rawEvent.competitions?.[0]?.broadcasts?.[0]?.names ?? []
    broadcast = names.join(', ')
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
    description: buildDescription(sport, rawEvent),
    ...(broadcast  ? { broadcast }  : {}),
    ...(rawEvent.competitions?.[0]?.notes?.[0]?.headline ? { note: rawEvent.competitions[0].notes[0].headline } : {}),
  }
}

// ── Fetch logic ───────────────────────────────────────────────────────────────
async function fetchSport(sportConfig, fromDate, toDate) {
  const { path, dateParam, sport } = sportConfig

  try {
    if (dateParam === null) {
      // Golf — no date filter
      const res  = await fetch(`${ESPN_BASE}/${path}`)
      if (!res.ok) { console.warn(`  ⚠ Golf returned ${res.status}`); return [] }
      const data = await res.json()
      return (data.events ?? []).map((e) => normalizeEvent(e, sportConfig))
    }

    if (dateParam === 'week') {
      // NFL — filter by date after fetch
      const year = fromDate.slice(0, 4)
      const res  = await fetch(`${ESPN_BASE}/${path}?seasontype=2&year=${year}`)
      if (!res.ok) { console.warn(`  ⚠ NFL returned ${res.status}`); return [] }
      const data = await res.json()
      return (data.events ?? [])
        .map((e) => normalizeEvent(e, sportConfig))
        .filter((e) => e.date >= fromDate && e.date <= toDate)
    }

    // Standard sports — one request per date in range
    const start   = new Date(fromDate + 'T12:00:00Z')
    const end     = new Date(toDate   + 'T12:00:00Z')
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

    return (await Promise.all(fetches)).flat()
  } catch (err) {
    console.warn(`  ⚠ ${sport} fetch failed:`, err.message)
    return []
  }
}

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  console.log(`\nFetching ESPN events: ${FROM} → ${TO}\n`)

  const results = await Promise.all(
    SPORTS.map(async (s) => {
      process.stdout.write(`  Fetching ${s.label}...`)
      const events = await fetchSport(s, FROM, TO)
      console.log(` ${events.length} events`)
      return events
    })
  )

  // Deduplicate by id
  const seen = new Set()
  const all  = results.flat().filter((e) => {
    if (seen.has(e.id)) return false
    seen.add(e.id)
    return true
  })

  // Sort by date then time
  all.sort((a, b) => a.date !== b.date ? a.date.localeCompare(b.date) : a.time.localeCompare(b.time))

  // Write output
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true })
  writeFileSync(OUTPUT_PATH, JSON.stringify(all, null, 2))

  console.log(`\n✓ ${all.length} total events written to:`)
  console.log(`  ${OUTPUT_PATH}\n`)
}

main().catch((err) => {
  console.error('Fatal error:', err)
  process.exit(1)
})
