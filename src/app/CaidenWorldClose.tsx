import { CaidenRelated } from "./CaidenRelated";
import styles from "./creative.module.css";

export function CaidenWorldClose() {
  return (
    <>
      <figure className={styles.merchTransition}>
        <img
          src="/images/caidens-courage/b4/B_4_plushies_transitions%20copy.webp"
          alt="B-4 merchandise studies: collectible figures, apparel, accessories, and plush characters."
          width={1728}
          height={1117}
          loading="lazy"
          decoding="async"
        />
        <figcaption>Merchandise design concepts</figcaption>
      </figure>
      <section className={styles.packSection} aria-labelledby="packaging-heading">
        <p className={styles.b4Kicker}>Publishing &amp; Packaging</p>
        <h2 id="packaging-heading" className={styles.chapterTitle}>
          Courage, Delivered.
        </h2>
        <div className={styles.b4Copy}>
          <p>The adventure begins before the box is even opened.</p>
          <p className={styles.b4Note}>
            Design visualizations of the packaging, not manufactured products.
          </p>
        </div>
        <img
          className={styles.packHero}
          src="/images/caidens-courage/b4/packaging/packaging_hero.webp"
          alt="Caiden's Courage packaging with boxes, tape, and a mailer"
          width={3174}
          height={1932}
        />
        <img
          className={styles.packBoxes}
          src="/images/caidens-courage/b4/packaging/courageboxes.webp"
          alt="Caiden's Courage boxes packed, delivered, and opened."
          width={1728}
          height={555}
          loading="lazy"
          decoding="async"
        />
        <div className={styles.hbcuStack}>
          <img
            src="/images/Portfolio%20Cards/Caidenscourage/CaidenBook.webp"
            alt="Caiden's Courage graphic novel."
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/Portfolio%20Cards/Caidenscourage/CaidensCourage_ColoringBook_work%201%20copy.webp"
            alt="Caiden's Courage companion workbook."
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className={styles.conSection} aria-labelledby="comiccon-heading">
        <p className={styles.b4Kicker}>Caiden&apos;s Courage — Brand Activation</p>
        <h2 id="comiccon-heading" className={styles.chapterTitle}>
          Beyond the Pages.
        </h2>
        <p className={styles.conSubtitle}>Caiden&apos;s Courage at LA Comic Con</p>
        <div className={styles.b4Copy}>
          <p>
            From my sketchbook to their hands. Meeting readers, connecting with
            families, and bringing the world of Caiden&apos;s Courage to life at LA
            Comic Con.
          </p>
        </div>
        <img
          className={styles.conImage}
          src="/images/caidens-courage/b4/realworld/ComicCon_grid.webp"
          alt="Readers and families holding Caiden's Courage graphic novels and workbooks at Los Angeles Comic Con."
          width={1728}
          height={1117}
          loading="lazy"
          decoding="async"
        />
        <p className={styles.conMeta}>
          <span>Los Angeles Comic Con</span>
          <span>2026</span>
        </p>
      </section>
      <CaidenRelated current="/projects/caidens-courage" />
    </>
  );
}
