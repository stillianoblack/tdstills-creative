"use client";

import styles from "./creative.module.css";
import { useViewportFilm } from "./playback";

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
  const { rootRef, videoRef, playing, setPlaying, togglePlay, leader, manual } =
    useViewportFilm(src);

  return (
    <div ref={rootRef} className={styles.loopFrame}>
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
