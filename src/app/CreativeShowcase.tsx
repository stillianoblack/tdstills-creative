"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./creative.module.css";

const SLIDER = "/images/caidens-courage/photoslider/NewSlider";
const slideSrc = (file: string) => `${SLIDER}/${file.replace(/\.webp$/, "-1280.webp")}`;
const WORLD = "/projects/caidens-courage";
const CAMPAIGNS = "/projects/caidens-courage-campaigns";
const INTERACTIVE = "/projects/caidens-courage-interactive";

const slides = [
  {
    src: slideSrc("Purpleplushies.webp"),
    alt: "A child in a lilac concept sweater holding a purple Caiden's Courage companion. A brand concept, not an available product.",
    href: WORLD,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("typeface.webp"),
    alt: "Canela Text type specimen from the Caiden's Courage brand guidelines.",
    href: CAMPAIGNS,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("hbcugo.webp"),
    alt: "The HBCUgo Sports mark suspended above a basketball arena.",
    href: "/projects/hbcu-go",
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("caiden_brand_sweater_2.webp"),
    alt: "A navy textile graphic with the line Different Minds. Extraordinary Power. and a Caiden badge. A brand concept, not an available product.",
    href: WORLD,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("stickers.webp"),
    alt: "Caiden's Courage character stickers on a wooden table with colored pencils and an open gift box.",
    href: CAMPAIGNS,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("CharacterDevelopment.webp"),
    alt: "Character development sketches of Caiden, with the word courage in script below.",
    href: WORLD,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("caiden_digital.webp"),
    alt: "A laptop showing the Caiden's Courage site, beside an illustrated Caiden on a navy ground.",
    href: WORLD,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("seasonofcourage_slider_card_2_3x.webp"),
    alt: "Season of Courage holiday campaign, with gift boxes in the snow beside layouts for the book, stickers, and workbook.",
    href: `${CAMPAIGNS}#season-of-courage`,
    width: 2739,
    height: 1707,
  },
  {
    src: slideSrc("caiden_brand_sweater_1.webp"),
    alt: "Caiden character poses on a navy textile, with the line Different Minds. Extraordinary Power. A brand concept, not an available product.",
    href: WORLD,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("digitalexperiences.webp"),
    alt: "A Caiden's Courage academy dashboard concept, with session and progress summaries. No student names are shown.",
    href: INTERACTIVE,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("caidenscourage_billboard.webp"),
    alt: "A bus-shelter billboard for Caiden's Courage, with the word courage and a child at a laptop.",
    href: CAMPAIGNS,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("caiden_brand_sweater_3.webp"),
    alt: "Concept knitwear studies: folded sweaters, an embroidered C, a Caiden's Courage neck label, and a character embroidered on navy. Not an available product.",
    href: WORLD,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("socialcampaign.webp"),
    alt: "Social campaign layouts for Caiden's Courage, including packaging and a concept Focus Is Your Flame shirt.",
    href: CAMPAIGNS,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("mobilelayout.webp"),
    alt: "Phone screens for the Caiden's Courage Focus Flight experience and family progress views.",
    href: INTERACTIVE,
    width: 1920,
    height: 1080,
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
            width={slide.width}
            height={slide.height}
            loading={hidden || index > 2 ? "lazy" : "eager"}
            fetchPriority="low"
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
