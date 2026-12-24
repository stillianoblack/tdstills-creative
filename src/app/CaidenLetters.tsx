"use client";

import { useEffect, useRef } from "react";
import styles from "./creative.module.css";
import { ResponsiveImg } from "./ResponsiveImg";

export function CaidenLetters() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const amber = section.querySelector<HTMLElement>("[data-letter='amber']");
    const ej = section.querySelector<HTMLElement>("[data-letter='ej']");
    if (!amber || !ej) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const place = () => {
      frame = 0;
      if (motion.matches) {
        amber.style.removeProperty("--letter-shift");
        ej.style.removeProperty("--letter-shift");
        return;
      }

      const rect = section.getBoundingClientRect();
      const span = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / span));
      const offset = progress - 0.5;
      amber.style.setProperty("--letter-shift", `${(offset * 28).toFixed(2)}px`);
      ej.style.setProperty("--letter-shift", `${(offset * 64).toFixed(2)}px`);
    };

    const requestPlace = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(place);
    };

    place();
    window.addEventListener("scroll", requestPlace, { passive: true });
    window.addEventListener("resize", requestPlace);
    motion.addEventListener("change", requestPlace);

    return () => {
      window.removeEventListener("scroll", requestPlace);
      window.removeEventListener("resize", requestPlace);
      motion.removeEventListener("change", requestPlace);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.letters} aria-label="Recommendations">
      <figure className={styles.letterAmber} data-letter="amber">
        <ResponsiveImg
          src="/images/caidens-courage/testimonials/Amber_rec.webp"
          alt="Amber's recommendation of Caiden's Courage as a classroom read-aloud."
          width={2067}
          height={3369}
          loading="lazy"
          decoding="async"
        />
      </figure>
      <figure className={styles.letterEj} data-letter="ej">
        <ResponsiveImg
          src="/images/caidens-courage/testimonials/ej_rec.webp"
          alt="EJ's recommendation of Caiden's Courage."
          width={2067}
          height={2688}
          loading="lazy"
          decoding="async"
        />
      </figure>
    </section>
  );
}
