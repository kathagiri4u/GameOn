import { Router } from 'express'
import { getEvents } from '../services/espnService.js'

const router = Router()

// GET /api/espn/events?from=YYYYMMDD&to=YYYYMMDD
router.get('/events', async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10)

    // Default: today through today + 13 days (14-day window)
    const fromRaw = req.query.from ?? today.replace(/-/g, '')
    const toRaw   = req.query.to   ?? (() => {
      const d = new Date(today)
      d.setDate(d.getDate() + 13)
      return d.toISOString().slice(0, 10).replace(/-/g, '')
    })()

    // Normalize YYYYMMDD → YYYY-MM-DD for internal use
    const fromDate = `${fromRaw.slice(0,4)}-${fromRaw.slice(4,6)}-${fromRaw.slice(6,8)}`
    const toDate   = `${toRaw.slice(0,4)}-${toRaw.slice(4,6)}-${toRaw.slice(6,8)}`

    const events = await getEvents(fromDate, toDate)

    res.json({
      events,
      fetchedAt: new Date().toISOString(),
    })
  } catch (err) {
    console.error('ESPN route error:', err)
    res.status(500).json({ error: 'Failed to fetch events' })
  }
})

export default router
