"use client";

import { useRef, useState } from "react";
import styles from "./creative.module.css";
import { playMuted, playWithSound, stopPreview, useHoverPlayback } from "./playback";

type InlineFilmProps = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  /** Muted hover for the lightweight masthead. Larger reels stay click-to-play. */
  allowHover?: boolean;
};

function InlineFilm({ src, poster, width, height, label, allowHover = false }: InlineFilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hovering = useRef(false);
  const engaged = useRef(false);
  const hoverOk = useHoverPlayback();
  const [playing, setPlaying] = useState(false);

  const endHover = () => {
    hovering.current = false;
    if (engaged.current) return;
    const video = videoRef.current;
    if (video) stopPreview(video);
    setPlaying(false);
  };

  return (
    <div
      className={styles.flameFilm}
      onMouseOver={(event) => {
        if (!allowHover || !hoverOk || engaged.current) return;
        const from = event.relatedTarget;
        if (from instanceof Node && event.currentTarget.contains(from)) return;
        const video = videoRef.current;
        if (!video) return;
        hovering.current = true;
        playMuted(video, src);
      }}
      onMouseOut={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && event.currentTarget.contains(next)) return;
        endHover();
      }}
    >
      <div className={styles.flameMedia}>
        <div className={styles.stillFilm}>
          <img src={poster} alt="" width={width} height={height} decoding="async" />
          <video
            ref={videoRef}
            className={playing ? styles.stillOn : undefined}
            poster={poster}
            muted
            playsInline
            loop
            preload="none"
            width={width}
            height={height}
            aria-label={label}
            onPlay={(event) => {
              if (!hovering.current && !engaged.current) {
                event.currentTarget.pause();
                return;
              }
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
          />
        </div>
      </div>
      <button
        type="button"
        className={styles.flameControl}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        aria-pressed={playing}
        onClick={() => {
          const video = videoRef.current;
          if (!video) return;
          if (playing && engaged.current) {
            engaged.current = false;
            hovering.current = false;
            video.pause();
            setPlaying(false);
            return;
          }
          engaged.current = true;
          hovering.current = false;
          playWithSound(video, src);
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
      allowHover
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
