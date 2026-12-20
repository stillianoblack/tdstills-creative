"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./fashion.module.css";

type FashionMediaProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet?: string;
  sizes?: string;
  fit?: "cover" | "contain";
  position?: string;
  priority?: boolean;
  enlarge?: boolean;
  caption?: string;
  captionDetail?: string;
};

export function FashionMedia({
  src,
  alt,
  width,
  height,
  srcSet,
  sizes,
  fit = "cover",
  position = "center",
  priority = false,
  enlarge = false,
  caption,
  captionDetail,
}: FashionMediaProps) {
  const [open, setOpen] = useState(false);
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
    };
  }, [open]);

  const image = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      className={fit === "contain" ? styles.contain : styles.cover}
      style={{ objectPosition: position }}
    />
  );

  return (
    <figure className={styles.figure}>
      <div className={fit === "contain" ? styles.boardFrame : styles.photoFrame}>
        {enlarge ? (
          <button
            type="button"
            className={styles.enlarge}
            aria-label={`View ${alt} at full size`}
            onClick={() => setOpen(true)}
          >
            {image}
          </button>
        ) : (
          image
        )}
      </div>
      {caption ? (
        <figcaption>
          <span>{caption}</span>
          {captionDetail ? <span>{captionDetail}</span> : null}
        </figcaption>
      ) : null}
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
          <img id={titleId} src={src} alt={alt} />
        </div>
      ) : null}
    </figure>
  );
}
