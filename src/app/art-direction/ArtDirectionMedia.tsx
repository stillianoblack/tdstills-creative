"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import styles from "./art-direction.module.css";

type Fit = "cover" | "contain";
type Frame = "cinematic" | "gallery" | "fashion" | "board" | "square" | "fill";

type MediaImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet?: string;
  sizes?: string;
  fit?: Fit;
  position?: string;
  priority?: boolean;
  enlarge?: boolean;
};

type MediaFrameProps = MediaImageProps & {
  frame?: Frame;
  caption?: string;
};

const frameClass: Record<Frame, string> = {
  cinematic: styles.frameCinematic,
  gallery: styles.frameGallery,
  fashion: styles.frameFashion,
  board: styles.frameBoard,
  square: styles.frameSquare,
  fill: styles.frameFill,
};

export function ArtDirectionMedia({
  src,
  alt,
  width,
  height,
  srcSet,
  sizes,
  fit = "cover",
  position,
  priority = false,
  enlarge = false,
  frame = "gallery",
  caption,
}: MediaFrameProps) {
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
      className={fit === "contain" ? styles.fitContain : styles.fitCover}
      style={{ objectPosition: position ?? "center" }}
    />
  );

  return (
    <figure className={styles.figure}>
      <div className={`${styles.frame} ${frameClass[frame]}`}>
        {enlarge ? (
          <button
            type="button"
            className={styles.enlargeButton}
            aria-label={`View ${alt} at full size`}
            onClick={() => setOpen(true)}
          >
            {image}
          </button>
        ) : (
          image
        )}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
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

export function ArtDirectionMediaGrid({
  children,
  stacked = false,
}: {
  children: ReactNode;
  stacked?: boolean;
}) {
  return (
    <div className={stacked ? styles.mediaGridStack : styles.mediaGrid}>{children}</div>
  );
}
