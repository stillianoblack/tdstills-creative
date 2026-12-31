"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./heritage.module.css";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const FLAME_PATH =
  "M198.98,294.63c-2.58-5.64-7.83-7.48-12.91-5.35-2.58,1.14-4.66-.38-5.82-2.03-3.41-4.85-7.52-1.18-11.2-.59-3.4.55-7.54-1.69-9.92,3.44-7.77-2.73-14.62,1.35-17.68,8.62-6.71,2.73-10.26,9.43-7.82,16.43-4.8,3.08-3.24,7.3-2.48,11.27l-7.1,16.16-3.08,14.72c-9.65-.32-16.13,6.72-15.94,16.15.16,7.41,2.47,14.72,9.54,18.07,2.73,1.29,5.96.68,9.34,1.21-.16,8.69,3.39,15.12,7.06,22.51.79,3.71-3.15,8.33-5.58,11.45-8.42-5.6-1.83-15.26-17.36-28.75-10.49-9.11-11.62-21.86-21.16-20.07l-12.7-21.37c-2.49-4.18-3.95-8.66-4.32-13.65-1.02-13.73-4.11-26.57-8.64-39.43-6.65-18.87,27.93-22.68,28.05-28.33.03-1.12-1.15-2.56-2.53-3.1-8.2-3.21-14.29,4.28-17.85,2.03-1.08-.68-1.83-2.44-1.27-4.15l6.43-19.63c1.16-3.54,1.68-7.25.9-10.95-.46-2.18-2.42-3.35-4.19-3-4.53.9-1.63,11.61-8.12,24.81-.83,1.69-2.21,3.19-4.36,2.82-.79-13,.86-30.94-6.44-31.71s2.91,18.6-2.66,32.49l-9.98-22.74c-.9-2.05-3.11-3.75-4.9-2.87-1.91.94-2.52,3.42-1.61,5.6l7.58,18.13c.36.87-.05,2.61-.56,2.95-3.34,2.21-8.1-9.16-14.43-12.32-2.94.03-3.07,4.88-1.15,7.03l8.29,9.3c2.93,3.28,1.45,8.62,2.3,12.88,1.05,5.27,6.38,8.41,8.13,13.14,7.85,21.22-3.3,49.47,16.75,80l7.71,14.53c3.7,6.98-8.91,13.23.43,22.28,17.45,16.89,20.84,29.86,9.65,52.4-17.94-15.41-24.77-36.62-41.12-56.48-4.7-5.7-9.53-11.09-12.77-17.93-27.88-58.96-30.29-127.68-10.78-189.91,6.63-21.13,14.34-41.3,28.58-60.21,1.37,18.87,5.12,35.73,15.02,51.19,4.59,7.17,9.33,13.78,17.85,17.92,1.11-20.21,4.64-38.58,11.73-57.22C114.66,76.81,175.74,25.62,253.05,0c-13.85,42.62-2.85,83.77,15.62,123.06l17.22,37.05c14.63,31.49,27.65,69.41,24.32,104.55,14.53-25.71,33.55-48.83,63.93-53.45-3.36,8.31-7.97,16.02-8.87,25.14-2.06,20.76-.81,40.82,1.96,61.64,3.98,29.9,5.89,59.21,2.57,89.32-5.47,49.62-40.36,97.74-84.02,121.84-41.99,23.17-90.87,25.87-137.47,13.54-1.78-12.94-3.06-25.16-1.89-37.77.41-4.4,6.09-5.36,9.45-4.06l15.66,6.06c4.06-3.9,8.34-4.56,13.65-3.44l21.54,4.56c5.43,1.15,10.75-.69,15.88-2.06l33.71-9.03,13.71,1.25c4.98-1.69,9.12-3.02,14.03-.48,3.47,1.8,8.09,1.92,11.53-.26-3.62-6.06-9.28-6.17-15.57-8.85,8.47-1.87,21.08-.31,20.8-4.96-.06-.96-1.57-2.25-2.94-2.3l-17.72-.64c5.11-7.94,17.31-6.83,20.23-10.72.86-1.15.82-2.9,0-3.52-1.27-.96-3.57-1.76-5.3-1.13l-20.49,7.43c3.41-8.09,12.92-12.4,15.41-17.8.54-1.17-.16-4.02-1.94-3.94-10.62.48-14.62,14.08-24.03,20.61-2.06-7.3,7.12-16.15-2.97-18.61-5.04,7.72-5.42,17.66-5.74,26.51-.16,4.33-7.06,7.01-10.81,6.77-26.25-1.62-36.76,11.3-57.21-5.81-2.61-2.19-2.36-5.01-6.42-6.03-10.61-2.69-20.11-7.54-30.51-11.79-2.1-.86-6.7.6-8.06-2.6-.64-1.5,2.35-4.68,4.17-5.08,12.49,10.42,30.23,8.01,45.35,1.32,4.16-6.36,9.55-10.73,15.25-15.38,6.58-5.92,12.4-11.83,15.2-20.54,1.42-4.43-3.77-7.44-3.62-9.75.23-3.38,8.81-.7,12.63-8.23,10.97-1.57,21.07-8.94,22.32-20.94,4.58-7.32,2.75-15.99-3.7-21.91-.28-6.77-4.03-12.33-10.85-13.98l-7.38-13.57c-2.51-4.61-9.89-4.18-14.2-5.77-4.13-6.3-9.02-12.25-18.48-11.59Z";

function Icon({
  children,
  viewBox = "0 0 24 24",
}: {
  children: ReactNode;
  viewBox?: string;
}) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

function shuffle(length: number, avoidFirst?: number) {
  const order = Array.from({ length }, (_, index) => index);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (
    avoidFirst !== undefined &&
    order.length > 1 &&
    order[0] === avoidFirst
  ) {
    [order[0], order[1]] = [order[1], order[0]];
  }
  return order;
}

export function HeritageAcademyIcons() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const icons = Array.from(
      root.querySelectorAll<HTMLElement>(`.${styles.academyIcon}`),
    );
    if (icons.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let timer = 0;
    let sequence = shuffle(icons.length);
    let cursor = 0;
    const timeouts = new Set<number>();

    const clearPulse = (icon: HTMLElement) => {
      icon.classList.remove(styles.academyIconPulse);
    };

    const pulse = () => {
      if (!inView || reduced.matches) return;
      if (cursor >= sequence.length) {
        const last = sequence[sequence.length - 1];
        sequence = shuffle(icons.length, last);
        cursor = 0;
      }
      const icon = icons[sequence[cursor]];
      cursor += 1;
      icon.classList.remove(styles.academyIconPulse);
      void icon.offsetWidth;
      icon.classList.add(styles.academyIconPulse);
      const timeout = window.setTimeout(() => {
        clearPulse(icon);
        timeouts.delete(timeout);
      }, 560);
      timeouts.add(timeout);
    };

    const start = () => {
      window.clearInterval(timer);
      if (!inView || reduced.matches) return;
      pulse();
      timer = window.setInterval(pulse, 600);
    };

    const stop = () => {
      window.clearInterval(timer);
      timeouts.forEach((timeout) => window.clearTimeout(timeout));
      timeouts.clear();
      icons.forEach(clearPulse);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio > 0.2;
        if (inView) start();
        else stop();
      },
      { threshold: [0.2, 0.45] },
    );
    observer.observe(root);

    const onMotion = () => {
      if (reduced.matches) stop();
      else if (inView) start();
    };
    reduced.addEventListener("change", onMotion);

    return () => {
      stop();
      observer.disconnect();
      reduced.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className={styles.academyIcons}
      aria-label="Focus Flame Academy iconography"
    >
      <div className={styles.academyIconGrid}>
        <span className={`${styles.academyIcon} ${styles.academyIconBrand}`}>
          <svg viewBox="0 0 374.13 529.93" aria-hidden="true" focusable="false">
            <path fill="#F0CE6E" d={FLAME_PATH} />
          </svg>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 01-1.5 1.5H6.5A1.5 1.5 0 015 19v-8.5z" {...stroke} />
            <path d="M10 20.5V14h4v6.5" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <rect x="3" y="3" width="8" height="8" rx="2" {...stroke} />
            <rect x="13" y="3" width="8" height="8" rx="2" {...stroke} />
            <rect x="3" y="13" width="8" height="8" rx="2" {...stroke} />
            <rect x="13" y="13" width="8" height="8" rx="2" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path
              d="M12 2.5l2.2 4.5 5 .75-3.6 3.5.85 5L12 14.8 7.35 16.2l.85-5L4.8 7.75l5-.75L12 2.5z"
              {...stroke}
            />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <circle cx="12" cy="9" r="3.5" {...stroke} />
            <path d="M6 19c0-3.3 2.7-6 6-6s6 2.7 6 6" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M7 9h10l-1.1 11H8.1L7 9z" {...stroke} />
            <path d="M9 9V6.5a3 3 0 016 0V9" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <circle cx="12" cy="8" r="3.5" {...stroke} />
            <path d="M6 19c0-3.3 2.7-6 6-6s6 2.7 6 6" {...stroke} />
            <circle cx="17.5" cy="7.5" r="1.5" fill="currentColor" />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" {...stroke} />
            <path
              d="M19.4 13.1a7.5 7.5 0 000-2.2l2-1.6a.75.75 0 00.18-.96l-2-3.46a.75.75 0 00-.9-.33l-2.38.96a7.42 7.42 0 00-1.9-1.1l-.36-2.54A.75.75 0 0013.9 2h-4a.75.75 0 00-.74.63l-.36 2.54a7.42 7.42 0 00-1.9 1.1l-2.38-.96a.75.75 0 00-.9.33l-2 3.46a.75.75 0 00.18.96l2 1.6a7.5 7.5 0 000 2.2l-2 1.6a.75.75 0 00-.18.96l2 3.46a.75.75 0 00.9.33l2.38-.96c.59.45 1.22.8 1.9 1.1l.36 2.54a.75.75 0 00.74.63h4a.75.75 0 00.74-.63l.36-2.54c.68-.3 1.31-.65 1.9-1.1l2.38.96a.75.75 0 00.9-.33l2-3.46a.75.75 0 00-.18-.96l-2-1.6z"
              {...stroke}
            />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M12 3c1.5 2.5 4 4.2 4 7.5a4 4 0 11-8 0c0-3.3 2.5-5 4-7.5z" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <circle cx="12" cy="10" r="4.5" {...stroke} />
            <path d="M8.5 14L7 21l5-2.5L17 21l-1.5-7" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <rect x="4" y="10" width="16" height="10" rx="1.5" {...stroke} />
            <path d="M12 10V20M4 14h16" {...stroke} />
            <path d="M12 10c-2-2.5-4-3.5-4-5a2 2 0 114 0M12 10c2-2.5 4-3.5 4-5a2 2 0 10-4 0" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <rect x="6" y="10" width="12" height="10" rx="2" {...stroke} />
            <path d="M9 10V8a3 3 0 016 0v2" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <circle cx="12" cy="12" r="9" {...stroke} />
            <path d="M8 12.5l2.5 2.5L16 9.5" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M8 9.5v5l4.5 3V6.5L8 9.5z" fill="currentColor" />
            <path d="M15.5 8.5a4.5 4.5 0 010 7M17.8 6.2a7.5 7.5 0 010 11.6" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M5 19V5M12 19V9M19 19V13" {...stroke} />
            <path d="M4 5h16" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M12 4v10M8.5 10.5L12 14l3.5-3.5" {...stroke} />
            <path d="M5 18h14" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <rect x="4" y="5" width="16" height="14" rx="2" {...stroke} />
            <path d="M8 14l2.5-2.5L13 14l2-2 3 3" {...stroke} />
            <circle cx="9" cy="10" r="1.25" fill="currentColor" />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M7 5h10a2 2 0 012 2v12a1 1 0 01-1.4.9L12 18.2l-5.6 1.7A1 1 0 015 19V7a2 2 0 012-2z" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M8 11a3 3 0 100-6 3 3 0 000 6z" {...stroke} />
            <path d="M4 19c0-2.8 2.7-5 6-5s6 2.2 6 5" {...stroke} />
            <path d="M16 8h5M18.5 5.5v5" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M5 6h14M5 12h14M5 18h14" {...stroke} />
            <circle cx="8" cy="6" r="1.5" fill="currentColor" />
            <circle cx="8" cy="12" r="1.5" fill="currentColor" />
            <circle cx="8" cy="18" r="1.5" fill="currentColor" />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M9 5H7a2 2 0 00-2 2v12h14V7a2 2 0 00-2-2h-2" {...stroke} />
            <rect x="9" y="3" width="6" height="4" rx="1" {...stroke} />
            <path d="M9 12h6M9 16h4" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" {...stroke} />
            <path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon>
            <circle cx="12" cy="12" r="10" {...stroke} />
            <circle cx="12" cy="12" r="7" {...stroke} />
            <path d="M12 7.5v9M9.5 10h4a2 2 0 010 4h-3" {...stroke} />
          </Icon>
        </span>

        <span className={styles.academyIcon}>
          <Icon viewBox="0 0 48 48">
            <path d="M8 28 C14 22 20 22 24 28 C28 34 34 34 40 28 V36 H8 Z" fill="currentColor" />
            <path d="M8 20 C14 14 20 14 24 20 C28 26 34 26 40 20" fill="none" stroke="currentColor" strokeWidth="2.4" />
          </Icon>
        </span>
      </div>
    </section>
  );
}
