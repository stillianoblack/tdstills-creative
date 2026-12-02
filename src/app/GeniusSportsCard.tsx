"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./creative.module.css";

type GeniusSportsCardProps = {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  label: string;
  previewSrc: string;
};

export function GeniusSportsCard({
  href,
  image,
  imageAlt,
  title,
  label,
  previewSrc,
}: GeniusSportsCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hovering = useRef(false);
  const timer = useRef<number | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [allowPreview, setAllowPreview] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setAllowPreview(!motion.matches && fine.matches);
    update();
    motion.addEventListener("change", update);
    fine.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      fine.removeEventListener("change", update);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function clearTimer() {
    if (timer.current) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  }

  function resetVideo() {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    if (video.readyState > 0) {
      video.currentTime = 0;
    }
  }

  function stop() {
    hovering.current = false;
    clearTimer();
    resetVideo();
    setShowVideo(false);
  }

  async function start() {
    if (!allowPreview) return;
    const video = videoRef.current;
    if (!video) return;
    hovering.current = true;
    clearTimer();
    if (video.getAttribute("src") !== previewSrc) {
      video.src = previewSrc;
    }
    video.muted = true;
    video.defaultMuted = true;
    video.loop = false;
    if (video.readyState > 0) {
      video.currentTime = 0;
    }
    try {
      await video.play();
    } catch {
      if (hovering.current) setShowVideo(false);
      return;
    }
    if (!hovering.current) {
      resetVideo();
      setShowVideo(false);
      return;
    }
    setShowVideo(true);
    timer.current = window.setTimeout(() => {
      if (!hovering.current) return;
      video.pause();
      setShowVideo(false);
    }, 10000);
  }

  return (
    <Link
      href={href}
      className={`${styles.card} ${styles.cardPreview}`}
      onMouseEnter={start}
      onMouseLeave={stop}
    >
      <div className={styles.cardMedia}>
        <img src={image} alt={imageAlt} />
        {allowPreview ? (
          <video
            key={previewSrc}
            ref={videoRef}
            className={`${styles.previewVideo} ${showVideo ? styles.previewVideoOn : ""}`}
            muted
            playsInline
            preload="none"
            aria-hidden
            onTimeUpdate={() => {
              const video = videoRef.current;
              if (!video || !hovering.current || video.currentTime < 10) return;
              clearTimer();
              video.pause();
              setShowVideo(false);
            }}
          />
        ) : null}
      </div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardLabel}>{label}</p>
    </Link>
  );
}
