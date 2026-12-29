"use client";

import styles from "./creative.module.css";
import { posterFor, useSectionFilm } from "./playback";
import { ResponsiveImg } from "./ResponsiveImg";
import { responsiveImage } from "@/data/caiden-responsive";

const slides = [
  {
    src: "/images/Selected%20Works/caidencourage/Videos/Slide1.mp4",
    caption: "Slide 01 — Emotional Connection",
    label: "Social story card with the line, Kids are responding to the world emotionally.",
  },
  {
    src: "/images/Selected%20Works/caidencourage/Videos/Slide4.mp4",
    caption: "Slide 02 — Behind the Brand",
    label: "Social story card with the line, This month we built.",
  },
  {
    src: "/images/Selected%20Works/caidencourage/Videos/Slide5.mp4",
    caption: "Slide 03 — Narrative Storytelling",
    label: "Social story card with the line, I realized kids don't connect to lectures.",
  },
  {
    src: "/images/Selected%20Works/caidencourage/Videos/Slide6.mp4",
    caption: "Slide 04 — Brand Philosophy",
    label: "Social story card with the line, Kids don't need to be fixed.",
  },
  {
    src: "/images/Selected%20Works/caidencourage/Videos/Slide7.mp4",
    caption: "Slide 05 — Audience Perspective",
    label: "Social story card with the line, I realized ADHD kids feel emotion before they process information.",
  },
] as const;

function StoryVideo({ src, label }: { src: string; label: string }) {
  const poster = posterFor(src);
  const posterSrc = responsiveImage(poster)?.src ?? poster;
  const { rootRef, videoRef, playing, setPlaying, togglePlay, reduce, blocked } =
    useSectionFilm(src);
  const quiet = !reduce && !blocked;

  return (
    <div
      ref={rootRef}
      className={styles.stillFilm}
      data-playing={playing ? "true" : "false"}
      onClick={() => togglePlay()}
    >
      <ResponsiveImg
        src={poster}
        alt={label}
        width={1080}
        height={1350}
        decoding="async"
        loading="lazy"
      />
      <video
        ref={videoRef}
        className={playing ? styles.stillOn : undefined}
        poster={posterSrc}
        playsInline
        loop
        muted
        autoPlay={!reduce}
        preload="none"
        width={1080}
        height={1350}
        aria-hidden
        data-section-film="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={styles.loopControl}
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

export function SocialStorytelling() {
  return (
    <div className={styles.storyBlock}>
      <p className={styles.kicker}>Social Storytelling</p>
      <h3 className={styles.eraHeading}>Turning focus into a source of extraordinary power.</h3>
      <div className={styles.storyGrid} role="list">
        {slides.map((slide) => (
          <figure key={slide.src} className={styles.storyCard} role="listitem">
            <StoryVideo src={slide.src} label={slide.label} />
            <figcaption>{slide.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
