import { FashionMedia } from "./FashionMedia";
import styles from "./fashion.module.css";

const LOOKBOOK_BASE = "/fashion/lookbook";

export function Lookbook() {
  return (
    <section
      className={`${styles.wrap} ${styles.campaign} ${styles.campaignFollow}`}
      aria-labelledby="lookbook-title"
    >
      <p className={styles.index}>04 / 05</p>
      <p className={styles.eyebrow}>Fashion Film / Collection Lookbook</p>
      <h2 id="lookbook-title" className={styles.campaignTitle}>
        Eveningwear in Motion.
      </h2>
      <p className={styles.category}>
        Creative Direction · Fashion Editorial · Visual Storytelling
      </p>
      <p className={styles.credit}>
        Tarus D. Stills — Creative Director &amp; Consultant
      </p>
      <p className={styles.copy}>
        I helped shape the creative direction of a fashion film exploring the
        relationship between architectural grandeur, sculptural silhouettes and
        movement. Through considered framing, dramatic lighting and a carefully
        controlled color palette, the visual direction emphasizes the
        craftsmanship, texture and individuality of each look.
      </p>
      <div className={styles.mediaBlock}>
        <figure className={styles.filmFigure}>
          <div className={styles.lookbookFilm}>
            <video
              aria-label="Eveningwear in Motion — collection lookbook"
              controls
              playsInline
              preload="metadata"
              poster={`${LOOKBOOK_BASE}/stairs.webp`}
              width={1920}
              height={1080}
            >
              <source src={`${LOOKBOOK_BASE}/lookbook.mp4`} type="video/mp4" />
              <a href={`${LOOKBOOK_BASE}/lookbook.mp4`}>Open the lookbook film</a>
            </video>
          </div>
        </figure>
        <div className={styles.pair}>
          <FashionMedia
            src={`${LOOKBOOK_BASE}/beading.webp`}
            alt="Crystal embellishment detail on pink fabric."
            width={1920}
            height={1080}
          />
          <FashionMedia
            src={`${LOOKBOOK_BASE}/portrait.webp`}
            alt="A model wearing a black evening gown beside an architectural column."
            width={1920}
            height={1080}
          />
        </div>
      </div>
    </section>
  );
}
