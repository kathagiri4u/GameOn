import { Link } from 'react-router-dom'
import { STORY, EMPLOYMENT } from '../../data/site/siteContent'
import logoSrc from '../../assets/images/logo/gameon-logo.jpeg'
import styles from './About.module.css'

export default function About() {
  return (
    <main className={styles.page}>

      {/* ── Hero Banner ── */}
      <div className={styles.heroBanner}>
        <h1 className={styles.heroHeading}>About GameOn</h1>
        <p className={styles.heroTagline}>Leander&apos;s Premier Sports Bar</p>
      </div>

      {/* ── Our Story ── */}
      <section className={styles.section} aria-labelledby="about-story">
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyImageWrap}>
              <img src={logoSrc} alt="GameOn Bar & Grill logo" className={styles.storyLogo} />
            </div>
            <div className={styles.storyText}>
              <h2 id="about-story" className={styles.sectionHeading}>Our Story</h2>
              {STORY.full.split('\n\n').map((para, i) => (
                <p key={i} className={styles.body}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Space ── */}
      <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="about-space">
        <div className={styles.container}>
          <h2 id="about-space" className={styles.sectionHeading}>Our Space</h2>
          <p className={styles.body}>{STORY.space}</p>
        </div>
      </section>

      {/* ── Back to Home ── */}
      <div className={styles.backLink}>
        <Link to="/" className={styles.backAnchor}>← Back to Home</Link>
      </div>

    </main>
  )
}
