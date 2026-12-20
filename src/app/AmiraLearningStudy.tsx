import Link from "next/link";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

const BASE = "/images/Selected%20Works/Amira";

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

export function AmiraLearningStudy() {
  return (
    <>
      <header className={styles.hbcuHeader}>
        <p className={styles.kicker}>
          Creative Direction / Interactive Storytelling / Educational Technology
        </p>
        <h1>Amira Learning.</h1>
        <p className={styles.hbcuDeck}>Making learning feel like play.</p>
        <div className={styles.eraCopy}>
          <p>
            I led a multidisciplinary creative team bringing characters,
            interactive games and animated storytelling into an AI-powered
            literacy experience. Working across creative direction, production
            design and engineering, we developed experiences that made reading
            practice more engaging and approachable for young learners.
          </p>
        </div>
        <div className={`${styles.brandIntro} ${styles.hbcuFacts}`}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>UX &amp; Interactive Creative Director</p>
          </div>
          <div className={styles.brandRow}>
            <p>Organization</p>
            <p>Primal Screen / Amira Learning</p>
          </div>
          <div className={styles.brandRow}>
            <p>Disciplines</p>
            <p>
              Creative Direction · Character Development · Game Design ·
              Interactive Storytelling · Animation · Educational Technology
            </p>
          </div>
        </div>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src="/videos/AmiraLearning.mp4"
            poster="/videos/AmiraLearning-poster.jpg"
            ariaLabel="Amira Learning cinematic introduction"
            frameRatio="16 / 9"
            honorReducedMotion
          />
        </div>
        <p className={styles.hbcuLiveSite}>
          <a
            className={styles.liveLink}
            href="https://www.amiralearning.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Live Site <span aria-hidden="true">↗</span>
            <span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </p>
      </header>

      <section className={styles.hbcuSection} aria-labelledby="amira-challenge">
        <p className={styles.kicker}>01 / The Challenge</p>
        <h2 id="amira-challenge" className={styles.chapterTitle}>
          Helping children find confidence in reading.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            AI-supported reading practice can feel clinical if the experience
            around it is cold, corrective, or hard to enter. The creative
            challenge was to make that support approachable, engaging, and
            emotionally supportive for children.
          </p>
          <p>
            Young learners needed a world they wanted to return to: characters
            with personality, feedback that felt encouraging, and interactions
            that made practice feel closer to play than to a test.
          </p>
        </div>
        <div className={styles.hbcuNative}>
          <Still
            src={`${BASE}/AmiraLearning_DarkPanel.webp`}
            alt="Amira Learning reading experience across tablet and phone, with character feedback and a child using the app"
            width={2014}
            height={878}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="amira-leadership">
        <p className={styles.kicker}>02 / Creative Leadership</p>
        <h2 id="amira-leadership" className={styles.chapterTitle}>
          Building the team behind the experience.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            I led a coordinated multidisciplinary creative production team across
            six disciplines: game designers, production designers, art directors,
            interactive creative direction, software engineers developing games,
            and motion graphics artists.
          </p>
          <p>
            The work only held together when those disciplines shared one
            experience. Character, interface, gameplay, and motion had to feel
            like the same world a child was reading inside.
          </p>
        </div>
        <div className={`${styles.hbcuLeadMetrics} ${styles.hbcuLeadMetricsWrap}`}>
          <p>
            <span>$250K</span>
            Approximately $250,000 initial production budget
          </p>
          <p>
            <span>Multimillion-dollar</span>
            Expanded production scope
          </p>
        </div>
        <p className={styles.hbcuCreditNote}>
          The expanded figure describes production scope. It is not company
          revenue or investment capital.
        </p>
        <div className={styles.hbcuDuties}>
          <article>
            <h3>Game and Interaction</h3>
            <p>
              Game designers and software engineers developed playable reading
              experiences with clear goals, feedback, and return moments.
            </p>
          </article>
          <article>
            <h3>Art and Production</h3>
            <p>
              Production designers and art directors held the visual world,
              character language, and production quality across the experience.
            </p>
          </article>
          <article>
            <h3>Motion and Direction</h3>
            <p>
              Motion graphics artists and interactive creative direction kept
              timing, performance, and storytelling consistent from scene to
              scene.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="amira-character">
        <p className={styles.kicker}>03 / Character Development</p>
        <h2 id="amira-character" className={styles.chapterTitle}>
          Giving learning a personality.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Characters gave the learning experience a face, a voice, and a sense
            of timing. Personality, performance, and visual storytelling helped
            children stay with a reading moment instead of withdrawing from it.
          </p>
        </div>
        <div className={styles.hbcuMotion}>
          <TrustedByVideo
            src="/videos/DrBackfire_Character.mp4"
            poster="/videos/DrBackfire_Character-poster.jpg"
            ariaLabel="Dr. Backfire character performance in a workshop"
            frameRatio="16 / 9"
            honorReducedMotion
          />
          <p className={styles.hbcuCaption}>
            Dr. Backfire. Character performance, workshop setting, and comic
            timing used to give the learning world a distinct personality.
          </p>
        </div>
        <div className={`${styles.hbcuPair} ${styles.hbcuPairContain}`}>
          <figure>
            <Still
              src={`${BASE}/CharacterTakeaways.webp`}
              alt="Amira character development notes with villain, minion, and personality studies"
              width={2180}
              height={1232}
            />
            <figcaption className={styles.hbcuCaption}>
              Character takeaways. Observation and recommendation used to shape
              villains, minions, and readable personality.
            </figcaption>
          </figure>
          <figure>
            <div className={styles.reelPlain}>
              <TrustedByVideo
                src="/videos/Amira_Dance_Chicken.mp4"
                poster="/videos/Amira_Dance_Chicken-poster.jpg"
                ariaLabel="Amira character celebration animation"
                frameRatio="16 / 9"
                honorReducedMotion
              />
            </div>
            <figcaption className={styles.hbcuCaption}>
              Celebration beat. Character animation used to mark progress with
              warmth rather than a generic reward screen.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="amira-games">
        <p className={styles.kicker}>04 / Interactive Game Development</p>
        <h2 id="amira-games" className={styles.chapterTitle}>
          Learning through interaction.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Games gave reading practice a mechanic, a goal, and a reason to
            continue. Creative and engineering teams worked together so feedback,
            animation, and interaction arrived as one playable moment.
          </p>
        </div>
        <div className={styles.hbcuMotion}>
          <TrustedByVideo
            src="/videos/catch-that-bot-title-card.mp4"
            poster="/videos/catch-that-bot-title-card-poster.jpg"
            ariaLabel="Catch That Bot title card"
            frameRatio="16 / 9"
            honorReducedMotion
          />
          <p className={styles.hbcuCaption}>
            Catch That Bot! Title sequence introducing a character-led game
            world before play begins.
          </p>
        </div>
        <div className={`${styles.hbcuPair} ${styles.hbcuPairContain}`}>
          <figure>
            <Still
              src={`${BASE}/Gameplayatmosphere.webp`}
              alt="Amira interactive world map and gameplay environment"
              width={2048}
              height={1536}
            />
            <figcaption className={styles.hbcuCaption}>
              Gameplay atmosphere. A world map that turns progress into a place
              children can move through.
            </figcaption>
          </figure>
          <figure>
            <Still
              src={`${BASE}/Progressiontension.webp`}
              alt="Sam and Gram character-driven reading interface"
              width={2048}
              height={1536}
            />
            <figcaption className={styles.hbcuCaption}>
              Progression and feedback. Character response used to keep a
              reading session emotionally legible.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="amira-campaign">
        <p className={styles.kicker}>05 / Campaign Execution</p>
        <h2 id="amira-campaign" className={styles.chapterTitle}>
          Extending the experience beyond the classroom.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Vertical campaign films carried the same characters and learning
            moments into short, mobile-first stories. The work kept the
            experience recognizable outside a classroom session.
          </p>
        </div>
        <div className={styles.studyVerticals}>
          <figure>
            <TrustedByVideo
              src="/videos/Amira_Marketing_9x16_1.mp4"
              poster="/videos/Amira_Marketing_9x16_1-poster.jpg"
              ariaLabel="Amira campaign film: Look what I did in Amira today"
              frameRatio="3 / 4"
              honorReducedMotion
            />
            <figcaption className={styles.hbcuCaption}>
              Look what I did in Amira today. Student celebration loop.
            </figcaption>
          </figure>
          <figure>
            <TrustedByVideo
              src="/videos/Amira_Marketing_9x16_2.mp4"
              poster="/videos/Amira_Marketing_9x16_2-poster.jpg"
              ariaLabel="Amira campaign film: Listen"
              frameRatio="3 / 4"
              honorReducedMotion
            />
            <figcaption className={styles.hbcuCaption}>
              Listen. Voice-assisted reading interaction.
            </figcaption>
          </figure>
          <figure>
            <TrustedByVideo
              src="/videos/Amira_Marketing_9x16_3.mp4"
              poster="/videos/Amira_Marketing_9x16_3-poster.jpg"
              ariaLabel="Amira campaign film: character celebration"
              frameRatio="3 / 4"
              honorReducedMotion
            />
            <figcaption className={styles.hbcuCaption}>
              Character celebration. A short vertical beat built around a
              playful learning companion.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.hbcuImpact} aria-labelledby="amira-reach">
        <div className={styles.hbcuImpactInner}>
          <p className={styles.hbcuImpactKicker}>06 / Platform Reach</p>
          <h2 id="amira-reach" className={styles.hbcuImpactTitle}>
            An experience built to reach young readers.
          </h2>
          <div className={styles.hbcuImpactCopy}>
            <p>
              The figures below describe broader Amira Learning platform reach.
              They are not personal acquisition results, and they are not the
              reach of a specific game I directed.
            </p>
          </div>
          <div className={styles.hbcuImpactMetrics}>
            <p>
              <span>4M+</span>
              Students reached worldwide
            </p>
            <p>
              <span>2,000+</span>
              Schools worldwide
            </p>
          </div>
          <div className={styles.hbcuImpactContext}>
            <p className={styles.hbcuImpactKicker}>Platform context</p>
            <p>
              Amira Learning reports this adoption as the wider platform&apos;s
              reach among students and schools. It is company and platform
              context for the environment this creative work entered.
            </p>
            <p>
              <a
                className={styles.hbcuImpactLink}
                href="https://amiralearning.com/newsroom/northern-ireland-research-partnership"
                target="_blank"
                rel="noopener noreferrer"
              >
                Amira Learning newsroom
                <span aria-hidden="true"> ↗</span>
                <span className={styles.srOnly}> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="amira-recognition">
        <p className={styles.kicker}>07 / Recognition</p>
        <h2 id="amira-recognition" className={styles.chapterTitle}>
          Recognized for innovation in learning.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The following honors belong to Amira Learning as company and platform
            recognition. They are not presented as personal awards.
          </p>
        </div>
        <ul className={styles.studyRecognition}>
          <li>TIME — Best Inventions of 2021</li>
          <li>Forbes — AI 50, 2022</li>
          <li>Tech &amp; Learning — Awards of Excellence, Best of 2021</li>
          <li>SXSW EDU — Launch Competition Finalist, 2019</li>
        </ul>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="amira-close">
        <p className={styles.kicker}>08 / Closing</p>
        <h2 id="amira-close" className={styles.chapterTitle}>
          Creating experiences children want to return to.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Directing this work meant leading creative teams across
            entertainment, educational technology, and interactive storytelling.
            The measure I still care about is simple: whether a child wants to
            come back, feel capable, and keep reading.
          </p>
        </div>
        <p className={styles.hbcuLiveSite}>
          <a
            className={styles.liveLink}
            href="https://www.amiralearning.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Amira Learning <span aria-hidden="true">↗</span>
            <span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </p>
      </section>

      <div className={styles.hbcuBack}>
        <p>
          <Link
            className={styles.textLink}
            href="/projects/caidens-courage-interactive"
          >
            Focus Flame Academy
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
