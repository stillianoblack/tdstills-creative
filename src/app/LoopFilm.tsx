"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./creative.module.css";

type LoopFilmProps = {
  src: string;
  label: string;
};

export function LoopFilm({ src, label }: LoopFilmProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hovering = useRef(false);
  const userPlaying = useRef(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [allowHover, setAllowHover] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setAllowHover(!motion.matches && fine.matches);
    update();
    motion.addEventListener("change", update);
    fine.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      fine.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          return;
        }
        const video = videoRef.current;
        if (!video) return;
        video.pause();
        userPlaying.current = false;
        hovering.current = false;
        setPlaying(false);
      },
      { rootMargin: "160px 0px", threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function play() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }

  function pause() {
    videoRef.current?.pause();
    setPlaying(false);
  }

  return (
    <div
      ref={rootRef}
      className={styles.loopFrame}
      onMouseEnter={() => {
        if (!allowHover || userPlaying.current) return;
        hovering.current = true;
        play();
      }}
      onMouseLeave={() => {
        hovering.current = false;
        if (userPlaying.current) return;
        pause();
      }}
    >
      {ready ? (
        <video
          ref={videoRef}
          className={styles.loopMedia}
          src={src}
          muted
          playsInline
          loop
          preload="metadata"
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      ) : (
        <div className={styles.loopHold} aria-hidden />
      )}
      <button
        type="button"
        className={styles.loopControl}
        aria-label={playing ? `Pause ${label}` : `Play ${label}`}
        aria-pressed={playing}
        onClick={() => {
          if (playing) {
            userPlaying.current = false;
            pause();
            return;
          }
          userPlaying.current = true;
          play();
        }}
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
}
