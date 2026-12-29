"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./state-farm-brand.module.css";

export type StateFarmNavSlide = {
  id: string;
  label: string;
  src: string;
  srcSet: string;
  enlargeSrc: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export function StateFarmNavShowcase({ slides }: { slides: StateFarmNavSlide[] }) {
  const tablistId = useId();
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const enlargeRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const active = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) return;
    const trigger = enlargeRef.current;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      trigger?.focus();
    };
  }, [open]);

  function selectIndex(index: number) {
    const next = (index + slides.length) % slides.length;
    setActiveIndex(next);
    buttonRefs.current[next]?.focus();
  }

  if (!active) return null;

  return (
    <div className={styles.navShowcase}>
      <p className={styles.demoLabel}>Enterprise navigation demonstration</p>
      <div
        className={styles.navTabs}
        role="tablist"
        aria-label="Insurance, Banking, and Investments navigation"
        id={tablistId}
      >
        {slides.map((slide, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={slide.id}
              ref={(node) => {
                buttonRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${tablistId}-${slide.id}-tab`}
              aria-selected={selected}
              aria-controls={`${tablistId}-panel`}
              tabIndex={selected ? 0 : -1}
              className={selected ? styles.navTabActive : styles.navTab}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                  event.preventDefault();
                  selectIndex(index + 1);
                } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                  event.preventDefault();
                  selectIndex(index - 1);
                } else if (event.key === "Home") {
                  event.preventDefault();
                  selectIndex(0);
                } else if (event.key === "End") {
                  event.preventDefault();
                  selectIndex(slides.length - 1);
                }
              }}
            >
              {slide.label}
            </button>
          );
        })}
      </div>

      <figure
        className={styles.navStage}
        role="tabpanel"
        id={`${tablistId}-panel`}
        aria-labelledby={`${tablistId}-${active.id}-tab`}
      >
        <button
          ref={enlargeRef}
          type="button"
          className={styles.navEnlarge}
          aria-label={`View ${active.alt} at full size`}
          onClick={() => setOpen(true)}
        >
          <span
            className={`${styles.navFrames}${reduceMotion ? ` ${styles.navFramesInstant}` : ""}`}
            style={{ aspectRatio: `${active.width} / ${active.height}` }}
          >
            {slides.map((slide, index) => (
              <img
                key={slide.id}
                src={slide.src}
                srcSet={slide.srcSet}
                sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
                alt={index === activeIndex ? slide.alt : ""}
                width={slide.width}
                height={slide.height}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className={
                  index === activeIndex ? styles.navFrameActive : styles.navFrame
                }
              />
            ))}
          </span>
        </button>
        <figcaption className={styles.caption}>{active.caption}</figcaption>
      </figure>

      {open ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <button
            ref={closeRef}
            type="button"
            className={styles.lightboxClose}
            onClick={() => setOpen(false)}
          >
            Close
          </button>
          <img src={active.enlargeSrc} alt={active.alt} />
        </div>
      ) : null}
    </div>
  );
}
