import { useState, useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import styles from './Carousel.module.css'

export default function Carousel({ items, renderItem, autoPlayMs = 5000, className }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const intervalRef = useRef(null)

  const prev = () =>
    setActiveIndex((i) => (i - 1 + items.length) % items.length)
  const next = () =>
    setActiveIndex((i) => (i + 1) % items.length)

  useEffect(() => {
    if (autoPlayMs === 0 || paused || items.length <= 1) return
    intervalRef.current = setInterval(next, autoPlayMs)
    return () => clearInterval(intervalRef.current)
  }, [autoPlayMs, paused, items.length, activeIndex])

  if (!items || items.length === 0) return null

  return (
    <div
      className={`${styles.carousel} ${className || ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.track}>
        {items.map((item, i) => (
          <div
            key={i}
            className={`${styles.slide} ${i === activeIndex ? styles.slideActive : ''}`}
            aria-hidden={i !== activeIndex}
          >
            {renderItem(item, i)}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <>
          <button
            className={styles.prevBtn}
            onClick={prev}
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            className={styles.nextBtn}
            onClick={next}
            aria-label="Next"
          >
            ›
          </button>

          <div className={styles.dots} role="tablist" aria-label="Slides">
            {items.map((_, i) => (
              <button
                key={i}
                role="tab"
                className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ''}`}
                onClick={() => setActiveIndex(i)}
                aria-label={`Slide ${i + 1} of ${items.length}`}
                aria-current={i === activeIndex ? 'true' : undefined}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

Carousel.propTypes = {
  items:       PropTypes.array.isRequired,
  renderItem:  PropTypes.func.isRequired,
  autoPlayMs:  PropTypes.number,
  className:   PropTypes.string,
}
