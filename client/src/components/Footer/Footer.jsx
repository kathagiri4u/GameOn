import PropTypes from 'prop-types'
import { ICON_INSTAGRAM, ICON_FACEBOOK, ICON_X } from '../../config/assets'
import styles from './Footer.module.css'

const iconMap = {
  ICON_INSTAGRAM,
  ICON_FACEBOOK,
  ICON_X,
}

export default function Footer({ address, phone, hours, socialLinks, legalText }) {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.grid}>

        <section className={styles.section} aria-labelledby="footer-location">
          <h3 id="footer-location" className={styles.heading}>Find Us</h3>
          <address className={styles.address}>
            <p>{address}</p>
            <a
              href={`tel:+1${phone.replace(/\D/g, '')}`}
              className={styles.phone}
              aria-label={`Call us at ${phone}`}
            >
              {phone}
            </a>
          </address>
        </section>

        <section className={styles.section} aria-labelledby="footer-hours">
          <h3 id="footer-hours" className={styles.heading}>Hours</h3>
          <dl className={styles.hoursList}>
            {Object.entries(hours).map(([day, time]) => (
              <div key={day} className={styles.hoursRow}>
                <dt className={styles.day}>{day}</dt>
                <dd className={`${styles.time} ${time === 'Closed' ? styles.closed : ''}`}>
                  {time}
                </dd>
              </div>
            ))}
          </dl>
        </section>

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
        </section>

      </div>

      <div className={styles.legal}>
        <p>{legalText}</p>
      </div>
    </footer>
  )
}

Footer.propTypes = {
  address: PropTypes.string.isRequired,
  phone:   PropTypes.string.isRequired,
  hours:   PropTypes.objectOf(PropTypes.string).isRequired,
  socialLinks: PropTypes.arrayOf(
    PropTypes.shape({
      platform: PropTypes.string.isRequired,
      url:      PropTypes.string.isRequired,
      icon:     PropTypes.string.isRequired,
    })
  ).isRequired,
  legalText: PropTypes.string.isRequired,
}
