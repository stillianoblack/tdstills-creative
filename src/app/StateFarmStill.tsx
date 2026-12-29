"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./state-farm-brand.module.css";

type StateFarmStillProps = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  enlargeSrc?: string;
};

export function StateFarmStill({
  src,
  srcSet,
  sizes,
  alt,
  caption,
  width,
  height,
  enlargeSrc,
}: StateFarmStillProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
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
      triggerRef.current?.focus();
    };
  }, [open]);

  return (
    <figure className={styles.figure}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.stillButton}
        aria-label={`View ${alt} at full size`}
        onClick={() => setOpen(true)}
      >
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
      </button>
      <figcaption className={styles.caption}>{caption}</figcaption>
      {open ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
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
          <img id={titleId} src={enlargeSrc ?? src} alt={alt} />
        </div>
      ) : null}
    </figure>
  );
}
