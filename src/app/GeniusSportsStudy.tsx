import Link from "next/link";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

const REEL = "/videos/2025_augmentation_showcase_reel_v1%20(1080p).mp4";

function Still({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" />;
}

export function GeniusSportsStudy() {
  return (
    <>
      <header className={styles.hbcuHeader}>
        <p className={styles.kicker}>Fan Engagement + Genius IQ</p>
        <h1>Genius Sports</h1>
        <div className={styles.brandIntro}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Principal Product Designer</p>
          </div>
          <div className={styles.brandRow}>
            <p>Disciplines</p>
            <p>
              Creative Direction · Interactive Experiences · Product Design · Sports
              Technology · Data Visualization
            </p>
          </div>
        </div>
      </header>

      <section className={styles.hbcuIntro} aria-labelledby="genius-intro">
        <h2 id="genius-intro" className={styles.chapterTitle}>
          Reimagining the way fans experience sports.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            At Genius Sports, I led design initiatives exploring how real-time data,
            artificial intelligence, visual storytelling, and interactive technology
            could create more immersive sports entertainment experiences.
          </p>
        </div>
      </section>

      <div className={styles.hbcuStack}>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src={REEL}
            ariaLabel="Genius Sports augmentation showcase"
            honorReducedMotion
          />
        </div>
      </div>

      <section className={styles.hbcuSection} aria-labelledby="genius-vision">
        <h2 id="genius-vision" className={styles.chapterTitle}>
          Creative Vision.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Sports entertainment, audience engagement, and emerging technology were
            treated as one design problem: how a live moment becomes something a fan
            can see, understand, and stay with.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <Still
            src="/images/Selected%20Works/GeniusSports/genius-sports-reels.webp"
            alt="Genius Reels"
          />
          <Still
            src="/images/Selected%20Works/GeniusSports/genius-sports-widgets.webp"
            alt="Genius Sports interactive widgets"
          />
          <Still
            src="/images/Selected%20Works/GeniusSports/genius-sports-platform-hero.webp"
            alt="Genius Sports platform"
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-iq">
        <h2 id="genius-iq" className={styles.chapterTitle}>
          Genius IQ.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Genius IQ is a Genius Sports capability. The work explored intelligent
            sports experiences that use real-time data to make a moment clearer for
            the people watching.
          </p>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-broadcast">
        <h2 id="genius-broadcast" className={styles.chapterTitle}>
          Broadcast Augmentation.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Augmentation placed visual storytelling on the live picture, using data
            to explain the action without leaving the game.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <div className={styles.reelPlain}>
            <TrustedByVideo
              src="/videos/GIQ-Augmentation.webm"
              ariaLabel="Genius IQ augmentation"
              honorReducedMotion
            />
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-ml">
        <h2 id="genius-ml" className={styles.chapterTitle}>
          Machine Learning &amp; Creative Technology.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Machine learning supported new entertainment and interactive experiences
            by reading the game and giving design a live signal to work with.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <div className={styles.reelPlain}>
            <TrustedByVideo
              src="/videos/GIQ-Machine-Learning.webm"
              ariaLabel="Genius IQ machine learning"
              honorReducedMotion
            />
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-leadership">
        <h2 id="genius-leadership" className={styles.chapterTitle}>
          Creative &amp; Design Leadership.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            As Principal Product Designer, I worked across design, product, and
            engineering to hold the quality of the experience, from the first
            concept through partner-facing execution.
          </p>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-impact">
        <h2 id="genius-impact" className={styles.chapterTitle}>
          Audience Impact.
        </h2>
        <div className={styles.eraCopy}>
          <p>50% increase in fan engagement.</p>
          <p>20% improvement in partner adoption.</p>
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
