"use client";

import { useRef, useState } from "react";
import styles from "./creative.module.css";
import { playMuted, playWithSound, stopPreview, useHoverPlayback } from "./playback";

type EditorialLoopProps = {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
};

export function EditorialLoop({
  src,
  poster,
  label,
  width,
  height,
}: EditorialLoopProps) {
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
      className={styles.loopFrame}
      onMouseOver={(event) => {
        if (!hoverOk || engaged.current) return;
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
      <div className={styles.stillFilm}>
        <img
          src={poster}
          alt={label}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
        <video
          ref={videoRef}
          className={playing ? styles.stillOn : undefined}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          width={width}
          height={height}
          aria-hidden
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
      <button
        type="button"
        className={styles.loopControl}
        aria-label={playing && engaged.current ? `Pause ${label}` : `Play ${label}`}
        aria-pressed={playing && engaged.current}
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
        {playing && engaged.current ? "Pause" : "Play"}
      </button>
    </div>
  );
}
