import Link from "next/link";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

const BASE = "/images/Selected%20Works/MontageCMS";

function Still({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
  );
}

export function MontageStudy() {
  return (
    <>
      <header className={styles.hbcuHeader}>
        <p className={styles.kicker}>Creative Technology &amp; Product Innovation</p>
        <h1>Montage</h1>
        <div className={styles.brandIntro}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Head of Product Design</p>
          </div>
          <div className={styles.brandRow}>
            <p>Disciplines</p>
            <p>
              Creative Direction · Founding Design · Interactive Experiences · Media
              Technology · Product Leadership
            </p>
          </div>
        </div>
      </header>

      <section className={styles.hbcuIntro} aria-labelledby="montage-brand-vision">
        <h2 id="montage-brand-vision" className={styles.chapterTitle}>
          Building a Brand for Storytellers.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            As the founding designer of Montage, I led the creative vision, managed
            five designers, and directed the product design of a media platform where
            brand identity, storytelling, and technology shared one experience.
          </p>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="montage-brand">
        <h2 id="montage-brand" className={styles.chapterTitle}>
          Brand &amp; Creative Direction.
        </h2>
        <div className={styles.hbcuStack}>
          <Still
            src={`${BASE}/montagecms-hero.webp`}
            alt="Montage brand and platform identity"
            width={3840}
            height={2560}
          />
          <Still
            src={`${BASE}/montageCMS_portfolio_cover%40caiden.webp`}
            alt="Montage visual language"
            width={2992}
            height={1090}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="montage-intro">
        <h2 id="montage-intro" className={styles.chapterTitle}>
          Designing the tools behind storytelling.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The work connected content management, streaming, and creative workflows
            so creators could shape a story and carry it through to an audience.
          </p>
          <p>
            From brand identity and interactive experiences to platform systems, design
            and technology supported how creators manage and distribute their content.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <div className={styles.reelPlain}>
            <TrustedByVideo
              src="/videos/montage-overview-end-credits.mp4"
              ariaLabel="Montage overview"
              honorReducedMotion
            />
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="montage-viewer">
        <h2 id="montage-viewer" className={styles.chapterTitle}>
          Designing the Viewer Experience.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The viewing experience was designed to feel cinematic and editorial,
            bringing together content discovery, branded channels, and flexible
            presentation across desktop, mobile, and television.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <Still
            src={`${BASE}/MovieAdaptive.webp`}
            alt="Montage consumer streaming interface and playback"
            width={2014}
            height={1588}
          />
          <Still
            src={`${BASE}/ScheduleRelease.webp`}
            alt="Montage content scheduling and presentation"
            width={2014}
            height={1588}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="montage-tech">
        <h2 id="montage-tech" className={styles.chapterTitle}>
          Where Creativity Meets Technology.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Creator tools, streaming playback, and release workflows were designed as
            parts of the same system.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <div className={styles.reelPlain}>
            <TrustedByVideo
              src="/videos/montage-creator-epg.mp4"
              ariaLabel="Montage creator guide and content scheduling"
              honorReducedMotion
            />
          </div>
          <Still
            src={`${BASE}/montagecms-creator-dashboard.webp`}
            alt="Montage creator dashboard"
            width={1920}
            height={1080}
          />
          <Still
            src={`${BASE}/montagetv_watcher.webp`}
            alt="Montage viewer experience"
            width={1922}
            height={1080}
          />
        </div>
      </section>

      <p className={styles.hbcuBack}>
        <Link className={styles.textLink} href="/projects">
          All projects
        </Link>
      </p>
    </>
  );
}
