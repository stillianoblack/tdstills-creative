"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./creative.module.css";

type InlineFilmProps = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
};

function InlineFilm({ src, poster, width, height, label }: InlineFilmProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const userStarted = useRef(false);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !inView) {
      video?.pause();
      return;
    }
    const shouldPlay = !userPaused.current && (!reduceMotion || userStarted.current);
    if (!shouldPlay) {
      video.pause();
      return;
    }
    video.muted = true;
    void video.play().catch(() => setPlaying(false));
  }, [inView, reduceMotion]);

  const media = inView ? (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      playsInline
      loop={!reduceMotion}
      preload="metadata"
      width={width}
      height={height}
      aria-label={label}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
  ) : (
    <img src={poster} alt="" width={width} height={height} decoding="async" />
  );

  return (
    <div ref={rootRef} className={styles.flameFilm}>
      <div className={styles.flameMedia}>{media}</div>
      <button
        type="button"
        className={styles.flameControl}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        aria-pressed={playing}
        onClick={() => {
          if (playing) {
            userPaused.current = true;
            userStarted.current = false;
            videoRef.current?.pause();
            return;
          }
          userPaused.current = false;
          userStarted.current = true;
          const video = videoRef.current;
          if (!video) return;
          video.muted = true;
          void video.play().catch(() => setPlaying(false));
        }}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}

export function MastheadFilm() {
  return (
    <InlineFilm
      src="/videos/caidens-courage/Caidenvale_youtube-web.mp4"
      poster="/videos/caidens-courage/Caidenvale_youtube-poster.jpg"
      width={1400}
      height={320}
      label="YouTube masthead for Caiden Vale and the Focus Flame, with the channel page and supporting thumbnails"
    />
  );
}

const reels = [
  {
    src: "/videos/caidens-courage/Fearless.mp4",
    poster: "/videos/caidens-courage/Fearless-poster.jpg",
    label: "Story Reel 01, Fearless",
    meta: "Story Reel 01 — Fearless",
    quote: "When focus fades, courage answers.",
  },
  {
    src: "/videos/caidens-courage/Tap_in.mp4",
    poster: "/videos/caidens-courage/Tap_in-poster.jpg",
    label: "Story Reel 02, Tap In",
    meta: "Story Reel 02 — Tap In",
    quote: "Tap in. Light up. Begin.",
  },
] as const;

export function FlameSocial() {
  return (
    <section className={styles.flameSocial} aria-labelledby="flame-social-heading">
      <div className={styles.flameSocialInner}>
        <div>
          <p className={styles.flameSocialEyebrow}>Social &amp; Motion Advertising</p>
          <h3 id="flame-social-heading" className={styles.flameSocialTitle}>
            Every hero starts somewhere.
          </h3>
          <p className={styles.flameSocialCopy}>
            Character-led storytelling adapted for short-form digital experiences.
          </p>
        </div>
        <div className={styles.flameReels}>
          {reels.map((reel) => (
            <figure key={reel.src} className={styles.flameReel}>
              <InlineFilm
                src={reel.src}
                poster={reel.poster}
                width={390}
                height={828}
                label={reel.label}
              />
              <figcaption>
                <span className={styles.flameReelMeta}>{reel.meta}</span>
                <span className={styles.flameReelQuote}>{reel.quote}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
