"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { homeHeroPairings, type HomeHeroStill } from "@/data/home-hero";
import home from "./home.module.css";

const HOLD_MS = 5000;

function preloadStill(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}

function HeroStillStack({
  side,
  activeIndex,
  readyThrough,
}: {
  side: "left" | "right";
  activeIndex: number;
  readyThrough: number;
}) {
  return (
    <div className={home.still}>
      {homeHeroPairings.map((pairing, index) => {
        if (index > readyThrough) return null;
        const still: HomeHeroStill = pairing[side];
        const visible = index === activeIndex;
        return (
          <img
            key={pairing.id}
            src={still.src}
            alt={visible ? still.alt : ""}
            width={still.width}
            height={still.height}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={index === 0 ? "high" : "low"}
            aria-hidden={visible ? undefined : true}
            className={visible ? home.stillVisible : undefined}
            style={{
              objectFit: still.objectFit,
              ["--still-position" as string]: still.objectPosition,
              ["--still-position-mobile" as string]: still.objectPositionMobile,
            }}
          />
        );
      })}
    </div>
  );
}

export function HomeHeroStills({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [readyThrough, setReadyThrough] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.2 },
    );
    observer.observe(node);

    const onVisibility = () => {
      setPageVisible(document.visibilityState === "visible");
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadRemaining = async () => {
      for (let index = 1; index < homeHeroPairings.length; index += 1) {
        const pairing = homeHeroPairings[index];
        await Promise.all([
          preloadStill(pairing.left.src),
          preloadStill(pairing.right.src),
        ]);
        if (cancelled) return;
        setReadyThrough(index);
      }
    };

    void loadRemaining();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (reduceMotion || paused || !inView || !pageVisible) return;

    const next = (activeIndex + 1) % homeHeroPairings.length;
    if (next !== 0 && next > readyThrough) return;

    const holdTimer = window.setTimeout(() => {
      setActiveIndex(next);
    }, HOLD_MS);

    return () => window.clearTimeout(holdTimer);
  }, [activeIndex, inView, pageVisible, paused, readyThrough, reduceMotion]);

  return (
    <div ref={rootRef} className={home.heroMedia}>
      <div className={home.triptych}>
        <HeroStillStack
          side="left"
          activeIndex={reduceMotion ? 0 : activeIndex}
          readyThrough={readyThrough}
        />
        {children}
        <HeroStillStack
          side="right"
          activeIndex={reduceMotion ? 0 : activeIndex}
          readyThrough={readyThrough}
        />
      </div>
      {reduceMotion ? null : (
        <button
          type="button"
          className={home.heroMotionToggle}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "Play sequence" : "Pause sequence"}
        </button>
      )}
    </div>
  );
}
