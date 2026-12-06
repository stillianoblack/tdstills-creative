import { FoxOneAccess } from "./FoxOneAccess";
import styles from "./creative.module.css";

/**
 * Proposed sections for a later protected case study. They stay unpublished
 * until the consulting scope and approved content are supplied:
 * Project Overview, My Role & Contributions, Streaming Experience Design,
 * Interaction Design, Sports Experience, Cross-Platform Design.
 */

export function FoxOneStudy() {
  return (
    <>
      <header className={styles.brandOpening}>
        <p className={styles.kicker}>Creative Technology · Interactive Experiences</p>
        <h1 className={styles.foxTitle}>FOX One / FOX Sports</h1>
        <p className={styles.foxRole}>Principal Product Designer — Consultant</p>
        <img
          className={styles.foxHero}
          src="/images/fox-one/foxone_sports.webp"
          alt="FOX One on television, phone, and laptop, including sports and entertainment browsing."
          width={1728}
          height={1117}
        />
      </header>
      <FoxOneAccess />
    </>
  );
}
