"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./fashion.module.css";

type FashionFilmProps = {
  src: string;
  poster: string;
  label: string;
  loopEnd: number;
};

type FilmSlot = {
  id: string;
  ratio: number;
  visible: boolean;
  sync: () => void;
};

const slots = new Map<string, FilmSlot>();

function activeId() {
  let best: FilmSlot | null = null;
  for (const slot of slots.values()) {
    if (!slot.visible || slot.ratio < 0.35) continue;
    if (!best || slot.ratio > best.ratio) best = slot;
  }
  return best?.id ?? null;
}

function publish() {
  for (const slot of slots.values()) slot.sync();
}

function IconPlay() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 5.5v13l11-6.5-11-6.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function IconPause() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 6v12M16 6v12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IconMuted() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M11 5L6 9H3v6h3l5 4V5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M16 9l5 5M21 9l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IconSound() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M11 5L6 9H3v6h3l5 4V5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IconFullscreen() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function FashionFilm({ src, poster, label, loopEnd }: FashionFilmProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const visible = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);
  const mutedRef = useRef(true);
  const [blocked, setBlocked] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(motion.matches);
    apply();
    motion.addEventListener("change", apply);
    return () => motion.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;

    const playFilm = () => {
      video.muted = mutedRef.current;
      video.defaultMuted = mutedRef.current;
      const attempt = video.play();
      if (!attempt) return;
      void attempt.then(() => setBlocked(false)).catch(() => {
        setBlocked(true);
        setPlaying(false);
      });
    };

    const sync = () => {
      const shouldPlay =
        !reduce &&
        !userPaused.current &&
        document.visibilityState === "visible" &&
        activeId() === id;
      if (shouldPlay) playFilm();
      else if (!video.paused) video.pause();
    };

    const slot: FilmSlot = {
      id,
      ratio: 0,
      visible: false,
      sync,
    };
    slots.set(id, slot);

    const observer = new IntersectionObserver(
      ([entry]) => {
        const current = slots.get(id);
        if (!current) return;
        const rect = entry.boundingClientRect;
        const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0));
        const enough = entry.isIntersecting && (entry.intersectionRatio >= 0.35 || visibleHeight >= Math.min(180, rect.height * 0.45));
        current.visible = enough;
        current.ratio = enough ? Math.max(entry.intersectionRatio, visibleHeight / Math.max(rect.height, 1)) : 0;
        visible.current = enough;
        if (!enough) userPaused.current = false;
        publish();
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.75, 1] },
    );
    observer.observe(root);

    const onVisibility = () => publish();
    document.addEventListener("visibilitychange", onVisibility);
    publish();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      slots.delete(id);
      video.pause();
      publish();
    };
  }, [id, reduce]);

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
    video.defaultMuted = muted;
    void video.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
  };

  const toggleMute = () => {
    const video = videoRef.current;
    const next = !muted;
    mutedRef.current = next;
    setMuted(next);
    if (video) {
      video.muted = next;
      video.defaultMuted = next;
    }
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
    <figure className={styles.filmFigure}>
      <div ref={rootRef} className={`${styles.film} ${playing ? styles.filmPlaying : ""}`}>
        <img src={poster} alt="" width={1920} height={1080} decoding="async" />
        <video
          ref={videoRef}
          className={started ? styles.filmOn : undefined}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onClick={togglePlay}
          onPlay={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(event) => {
            const video = event.currentTarget;
            if (video.currentTime >= loopEnd) video.currentTime = 0.05;
          }}
        />
        <div className={styles.filmControls}>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? `Pause ${label}` : `Play ${label}`}
            aria-pressed={playing}
          >
            {playing ? <IconPause /> : <IconPlay />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? `Turn sound on for ${label}` : `Turn sound off for ${label}`}
            aria-pressed={!muted}
          >
            {muted ? <IconMuted /> : <IconSound />}
          </button>
          <button type="button" onClick={toggleFullscreen} aria-label={`View ${label} fullscreen`}>
            <IconFullscreen />
          </button>
        </div>
        {(blocked || reduce) && !playing ? (
          <button type="button" className={styles.filmManual} onClick={togglePlay}>
            Play film
          </button>
        ) : null}
      </div>
    </figure>
  );
}
