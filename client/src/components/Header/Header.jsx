import { useState, useRef } from 'react'
import { NavLink, Link } from 'react-router-dom'
import PropTypes from 'prop-types'
import styles from './Header.module.css'

const MENU_ITEMS = [
  { label: 'Food',   href: '/menu/food'   },
  { label: 'Brunch', href: '/menu/brunch' },
  { label: 'Drinks', href: '/menu/drinks' },
]

function MenuDropdown({ onClose }) {
  return (
    <ul className={styles.dropdown}>
      {MENU_ITEMS.map((item) => (
        <li key={item.href}>
          <NavLink
            to={item.href}
            className={({ isActive }) =>
              `${styles.dropdownLink} ${isActive ? styles.dropdownLinkActive : ''}`
            }
            onClick={onClose}
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export default function Header({ siteName, logoSrc, navLinks }) {
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const closeTimer = useRef(null)

  const closeAll = () => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }

  // Delay closing so mouse can travel from trigger into dropdown
  const handleMouseEnter = () => {
    clearTimeout(closeTimer.current)
    setDropdownOpen(true)
  }

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 150)
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand} aria-label="Go to home page">
          <img
            src={logoSrc}
            alt="GameOn Bar & Grill logo"
            className={styles.logo}
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
          <span className={styles.siteName}>{siteName}</span>
        </Link>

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

        <nav
          id="main-nav"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
          aria-label="Main navigation"
        >
          <ul className={styles.navList}>
            {navLinks.map((link) => {
              if (link.href === '/menu') {
                return (
                  <li
                    key={link.href}
                    className={styles.navItemDropdown}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      className={`${styles.navLink} ${styles.navLinkDropdownTrigger}`}
                      aria-haspopup="true"
                      aria-expanded={dropdownOpen}
                      onClick={() => setDropdownOpen((prev) => !prev)}
                    >
                      {link.label}
                      <span className={styles.chevron} aria-hidden="true">▾</span>
                    </button>
                    {dropdownOpen && <MenuDropdown onClose={closeAll} />}
                  </li>
                )
              }

              return (
                <li key={link.href}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                    }
                    aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                    onClick={closeAll}
                    end={link.href === '/'}
                  >
                    {link.label}
                  </NavLink>
                </li>
              )
            })}
          </ul>
          <Link to="/contact" className={styles.cta} onClick={closeAll}>
            Reserve a Table
          </Link>
        </nav>
      </div>
    </header>
  )
}

Header.propTypes = {
  siteName: PropTypes.string.isRequired,
  logoSrc:  PropTypes.string.isRequired,
  navLinks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href:  PropTypes.string.isRequired,
    })
  ).isRequired,
}

MenuDropdown.propTypes = {
  onClose: PropTypes.func.isRequired,
}
