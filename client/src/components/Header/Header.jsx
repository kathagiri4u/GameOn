import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import { ICON_INSTAGRAM, ICON_FACEBOOK } from '../../config/assets'
import styles from './Header.module.css'

export default function Header({ logoSrc, navLinks }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>

        {/* Logo — left side */}
        <Link to="/" className={styles.brand} aria-label="Go to home page">
          <img
            src={logoSrc}
            alt="GameOn Bar & Grill"
            className={styles.logo}
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
        </Link>

        {/* Hamburger — mobile only */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
        >
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </button>

        {/* Nav — right side */}
        <nav
          id="main-nav"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
          aria-label="Main navigation"
        >
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                  }
                  onClick={closeMenu}
                  end={link.href === '/'}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Social icons + CTA */}
          <div className={styles.navActions}>
            <div className={styles.socialLinks}>
              <a
                href="https://www.instagram.com/gameonbaratx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GameOn on Instagram"
                className={styles.socialLink}
              >
                <img src={ICON_INSTAGRAM} alt="Instagram" className={styles.socialIcon} />
              </a>
              <a
                href="https://facebook.com/gameonaustintx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GameOn on Facebook"
                className={styles.socialLink}
              >
                <img src={ICON_FACEBOOK} alt="Facebook" className={styles.socialIcon} />
              </a>
            </div>
            <Link to="/contact" className={styles.cta} onClick={closeMenu}>
              Reserve a Table
            </Link>
          </div>
        </nav>

      </div>
    </header>
  )
}

Header.propTypes = {
  logoSrc:  PropTypes.string.isRequired,
  navLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href:  PropTypes.string.isRequired,
    })
  ).isRequired,
}
