import { useState, useEffect, useRef } from 'react'
import menuData from '../../data/menu/food.json'
import styles from './Food.module.css'

function MenuItemCard({ item }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        {item.image
          ? <img src={`${import.meta.env.BASE_URL.replace(/\/$/, '')}${item.image}`} alt={item.name} className={styles.image} />
          : <div className={styles.imagePlaceholder} aria-hidden="true" />
        }
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardHeader}>
          <h3 className={styles.itemName}>{item.name}</h3>
          <span className={styles.itemPrice}>{item.price}</span>
        </div>
        {item.description && (
          <p className={styles.itemDescription}>{item.description}</p>
        )}
        {item.addOns && item.addOns.length > 0 && (
          <ul className={styles.addOns}>
            {item.addOns.map((addon) => (
              <li key={addon.name} className={styles.addOn}>
                <span className={styles.addOnLabel}>+ {addon.name}</span>
                <span className={styles.addOnPrice}>{addon.price}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default function Food() {
  const [activeSection, setActiveSection] = useState(menuData[0].id)
  const sectionRefs = useRef({})

  // Highlight the nav item matching the section currently in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const offset = 72 + 56 // nav height + sticky section nav height
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div className={styles.page}>

      {/* ── Page heading ── */}
      <div className={styles.pageHeader}>
        <h1 className={styles.pageHeading}>Food Menu</h1>
      </div>

      {/* ── Sticky section nav ── */}
      <nav className={styles.sectionNav} aria-label="Menu sections">
        <ul className={styles.sectionNavList}>
          {menuData.map((section) => (
            <li key={section.id}>
              <button
                className={`${styles.sectionNavBtn} ${activeSection === section.id ? styles.sectionNavBtnActive : ''}`}
                onClick={() => scrollToSection(section.id)}
              >
                {section.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── Menu sections ── */}
      <div className={styles.sections}>
        {menuData.map((section) => (
          <section
            key={section.id}
            id={section.id}
            ref={(el) => { sectionRefs.current[section.id] = el }}
            className={styles.section}
            aria-labelledby={`heading-${section.id}`}
          >
            <h2 id={`heading-${section.id}`} className={styles.sectionHeading}>
              {section.title}
            </h2>
            <div className={styles.grid}>
              {section.items.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* ── Disclaimer ── */}
      <p className={styles.disclaimer}>
        Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase
        your risk of foodborne illness, especially if you have certain medical conditions.
      </p>

    </div>
  )
}
