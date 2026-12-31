import styles from "./heritage.module.css";

const FLAME_LOOP =
  "/images/projects/caidens-courage-heritage/brand/courage-flame_loop.svg";

export function HeritageCourageFlame() {
  return (
    <img
      className={styles.motionMark}
      src={FLAME_LOOP}
      alt=""
      width={500}
      height={500}
      decoding="async"
    />
  );
}
