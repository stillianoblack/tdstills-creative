"use client";

import styles from "./creative.module.css";
import { useSectionFilm, useViewportFilm } from "./playback";
import { ResponsiveImg } from "./ResponsiveImg";
import { responsiveImage } from "@/data/caiden-responsive";

type FilmProps = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
};

function ViewportFilm({ src, poster, width, height, label }: FilmProps) {
  const posterSrc = responsiveImage(poster)?.src ?? poster;
  const { rootRef, videoRef, playing, setPlaying, togglePlay, leader, manual } =
    useViewportFilm(src);

  return (
    <div ref={rootRef} className={styles.flameFilm}>
      <div className={styles.flameMedia}>
        <div className={styles.stillFilm}>
          <ResponsiveImg src={poster} alt="" width={width} height={height} decoding="async" />
          <video
            ref={videoRef}
            className={playing ? styles.stillOn : undefined}
            poster={posterSrc}
            muted
            playsInline
            loop
            preload="none"
            width={width}
            height={height}
            aria-label={label}
            onPlay={(event) => {
              if (!leader.current && !manual.current) {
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
        onClick={() => togglePlay(false)}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}

function SectionFilm({ src, poster, width, height, label }: FilmProps) {
  const posterSrc = responsiveImage(poster)?.src ?? poster;
  const { rootRef, videoRef, playing, setPlaying, togglePlay, reduce, blocked } =
    useSectionFilm(src);
  const quiet = !reduce && !blocked;

  return (
    <div ref={rootRef} className={styles.flameFilm} onClick={() => togglePlay()}>
      <div className={styles.flameMedia}>
        <div className={styles.stillFilm}>
          <ResponsiveImg src={poster} alt="" width={width} height={height} decoding="async" />
          <video
            ref={videoRef}
            className={playing ? styles.stillOn : undefined}
            poster={posterSrc}
            muted
            playsInline
            loop
            autoPlay={!reduce}
            preload="none"
            width={width}
            height={height}
            aria-label={label}
            data-section-film="true"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        </div>
      </div>
      <button
        type="button"
        className={styles.flameControl}
        data-quiet={quiet ? "true" : "false"}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        aria-pressed={playing}
        onClick={(event) => {
          event.stopPropagation();
          togglePlay();
        }}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}

export function MastheadFilm() {
  return (
    <ViewportFilm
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
              <SectionFilm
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
