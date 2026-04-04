import { useState } from 'react'
import Lightbox from '../../components/Lightbox/Lightbox'
import styles from './Gallery.module.css'

const imageModules = import.meta.glob(
  '../../assets/images/gallery/*.{jpg,jpeg,png,webp}',
  { eager: true }
)

const images = Object.entries(imageModules).map(([path, mod]) => {
  const filename = path.split('/').pop().replace(/\.[^.]+$/, '')
  const alt = filename.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return { src: mod.default, alt }
})

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null)

  return (
    <main className={styles.page}>
      <h1 className={styles.pageHeading}>Gallery</h1>

      {images.length > 0 ? (
        <div className={styles.grid}>
          {images.map((img, i) => (
            <button
              key={img.src}
              className={styles.thumb}
              onClick={() => setLightboxIndex(i)}
              aria-label={`View photo: ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className={styles.grid}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={styles.placeholder} aria-hidden="true" />
            ))}
          </div>
          <p className={styles.emptyMessage}>Photos coming soon — check back!</p>
        </>
      )}

      {lightboxIndex !== null && images.length > 0 && (
        <Lightbox
          images={images}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </main>
  )
}
