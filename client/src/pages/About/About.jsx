import styles from './About.module.css'

export default function About() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>

        <h1 className={styles.title}>Our Story</h1>

        <p className={styles.lead}>
          Game&apos;s always on — and so is the flavor. GameOn Bar &amp; Grill brings sports, friends,
          and flavor under one roof. Our menu is built for every play: wings that kick, burgers that
          stack, and tacos that win the crowd. Grab a beer, settle in, and make this your spot —
          win, lose, or overtime.
        </p>

        <div className={styles.divider} />

        <p className={styles.body}>
          GameOn Bar &amp; Grill is more than just a sports bar — it&apos;s Leander&apos;s new local
          hangout. We built it around one simple idea: bring people together over great food, good
          energy, and Texas pride.
        </p>

        <p className={styles.body}>
          Everything about GameOn reflects our community — bold, friendly, and honest. The menu
          focuses on favorites people crave again and again: smash burgers, wings, brisket melts,
          tacos, and sharables made for watching the game or catching up with friends.
        </p>

        <p className={styles.body}>
          We designed the space in black and red to capture game-day excitement — big screens, great
          playlists, and an atmosphere where everyone feels like a regular.
        </p>

        <p className={styles.body}>
          GameOn is about connection — neighbors, families, and fans all coming together in one place
          that feels like home. We&apos;re proud to call Leander home — and our goal is simple: to make
          GameOn the go-to spot for food, friends, and local flavor.
        </p>

      </div>
    </main>
  )
}
