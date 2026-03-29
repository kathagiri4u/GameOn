import PropTypes from 'prop-types'
import EventCard from '../EventCard/EventCard'
import styles from './CalendarDay.module.css'

function formatDate(dateStr) {
  // dateStr is "YYYY-MM-DD" — parse as local date to avoid UTC offset shifting the day
  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month:   'long',
    day:     'numeric',
  })
}

export default function CalendarDay({ date, events }) {
  if (!events || events.length === 0) return null

  return (
    <section className={styles.daySection} aria-labelledby={`day-${date}`}>
      <h3 id={`day-${date}`} className={styles.dateHeading}>
        {formatDate(date)}
      </h3>
      <ul className={styles.eventList}>
        {events.map((event) => (
          <li key={event.id}>
            <EventCard
              type={event.type}
              emoji={event.emoji}
              label={event.label}
              description={event.description}
              important={event.important}
              note={event.note}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

CalendarDay.propTypes = {
  date: PropTypes.string.isRequired,
  events: PropTypes.arrayOf(
    PropTypes.shape({
      type:        PropTypes.oneOf(['sport', 'custom']).isRequired,
      id:          PropTypes.string.isRequired,
      emoji:       PropTypes.string.isRequired,
      label:       PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      important:   PropTypes.bool.isRequired,
      note:        PropTypes.string,
    })
  ).isRequired,
}
