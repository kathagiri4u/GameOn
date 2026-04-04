import { useRef, useState, useEffect } from 'react'

/**
 * useReveal — triggers a CSS reveal animation when an element scrolls into view.
 *
 * Usage:
 *   const { ref, revealed } = useReveal()
 *   <section ref={ref} className={`${styles.reveal} ${revealed ? styles.revealed : ''}`}>
 */
export default function useReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, revealed }
}
