import { Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { ICON_INSTAGRAM, ICON_FACEBOOK } from '../../config/assets'
import styles from './Footer.module.css'

const iconMap = {
  ICON_INSTAGRAM,
  ICON_FACEBOOK,
}

export default function Footer({
  address,
  googleMapsUrl,
  phone,
  email,
  hours,
  hoursSummary,
  socialLinks,
  legalText,
}) {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.grid}>

        {/* Column 1 — Find Us */}
        <section className={styles.section} aria-labelledby="footer-location">
          <h3 id="footer-location" className={styles.heading}>Find Us</h3>
          <address className={styles.address}>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.addressLink}
            >
              {address}
            </a>
            <a
              href={phone.tel}
              className={styles.phone}
              aria-label={`Call us at ${phone.display}`}
            >
              {phone.display}
            </a>
            <a href={`mailto:${email}`} className={styles.emailLink}>
              {email}
            </a>
          </address>
        </section>

        {/* Column 2 — Hours */}
        <section className={styles.section} aria-labelledby="footer-hours">
          <h3 id="footer-hours" className={styles.heading}>Hours</h3>
          <dl className={styles.hoursList}>
            {hours.map(({ day, open, close, closed }) => (
              <div key={day} className={styles.hoursRow}>
                <dt className={styles.day}>{day}</dt>
                <dd className={`${styles.time} ${closed ? styles.closed : ''}`}>
                  {closed ? 'Closed' : `${open} – ${close}`}
                </dd>
              </div>
            ))}
          </dl>
          {hoursSummary && (
            <p className={styles.hoursSummary}>{hoursSummary}</p>
          )}
        </section>

        {/* Column 3 — Follow Us + Quick Links */}
        <section className={styles.section} aria-labelledby="footer-social">
          <h3 id="footer-social" className={styles.heading}>Follow Us</h3>
          <ul className={styles.socialList}>
            {socialLinks.map((link) => (
              <li key={link.platform}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.platform} profile`}
                  className={styles.socialLink}
                >
                  <img
                    src={iconMap[link.icon]}
                    alt={link.platform}
                    className={styles.socialIcon}
                  />
                </a>
              </li>
            ))}
          </ul>
          <nav aria-label="Quick links" className={styles.quickLinksNav}>
            <ul className={styles.quickLinks}>
              <li><Link to="/menu/food"  className={styles.quickLink}>Food Menu</Link></li>
              <li><Link to="/events"     className={styles.quickLink}>Events</Link></li>
              <li><Link to="/gallery"    className={styles.quickLink}>Gallery</Link></li>
              <li><Link to="/about"      className={styles.quickLink}>About</Link></li>
              <li><Link to="/contact"    className={styles.quickLink}>Contact</Link></li>
            </ul>
          </nav>
        </section>

      </div>

      <div className={styles.legalBar}>
        <p>{legalText}</p>
      </div>
    </footer>
  )
}

Footer.propTypes = {
  address:      PropTypes.string.isRequired,
  googleMapsUrl: PropTypes.string.isRequired,
  phone:        PropTypes.shape({
    display: PropTypes.string.isRequired,
    tel:     PropTypes.string.isRequired,
  }).isRequired,
  email:        PropTypes.string.isRequired,
  hours:        PropTypes.arrayOf(
    PropTypes.shape({
      day:    PropTypes.string.isRequired,
      open:   PropTypes.string,
      close:  PropTypes.string,
      closed: PropTypes.bool.isRequired,
    })
  ).isRequired,
  hoursSummary: PropTypes.string,
  socialLinks:  PropTypes.arrayOf(
    PropTypes.shape({
      platform: PropTypes.string.isRequired,
      url:      PropTypes.string.isRequired,
      icon:     PropTypes.string.isRequired,
    })
  ).isRequired,
  legalText:    PropTypes.string.isRequired,
}
