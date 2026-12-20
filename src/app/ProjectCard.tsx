"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import styles from "./creative.module.css";
import { lockAutoplay, playMuted, stopPreview, unlockAutoplay, useHoverPlayback } from "./playback";

type ProjectCardProps = {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  label: string;
  /** Short muted loop. Played on hover when no separate preview exists. */
  loopSrc?: string;
  /** Existing hover preview. Loaded only while the pointer is over the image. */
  hoverSrc?: string;
  objectPosition?: string;
  full?: boolean;
  /** Fit the whole preview inside the card. Used for Montage. */
  contain?: boolean;
  /** Keep a 16:9 logo film uncropped. */
  film?: boolean;
  /** Restricted case study. Shows a lock and does not open a password prompt. */
  restricted?: boolean;
};

export function ProjectCard({
  href,
  image,
  imageAlt,
  title,
  label,
  loopSrc,
  hoverSrc,
  objectPosition,
  full = false,
  contain = false,
  film = false,
  restricted = false,
}: ProjectCardProps) {
  const lockId = useId();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hovering = useRef(false);
  const allowHover = useHoverPlayback();
  const [motionOn, setMotionOn] = useState(false);
  const preview = hoverSrc || loopSrc;

  const start = () => {
    const video = videoRef.current;
    if (!video || !preview || !hovering.current || !allowHover) return;
    lockAutoplay(lockId);
    playMuted(video, preview);
  };

  const stop = () => {
    hovering.current = false;
    unlockAutoplay(lockId);
    const video = videoRef.current;
    if (video) stopPreview(video);
    setMotionOn(false);
  };

  useEffect(() => {
    return () => {
      unlockAutoplay(lockId);
      const video = videoRef.current;
      if (video) stopPreview(video);
    };
  }, [lockId]);

  useEffect(() => {
    if (!allowHover || !preview) return;
    const video = videoRef.current;
    const link = video?.closest("a");
    if (hovering.current || link?.matches(":focus-visible") || link?.matches(":hover")) {
      hovering.current = true;
      if (!video) return;
      lockAutoplay(lockId);
      playMuted(video, preview);
    }
  }, [allowHover, lockId, preview]);

  return (
    <Link
      href={href}
      className={`${styles.card} ${preview ? styles.cardMotion : ""}`}
      onFocus={() => {
        if (!allowHover || !preview) return;
        hovering.current = true;
        start();
      }}
      onBlur={stop}
    >
      <div
        className={[
          styles.cardMedia,
          full ? styles.cardMediaFull : "",
          contain ? styles.cardMediaContain : "",
          film ? styles.cardMediaFilm : "",
        ]
          .filter(Boolean)
          .join(" ")}
        onMouseOver={(event) => {
          if (!allowHover) return;
          const from = event.relatedTarget;
          if (from instanceof Node && event.currentTarget.contains(from)) return;
          hovering.current = true;
          start();
        }}
        onMouseOut={(event) => {
          const next = event.relatedTarget;
          if (next instanceof Node && event.currentTarget.contains(next)) return;
          stop();
        }}
      >
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          style={objectPosition ? { objectPosition } : undefined}
        />
        {preview ? (
          <video
            ref={videoRef}
            className={motionOn ? styles.motionOn : undefined}
            muted
            playsInline
            loop
            preload="none"
            aria-hidden
            style={objectPosition ? { objectPosition } : undefined}
            onPlay={(event) => {
              if (!hovering.current) {
                event.currentTarget.pause();
                return;
              }
              setMotionOn(true);
            }}
            onPause={() => setMotionOn(false)}
            onEmptied={() => setMotionOn(false)}
          />
        ) : null}
      </div>
      <h3 className={styles.cardTitle}>
        {restricted ? <span className={styles.srOnly}>Restricted. </span> : null}
        {title}
      </h3>
      <p className={styles.cardLabel}>
        {restricted ? (
          <svg className={styles.cardLock} viewBox="0 0 16 16" aria-hidden="true">
            <rect x="3.25" y="7" width="9.5" height="7" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.25" />
            <path d="M5.25 7V5.1a2.75 2.75 0 0 1 5.5 0V7" fill="none" stroke="currentColor" strokeWidth="1.25" />
          </svg>
        ) : null}
        {label}
      </p>
    </Link>
  );
}
