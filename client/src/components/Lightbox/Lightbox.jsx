import { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import styles from './Lightbox.module.css'

export default function Lightbox({ images, startIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex)

  const prev = () => setCurrentIndex((i) => (i - 1 + images.length) % images.length)
  const next = () => setCurrentIndex((i) => (i + 1) % images.length)

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose, currentIndex])

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  const img = images[currentIndex]

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
      onClick={handleBackdrop}
    >
      <button
        className={styles.closeBtn}
        onClick={onClose}
        aria-label="Close lightbox"
      >
        ✕
      </button>

      <div className={styles.content}>
        {images.length > 1 && (
          <button className={styles.prevBtn} onClick={prev} aria-label="Previous image">
            ‹
          </button>
        )}

        <img
          src={img.src}
          alt={img.alt}
          className={styles.image}
        />

        {images.length > 1 && (
          <button className={styles.nextBtn} onClick={next} aria-label="Next image">
            ›
          </button>
        )}
      </div>

      {images.length > 1 && (
        <div className={styles.counter} aria-live="polite">
          {currentIndex + 1} / {images.length}
        </div>
      )}
    </div>
  )
}

Lightbox.propTypes = {
  images:     PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
    })
  ).isRequired,
  startIndex: PropTypes.number.isRequired,
  onClose:    PropTypes.func.isRequired,
}
