"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./creative.module.css";

const CAMPAIGNS = "/projects/caidens-courage-campaigns";
const WORLD = "/projects/caidens-courage";
const SEASON = `${CAMPAIGNS}#season-of-courage`;
const BRAND = `${CAMPAIGNS}#brand-system`;

const slides = [
  {
    src: "/images/caidens-courage/photoslider/seasonofcourage_slider_card_2_3x.webp",
    alt: "Season of Courage holiday campaign, with gift boxes in the snow beside layouts for the book, stickers, and workbook.",
    href: SEASON,
  },
  {
    src: "/images/caidens-courage/photoslider/turnaroundsketches_3x.webp",
    alt: "Caiden character turnaround sketches, with front, side, and head studies.",
    href: WORLD,
  },
  {
    src: "/images/caidens-courage/photoslider/seasonofcourage_slider_card_3_3x.webp",
    alt: "Caiden's Courage flame monogram embroidered on a cream sweater, beside a close-up of the mark.",
    href: SEASON,
  },
  {
    src: "/images/caidens-courage/photoslider/logo_typeface_3x.webp",
    alt: "Caiden's Courage logo guidelines, showing the flame monogram, wordmark, and color variations.",
    href: BRAND,
  },
  {
    src: "/images/caidens-courage/photoslider/seasonofcourage_seasonofcourage_slider_card_1_3x.webp",
    alt: "Season of Courage mobile campaign, shown across a field of phones.",
    href: SEASON,
  },
  {
    src: "/images/caidens-courage/photoslider/caidenscouragelogo_3x.webp",
    alt: "Caiden's Courage logo construction, with the flame monogram aligned to the wordmark.",
    href: BRAND,
  },
  {
    src: "/images/caidens-courage/photoslider/seasonofcourage_slider_card_5_3x.webp",
    alt: "Caiden's Courage character plush concepts in blue, orange, and green, beside the color system.",
    href: SEASON,
  },
  {
    src: "/images/caidens-courage/photoslider/typeface_3x.webp",
    alt: "Canela Text type specimen from the Caiden's Courage brand guidelines.",
    href: BRAND,
  },
  {
    src: "/images/caidens-courage/photoslider/seasonofcourage_seasonofcourage_slider_card_4_3x.webp",
    alt: "Season of Courage character campaign with the line Different Minds. Extraordinary Power.",
    href: SEASON,
  },
] as const;

function ShowcaseSet({ hidden }: { hidden?: boolean }) {
  return (
    <div className={styles.showcaseSet} aria-hidden={hidden || undefined} inert={hidden || undefined}>
      {slides.map((slide, index) => (
        <Link key={`${slide.src}-${hidden ? "b" : "a"}`} className={styles.showcaseLink} href={slide.href} tabIndex={hidden ? -1 : undefined}>
          <img
            src={slide.src}
            alt={hidden ? "" : slide.alt}
            width={2739}
            height={1707}
            draggable={false}
            loading={hidden || index > 2 ? "lazy" : "eager"}
            decoding="async"
          />
        </Link>
      ))}
    </div>
  );
}

export function CreativeShowcase() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const [userOverride, setUserOverride] = useState<null | "play" | "pause">(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  const playing = userOverride === "play" || (userOverride === null && !reduceMotion);

  return (
    <section className={styles.showcase} aria-label="Creative showcase" data-playing={playing ? "true" : "false"} data-paused={playing ? "false" : "true"}>
      <button
        type="button"
        className={styles.showcaseControl}
        aria-pressed={!playing}
        onClick={() => setUserOverride(playing ? "pause" : "play")}
      >
        {playing ? "Pause showcase" : "Play showcase"}
      </button>
      <div className={styles.showcaseViewport}>
        <div className={styles.showcaseTrack}>
          <ShowcaseSet />
          <ShowcaseSet hidden />
        </div>
      </div>
    </section>
  );
}
