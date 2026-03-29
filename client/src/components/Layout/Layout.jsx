import PropTypes from 'prop-types'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
import navData from '../../data/nav.json'
import footerData from '../../data/footer.json'
import { LOGO } from '../../config/assets'
import styles from './Layout.module.css'

export default function Layout({ children }) {
  return (
    <div className={styles.wrapper}>
      <Header
        siteName="GameOn Bar & Grill"
        logoSrc={LOGO}
        navLinks={navData}
      />
      <main className={styles.main}>
        {children}
      </main>
      <Footer
        address={footerData.address}
        phone={footerData.phone}
        hours={footerData.hours}
        socialLinks={footerData.socialLinks}
        legalText={footerData.legalText}
      />
    </div>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}
