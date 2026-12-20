"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./campaign.module.css";

type CampaignStillProps = {
  src: string;
  alt: string;
  caption: string;
};

export function CampaignStill({ src, alt, caption }: CampaignStillProps) {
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

  return (
    <figure className={styles.figure}>
      <button
        type="button"
        className={styles.stillButton}
        aria-label={`View ${alt} at full size`}
        onClick={() => setOpen(true)}
      >
        <span className={styles.stillFrame}>
          <img src={src} alt={alt} width={720} height={1280} loading="lazy" decoding="async" />
        </span>
      </button>
      <figcaption className={styles.figcaption}>{caption}</figcaption>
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
