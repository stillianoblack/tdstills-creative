import { HeritageCourageFlame } from "./HeritageCourageFlame";
import styles from "./heritage.module.css";

const PHOTO =
  "/images/projects/caidens-courage-heritage/editorial/holding_b_4_1.webp";

export function HeritageMotionSpread() {
  return (
    <div className={styles.motionSpread}>
      <figure className={`${styles.motionPanel} ${styles.motionIdentity}`}>
        <HeritageCourageFlame />
      </figure>
      <figure className={`${styles.motionPanel} ${styles.motionPhoto}`}>
        <img
          src={PHOTO}
          alt="A boy in a cream cable knit holding Caiden Vale and the Focus Flame"
          width={1167}
          height={1366}
          decoding="async"
        />
      </figure>
    </div>
  );
}
