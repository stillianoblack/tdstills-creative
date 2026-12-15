"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./creative.module.css";

const SLIDER = "/images/caidens-courage/photoslider/NewSlider";
const slideSrc = (file: string) => `${SLIDER}/${file.replace(/\.webp$/, "-1280.webp")}`;
const WORLD = "/projects/caidens-courage";
const CAMPAIGNS = "/projects/caidens-courage-campaigns";
const INTERACTIVE = "/projects/caidens-courage-interactive";

const YOUTUBE = "/videos/caidens-courage/Caidenvale_youtube.mp4";
const YOUTUBE_POSTER = "/videos/caidens-courage/Caidenvale_youtube-poster.jpg";

const slides = [
  {
    src: slideSrc("Purpleplushies.webp"),
    alt: "A child in a lilac concept sweater holding a purple Caiden's Courage companion. A brand concept, not an available product.",
    href: WORLD,
    width: 1920,
    height: 1080,
  },
  {
    src: YOUTUBE,
    poster: YOUTUBE_POSTER,
    alt: "YouTube masthead for Caiden Vale and the Focus Flame, with the channel page and supporting thumbnails.",
    href: `${CAMPAIGNS}#focus-flame`,
    width: 1400,
    height: 320,
    video: true,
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
    alt: "The HBCU GO Sports mark suspended above a basketball arena.",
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

function ShowcaseVideo({
  src,
  poster,
  label,
  width,
  height,
  active,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
  active: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!active) {
      video.pause();
      return;
    }
    video.muted = true;
    void video.play().catch(() => {});
  }, [active]);

  if (!active) {
    return (
      <img
        src={poster}
        alt={label}
        aria-hidden={label ? undefined : true}
        width={width}
        height={height}
        decoding="async"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      playsInline
      loop
      preload="metadata"
      width={width}
      height={height}
      aria-hidden={label ? undefined : true}
      aria-label={label || undefined}
    />
  );
}

function ShowcaseSet({ hidden, playVideo }: { hidden?: boolean; playVideo: boolean }) {
  return (
    <div className={styles.showcaseSet} aria-hidden={hidden || undefined} inert={hidden || undefined}>
      {slides.map((slide, index) => (
        <Link
          key={`${slide.src}-${hidden ? "b" : "a"}`}
          className={styles.showcaseLink}
          href={slide.href}
          tabIndex={hidden ? -1 : undefined}
          aria-label={"video" in slide && slide.video && !hidden ? slide.alt : undefined}
        >
          {"video" in slide && slide.video ? (
            <ShowcaseVideo
              src={slide.src}
              poster={slide.poster}
              label=""
              width={slide.width}
              height={slide.height}
              active={playVideo}
            />
          ) : (
            <img
              src={slide.src}
              alt={hidden ? "" : slide.alt}
              width={slide.width}
              height={slide.height}
              loading={hidden || index > 2 ? "lazy" : "eager"}
              fetchPriority="low"
              decoding="async"
            />
          )}
        </Link>
      ))}
    </div>
  );
}

export function CreativeShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [userOverride, setUserOverride] = useState<null | "play" | "pause">(null);
  const [nearView, setNearView] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNearView(entry.isIntersecting),
      { rootMargin: "240px 0px", threshold: 0 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playing = userOverride === "play" || (userOverride === null && !reduceMotion);
  const playVideo = nearView && !reduceMotion;

  return (
    <section ref={rootRef} className={styles.showcase} aria-label="Creative showcase" data-playing={playing ? "true" : "false"} data-paused={playing ? "false" : "true"}>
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
          <ShowcaseSet playVideo={playVideo} />
          <ShowcaseSet hidden playVideo={playVideo} />
        </div>
      </div>
    </section>
  );
}
