import styles from "./creative.module.css";

const SCREENS = [
  {
    src: "/images/Selected%20Works/Amira/Gameplayatmosphere.webp",
    alt: "Amira interactive world map and gameplay environment",
    width: 2048,
    height: 1536,
  },
  {
    src: "/images/Selected%20Works/Amira/Progressiontension.webp",
    alt: "Sam and Gram character-driven reading interface",
    width: 2048,
    height: 1536,
  },
  {
    src: "/images/Selected%20Works/Amira/Engagementobservation.webp",
    alt: "Head 2 Head comprehension challenge",
    width: 2048,
    height: 1536,
  },
] as const;

export function AmiraPlay() {
  return (
    <section className={styles.hbcuSection} aria-labelledby="amira-play">
      <p className={styles.kicker}>UI Design · Game Design · Educational Technology</p>
      <h2 id="amira-play" className={styles.chapterTitle}>
        Designing Playful Learning Experiences.
      </h2>
      <div className={styles.eraCopy}>
        <p>
          Through character-driven interfaces, interactive storytelling, and game
          mechanics, the experience brings reading practice into an engaging digital
          world designed for young learners.
        </p>
      </div>
      <div className={styles.hbcuStack}>
        {SCREENS.map((screen) => (
          <img
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
    </section>
  );
}
