// Formats a Date as YYYYMMDD
function toYYYYMMDD(date) {
  return date.toISOString().slice(0, 10).replace(/-/g, '')
}

// Fetches upcoming events from the GameOn backend ESPN proxy.
// from/to default to today and today+13 days (14-day rolling window).
export async function fetchEvents(from, to) {
  const today = new Date()
  const end   = new Date(today)
  end.setDate(end.getDate() + 13)

  const fromParam = from ?? toYYYYMMDD(today)
  const toParam   = to   ?? toYYYYMMDD(end)

  const res = await fetch(`/api/espn/events?from=${fromParam}&to=${toParam}`)
  if (!res.ok) throw new Error(`ESPN API error: ${res.status}`)

  const data = await res.json()
  return data.events ?? []
}
