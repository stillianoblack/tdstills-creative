"use client";

import { useEffect, useId, useRef, useState } from "react";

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
export function playMuted(video: HTMLVideoElement, src: string, muted = true) {
  bump(video);
  assign(video, src);
  video.muted = muted;
  video.defaultMuted = muted;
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

export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(motion.matches);
    apply();
    motion.addEventListener("change", apply);
    return () => motion.removeEventListener("change", apply);
  }, []);

  return reduce;
}

type AutoSlot = {
  id: string;
  ratio: number;
  distance: number;
  near: boolean;
  leader: boolean;
  onChange: (leader: boolean) => void;
};

const slots = new Map<string, AutoSlot>();
const locks = new Set<string>();
let visibilityInstalled = false;

function leaderId() {
  if (locks.size > 0) return null;
  let best: AutoSlot | null = null;
  for (const slot of slots.values()) {
    if (!slot.near || slot.ratio < 0.2) continue;
    if (
      !best ||
      slot.ratio > best.ratio + 0.05 ||
      (Math.abs(slot.ratio - best.ratio) <= 0.05 && slot.distance < best.distance)
    ) {
      best = slot;
    }
  }
  return best?.id ?? null;
}

function publish() {
  const next = leaderId();
  for (const slot of slots.values()) {
    const isLeader = slot.id === next;
    if (slot.leader === isLeader) continue;
    slot.leader = isLeader;
    slot.onChange(isLeader);
  }
}

function installVisibility() {
  if (visibilityInstalled || typeof document === "undefined") return;
  visibilityInstalled = true;
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      document.querySelectorAll("video").forEach((video) => video.pause());
      return;
    }
    for (const slot of slots.values()) slot.leader = false;
    publish();
  });
}

/** Hover and other previews take the single playback slot until released. */
export function lockAutoplay(id: string) {
  locks.add(id);
  publish();
}

export function unlockAutoplay(id: string) {
  locks.delete(id);
  publish();
}

/**
 * Plays this film only while it is the most visible case-study or demo video.
 * The file is requested when it nears the viewport, not with the rest of the page.
 */
export function useViewportFilm(src: string, enabled = true) {
  const reactId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const manual = useRef(false);
  const leader = useRef(false);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  const active = enabled && !reduce;

  useEffect(() => {
    const node = rootRef.current;
    if (!node || !active) return;
    installVisibility();

    const slot: AutoSlot = {
      id: reactId,
      ratio: 0,
      distance: Number.POSITIVE_INFINITY,
      near: false,
      leader: false,
      onChange: (isLeader) => {
        leader.current = isLeader;
        const video = videoRef.current;
        if (!video) return;
        if (!isLeader) {
          if (manual.current) return;
          userPaused.current = false;
          video.pause();
          return;
        }
        if (userPaused.current || document.visibilityState === "hidden") return;
        playMuted(video, src, true);
      },
    };
    slots.set(reactId, slot);

    const observer = new IntersectionObserver(
      ([entry]) => {
        const current = slots.get(reactId);
        if (!current) return;
        const rect = entry.boundingClientRect;
        const viewportMid = window.innerHeight / 2;
        current.near = entry.isIntersecting;
        current.ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
        current.distance = Math.abs(rect.top + rect.height / 2 - viewportMid);
        if (!entry.isIntersecting && manual.current) {
          manual.current = false;
          unlockAutoplay(`manual:${reactId}`);
          videoRef.current?.pause();
        }
        publish();
      },
      { rootMargin: "240px 0px", threshold: [0, 0.2, 0.35, 0.5, 0.75, 1] },
    );
    observer.observe(node);
    publish();

    return () => {
      observer.disconnect();
      slots.delete(reactId);
      unlockAutoplay(`manual:${reactId}`);
      const video = videoRef.current;
      if (video) stopPreview(video);
      publish();
    };
  }, [active, reactId, src]);

  const togglePlay = (muted: boolean) => {
    const video = videoRef.current;
    if (!video) return;
    if (video.getAttribute("src") && !video.paused) {
      userPaused.current = true;
      manual.current = false;
      unlockAutoplay(`manual:${reactId}`);
      video.pause();
      setPlaying(false);
      return;
    }
    userPaused.current = false;
    manual.current = true;
    lockAutoplay(`manual:${reactId}`);
    playWithSound(video, src, muted);
  };

  return { rootRef, videoRef, playing, setPlaying, togglePlay, leader, manual, reduce };
}

/**
 * Independent muted autoplay for a named campaign section.
 * Each visible film plays on its own; leaving the viewport pauses it.
 * Files are requested only as the film nears the viewport.
 */
export function useSectionFilm(src: string) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const visible = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = rootRef.current;
    const video = videoRef.current;
    if (!node || !video) return;
    const film = video;

    const assignSrc = () => {
      if (video.getAttribute("src") !== src) video.src = src;
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
    };

    const start = () => {
      if (reduce || userPaused.current || document.visibilityState === "hidden") return;
      assignSrc();
      void video.play().then(() => {
        setBlocked(false);
        setPlaying(true);
      }).catch(() => {
        setBlocked(true);
        setPlaying(false);
      });
    };

    const stop = () => {
      video.pause();
      setPlaying(false);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) assignSrc();
        visible.current = entry.isIntersecting && entry.intersectionRatio >= 0.28;
        if (visible.current) start();
        else stop();
      },
      { rootMargin: "180px 0px", threshold: [0, 0.28, 0.5, 0.75, 1] },
    );
    observer.observe(node);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        stop();
        return;
      }
      if (visible.current) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      film.pause();
      if (film.hasAttribute("src")) {
        film.removeAttribute("src");
        film.load();
      }
    };
  }, [reduce, src]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.getAttribute("src") && !video.paused) {
      userPaused.current = true;
      video.pause();
      setPlaying(false);
      return;
    }
    userPaused.current = false;
    if (video.getAttribute("src") !== src) video.src = src;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    void video.play().then(() => {
      setBlocked(false);
      setPlaying(true);
    }).catch(() => {
      setBlocked(true);
      setPlaying(false);
    });
  };

  return { rootRef, videoRef, playing, setPlaying, togglePlay, reduce, blocked };
}

type MarqueeTile = {
  id: string;
  video: HTMLVideoElement;
  ratio: number;
  near: boolean;
  distance: number;
  active: { current: boolean };
};

const marqueeTiles = new Map<string, MarqueeTile>();
const MARQUEE_SLOT = "marquee-youtube";
let marqueeSrc = "";

function bestMarqueeTile() {
  let best: MarqueeTile | null = null;
  for (const tile of marqueeTiles.values()) {
    if (!tile.near || tile.ratio < 0.2) continue;
    if (
      !best ||
      tile.ratio > best.ratio + 0.05 ||
      (Math.abs(tile.ratio - best.ratio) <= 0.05 && tile.distance < best.distance)
    ) {
      best = tile;
    }
  }
  return best;
}

/** One decoder for both copies of the looping marquee film. */
function syncMarquee(isLeader: boolean) {
  const best = isLeader ? bestMarqueeTile() : null;
  for (const tile of marqueeTiles.values()) {
    tile.active.current = tile === best;
    if (tile !== best && tile.video.getAttribute("src")) stopPreview(tile.video);
  }
  if (!best) return;
  const video = best.video;
  if (video.getAttribute("src") === marqueeSrc && !video.paused) return;
  playMuted(video, marqueeSrc, true);
}

function refreshMarquee() {
  const slot = slots.get(MARQUEE_SLOT);
  if (!slot) return;
  const best = bestMarqueeTile();
  slot.near = best !== null;
  slot.ratio = best?.ratio ?? 0;
  slot.distance = best?.distance ?? Number.POSITIVE_INFINITY;
  const wasLeader = slot.leader;
  publish();
  if (slots.get(MARQUEE_SLOT)?.leader && wasLeader) syncMarquee(true);
}

/**
 * Autoplay for a film that is painted twice in a looping marquee.
 * Only the visible copy receives the file, so the second copy does not download or decode it.
 */
export function useMarqueeFilm(src: string, enabled: boolean) {
  const id = useId();
  const rootRef = useRef<HTMLSpanElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const active = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video || !enabled) return;
    installVisibility();
    marqueeSrc = src;

    marqueeTiles.set(id, {
      id,
      video,
      ratio: 0,
      near: false,
      distance: Number.POSITIVE_INFINITY,
      active,
    });

    if (!slots.has(MARQUEE_SLOT)) {
      slots.set(MARQUEE_SLOT, {
        id: MARQUEE_SLOT,
        ratio: 0,
        distance: Number.POSITIVE_INFINITY,
        near: false,
        leader: false,
        onChange: syncMarquee,
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const current = marqueeTiles.get(id);
        if (!current) return;
        const rect = entry.boundingClientRect;
        current.near = entry.isIntersecting;
        current.ratio = entry.isIntersecting ? entry.intersectionRatio : 0;
        current.distance = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
        refreshMarquee();
      },
      { rootMargin: "0px", threshold: [0, 0.2, 0.35, 0.5, 0.75, 1] },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      marqueeTiles.delete(id);
      active.current = false;
      stopPreview(video);
      if (marqueeTiles.size === 0) {
        slots.delete(MARQUEE_SLOT);
        publish();
      } else {
        refreshMarquee();
      }
    };
  }, [enabled, id, src]);

  return { rootRef, videoRef, active };
}
