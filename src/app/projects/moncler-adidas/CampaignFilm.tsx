"use client";

import { useEffect, useRef, useState } from "react";

type CampaignFilmProps = {
  src: string;
  poster: string;
  label: string;
};

export function CampaignFilm({ src, poster, label }: CampaignFilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const started = useRef(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(motion.matches);
    apply();
    motion.addEventListener("change", apply);
    return () => motion.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    if (!started.current) {
      video.muted = true;
    }

    const tryPlay = () => {
      if (reduceMotion || userPaused.current) return;
      if (document.visibilityState === "hidden") return;
      if (!started.current) {
        video.muted = true;
        video.defaultMuted = true;
      }
      const attempt = video.play();
      if (attempt) void attempt.catch(() => undefined);
    };

    if (reduceMotion) {
      video.pause();
    } else {
      tryPlay();
    }

    const onPause = () => {
      if (
        started.current &&
        document.visibilityState === "visible" &&
        !video.ended &&
        !video.seeking
      ) {
        userPaused.current = true;
      }
    };
    const onPlay = () => {
      started.current = true;
      userPaused.current = false;
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        video.pause();
        return;
      }
      tryPlay();
    };

    video.addEventListener("pause", onPause);
    video.addEventListener("play", onPlay);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      video.removeEventListener("pause", onPause);
      video.removeEventListener("play", onPlay);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduceMotion, src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay={!reduceMotion}
      muted
      loop
      playsInline
      controls
      preload="metadata"
      aria-label={label}
    />
  );
}
