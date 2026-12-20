import Link from "next/link";
import styles from "./campaign.module.css";

const CASE_STUDY = "/projects/moncler-adidas";

export default function FashionFeature() {
  return (
    <div className={styles.feature}>
      <Link
        className={styles.portraitLink}
        href={CASE_STUDY}
        aria-label="Yellow puffer in profile against a mural. View the Moncler × adidas film and frame selects."
      >
        <span className={styles.portraitFrame}>
          <img
            src="/moncler-adidas/media/yellow.webp"
            alt="Yellow puffer in profile against a mural"
            width={720}
            height={1280}
            loading="lazy"
            decoding="async"
          />
        </span>
      </Link>
      <Link
        className={styles.portraitLink}
        href={CASE_STUDY}
        aria-label="Silver hood against orange. View the Moncler × adidas film and frame selects."
      >
        <span className={styles.portraitFrame}>
          <img
            src="/moncler-adidas/media/silver.webp"
            alt="Silver hood against orange"
            width={720}
            height={1280}
            loading="lazy"
            decoding="async"
          />
        </span>
      </Link>
      <article className={styles.featureCopy}>
        <p className={styles.label}>Modern Luxury &nbsp; / &nbsp; Social film</p>
        <h2 id="moncler-adidas" className={styles.featureTitle}>
          Moncler ×
          <br />
          adidas
        </h2>
        <p className={styles.copy}>
          A vertical film about the shape, color and movement of outerwear.
        </p>
        <p className={styles.credit}>
          <strong>Tarus D. Stills</strong> · Art Director
        </p>
        <Link className={styles.featureLink} href={CASE_STUDY}>
          View the film and frame selects ↗
        </Link>
      </article>
    </div>
  );
}
