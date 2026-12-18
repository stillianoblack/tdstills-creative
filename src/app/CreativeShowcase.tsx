"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./creative.module.css";
import { playMuted, stopPreview, useHoverPlayback } from "./playback";

const SLIDER = "/images/caidens-courage/photoslider/NewSlider";
const slideSrc = (file: string) => `${SLIDER}/${file.replace(/\.webp$/, "-1280.webp")}`;
const WORLD = "/projects/caidens-courage";
const CAMPAIGNS = "/projects/caidens-courage-campaigns";
const INTERACTIVE = "/projects/caidens-courage-interactive";

const YOUTUBE = "/videos/caidens-courage/Caidenvale_youtube-web.mp4";
const YOUTUBE_POSTER = "/videos/caidens-courage/Caidenvale_youtube-poster.jpg";

const slides = [
  {
    src: slideSrc("Purpleplushies.webp"),
    alt: "A child in a produced lilac Courage sweater holding a purple Caiden's Courage companion.",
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
    alt: "Navy Courage knitwear with a Caiden badge and the line Different Minds. Extraordinary Power.",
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
    alt: "Caiden character poses on navy Courage knitwear, with the line Different Minds. Extraordinary Power.",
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
    alt: "Produced Courage sweaters: folded knitwear, an embroidered C, a Caiden's Courage neck label, and a character embroidered on navy.",
    href: WORLD,
    width: 1920,
    height: 1080,
  },
  {
    src: slideSrc("socialcampaign.webp"),
    alt: "Social campaign layouts for Caiden's Courage, including packaging and a produced Focus Is Your Flame T-shirt.",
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
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hovering = useRef(false);
  const allowHover = useHoverPlayback();
  const [playing, setPlaying] = useState(false);

  const stop = () => {
    hovering.current = false;
    const video = videoRef.current;
    if (video) stopPreview(video);
    setPlaying(false);
  };

  return (
    <span
      className={styles.showcaseMedia}
      onMouseOver={(event) => {
        if (!allowHover) return;
        const from = event.relatedTarget;
        if (from instanceof Node && event.currentTarget.contains(from)) return;
        const video = videoRef.current;
        if (!video) return;
        hovering.current = true;
        playMuted(video, src);
      }}
      onMouseOut={(event) => {
        const next = event.relatedTarget;
        if (next instanceof Node && event.currentTarget.contains(next)) return;
        stop();
      }}
    >
      <img
        src={poster}
        alt={label}
        width={width}
        height={height}
        decoding="async"
      />
      <video
        ref={videoRef}
        className={playing ? styles.showcaseVideoOn : undefined}
        poster={poster}
        muted
        playsInline
        loop
        preload="none"
        width={width}
        height={height}
        aria-hidden
        onPlay={(event) => {
          if (!hovering.current) {
            event.currentTarget.pause();
            return;
          }
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onEmptied={() => setPlaying(false)}
      />
    </span>
  );
}

function ShowcaseSet({ hidden }: { hidden?: boolean }) {
  return (
    <div className={styles.showcaseSet} aria-hidden={hidden || undefined} inert={hidden || undefined}>
      {slides.map((slide, index) => (
        <Link
          key={`${slide.src}-${hidden ? "b" : "a"}`}
          className={styles.showcaseLink}
          href={slide.href}
          tabIndex={hidden ? -1 : undefined}
        >
          {"video" in slide && slide.video ? (
            <ShowcaseVideo
              src={slide.src}
              poster={slide.poster}
              label={hidden ? "" : slide.alt}
              width={slide.width}
              height={slide.height}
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

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  const playing = userOverride === "play" || (userOverride === null && !reduceMotion);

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
          <ShowcaseSet />
          <ShowcaseSet hidden />
        </div>
      </div>
    </section>
  );
}
