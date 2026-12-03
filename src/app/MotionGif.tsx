"use client";

import { useEffect, useState } from "react";

type MotionGifProps = {
  src: string;
  still: string;
  alt: string;
  width: number;
  height: number;
  loading?: "eager" | "lazy";
};

export function MotionGif({
  src,
  still,
  alt,
  width,
  height,
  loading = "lazy",
}: MotionGifProps) {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return (
    <img
      src={reduce ? still : src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
    />
  );
}
