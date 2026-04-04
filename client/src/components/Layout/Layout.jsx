import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import navData from '../../data/nav.json'
import { LOGO } from '../../config/assets'
import { CONTACT, HOURS, HOURS_SUMMARY } from '../../data/site/siteContent'
import styles from './Layout.module.css'

export default function Layout({ children }) {
  return (
    <div className={styles.wrapper}>
      <Header
        logoSrc={LOGO}
        navLinks={navData}
      />
      <main className={styles.main}>
        {children}
      </main>
      {/* Sticky bottom bar — mobile only */}
      <div className={styles.bottomBar} role="navigation" aria-label="Quick actions">
        <Link to="/menu/food" className={styles.bottomBarBtn}>Food Menu</Link>
        <Link to="/events"    className={styles.bottomBarBtn}>Events</Link>
        <Link to="/contact"   className={`${styles.bottomBarBtn} ${styles.bottomBarBtnPrimary}`}>Reserve</Link>
      </div>

      <Footer
        address={CONTACT.address.full}
        googleMapsUrl={CONTACT.address.googleMapsUrl}
        phone={CONTACT.phone}
        email={CONTACT.email}
        hours={HOURS}
        hoursSummary={HOURS_SUMMARY}
        socialLinks={[
          { platform: 'Instagram', url: CONTACT.social.instagram, icon: 'ICON_INSTAGRAM' },
          { platform: 'Facebook',  url: CONTACT.social.facebook,  icon: 'ICON_FACEBOOK'  },
        ]}
        legalText="© 2026 GameOn Bar & Grill · Leander, TX"
      />
    </div>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}
