import { useMemo } from 'react'
import { mergeAndGroupByDate } from '../../utils/calendarUtils'
import CalendarDay from '../../components/CalendarDay/CalendarDay'
import sportsEvents from '../../data/events/sportsEvents.json'
import customEvents from '../../data/events/customEvents.json'
import styles from './Events.module.css'

function getMonthLabel(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'long',
    year:  'numeric',
  })
}

export default function Events() {
  const groupedEvents = useMemo(
    () => mergeAndGroupByDate(sportsEvents, customEvents),
    []
  )

  // Today's date as YYYY-MM-DD in local time (no UTC shift)
  const today = new Date()
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  const days = [...groupedEvents.entries()].filter(([date]) => date >= todayStr)
  let lastMonth = null

  return (
    <main className={styles.eventsPage}>
      <h1 className={styles.pageHeading}>Upcoming Events</h1>

      {days.length === 0 && (
        <p className={styles.emptyMessage}>No upcoming events scheduled.</p>
      )}

      {days.map(([date, events]) => {
        const month = getMonthLabel(date)
        const showMonthHeading = month !== lastMonth
        lastMonth = month

        return (
          <div key={date}>
            {showMonthHeading && (
              <h2 className={styles.monthHeading}>{month}</h2>
            )}
            <CalendarDay date={date} events={events} />
          </div>
        )
      })}
    </main>
  )
}
