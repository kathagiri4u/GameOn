import PropTypes from 'prop-types'
import styles from './EventCard.module.css'

export default function EventCard({ type, emoji, label, description, important, note }) {
  const cardClass =
    type === 'custom' ? styles.cardCustom
    : important       ? styles.cardHighlighted
    :                   styles.cardRegular

  return (
    <div className={cardClass}>
      <span className={styles.emoji} aria-hidden="true">{emoji}</span>
      <div className={styles.content}>
        <span className={styles.label}>{label}</span>
        {description && <span className={styles.description}>{description}</span>}
        {note && note !== description && <span className={styles.note}>{note}</span>}
      </div>
      {important && type === 'sport' && (
        <span className={styles.importantBadge} aria-label="Important game">★</span>
      )}
    </div>
  )
}

EventCard.propTypes = {
  type:        PropTypes.oneOf(['sport', 'custom']).isRequired,
  emoji:       PropTypes.string.isRequired,
  label:       PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  important:   PropTypes.bool.isRequired,
  note:        PropTypes.string,
}
