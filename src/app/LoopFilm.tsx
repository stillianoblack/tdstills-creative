"use client";

import styles from "./creative.module.css";
import { posterFor, useViewportFilm } from "./playback";

type LoopFilmProps = {
  src: string;
  label: string;
};

export function LoopFilm({ src, label }: LoopFilmProps) {
  const poster = posterFor(src);
  const { rootRef, videoRef, playing, setPlaying, togglePlay, leader, manual } =
    useViewportFilm(src);

  return (
    <div ref={rootRef} className={styles.loopFrame}>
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
            if (!leader.current && !manual.current) {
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
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        aria-pressed={playing}
        onClick={() => togglePlay(false)}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
