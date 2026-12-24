"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./creative.module.css";
import { ResponsiveImg } from "./ResponsiveImg";

const GUIDES = [
  {
    src: "/images/caidens-courage/brand-system/logo_identity_3x.webp",
    alt: "Logo and identity guideline showing the Caiden's Courage monogram, clear space, and Heritage Navy and Courage Gold.",
    label: "Logo & Identity",
  },
  {
    src: "/images/caidens-courage/brand-system/emblem_development_3x.webp",
    alt: "Emblem development guideline, from the hand-drawn Courage monogram to the refined character signature.",
    label: "Emblem Development",
  },
  {
    src: "/images/caidens-courage/brand-system/typography_system_3x.webp",
    alt: "Typography system guideline for Canela Text and Comic Sans.",
    label: "Typography System",
  },
  {
    src: "/images/caidens-courage/brand-system/color_system_3x.webp",
    alt: "Color system guideline with the primary palette and the B-4 character colors.",
    label: "Color System",
  },
  {
    src: "/images/caidens-courage/brand-system/brand_expressions_3x.webp?v=3",
    alt: "Brand expressions on navy, showing the embroidered Courage emblem and Caiden with the signature.",
    label: "Brand Expressions",
  },
  {
    src: "/images/caidens-courage/brand-system/character_system_caiden_3x.webp",
    alt: "Character system for Caiden, with turnaround views and an emotional expression range.",
    label: "Character System: Caiden",
  },
] as const;

export function BrandGuidelines() {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);
  const touchStart = useRef<number | null>(null);
  const openedFrom = useRef<number | null>(null);

  const active = index === null ? null : GUIDES[index];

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
        setIndex((current) => (current === null ? current : (current + 1) % GUIDES.length));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((current) =>
          current === null ? current : (current - 1 + GUIDES.length) % GUIDES.length,
        );
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [index]);

  const step = (direction: -1 | 1) => {
    setIndex((current) => {
      if (current === null) return current;
      return (current + direction + GUIDES.length) % GUIDES.length;
    });
  };

  return (
    <>
      <ul className={styles.brandGuideGrid}>
        {GUIDES.map((guide, guideIndex) => (
          <li key={guide.src}>
            <button
              type="button"
              ref={(node) => {
                triggers.current[guideIndex] = node;
              }}
              aria-label={`View ${guide.label} at full resolution`}
              onClick={() => setIndex(guideIndex)}
            >
              <ResponsiveImg
                src={guide.src}
                alt={guide.alt}
                width={4061}
                height={2283}
                loading="lazy"
                decoding="async"
              />
            </button>
          </li>
        ))}
      </ul>
      <p className={styles.brandGuideCaption}>
        Caiden&apos;s Courage — Selected Brand Guidelines, 2026.
      </p>
      {active && index !== null
        ? createPortal(
        <div
          className={styles.guideLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${active.label}, image ${index + 1} of ${GUIDES.length}`}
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
          <button
            type="button"
            className={styles.guideStep}
            data-side="previous"
            aria-label="Previous guideline"
            onClick={() => step(-1)}
          >
            <span aria-hidden="true">←</span>
          </button>
          <figure
            className={styles.guideFrame}
            onTouchStart={(event) => {
              touchStart.current = event.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = touchStart.current;
              const end = event.changedTouches[0]?.clientX;
              touchStart.current = null;
              if (start === null || end === undefined) return;
              const delta = end - start;
              if (Math.abs(delta) < 48) return;
              step(delta < 0 ? 1 : -1);
            }}
          >
            <img
              key={active.src}
              src={active.src}
              alt={active.alt}
              width={4061}
              height={2283}
              decoding="async"
            />
            <figcaption className={styles.guideCounter}>
              {index + 1} / {GUIDES.length}
            </figcaption>
          </figure>
          <button
            type="button"
            className={styles.guideStep}
            data-side="next"
            aria-label="Next guideline"
            onClick={() => step(1)}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
