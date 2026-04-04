import { useState } from 'react'
import { Link } from 'react-router-dom'
import Carousel from '../../components/Carousel/Carousel'
import Lightbox from '../../components/Lightbox/Lightbox'
import useReveal from '../../hooks/useReveal'
import {
  CONTACT,
  HOURS,
  HAPPY_HOUR,
  STORY,
  SLIDESHOW,
  REVIEWS,
} from '../../data/site/siteContent'
import logoSrc from '../../assets/images/logo/gameon-logo.jpeg'
import styles from './Home.module.css'

const VIDEO_ID = 'Ftb6PQYJJlg'

// Load up to 6 gallery images for the preview
const galleryModules = import.meta.glob(
  '../../assets/images/gallery/*.{jpg,jpeg,png,webp}',
  { eager: true }
)
const galleryImages = Object.entries(galleryModules)
  .slice(0, 6)
  .map(([path, mod]) => {
    const filename = path.split('/').pop().replace(/\.[^.]+$/, '')
    const alt = filename.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    return { src: mod.default, alt }
  })

// ── Reusable section wrapper with reveal animation ───────────────────────────
function Section({ children, className = '', alt = false, redBg = false }) {
  const { ref, revealed } = useReveal()
  const bgClass = redBg ? styles.sectionRedBg : alt ? styles.sectionAlt : ''
  return (
    <section
      ref={ref}
      className={`${styles.section} ${bgClass} ${styles.reveal} ${revealed ? styles.revealed : ''} ${className}`}
    >
      <div className={styles.container}>{children}</div>
    </section>
  )
}

// ── Star rating display ──────────────────────────────────────────────────────
function Stars({ count = 5 }) {
  return (
    <div className={styles.reviewStars} aria-label={`${count} out of 5 stars`}>
      {'★'.repeat(count)}
    </div>
  )
}

export default function Home() {
  const [playing, setPlaying] = useState(true)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const videoSrc = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${VIDEO_ID}&controls=0&disablekb=1&modestbranding=1&playsinline=1&rel=0`

  return (
    <div className={styles.page}>

      {/* ── 1. Hero ──────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Hero">
        <div className={styles.videoWrap} aria-hidden="true">
          {playing && (
            <iframe
              className={styles.videoFrame}
              src={videoSrc}
              title="GameOn Bar &amp; Grill background video"
              allow="autoplay; encrypted-media"
              allowFullScreen={false}
            />
          )}
        </div>
        <div className={styles.overlay} aria-hidden="true" />
        <div className={styles.heroContent}>
          <p className={styles.tagline}>Leander&apos;s Premier Sports Bar</p>
          <h1 className={styles.heroHeading}>Where the Game&apos;s Always On</h1>
          <div className={styles.heroCtas}>
            <Link to="/events" className={styles.ctaPrimary}>See Upcoming Events</Link>
            <Link to="/menu/food" className={styles.ctaSecondary}>View Menu</Link>
          </div>
        </div>
        <button
          className={styles.videoToggle}
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause background video' : 'Play background video'}
        >
          {playing ? '⏸' : '▶'}
        </button>
      </section>

      {/* ── 2. Welcome ───────────────────────────────────────── */}
      <Section>
        <div className={styles.welcomeContent}>
          <p className={styles.eyebrow}>Leander, Texas</p>
          <h2 className={styles.sectionHeading}>Welcome to GameOn Bar &amp; Grill</h2>
          <p className={styles.sectionBody}>
            Whether you&apos;re a regular guest or a new friend, we&apos;re honored to have you.
            Grab a seat, order a round, and feel at home — the game&apos;s always on.
          </p>
          <Link to="/about" className={styles.btnOutline}>Learn More</Link>
        </div>
      </Section>

      {/* ── 3. Feature Highlight ─────────────────────────────── */}
      <Section redBg>
        <div className={styles.featureContent}>
          <p className={styles.eyebrow}>Live Sports · Every Game</p>
          <h2 className={styles.sectionHeading}>Never Miss a Game</h2>
          <p className={styles.sectionBody}>
            See what&apos;s playing at GameOn this week — NFL, NBA, MLB, NHL, and more
            on every screen in the house.
          </p>
          <Link to="/events" className={styles.btnPrimary}>See Upcoming Events</Link>
        </div>
      </Section>

      {/* ── 4. Happy Hour ────────────────────────────────────── */}
      <Section alt>
        <div className={styles.happyHourContent}>
          <p className={styles.eyebrow}>Daily Specials</p>
          <h2 className={styles.sectionHeading}>Happy Hour</h2>
          <p className={styles.happyHourTime}>
            {HAPPY_HOUR.days} &nbsp;·&nbsp; {HAPPY_HOUR.times}
          </p>
          <ul className={styles.happyDealList}>
            {HAPPY_HOUR.deals.map((deal) => (
              <li key={deal}>{deal}</li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ── 5. Our Story ─────────────────────────────────────── */}
      <Section>
        <div className={styles.storyGrid}>
          <div className={styles.storyText}>
            <p className={styles.eyebrow}>Who We Are</p>
            <h2 className={styles.sectionHeading}>Our Story</h2>
            <p className={styles.sectionBody}>{STORY.short}</p>
            <Link to="/about" className={styles.btnOutline}>Read More</Link>
          </div>
          <div className={styles.storyImage}>
            <img src={logoSrc} alt="GameOn Bar & Grill logo" className={styles.storyLogo} />
          </div>
        </div>
      </Section>

      {/* ── 6. Promotional Slideshow ─────────────────────────── */}
      <Section alt>
        <p className={styles.eyebrow} style={{ textAlign: 'center' }}>Explore GameOn</p>
        <h2 className={`${styles.sectionHeading} ${styles.centered}`}>
          What We&apos;re All About
        </h2>
        <Carousel
          items={SLIDESHOW}
          autoPlayMs={5000}
          className={styles.slideshow}
          renderItem={(slide) => (
            <div className={styles.slideContent}>
              <h3 className={styles.slideHeading}>{slide.heading}</h3>
              <p className={styles.slideSubheading}>{slide.subheading}</p>
              <Link to={slide.cta.href} className={styles.btnPrimary}>
                {slide.cta.label}
              </Link>
            </div>
          )}
        />
      </Section>

      {/* ── 7. Gallery Preview ───────────────────────────────── */}
      <Section>
        <p className={styles.eyebrow}>Photos</p>
        <h2 className={styles.sectionHeading}>A Look Inside</h2>
        <div className={styles.galleryGrid}>
          {galleryImages.length > 0
            ? galleryImages.map((img, i) => (
                <button
                  key={img.src}
                  className={styles.galleryThumb}
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`View photo: ${img.alt}`}
                >
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </button>
              ))
            : Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className={styles.galleryPlaceholder}>
                  Photo Coming Soon
                </div>
              ))
          }
        </div>
        <div className={styles.galleryFooter}>
          <Link to="/gallery" className={styles.btnOutline}>View Full Gallery</Link>
        </div>
      </Section>

      {/* ── 8. Customer Reviews ──────────────────────────────── */}
      <Section alt>
        <div className={styles.reviewsWrap}>
          <p className={styles.eyebrow} style={{ textAlign: 'center' }}>Guest Reviews</p>
          <h2 className={`${styles.sectionHeading} ${styles.centered}`}>
            What Our Guests Say
          </h2>
          <Carousel
            items={REVIEWS}
            autoPlayMs={6000}
            className={styles.reviewsCarousel}
            renderItem={(review) => (
              <div className={styles.reviewCard}>
                <Stars count={review.stars} />
                <p className={styles.reviewText}>&ldquo;{review.text}&rdquo;</p>
                <p className={styles.reviewName}>— {review.name}</p>
              </div>
            )}
          />
        </div>
      </Section>

      {/* ── 9. Location, Hours & Contact ─────────────────────── */}
      <Section>
        <p className={styles.eyebrow}>Come Visit</p>
        <h2 className={styles.sectionHeading}>Find Us</h2>
        <div className={styles.locationGrid}>
          <div className={styles.locationInfo}>
            <div className={styles.infoBlock}>
              <p className={styles.infoLabel}>Address</p>
              <a
                href={CONTACT.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.infoLink}
              >
                {CONTACT.address.full}
              </a>
            </div>
            <div className={styles.infoBlock}>
              <p className={styles.infoLabel}>Phone</p>
              <a href={CONTACT.phone.tel} className={styles.infoLink}>
                {CONTACT.phone.display}
              </a>
            </div>
            <div className={styles.infoBlock}>
              <p className={styles.infoLabel}>Email</p>
              <a href={`mailto:${CONTACT.email}`} className={styles.infoLink}>
                {CONTACT.email}
              </a>
            </div>
            <div className={styles.infoBlock}>
              <p className={styles.infoLabel}>Hours</p>
              <table className={styles.hoursTable}>
                <tbody>
                  {HOURS.map(({ day, open, close, closed }) => (
                    <tr key={day}>
                      <td className={styles.hoursDay}>{day}</td>
                      <td className={closed ? styles.hoursClosed : styles.hoursTime}>
                        {closed ? 'Closed' : `${open} – ${close}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles.mapWrap}>
            <iframe
              title="GameOn Bar & Grill location map"
              src="https://maps.google.com/maps?q=15609+Ronald+W+Reagan+Blvd+A-100+Leander+TX+78641&output=embed"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </Section>

      {/* ── Lightbox ─────────────────────────────────────────── */}
      {lightboxIndex !== null && galleryImages.length > 0 && (
        <Lightbox
          images={galleryImages}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}

    </div>
  )
}
