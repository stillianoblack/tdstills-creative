"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./creative.module.css";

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

function StoryVideo({
  src,
  label,
  reduceMotion,
}: {
  src: string;
  label: string;
  reduceMotion: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reduceMotion) {
      video.pause();
      return;
    }
    void video.play().catch(() => {});
  }, [reduceMotion]);

  return (
    <video
      ref={videoRef}
      src={src}
      muted
      playsInline
      loop={!reduceMotion}
      autoPlay={!reduceMotion}
      controls={reduceMotion}
      preload="metadata"
      width={1080}
      height={1350}
      aria-label={label}
    />
  );
}

export function SocialStorytelling() {
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return (
    <div className={styles.storyBlock}>
      <p className={styles.kicker}>Social Storytelling</p>
      <h3 className={styles.eraHeading}>Turning focus into a source of extraordinary power.</h3>
      <div className={styles.eraCopy}>
        <p>
          Through character-driven storytelling, expressive copywriting, and emotionally
          resonant social content, the campaign explores focus, individuality, and
          confidence through the world of Caiden&apos;s Courage.
        </p>
        <p>
          Each execution translates the brand&apos;s philosophy into accessible, memorable
          messages designed to connect with families, educators, and communities.
        </p>
      </div>
      <div className={styles.storyGrid} role="list">
        {slides.map((slide) => (
          <figure key={slide.src} className={styles.storyCard} role="listitem">
            <StoryVideo src={slide.src} label={slide.label} reduceMotion={reduceMotion} />
            <figcaption>{slide.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
