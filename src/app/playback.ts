"use client";

import { useEffect, useState } from "react";

const generation = new WeakMap<HTMLVideoElement, number>();

function bump(video: HTMLVideoElement) {
  const next = (generation.get(video) ?? 0) + 1;
  generation.set(video, next);
  return next;
}

function assign(video: HTMLVideoElement, src: string) {
  if (video.getAttribute("src") !== src) video.src = src;
}

/** Muted preview. A later stop or play call cancels this one. */
export function playMuted(video: HTMLVideoElement, src: string) {
  bump(video);
  assign(video, src);
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  void video.play().catch(() => undefined);
}

/** Click-to-play. Sound is on unless the visitor has muted this player. */
export function playWithSound(video: HTMLVideoElement, src: string, muted = false) {
  bump(video);
  assign(video, src);
  video.muted = muted;
  video.loop = true;
  void video.play().catch(() => undefined);
}

/** Drop the file so a late play() cannot start after the pointer has left. */
export function stopPreview(video: HTMLVideoElement) {
  bump(video);
  video.pause();
  if (video.hasAttribute("src")) {
    video.removeAttribute("src");
    video.load();
  }
}

export function posterFor(src: string) {
  return src.replace(/\.(mp4|webm|mov)(?=($|\?))/i, "-poster.jpg");
}

/** True only for a fine pointer that can hover, and when motion is allowed. */
export function useHoverPlayback() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setAllowed(!motion.matches && fine.matches);
    update();
    motion.addEventListener("change", update);
    fine.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      fine.removeEventListener("change", update);
    };
  }, []);

  return allowed;
}
