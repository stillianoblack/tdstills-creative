"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./creative.module.css";
import { ResponsiveImg } from "./ResponsiveImg";

const frames = [
  {
    src: "/images/caidens-courage/retail/storefront_1@3x.webp",
    alt: "Concept shop interior with character artwork, books, and plush displays.",
    width: 2739,
    height: 1707,
  },
  {
    src: "/images/caidens-courage/retail/storefront_2@3x.webp",
    alt: "Concept reading room with bookshelves, seating, and story artwork.",
    width: 2739,
    height: 1707,
  },
  {
    src: "/images/caidens-courage/retail/storefront_3@3x.webp",
    alt: "Concept retail interior with apparel, books, and a Caiden's Courage wall mark.",
    width: 2739,
    height: 1707,
  },
  {
    src: "/images/caidens-courage/retail/storefront_4@3x.webp",
    alt: "Retail concept showing produced Courage sweaters on a rack and a table.",
    width: 2739,
    height: 1707,
  },
  {
    src: "/images/caidens-courage/retail/retail_kids_1.webp",
    alt: "Produced Courage sweaters with plush companions and character stickers, arranged with children at a library table.",
    width: 1920,
    height: 1084,
  },
  {
    src: "/images/caidens-courage/b4/merch/b4-wide-collection.webp",
    alt: "Merchandise design exploration with concept plush characters, a tote, miniatures, and a notebook.",
    width: 1672,
    height: 941,
  },
  {
    src: "/images/caidens-courage/retail/retail_kids_2.webp",
    alt: "A child in a produced cream Courage sweater holding a blue companion.",
    width: 1800,
    height: 1016,
    supporting: true,
  },
  {
    src: "/images/caidens-courage/retail/retail_kids_3.webp",
    alt: "A child in a produced lilac Courage sweater holding a purple companion.",
    width: 1800,
    height: 1016,
    supporting: true,
  },
] as const;

const PIXELS_PER_FRAME = 0.35;

export function RetailReel() {
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [userOverride, setUserOverride] = useState<null | "play" | "pause">(null);
  const playing = userOverride === "play" || (userOverride === null && !reduceMotion);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const viewport = viewportRef.current;
    if (!root || !viewport || !playing) return;

    let paused = false;
    let frame = 0;
    let resumeTimer = 0;
    let expected = viewport.scrollLeft;

    const pause = () => {
      paused = true;
    };

    const resume = () => {
      paused = false;
    };

    const pauseTemporarily = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        if (!root.matches(":hover") && !root.contains(document.activeElement)) {
          paused = false;
        }
      }, 2800);
    };

    const onScroll = () => {
      if (Math.abs(viewport.scrollLeft - expected) > 2) pauseTemporarily();
      expected = viewport.scrollLeft;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const distance = Math.max(viewport.clientWidth * 0.72, 240);
      viewport.scrollBy({
        left: event.key === "ArrowRight" ? distance : -distance,
        behavior: "smooth",
      });
      pauseTemporarily();
    };

    root.addEventListener("mouseenter", pause);
    root.addEventListener("mouseleave", resume);
    root.addEventListener("focusin", pause);
    root.addEventListener("focusout", resume);
    viewport.addEventListener("pointerdown", pauseTemporarily);
    viewport.addEventListener("touchstart", pause, { passive: true });
    viewport.addEventListener("touchend", pauseTemporarily, { passive: true });
    viewport.addEventListener("wheel", pauseTemporarily, { passive: true });
    viewport.addEventListener("scroll", onScroll, { passive: true });
    viewport.addEventListener("keydown", onKeyDown);

    const tick = () => {
      if (!paused && viewport.scrollWidth > viewport.clientWidth + 8) {
        const loop = viewport.scrollWidth / 2;
        let next = viewport.scrollLeft + PIXELS_PER_FRAME;
        if (next >= loop) next -= loop;
        expected = next;
        viewport.scrollLeft = next;
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(resumeTimer);
      root.removeEventListener("mouseenter", pause);
      root.removeEventListener("mouseleave", resume);
      root.removeEventListener("focusin", pause);
      root.removeEventListener("focusout", resume);
      viewport.removeEventListener("pointerdown", pauseTemporarily);
      viewport.removeEventListener("touchstart", pause);
      viewport.removeEventListener("touchend", pauseTemporarily);
      viewport.removeEventListener("wheel", pauseTemporarily);
      viewport.removeEventListener("scroll", onScroll);
      viewport.removeEventListener("keydown", onKeyDown);
    };
  }, [playing]);

  const slides = (hidden: boolean) =>
    frames.map((frame) => (
      <ResponsiveImg
        key={`${frame.src}-${hidden ? "b" : "a"}`}
        className={"supporting" in frame && frame.supporting ? styles.retailSupport : undefined}
        src={frame.src}
        alt={hidden ? "" : frame.alt}
        width={frame.width}
        height={frame.height}
        loading="lazy"
        decoding="async"
      />
    ));

  return (
    <div ref={rootRef} className={styles.retailReel} data-playing={playing ? "true" : "false"}>
      <button
        type="button"
        className={styles.showcaseControl}
        aria-pressed={!playing}
        onClick={() => setUserOverride(playing ? "pause" : "play")}
      >
        {playing ? "Pause gallery" : "Play gallery"}
      </button>
      <div
        ref={viewportRef}
        className={styles.retailViewport}
        tabIndex={0}
        aria-label="Retail interiors, produced Courage knitwear, and plush concepts"
      >
        <div className={styles.retailTrack}>
          <div className={styles.retailGroup}>{slides(false)}</div>
          {playing ? (
            <div className={styles.retailGroup} aria-hidden="true">
              {slides(true)}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
