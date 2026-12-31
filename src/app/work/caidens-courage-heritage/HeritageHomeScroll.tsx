"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./heritage.module.css";

const FULL_PAGE =
  "/images/projects/caidens-courage-heritage/digital/home-desktop-full.webp";
const POSTER =
  "/images/projects/caidens-courage-heritage/digital/home-desktop.webp";

const HOLD_TOP_MS = 2000;
const SCROLL_MS = 16500;
const HOLD_BOTTOM_MS = 2000;
const RESET_MS = 900;
const LOOP_MS = HOLD_TOP_MS + SCROLL_MS + HOLD_BOTTOM_MS + RESET_MS;

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

export function HeritageHomeScroll() {
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef(0);
  const startRef = useRef(0);
  const pausedAtRef = useRef(0);
  const elapsedRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [shift, setShift] = useState(0);
  const [fade, setFade] = useState(1);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio > 0.35),
      { threshold: [0.35, 0.6] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) {
      return;
    }

    const running = inView && !paused;
    if (!running) {
      if (startRef.current) {
        elapsedRef.current = pausedAtRef.current || elapsedRef.current;
      }
      return;
    }

    startRef.current = performance.now() - elapsedRef.current;

    const tick = (now: number) => {
      const elapsed = (now - startRef.current) % LOOP_MS;
      elapsedRef.current = elapsed;
      pausedAtRef.current = elapsed;

      const image = imageRef.current;
      const viewport = rootRef.current?.querySelector<HTMLElement>(
        "[data-home-viewport]",
      );
      const maxShift =
        image && viewport
          ? Math.max(0, image.offsetHeight - viewport.clientHeight)
          : 0;

      if (elapsed < HOLD_TOP_MS) {
        setShift(0);
        setFade(1);
      } else if (elapsed < HOLD_TOP_MS + SCROLL_MS) {
        const t = (elapsed - HOLD_TOP_MS) / SCROLL_MS;
        setShift(maxShift * easeInOut(t));
        setFade(1);
      } else if (elapsed < HOLD_TOP_MS + SCROLL_MS + HOLD_BOTTOM_MS) {
        setShift(maxShift);
        setFade(1);
      } else {
        const t = (elapsed - HOLD_TOP_MS - SCROLL_MS - HOLD_BOTTOM_MS) / RESET_MS;
        setShift(maxShift * (1 - easeInOut(t)));
        setFade(t < 0.5 ? 1 - t * 0.7 : 0.65 + (t - 0.5) * 0.7);
      }

      frameRef.current = window.requestAnimationFrame(tick);
    };

    frameRef.current = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameRef.current);
  }, [inView, paused, reduced]);

  return (
    <div className={styles.homeScroll} ref={rootRef}>
      <div className={styles.homeScrollStage}>
        <div className={styles.homeScrollViewport} data-home-viewport="">
          <img
            ref={imageRef}
            className={styles.homeScrollImage}
            src={reduced ? POSTER : FULL_PAGE}
            alt="Caiden's Courage homepage, captured from the current public website"
            width={2880}
            height={reduced ? 1800 : 14146}
            style={{
              transform: `translate3d(0, ${reduced ? 0 : -shift}px, 0)`,
              opacity: reduced ? 1 : fade,
            }}
          />
        </div>
        {reduced ? null : (
          <button
            type="button"
            className={styles.homeScrollPause}
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
          >
            {paused ? "Play homepage scroll" : "Pause homepage scroll"}
          </button>
        )}
      </div>
    </div>
  );
}
