"use client";

import { useRef, useState } from "react";
import styles from "./creative.module.css";
import { playWithSound, posterFor } from "./playback";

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const engaged = useRef(false);
  const [playing, setPlaying] = useState(false);
  const poster = posterFor(src);

  return (
    <div className={styles.stillFilm}>
      <img src={poster} alt={label} width={1080} height={1350} decoding="async" />
      <video
        ref={videoRef}
        className={playing ? styles.stillOn : undefined}
        poster={poster}
        playsInline
        loop
        preload="none"
        width={1080}
        height={1350}
        aria-hidden
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className={styles.loopControl}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        aria-pressed={playing}
        onClick={() => {
          const video = videoRef.current;
          if (!video) return;
          if (playing && engaged.current) {
            engaged.current = false;
            video.pause();
            setPlaying(false);
            return;
          }
          engaged.current = true;
          playWithSound(video, src);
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
