"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";
import { playWithSound, posterFor } from "./playback";

type TrustedByVideoProps = {
  src: string;
  poster?: string;
  ariaLabel?: string;
  /** CSS aspect-ratio, used to reserve space before the file has metadata. */
  frameRatio?: string;
  /** Kept so existing call sites stay stable. Playback is always click-to-play. */
  honorReducedMotion?: boolean;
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

export function TrustedByVideo({
  src,
  poster,
  ariaLabel = "Product and experience demo reel",
  frameRatio,
}: TrustedByVideoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const posterSrc = poster ?? posterFor(src);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) videoRef.current?.pause();
      },
      { threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.getAttribute("src") && !video.paused) {
      video.pause();
      setPlaying(false);
      return;
    }

    playWithSound(video, src, muted);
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

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  return (
    <div ref={rootRef} className={styles.trustedVideoPlayer}>
      <img
        className={styles.trustedVideoMedia}
        src={posterSrc}
        alt=""
        style={frameRatio ? { aspectRatio: frameRatio } : undefined}
        decoding="async"
      />
      <video
        ref={videoRef}
        className={`${styles.trustedVideoMedia} ${playing ? styles.trustedVideoOn : ""}`}
        poster={posterSrc}
        loop
        muted={muted}
        playsInline
        preload="none"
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
