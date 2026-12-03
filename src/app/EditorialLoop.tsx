"use client";

import { useEffect, useRef, useState } from "react";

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
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduce, setReduce] = useState(false);
  const [load, setLoad] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLoad(true);
        setInView(entry.isIntersecting);
      },
      { rootMargin: "240px 0px", threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduce]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !load || reduce) return;
    if (inView) {
      void video.play().catch(() => undefined);
      return;
    }
    video.pause();
  }, [inView, load, reduce]);

  if (reduce) {
    return (
      <img
        src={poster}
        alt={label}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div ref={rootRef}>
      {load ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={poster}
          width={width}
          height={height}
          aria-label={label}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <img
          src={poster}
          alt={label}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
}
