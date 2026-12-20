import Link from "next/link";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

const REEL = "/videos/2025_augmentation_showcase_reel_v1%20(1080p).mp4";
const BASE = "/images/Selected%20Works/GeniusSports";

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
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
    />
  );
}

export function GeniusSportsStudy() {
  return (
    <>
      <header className={styles.hbcuHeader}>
        <p className={styles.kicker}>
          Creative Technology / Fan Engagement / Design Leadership
        </p>
        <h1>Genius Sports.</h1>
        <p className={styles.hbcuDeck}>Changing the way fans see the game.</p>
        <div className={styles.eraCopy}>
          <p>
            I led a distributed design team exploring how live sports data,
            machine learning and motion graphics could transform the viewing
            experience. Our work connected product design, broadcast storytelling
            and emerging technology to create more engaging experiences for fans.
          </p>
        </div>
        <div className={`${styles.brandIntro} ${styles.hbcuFacts}`}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Principal Product Designer, Fan Engagement</p>
          </div>
          <div className={styles.brandRow}>
            <p>Disciplines</p>
            <p>
              Creative Technology · Design Leadership · Fan Engagement · Broadcast
              Augmentation · Interactive Experiences
            </p>
          </div>
        </div>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src={REEL}
            poster="/videos/2025_augmentation_showcase_reel_v1%20(1080p)-poster.jpg"
            ariaLabel="Genius Sports augmentation showcase reel"
            frameRatio="16 / 9"
            honorReducedMotion
          />
        </div>
      </header>

      <section className={styles.hbcuSection} aria-labelledby="genius-challenge">
        <p className={styles.kicker}>01 / The Challenge</p>
        <h2 id="genius-challenge" className={styles.chapterTitle}>
          Making live data meaningful.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Live sports generate a continuous stream of information: player
            identity, speed, shot probability, defensive distance, and the
            changing state of the game. The design problem was to translate that
            volume into immediate, understandable visual experiences.
          </p>
          <p>
            Fans should be able to read the moment without leaving the game. The
            graphics had to add intelligence to the picture while protecting the
            pace, emotion, and clarity of the broadcast.
          </p>
        </div>
        <div className={styles.hbcuNative}>
          <Still
            src={`${BASE}/genius-sports-hero.webp`}
            alt="Basketball broadcast augmentation showing shot type, speed, player identity, and shot probability over a live dunk"
            width={8000}
            height={4500}
          />
        </div>
        <p className={styles.hbcuCaption}>
          Live context placed on the picture: identity, movement, and probability
          made readable in the moment of play.
        </p>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-leadership">
        <p className={styles.kicker}>02 / Leadership</p>
        <h2 id="genius-leadership" className={styles.chapterTitle}>
          Leading across disciplines and continents.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            I led five designers across North America and Europe. The work sat at
            the intersection of product design, engineering, motion graphics, and
            creative technology, and it depended on keeping those disciplines
            aligned around the same fan experience.
          </p>
          <p>
            My responsibility was to set the creative and product direction, keep
            the team coordinated across time zones, and hold a shared standard
            for how live data should appear, move, and remain legible in a sports
            context.
          </p>
        </div>
        <div className={`${styles.hbcuLeadMetrics} ${styles.hbcuLeadMetricsTriple}`}>
          <p>
            <span>5</span>
            Designers led
          </p>
          <p>
            <span>2</span>
            Continents represented across the design team
          </p>
          <p>
            <span>50%</span>
            Increase in fan engagement the work contributed to
          </p>
        </div>
        <h3 className={styles.hbcuLeadSubhead}>Holding the work together.</h3>
        <div className={styles.hbcuDuties}>
          <article>
            <h3>Product Design</h3>
            <p>
              I directed how live information, interaction, and visual hierarchy
              came together in experiences fans and partners could actually use.
            </p>
          </article>
          <article>
            <h3>Creative Technology</h3>
            <p>
              I connected machine learning, tracking, and motion with the design
              decisions that made those signals readable on screen.
            </p>
          </article>
          <article>
            <h3>Stakeholder Alignment</h3>
            <p>
              I kept design, engineering, motion, and product partners working
              from the same priorities as the experience moved from exploration
              into production.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-broadcast">
        <p className={styles.kicker}>03 / Broadcast Augmentation</p>
        <h2 id="genius-broadcast" className={styles.chapterTitle}>
          Bringing intelligence into the broadcast.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Augmentation placed contextual graphics on the live picture. Real-time
            information had to sit inside the action, with a clear hierarchy so
            the most important signal arrived first.
          </p>
          <p>
            Motion, contrast, and placement were treated as broadcast problems.
            If a graphic could not be read at a glance, it did not belong on the
            field of play.
          </p>
        </div>
        <div className={styles.hbcuMotion}>
          <TrustedByVideo
            src="/videos/GIQ-Augmentation.webm"
            poster="/videos/GIQ-Augmentation-poster.jpg"
            ariaLabel="Genius IQ broadcast augmentation over a live football play"
            frameRatio="16 / 9"
            honorReducedMotion
          />
          <p className={styles.hbcuCaption}>
            Football augmentation. Player roles, tracking marks, and field context
            held inside the live camera frame.
          </p>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-ml">
        <p className={styles.kicker}>04 / Machine Learning</p>
        <h2 id="genius-ml" className={styles.chapterTitle}>
          Turning data into visual storytelling.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Machine learning and player tracking gave design a live signal to
            work with. The opportunity was to turn that signal into a viewing
            experience: who is moving, what just happened, and why the moment
            matters.
          </p>
          <p>
            Basketball, football, and other live sports each needed their own
            visual language, but the principle stayed the same. Data became
            useful when it arrived as story, not as a second scoreboard.
          </p>
        </div>
        <div className={styles.hbcuMotion}>
          <TrustedByVideo
            src="/videos/GIQ-Machine-Learning.webm"
            poster="/videos/GIQ-Machine-Learning-poster.jpg"
            ariaLabel="Genius IQ machine learning visualization over a live basketball broadcast"
            frameRatio="16 / 9"
            honorReducedMotion
          />
          <p className={styles.hbcuCaption}>
            Machine learning in the broadcast. Tracking and prediction used as
            visual storytelling rather than raw telemetry.
          </p>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-fans">
        <p className={styles.kicker}>05 / Fan Engagement</p>
        <h2 id="genius-fans" className={styles.chapterTitle}>
          Beyond the scoreboard.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Fan engagement extended past the live overlay. I designed tools that
            helped partners create, package, and present sports moments as
            interactive experiences fans could stay with after the play.
          </p>
        </div>
        <div className={`${styles.hbcuPair} ${styles.hbcuPairContain}`}>
          <figure>
            <Still
              src={`${BASE}/genius-sports-reels.webp`}
              alt="Genius Reels creation interface with video preview, reel settings, and editing controls"
              width={1980}
              height={1600}
            />
            <figcaption className={styles.hbcuCaption}>
              Genius Reels. A creation workflow that lets partners cut, brand,
              and publish a highlight without leaving the product.
            </figcaption>
          </figure>
          <figure>
            <Still
              src={`${BASE}/genius-sports-platform-hero.webp`}
              alt="Genius Sports platform showing goal timeline, camera angles, and AI-suggested highlights"
              width={1987}
              height={1052}
            />
            <figcaption className={styles.hbcuCaption}>
              Highlight selection. Timeline, camera choice, and suggested clips
              kept the editorial decision close to the live event.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.hbcuImpact} aria-labelledby="genius-impact">
        <div className={styles.hbcuImpactInner}>
          <p className={styles.hbcuImpactKicker}>06 / From Design to Impact</p>
          <h2 id="genius-impact" className={styles.hbcuImpactTitle}>
            From design to impact.
          </h2>
          <div className={styles.hbcuImpactCopy}>
            <p>
              The work contributed to a 50% increase in fan engagement. That
              result came from making live information readable, useful, and
              worth staying with.
            </p>
          </div>
          <div className={styles.hbcuImpactMetrics}>
            <p>
              <span>50%</span>
              Increase in fan engagement the work contributed to
            </p>
            <p>
              <span>5</span>
              Designers led across a distributed team
            </p>
          </div>
          <div className={styles.hbcuImpactContext}>
            <p className={styles.hbcuImpactKicker}>Platform context</p>
            <p>
              Genius Sports later announced a FanDuel Sports Network partnership
              covering more than 300 NBA games per season alongside WNBA
              broadcasts. That company-wide platform scale is distinct from my
              individual contribution. I did not secure that partnership, and I
              did not deliver every broadcast.
            </p>
            <p>
              <a
                className={styles.hbcuImpactLink}
                href="https://www.geniussports.com/newsroom/genius-sports-joins-forces-with-fanduel-sports-network-to-launch-its-intelligent-content-platform-across-the-nba-and-wnba/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Genius Sports newsroom
                <span aria-hidden="true"> ↗</span>
                <span className={styles.srOnly}> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="genius-close">
        <p className={styles.kicker}>07 / Closing</p>
        <h2 id="genius-close" className={styles.chapterTitle}>
          Designing for the moments that matter.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Leading creative technology teams in sports means holding two
            responsibilities at once. The work has to be inventive enough to
            change how a game is seen, and disciplined enough to serve the
            audience already watching. Innovation only matters if it arrives in
            the moment a fan cares about.
          </p>
        </div>
      </section>

      <div className={styles.hbcuBack}>
        <p>
          <Link className={styles.textLink} href="/projects/cour-heritage-01">
            COUR Heritage 01
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
        <p>
          <Link className={styles.textLink} href="/projects">
            All projects
          </Link>
        </p>
      </div>
    </>
  );
}
