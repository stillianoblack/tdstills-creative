"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./creative.module.css";
import { ResponsiveImg } from "./ResponsiveImg";

export type StudyStill = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

export function StudyLightbox({
  items,
  className,
  sizes,
  captions = true,
}: {
  items: readonly StudyStill[];
  className?: string;
  sizes?: string;
  captions?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);
  const openedFrom = useRef<number | null>(null);
  const active = index === null ? null : items[index];

  useEffect(() => {
    if (index === null) {
      if (openedFrom.current !== null) {
        triggers.current[openedFrom.current]?.focus();
        openedFrom.current = null;
      }
      return;
    }

    if (openedFrom.current === null) {
      openedFrom.current = index;
      closeRef.current?.focus();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIndex(null);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setIndex((current) => (current === null ? current : (current + 1) % items.length));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((current) =>
          current === null ? current : (current - 1 + items.length) % items.length,
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, items.length]);

  const step = (direction: -1 | 1) => {
    setIndex((current) => {
      if (current === null) return current;
      return (current + direction + items.length) % items.length;
    });
  };

  return (
    <>
      <ul className={className ?? styles.studyGallery}>
        {items.map((item, itemIndex) => (
          <li key={item.src}>
            <button
              type="button"
              ref={(node) => {
                triggers.current[itemIndex] = node;
              }}
              aria-label={`View ${item.label} at full resolution`}
              onClick={() => setIndex(itemIndex)}
            >
              <ResponsiveImg
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes={sizes}
                loading="lazy"
                decoding="async"
              />
            </button>
            {captions ? <p className={styles.studyCaption}>{item.label}</p> : null}
          </li>
        ))}
      </ul>
      {active && index !== null
        ? createPortal(
            <div
              className={styles.guideLightbox}
              role="dialog"
              aria-modal="true"
              aria-label={`${active.label}, image ${index + 1} of ${items.length}`}
              onClick={(event) => {
                if (event.target === event.currentTarget) setIndex(null);
              }}
            >
              <button
                ref={closeRef}
                type="button"
                className={styles.guideClose}
                onClick={() => setIndex(null)}
              >
                Close
              </button>
              {items.length > 1 ? (
                <button
                  type="button"
                  className={styles.guideStep}
                  data-side="previous"
                  aria-label="Previous image"
                  onClick={() => step(-1)}
                >
                  <span aria-hidden="true">←</span>
                </button>
              ) : null}
              <figure className={styles.guideFrame}>
                <img
                  key={active.src}
                  src={active.src}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  decoding="async"
                />
                <figcaption className={styles.guideCounter}>
                  {index + 1} / {items.length}
                </figcaption>
              </figure>
              {items.length > 1 ? (
                <button
                  type="button"
                  className={styles.guideStep}
                  data-side="next"
                  aria-label="Next image"
                  onClick={() => step(1)}
                >
                  <span aria-hidden="true">→</span>
                </button>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
