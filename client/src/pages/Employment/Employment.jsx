import { EMPLOYMENT } from '../../data/site/siteContent'
import styles from './Employment.module.css'

export default function Employment() {
  return (
    <main className={styles.page}>

      <div className={styles.heroBanner}>
        <h1 className={styles.heroHeading}>Employment</h1>
        <p className={styles.heroTagline}>Join the GameOn Family</p>
      </div>

      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionHeading}>{EMPLOYMENT.heading}</h2>
          <p className={styles.body}>{EMPLOYMENT.body}</p>
          <a href={EMPLOYMENT.cta.href} className={styles.ctaBtn}>
            {EMPLOYMENT.cta.label}
          </a>
        </div>
      </section>

    </main>
  )
}
