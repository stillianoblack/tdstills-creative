"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import styles from "./creative.module.css";

type ProjectCardProps = {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  label: string;
  /** Short muted loop. Only the most visible card plays. */
  loopSrc?: string;
  /** Existing hover preview. Loaded only while the pointer is over the card. */
  hoverSrc?: string;
  full?: boolean;
  /** Fit the whole preview inside the card. Used for Montage. */
  contain?: boolean;
};

type Entry = { ratio: number; top: number };

const entries = new Map<string, Entry>();
const hoverOwners = new Set<string>();
const subscribers = new Set<() => void>();
const playing = new Set<string>();

function publish() {
  const ranked = [...entries.entries()]
    .filter(([, entry]) => entry.ratio >= 0.45)
    .sort((a, b) => a[1].top - b[1].top)
    .slice(0, 2)
    .map(([id]) => id);
  playing.clear();
  for (const id of ranked) playing.add(id);
  subscribers.forEach((notify) => notify());
}

export function ProjectCard({
  href,
  image,
  imageAlt,
  title,
  label,
  loopSrc,
  hoverSrc,
  full = false,
  contain = false,
}: ProjectCardProps) {
  const id = useId();
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduce, setReduce] = useState(true);
  const [allowHover, setAllowHover] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [motionOn, setMotionOn] = useState(false);
  const [hoverBlocked, setHoverBlocked] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      setReduce(motion.matches);
      setAllowHover(!motion.matches && fine.matches);
    };
    update();
    motion.addEventListener("change", update);
    fine.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      fine.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const sync = () => {
      setInView(playing.has(id));
      setHoverBlocked(hoverOwners.size > 0);
    };
    subscribers.add(sync);
    sync();
    return () => {
      subscribers.delete(sync);
      entries.delete(id);
      hoverOwners.delete(id);
      publish();
    };
  }, [id]);

  useEffect(() => {
    if (reduce || !loopSrc) return;
    const node = mediaRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        entries.set(id, {
          ratio: entry.intersectionRatio,
          top: entry.boundingClientRect.top,
        });
        publish();
      },
      { threshold: [0, 0.25, 0.6, 0.9] },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      entries.delete(id);
      publish();
    };
  }, [id, loopSrc, reduce]);

  const hoverActive = hovering && allowHover && Boolean(hoverSrc);
  const loopActive = Boolean(loopSrc) && inView && !hoverBlocked && !reduce;
  const motionSrc = hoverActive ? hoverSrc : loopActive ? loopSrc : undefined;

  useEffect(() => {
    if (hoverActive) hoverOwners.add(id);
    else hoverOwners.delete(id);
    publish();
    return () => {
      hoverOwners.delete(id);
    };
  }, [hoverActive, id]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!motionSrc) {
      video.pause();
      if (video.getAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
      return;
    }
    if (video.getAttribute("src") !== motionSrc) {
      video.src = motionSrc;
    }
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    void video.play().catch(() => undefined);
  }, [motionSrc]);

  return (
    <Link
      href={href}
      className={`${styles.card} ${loopSrc || hoverSrc ? styles.cardMotion : ""}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div
        ref={mediaRef}
        className={[
          styles.cardMedia,
          full ? styles.cardMediaFull : "",
          contain ? styles.cardMediaContain : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
        {loopSrc || hoverSrc ? (
          <video
            ref={videoRef}
            className={motionOn ? styles.motionOn : undefined}
            muted
            playsInline
            preload="none"
            aria-hidden
            onPlay={() => setMotionOn(true)}
            onPause={() => setMotionOn(false)}
            onEmptied={() => setMotionOn(false)}
          />
        ) : null}
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardLabel}>{label}</p>
    </Link>
  );
}
