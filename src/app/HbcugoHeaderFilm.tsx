"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";
import { useReducedMotion } from "./playback";

type HbcugoHeaderFilmProps = {
  src: string;
  poster: string;
  ariaLabel: string;
  frameRatio?: string;
};

function IconPlay() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 5.5v13l11-6.5-11-6.5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPause() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 6v12M16 6v12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconMuted() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M11 5L6 9H3v6h3l5 4V5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M16 9l5 5M21 9l-5 5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconUnmuted() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M11 5L6 9H3v6h3l5 4V5z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconFullscreen() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HbcugoHeaderFilm({
  src,
  poster,
  ariaLabel,
  frameRatio = "16 / 9",
}: HbcugoHeaderFilmProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    const tryPlay = () => {
      if (reduce || userPaused.current) return;
      if (document.visibilityState === "hidden") return;
      video.muted = muted;
      const attempt = video.play();
      if (attempt) void attempt.catch(() => undefined);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          tryPlay();
          return;
        }
        if (!video.paused) video.pause();
      },
      { threshold: [0, 0.2, 0.5, 1] },
    );

    observer.observe(root);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        video.pause();
        return;
      }
      tryPlay();
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (reduce) video.pause();
    else tryPlay();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [muted, reduce, src]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      userPaused.current = true;
      video.pause();
      return;
    }
    userPaused.current = false;
    video.muted = muted;
    void video.play().catch(() => undefined);
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (videoRef.current) videoRef.current.muted = next;
  };

  const toggleFullscreen = () => {
    const node = rootRef.current;
    if (!node) return;
    if (document.fullscreenElement === node) {
      void document.exitFullscreen();
      return;
    }
    void node.requestFullscreen();
  };

  return (
    <div ref={rootRef} className={styles.trustedVideoPlayer}>
      <img
        className={styles.trustedVideoMedia}
        src={poster}
        alt=""
        style={{ aspectRatio: frameRatio }}
        decoding="async"
      />
      <video
        ref={videoRef}
        className={`${styles.trustedVideoMedia} ${playing ? styles.trustedVideoOn : ""}`}
        src={src}
        poster={poster}
        autoPlay={!reduce}
        loop
        muted={muted}
        playsInline
        preload="auto"
        aria-label={ariaLabel}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <div className={styles.trustedVideoControls}>
        <button
          type="button"
          className={styles.trustedVideoControl}
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          aria-pressed={playing}
        >
          {playing ? <IconPause /> : <IconPlay />}
        </button>
        <button
          type="button"
          className={styles.trustedVideoControl}
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          aria-pressed={!muted}
        >
          {muted ? <IconMuted /> : <IconUnmuted />}
        </button>
        <button
          type="button"
          className={styles.trustedVideoControl}
          onClick={toggleFullscreen}
          aria-label="View fullscreen"
        >
          <IconFullscreen />
        </button>
      </div>
    </div>
  );
}
