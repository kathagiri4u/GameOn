import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Home.module.css'

const VIDEO_ID = 'Ftb6PQYJJlg'

export default function Home() {
  const [playing, setPlaying] = useState(true)

  const src = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&disablekb=1&modestbranding=1&playsinline=1&rel=0&enablejsapi=1`

  return (
    <div className={styles.page}>
      {/* ── Hero ── */}
      <section className={styles.hero} aria-label="Hero">

        {/* YouTube background */}
        <div className={styles.videoWrap} aria-hidden="true">
          {playing && (
            <iframe
              className={styles.videoFrame}
              src={src}
              title="GameOn Bar &amp; Grill background video"
              allow="autoplay; encrypted-media"
              allowFullScreen={false}
            />
          )}
        </div>

        {/* Dark overlay */}
        <div className={styles.overlay} aria-hidden="true" />

        {/* Hero content */}
        <div className={styles.heroContent}>
          <p className={styles.tagline}>Leander&apos;s Premier Sports Bar</p>
          <h1 className={styles.heroHeading}>Where the Game&apos;s Always On</h1>
          <div className={styles.heroCtas}>
            <Link to="/events" className={styles.ctaPrimary}>See Upcoming Events</Link>
            <Link to="/menu/food" className={styles.ctaSecondary}>View Menu</Link>
          </div>
        </div>

        {/* Play / Pause toggle */}
        <button
          className={styles.videoToggle}
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
        >
          {playing ? '⏸' : '▶'}
        </button>

      </section>
    </div>
  )
}
