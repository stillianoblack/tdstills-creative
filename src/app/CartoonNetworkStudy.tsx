import Link from "next/link";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

const SUPPORTING_LOOPS = [
  {
    src: "/videos/501_Meatballs_Dunk_2022-09-22-201736_oyol.mp4",
    label: "Meatballs dunk",
    caption:
      "A dunk beat wrapped in Meatballs graphics, keeping Cartoon Network humor inside the live sports frame.",
  },
  {
    src: "/videos/506_Waffles04_2022-09-22-201807_ocne.mp4",
    label: "Waffles sequence",
    caption:
      "An effects-driven basketball moment designed to feel playful without leaving the contest’s visual world.",
  },
  {
    src: "/videos/NBA_SLAM_TWUSong.mp4",
    label: "Beast Boy musical beat",
    caption:
      "Character-specific humor carried through performance, type, and a short musical sting.",
  },
  {
    src: "/videos/NBA_SLAM_Meatballs.mp4",
    label: "Cyborg interstitial",
    caption:
      "A character interstitial that keeps Cyborg’s physical comedy inside the contest’s visual language.",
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

export function CartoonNetworkStudy() {
  return (
    <>
      <header className={styles.cnHeader}>
        <p className={styles.kicker}>Cartoon Network / Brand &amp; Entertainment</p>
        <h1>Bringing iconic characters into new worlds.</h1>
        <div className={styles.eraCopy}>
          <p>
            Working across animation, sports, entertainment and interactive
            media, I helped bring Cartoon Network’s characters into new
            cultural moments while preserving the personalities, humor and
            visual identities audiences already loved.
          </p>
        </div>
        <div className={`${styles.brandIntro} ${styles.hbcuFacts}`}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Interactive + Creative Experience Producer</p>
          </div>
          <div className={styles.brandRow}>
            <p>Creative responsibilities</p>
            <p>
              Interactive and creative experience production, animation,
              promotional design, and broadcast design
            </p>
          </div>
          <div className={styles.brandRow}>
            <p>Platforms</p>
            <p>Broadcast · Digital promotions · Interactive experiences</p>
          </div>
          <div className={styles.brandRow}>
            <p>Production scope</p>
            <p>
              Cartoon Network NBA All-Star Slam Dunk Contest animation, promo,
              and broadcast design, with Teen Titans GO! takeover promotion
            </p>
          </div>
          <div className={styles.brandRow}>
            <p>Brand partnerships</p>
            <p>Cartoon Network · NBA All-Star · Nike</p>
          </div>
        </div>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src="/videos/CN_portfolio.mp4"
            poster="/videos/CN_portfolio-poster.jpg"
            ariaLabel="Cartoon Network NBA All-Star Slam Dunk portfolio film"
            frameRatio="16 / 9"
            honorReducedMotion
          />
        </div>
      </header>

      <section className={styles.hbcuSection} aria-labelledby="cn-leadership">
        <p className={styles.kicker}>02 / Creative Leadership</p>
        <h2 id="cn-leadership" className={styles.chapterTitle}>
          Leading the creative production.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            I produced the interactive and creative experience for Cartoon
            Network’s NBA All-Star work, holding the creative standard across
            animation, promotion, and broadcast design while the wider
            production moved through review and delivery.
          </p>
          <p>
            Character animation, broadcast integration, and the larger
            production belonged to Cartoon Network, the NBA, and the production
            team. My responsibility was to keep the creative experience
            coherent, on schedule, and faithful to the characters audiences
            already knew.
          </p>
        </div>
        <div className={`${styles.hbcuLeadMetrics} ${styles.cnLeadMetric}`}>
          <p>
            <span>$3M</span>
            Budget managed at Primal Screen
          </p>
        </div>
        <div className={styles.eraCopy}>
          <p>
            The $3M figure is the budget I managed across that broader agency
            experience. It is not the budget of this Cartoon Network campaign.
          </p>
        </div>
        <h3 className={styles.hbcuLeadSubhead}>
          Holding the work together.
        </h3>
        <div className={styles.cnDuties}>
          <article>
            <h3>Creative Direction</h3>
            <p>
              I established creative expectations for the experience and kept
              campaign deliverables consistent from first review through final
              frames.
            </p>
          </article>
          <article>
            <h3>Production Management</h3>
            <p>
              I balanced creative ambition with production resources, schedule,
              and delivery requirements so the work could meet a live
              entertainment window.
            </p>
          </article>
          <article>
            <h3>Cross-Functional Leadership</h3>
            <p>
              I coordinated creative disciplines and production partners through
              development, review, and final delivery.
            </p>
          </article>
          <article>
            <h3>Brand Stewardship</h3>
            <p>
              I protected character integrity as familiar personalities moved
              into sports, promotional, and entertainment formats.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="cn-stewardship">
        <p className={styles.kicker}>03 / Character Brand Stewardship</p>
        <h2 id="cn-stewardship" className={styles.chapterTitle}>
          Protecting what makes a character iconic.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Established characters arrive with a contract: personality,
            behavior, humor, and a visual identity audiences can recognize in a
            single frame. New environments only work when those qualities
            survive the move.
          </p>
          <p>
            I reviewed the work against that standard. Teen Titans GO! had to
            remain Teen Titans GO! on a broadcast desk. The All-Star identity
            had to feel like Cartoon Network, not a generic sports package.
            Approvals, format changes, and younger-audience entertainment all
            sat inside that same responsibility.
          </p>
        </div>
        <div className={styles.cnPair}>
          <figure>
            <Still
              src="/images/Selected%20Works/2x2selected_works/cartoon_network_allstardunk.webp"
              alt="Teen Titans GO! characters at the Cartoon Network NBA All-Star Slam Dunk Contest desk"
              width={1920}
              height={1080}
            />
            <figcaption className={styles.hbcuCaption}>
              Established characters held in a new sports environment, with
              personality and proportions kept intact.
            </figcaption>
          </figure>
          <figure>
            <Still
              src="/images/Behind%20The%20Scenes/slamdunk_cartoon_commercial_thumbnail.webp"
              alt="Cartoon Network NBA All-Star Slam Dunk Contest title animation"
              width={1920}
              height={1080}
            />
            <figcaption className={styles.hbcuCaption}>
              Brand identity for the Special Edition contest, built to read as
              Cartoon Network at broadcast scale.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="cn-allstar">
        <p className={styles.kicker}>04 / NBA All-Star</p>
        <h2 id="cn-allstar" className={styles.chapterTitle}>
          Where basketball meets animation.
        </h2>
        <p className={styles.hbcuSubhead}>
          Cartoon Network NBA All-Star Special Edition Slam Dunk Contest
        </p>
        <div className={styles.eraCopy}>
          <p>
            The creative opportunity was to bring established animated
            characters into a live sports environment and connect younger
            audiences with basketball through humor, storytelling, and
            entertainment.
          </p>
          <p>
            Live basketball does not wait for a storyboard. The work needed
            character motion, visual effects, and branded humor that could sit
            beside a dunk, a miss, or a moment nobody planned, while the
            broadcast remained a broadcast.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <figure className={styles.studyFigure}>
            <div className={styles.reelPlain}>
              <TrustedByVideo
                src="/videos/NBA-SLAM_Loop1%20(1).mp4"
                ariaLabel="NBA Slam Dunk animation loop with DC judges"
                frameRatio="16 / 9"
                honorReducedMotion
              />
            </div>
            <figcaption className={styles.hbcuCaption}>
              Judges’ desk loop. Familiar DC characters hold the contest frame
              so the sports environment still feels like Cartoon Network.
            </figcaption>
          </figure>
        </div>
        <div className={styles.cnPair}>
          {SUPPORTING_LOOPS.slice(0, 2).map((loop) => (
            <figure key={loop.src}>
              <div className={styles.reelPlain}>
                <TrustedByVideo
                  src={loop.src}
                  ariaLabel={loop.label}
                  frameRatio="16 / 9"
                  honorReducedMotion
                />
              </div>
              <figcaption className={styles.hbcuCaption}>{loop.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className={styles.cnPair}>
          {SUPPORTING_LOOPS.slice(2).map((loop) => (
            <figure key={loop.src}>
              <div className={styles.reelPlain}>
                <TrustedByVideo
                  src={loop.src}
                  ariaLabel={loop.label}
                  frameRatio="16 / 9"
                  honorReducedMotion
                />
              </div>
              <figcaption className={styles.hbcuCaption}>{loop.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="cn-development">
        <p className={styles.kicker}>05 / Creative Development</p>
        <h2 id="cn-development" className={styles.chapterTitle}>
          From concept to character performance.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The production path ran from the creative brief through concept,
            visual reference, animation review, partner feedback, and final
            delivery. The surviving materials show character performance and
            storyboard review inside the Teen Titans GO! takeover work.
          </p>
        </div>
        <div className={styles.cnWorkflow}>
          <article>
            <h3>Creative briefs</h3>
            <p>
              The brief was to bring Teen Titans GO! personality into
              professional basketball and keep the result unmistakably Cartoon
              Network.
            </p>
          </article>
          <article>
            <h3>Concept development</h3>
            <p>
              Concepts placed known characters in sports and promotional
              situations without rewriting who they were.
            </p>
          </article>
          <article>
            <h3>Storyboards and visual references</h3>
            <p>
              Storyboard boards in the takeover promo show the sequence,
              staging, and character action before finished animation.
            </p>
          </article>
          <article>
            <h3>Animation direction and review</h3>
            <p>
              I reviewed character performance, timing, and visual consistency
              so the finished motion stayed on-model and on-brand.
            </p>
          </article>
          <article>
            <h3>Stakeholder feedback</h3>
            <p>
              Review moved through Cartoon Network, the NBA, and the production
              partners responsible for the wider broadcast.
            </p>
          </article>
          <article>
            <h3>Final production and delivery</h3>
            <p>
              Delivery covered animation loops, promotional film, and broadcast
              design for the All-Star window.
            </p>
          </article>
        </div>
        <div className={styles.cnPair}>
          <figure>
            <Still
              src="/images/cartoon-network/cn-storyboard-review.jpg"
              alt="Teen Titans GO! storyboard review with Cartoon Network boards on the wall"
              width={1920}
              height={1080}
            />
            <figcaption className={styles.hbcuCaption}>
              Storyboard review from the Teen Titans GO! takeover promo.
            </figcaption>
          </figure>
          <figure>
            <Still
              src="/images/cartoon-network/cn-character-review.jpg"
              alt="Teen Titans GO! characters reviewing animation at a control desk"
              width={1920}
              height={1080}
            />
            <figcaption className={styles.hbcuCaption}>
              Character performance and review inside the same promotional
              world.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="cn-campaigns">
        <p className={styles.kicker}>06 / Integrated Campaigns</p>
        <h2 id="cn-campaigns" className={styles.chapterTitle}>
          One brand. Multiple experiences.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The Teen Titans GO! takeover promo carried the same characters
            across broadcast promotion and digital entertainment. The film
            moves through the Titans’ world, a control-room review, and
            on-screen promotional frames, including a Titans of Control
            presentation.
          </p>
          <p>
            I treated those surfaces as one brand experience: the humor,
            staging, and character behavior had to hold whether the audience
            met the work on television or in a promotional cut.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <div className={styles.reelPlain}>
            <TrustedByVideo
              src="/videos/cartoon_network_teen_titans_go_takeover_promo.mp4"
              poster="/videos/cartoon_network_teen_titans_go_takeover_promo-poster.jpg"
              ariaLabel="Teen Titans GO takeover promo"
              frameRatio="16 / 9"
              honorReducedMotion
            />
          </div>
          <p className={styles.hbcuCaption}>
            Teen Titans GO! takeover promo. Character-driven promotion across
            broadcast and digital entertainment.
          </p>
        </div>
      </section>

      <section
        className={styles.hbcuImpact}
        aria-labelledby="cn-impact"
      >
        <div className={styles.hbcuImpactInner}>
          <p className={`${styles.hbcuImpactKicker} ${styles.cnImpactKicker}`}>
            07 / Business &amp; Creative Impact
          </p>
          <h2 id="cn-impact" className={styles.hbcuImpactTitle}>
            Managing creativity at scale.
          </h2>
          <div className={styles.hbcuImpactCopy}>
            <p>
              Creative quality and financial accountability belong in the same
              conversation. At Primal Screen I managed a $3M budget while
              keeping production efficient, brand consistency intact, and
              partners aligned around the audience experience.
            </p>
            <p>
              That agency figure is broader than this Cartoon Network campaign.
              What the All-Star work demonstrates is the same operating
              discipline: protect the characters, coordinate the teams, and
              deliver entertainment that can survive a live window.
            </p>
          </div>
          <div className={`${styles.hbcuImpactMetrics} ${styles.cnImpactMetrics}`}>
            <p>
              <span>$3M</span>
              Budget managed at Primal Screen
            </p>
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="cn-close">
        <p className={styles.kicker}>08 / Closing</p>
        <h2 id="cn-close" className={styles.chapterTitle}>
          The responsibility behind the imagination.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Working with established characters taught me how to balance
            creative exploration with the responsibility of protecting a
            brand audiences already love. That experience continues to
            shape how I lead creative teams, develop original properties
            and build experiences across entertainment, products and
            interactive media.
          </p>
        </div>
        <div className={styles.hbcuCloseStill}>
          <Still
            src="/images/cartoon-network/cn-arena-characters.jpg"
            alt="Scooby-Doo, Shaggy, and a green Cartoon Network character holding snacks in a packed arena"
            width={1920}
            height={1080}
          />
        </div>
        <div className={styles.hbcuBack}>
          <p>
            <Link className={styles.textLink} href="/projects/caidens-courage">
              Explore original character development
              <span aria-hidden="true"> →</span>
            </Link>
          </p>
        </div>
      </section>

      <section className={styles.hbcuCredits} aria-label="Creative credits">
        <p className={styles.kicker}>Creative credits</p>
        <p>
          Tarus D. Stills — Interactive + Creative Experience Producer.
          Interactive and creative experience production for Cartoon Network’s
          NBA All-Star Slam Dunk Contest presented by Nike. Character animation,
          broadcast integration, and the wider production were the work of
          Cartoon Network, the NBA, and the production team.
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
