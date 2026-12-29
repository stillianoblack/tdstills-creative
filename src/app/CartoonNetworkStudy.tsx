import Link from "next/link";
import { ResponsiveImg } from "./ResponsiveImg";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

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
    <ResponsiveImg
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="100vw"
      loading="lazy"
      decoding="async"
    />
  );
}

export function CartoonNetworkStudy() {
  return (
    <>
      <div className={`${styles.brandBleed} ${styles.cnHero} ${styles.cnHeroOpen}`}>
        <TrustedByVideo
          src="/videos/CN_portfolio-title.mp4"
          poster="/videos/CN_portfolio-title-poster.jpg"
          ariaLabel="Cartoon Network NBA All-Star Slam Dunk Contest title sequence"
          frameRatio="16 / 9"
        />
      </div>

      <header className={styles.cnIntro}>
        <p className={styles.kicker}>Cartoon Network × NBA All-Star</p>
        <h1>When cartoons take over the game.</h1>
        <div className={styles.eraCopy}>
          <p>
            Bringing the humor, personality and imagination of Cartoon Network into
            one of basketball&apos;s biggest entertainment moments.
          </p>
          <p>
            I produced the interactive and creative experience across animation,
            promotional content and broadcast design, helping coordinate the work
            while preserving the personalities and visual identities audiences
            already loved.
          </p>
        </div>
        <dl className={styles.cnMeta}>
          <div>
            <dt>Role</dt>
            <dd>Interactive + Creative Experience Producer</dd>
          </div>
          <div>
            <dt>Agency</dt>
            <dd>Primal Screen</dd>
          </div>
          <div>
            <dt>Disciplines</dt>
            <dd>Creative Production, Animation, Promotional Design, Broadcast Design</dd>
          </div>
          <div>
            <dt>Platforms</dt>
            <dd>Broadcast, Digital Promotions, Interactive Experiences</dd>
          </div>
          <div>
            <dt>Production</dt>
            <dd>
              Cartoon Network NBA All-Star Slam Dunk Contest presented by Nike
            </dd>
          </div>
        </dl>
      </header>

      <section className={styles.hbcuSection} aria-labelledby="cn-stewardship">
        <p className={styles.kicker}>Character IP &amp; Brand Stewardship</p>
        <h2 id="cn-stewardship" className={styles.chapterTitle}>
          Staying true to character.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The creative challenge was bringing familiar animated personalities into
            the excitement of live basketball while preserving the humor, expressions
            and visual language audiences recognized.
          </p>
          <p>
            Character reactions, physical comedy and precise timing helped connect
            the world of Cartoon Network with NBA All-Star entertainment.
          </p>
        </div>
      </section>
      <figure className={styles.brandBleed}>
        <Still
          src="/images/Selected Works/2x2selected_works/cartoon_network_allstardunk.webp"
          alt="Teen Titans GO! characters at the Cartoon Network NBA All-Star Slam Dunk Contest desk"
          width={1920}
          height={1080}
        />
      </figure>
      <div className={styles.cnMotionPair}>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src="/videos/NBA-SLAM_Loop1 (1).mp4"
            poster="/videos/NBA-SLAM_Loop1 (1)-poster.jpg"
            ariaLabel="Judges desk animation loop with DC characters"
            frameRatio="16 / 9"
          />
        </div>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src="/videos/NBA_SLAM_Meatballs.mp4"
            poster="/videos/NBA_SLAM_Meatballs-poster.jpg"
            ariaLabel="Cyborg character reaction"
            frameRatio="16 / 9"
          />
        </div>
      </div>
      <figure className={styles.brandBleed}>
        <Still
          src="/images/cartoon-network/stills/robin-beastboy-desk.webp"
          alt="Robin and Beast Boy reacting at the broadcast desk"
          width={1920}
          height={1080}
        />
      </figure>
      <div className={`${styles.reelPlain} ${styles.cnFollow}`}>
        <TrustedByVideo
          src="/videos/NBA_SLAM_TWUSong.mp4"
          poster="/videos/NBA_SLAM_TWUSong-poster.jpg"
          ariaLabel="Beast Boy That's What's Up animation"
          frameRatio="16 / 9"
        />
      </div>
      <div className={`${styles.brandBleed} ${styles.cnHero}`}>
        <TrustedByVideo
          src="/videos/501_Meatballs_Dunk_2022-09-22-201736_oyol.mp4"
          poster="/videos/501_Meatballs_Dunk_feature-poster.jpg"
          ariaLabel="Meatballs dunk animation"
          frameRatio="16 / 9"
        />
      </div>
      <div className={styles.cnMotionPair}>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src="/videos/506_Waffles04_2022-09-22-201807_ocne.mp4"
            poster="/videos/506_Waffles04_2022-09-22-201807_ocne-poster.jpg"
            ariaLabel="Waffles basketball sequence"
            frameRatio="16 / 9"
          />
        </div>
        <figure className={styles.cnStillPanel}>
          <Still
            src="/images/cartoon-network/stills/aquaman-fish.webp"
            alt="Aquaman holding a fish in the animated arena"
            width={1920}
            height={1080}
          />
        </figure>
      </div>

      <section className={styles.hbcuSection} aria-labelledby="cn-broadcast">
        <p className={styles.kicker}>Broadcast Design &amp; Visual Effects</p>
        <h2 id="cn-broadcast" className={styles.chapterTitle}>
          Bringing animation courtside.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Live basketball created an unpredictable canvas for character reactions,
            graphic treatments and animated effects. The challenge was to bring
            Cartoon Network&apos;s visual personality into the action while keeping
            the game easy to follow.
          </p>
        </div>
      </section>
      <div className={styles.cnQuad}>
        <figure>
          <Still
            src="/images/cartoon-network/stills/waffles-broadcast.webp"
            alt="Live basketball action under the rim during the contest"
            width={960}
            height={540}
          />
        </figure>
        <figure>
          <Still
            src="/videos/501_Meatballs_Dunk_2022-09-22-201736_oyol-poster.jpg"
            alt="Animated meatball graphics framing a live basketball play"
            width={1920}
            height={1080}
          />
        </figure>
        <figure>
          <Still
            src="/images/cartoon-network/stills/court-energy.webp"
            alt="Animated energy treatment over the basketball court"
            width={1920}
            height={1080}
          />
        </figure>
        <figure>
          <Still
            src="/images/cartoon-network/stills/overhead-dunk.webp"
            alt="Overhead broadcast view of a dunk with animated particle effects"
            width={1920}
            height={1080}
          />
        </figure>
      </div>

      <section className={styles.hbcuSection} aria-labelledby="cn-takeover">
        <p className={styles.kicker}>Teen Titans GO! · Broadcast Promotion</p>
        <h2 id="cn-takeover" className={styles.chapterTitle}>
          The Titans take control.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The takeover promotion brought the personalities and humor of Teen
            Titans GO! into a campaign spanning broadcast and digital
            entertainment. Character performance, staging and visual timing helped
            connect each promotional moment to the world audiences already knew.
          </p>
        </div>
      </section>
      <div className={`${styles.brandBleed} ${styles.cnHero}`}>
        <TrustedByVideo
          src="/videos/cartoon_network_teen_titans_go_takeover_promo.mp4"
          poster="/videos/cartoon_network_teen_titans_go_takeover_promo-poster.jpg"
          ariaLabel="Teen Titans GO takeover promo"
          frameRatio="16 / 9"
        />
      </div>
      <div className={styles.cnQuad}>
        <figure>
          <Still
            src="/images/cartoon-network/stills/titans-lounge.webp"
            alt="Teen Titans GO! characters gathered in the tower lounge, from the finished promotional film"
            width={1920}
            height={1080}
          />
        </figure>
        <figure>
          <Still
            src="/images/cartoon-network/stills/titans-control-room.webp"
            alt="Control-room scene from the finished Teen Titans GO! promotional film"
            width={1920}
            height={1080}
          />
        </figure>
        <figure>
          <Still
            src="/images/cartoon-network/cn-storyboard-review.jpg"
            alt="Storyboard wall scene from the finished Teen Titans GO! promotional film"
            width={1920}
            height={1080}
          />
        </figure>
        <figure>
          <Still
            src="/images/cartoon-network/stills/titans-in-control.webp"
            alt="Titans in Control promotional title card from the finished film"
            width={1920}
            height={1080}
          />
        </figure>
      </div>
      <p className={styles.studyCaption}>
        Scenes extracted from the finished Teen Titans GO! promotional film.
      </p>

      <section className={styles.hbcuSection} aria-labelledby="cn-leadership">
        <p className={styles.kicker}>Creative Leadership &amp; Production</p>
        <h2 id="cn-leadership" className={styles.chapterTitle}>
          Behind the production.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Producing entertainment for a live broadcast required balancing creative
            ambition, character integrity and production deadlines. I helped
            coordinate creative reviews and campaign delivery across animation,
            promotional content and broadcast design.
          </p>
        </div>
        <div className={`${styles.cnMotionPair} ${styles.cnLeadStills}`}>
          <figure className={styles.cnStillPanel}>
            <Still
              src="/images/cartoon-network/cn-character-review.jpg"
              alt="Character review scene from the finished Teen Titans GO! promotional film"
              width={1920}
              height={1080}
            />
            <figcaption>Retrospective frame from the finished takeover film</figcaption>
          </figure>
          <figure className={styles.cnStillPanel}>
            <Still
              src="/images/cartoon-network/stills/titans-broadcast.webp"
              alt="Broadcast monitor scene from the finished Teen Titans GO! promotional film"
              width={1920}
              height={1080}
            />
            <figcaption>Retrospective frame from the finished takeover film</figcaption>
          </figure>
        </div>
        <div className={styles.cnDuties}>
          <article>
            <h3>Creative Oversight</h3>
            <p>
              Maintaining creative consistency across animation, promotional
              treatments and campaign deliverables.
            </p>
          </article>
          <article>
            <h3>Production Leadership</h3>
            <p>
              Coordinating resources, schedules, creative reviews and
              multidisciplinary production partners.
            </p>
          </article>
          <article>
            <h3>Character Stewardship</h3>
            <p>
              Preserving established character personalities and visual identities
              across entertainment formats.
            </p>
          </article>
        </div>
        <div className={`${styles.hbcuLeadMetrics} ${styles.cnLeadMetric}`}>
          <p>
            <span>$3M</span>
            Production budget managed across Primal Screen responsibilities.
          </p>
        </div>
        <p className={styles.eraCopy}>
          This figure reflects broader agency budget responsibility at Primal
          Screen. It is not the budget of this Cartoon Network campaign.
        </p>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="cn-close">
        <h2 id="cn-close" className={styles.srOnly}>
          Closing
        </h2>
        <div className={styles.hbcuCloseStill}>
          <Still
            src="/images/cartoon-network/cn-arena-characters.jpg"
            alt="Scooby-Doo, Shaggy, and a green Cartoon Network character holding snacks in a packed arena"
            width={1920}
            height={1080}
          />
        </div>
        <div className={styles.eraCopy}>
          <p>
            Working with established characters taught me how to preserve the
            qualities audiences love while finding new ways to bring those
            characters into entertainment, culture and everyday experiences.
          </p>
        </div>
      </section>

      <section className={styles.hbcuCredits} aria-label="Creative credits">
        <p className={styles.kicker}>Creative credits</p>
        <p>
          Tarus D. Stills — Interactive + Creative Experience Producer.
          Interactive and creative experience production for Cartoon Network&apos;s
          NBA All-Star Slam Dunk Contest presented by Nike. Character animation,
          broadcast integration, and the wider production were the work of
          Cartoon Network, the NBA, Primal Screen, and the production team.
        </p>
      </section>

      <div className={styles.hbcuBack}>
        <p>
          <Link className={styles.textLink} href="/projects/caidens-courage">
            Explore original character development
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
