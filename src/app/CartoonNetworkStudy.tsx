import Link from "next/link";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

const LOOPS = [
  {
    src: "/videos/501_Meatballs_Dunk_2022-09-22-201736_oyol.mp4",
    label: "Meatballs dunk",
  },
  {
    src: "/videos/506_Waffles04_2022-09-22-201807_ocne.mp4",
    label: "Waffles",
  },
  {
    src: "/videos/NBA_SLAM_TWUSong.mp4",
    label: "TWU song",
  },
  {
    src: "/videos/NBA_SLAM_Meatballs.mp4",
    label: "Meatballs",
  },
  {
    src: "/videos/NBA-SLAM_Loop1%20(1).mp4",
    label: "Slam dunk loop",
  },
] as const;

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

export function CartoonNetworkStudy() {
  return (
    <>
      <header className={styles.hbcuHeader}>
        <p className={styles.kicker}>NBA All-Star Slam Dunk Contest</p>
        <h1>Cartoon Network</h1>
        <p className={styles.creditLine}>Interactive + Creative Experience Producer</p>
        <p className={styles.disciplineLine}>
          Animation · Motion Design · Branded Entertainment · Visual Effects · Sports Entertainment
        </p>
      </header>

      <section className={styles.hbcuIntro} aria-labelledby="cn-intro">
        <h2 id="cn-intro" className={styles.chapterTitle}>
          Where Basketball Meets Animation.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            An animated sports entertainment experience bringing the worlds of Cartoon
            Network and professional basketball together through character-driven
            storytelling, motion design, and broadcast innovation.
          </p>
        </div>
      </section>

      <div className={styles.hbcuStack}>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src="/videos/CN_portfolio.mp4"
            ariaLabel="Cartoon Network NBA All-Star Slam Dunk portfolio film"
            honorReducedMotion
          />
        </div>
      </div>

      <section className={styles.hbcuSection} aria-labelledby="cn-takeover">
        <h2 id="cn-takeover" className={styles.chapterTitle}>
          A Cartoon Network Takeover.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Bringing familiar animated characters into the energy and unpredictability
            of live sports entertainment.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <div className={styles.reelPlain}>
            <TrustedByVideo
              src="/videos/cartoon_network_teen_titans_go_takeover_promo.mp4"
              ariaLabel="Teen Titans GO takeover promo"
              honorReducedMotion
            />
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="cn-loops">
        <h2 id="cn-loops" className={styles.chapterTitle}>
          Animation Loops.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Character-driven motion and animated moments designed for the basketball
            broadcast experience.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          {LOOPS.map((loop) => (
            <figure key={loop.src} className={styles.studyFigure}>
              <div className={styles.reelPlain}>
                <TrustedByVideo src={loop.src} ariaLabel={loop.label} honorReducedMotion />
              </div>
              <figcaption>{loop.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="cn-beyond">
        <h2 id="cn-beyond" className={styles.chapterTitle}>
          Beyond the Broadcast.
        </h2>
        <div className={styles.hbcuStack}>
          <Still
            src="/images/Selected%20Works/2x2selected_works/cartoon_network_allstardunk.webp"
            alt="Cartoon Network NBA All-Star Slam Dunk broadcast with Teen Titans characters"
            width={1920}
            height={1080}
          />
          <Still
            src="/images/Behind%20The%20Scenes/slamdunk_cartoon_commercial_thumbnail.webp"
            alt="Cartoon Network NBA All-Star Slam Dunk title animation"
            width={1920}
            height={1080}
          />
        </div>
      </section>

      <section className={styles.hbcuCredits} aria-label="Creative credits">
        <p className={styles.kicker}>Creative credits</p>
        <p>
          Interactive and creative experience production for Cartoon Network&apos;s NBA
          All-Star Slam Dunk Contest presented by Nike. Character animation, broadcast
          integration, and the wider production were the work of Cartoon Network, the
          NBA, and the production team.
        </p>
      </section>

      <p className={styles.hbcuBack}>
        <Link className={styles.textLink} href="/projects">
          All projects
        </Link>
      </p>
    </>
  );
}
