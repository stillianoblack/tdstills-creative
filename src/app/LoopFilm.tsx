"use client";

import { useRef, useState } from "react";
import styles from "./creative.module.css";
import { playMuted, playWithSound, posterFor, stopPreview, useHoverPlayback } from "./playback";

type LoopFilmProps = {
  src: string;
  label: string;
};

export function LoopFilm({ src, label }: LoopFilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hovering = useRef(false);
  const engaged = useRef(false);
  const hoverOk = useHoverPlayback();
  const [playing, setPlaying] = useState(false);
  const poster = posterFor(src);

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
        <img className={styles.loopMedia} src={poster} alt="" decoding="async" />
        <video
          ref={videoRef}
          className={`${styles.loopMedia} ${playing ? styles.stillOn : ""}`}
          poster={poster}
          muted
          playsInline
          loop
          preload="none"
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
