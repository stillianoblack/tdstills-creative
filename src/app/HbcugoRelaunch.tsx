import Link from "next/link";
import { EditorialLoop } from "./EditorialLoop";
import { HbcugoHeaderFilm } from "./HbcugoHeaderFilm";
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

function Partnership({
  relatedHref,
  relatedLabel,
  compact = false,
}: {
  relatedHref: string;
  relatedLabel: string;
  compact?: boolean;
}) {
  return (
    <>
      {compact ? (
        <section className={styles.hbcuCredits} aria-label="Creative credits">
          <p className={styles.kicker}>Creative Credits</p>
          <div className={styles.creditLines}>
            <p>Tarus D. Stills — Head of Product, Design &amp; Content</p>
            <p>Creative Agency — Ranger &amp; Fox</p>
            <p>
              Agency Contributions — Broadcast identity, motion design, live
              graphics and broadcast packaging.
            </p>
          </div>
        </section>
      ) : (
        <section className={styles.hbcuCredits} aria-label="Creative credits">
          <p className={styles.kicker}>Creative credits</p>
          <div className={styles.brandIntro}>
            <div className={styles.brandRow}>
              <p>My Role</p>
              <p>Head of Product, Design &amp; Content</p>
            </div>
            <div className={styles.brandRow}>
              <p>My Contributions</p>
              <p>
                Creative Direction · Experience Design · Design Leadership · Agency
                Partnerships · Streaming Innovation · Launch Execution
              </p>
            </div>
            <div className={styles.brandRow}>
              <p>Platforms</p>
              <p>Web · Mobile · Connected TV</p>
            </div>
            <div className={styles.brandRow}>
              <p>Creative Agency</p>
              <p>Ranger &amp; Fox</p>
            </div>
            <div className={styles.brandRow}>
              <p>Agency Contributions</p>
              <p>Broadcast Identity · Motion Design · Live Graphics · Broadcast Packaging</p>
            </div>
          </div>
        </section>
      )}
      <div className={styles.hbcuBack}>
        <p>
          <Link className={styles.textLink} href={relatedHref}>
            {relatedLabel}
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

export function HbcugoRelaunch() {
  return (
    <>
      <header className={styles.hbcuHeader}>
        <p className={styles.kicker}>
          Brand Development / Entertainment / Creative Leadership
        </p>
        <h1>HBCU GO.</h1>
        <p className={styles.hbcuDeck}>
          Building a digital home for HBCU sports and culture.
        </p>
        <div className={styles.eraCopy}>
          <p>
            As one of HBCU GO&apos;s earliest product and design hires, I helped
            shape how the brand reached audiences across streaming, digital media,
            and branded entertainment. My role brought together creative direction,
            product strategy, content, and technology to build a more connected
            experience for HBCU fans and communities.
          </p>
        </div>
        <div className={`${styles.brandIntro} ${styles.hbcuFacts}`}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Head of Product, Design &amp; Content</p>
          </div>
          <div className={styles.brandRow}>
            <p>Organization</p>
            <p>HBCU GO / Allen Media Group</p>
          </div>
          <div className={styles.brandRow}>
            <p>Timeline</p>
            <p>2022–2024</p>
          </div>
          <div className={styles.brandRow}>
            <p>Scope</p>
            <p>
              Brand Development, Creative Leadership, Streaming, Content Strategy
              &amp; Branded Entertainment
            </p>
          </div>
        </div>
        <div className={styles.reelPlain}>
          <HbcugoHeaderFilm
            src="/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4"
            poster="/images/hbcu-go/hbcugo_basketball_clip_02_poster.jpg"
            ariaLabel="HBCU GO Sports identity in a basketball arena"
            frameRatio="16 / 9"
          />
        </div>
      </header>

      <section className={styles.hbcuSection} aria-labelledby="opportunity-heading">
        <p className={styles.kicker}>01 / The Opportunity</p>
        <h2 id="opportunity-heading" className={styles.chapterTitle}>
          A platform for a culture.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            HBCU sports carry a powerful tradition of community, rivalry, music,
            and pride. The opportunity was to create a digital destination that
            could bring more of that experience to audiences wherever they watched.
          </p>
          <p>
            As the platform evolved, our challenge was to connect live sports,
            original programming, and cultural storytelling through a recognizable
            brand experience across multiple screens.
          </p>
        </div>
        <div className={styles.hbcuPair}>
          <figure>
            <Still
              src="/images/Selected%20Works/HBCUgo/LiveGameExperience%20.webp"
              alt="HBCU football broadcast with Claude Humphrey of Alabama A&M and live game statistics"
              width={1920}
              height={1080}
            />
          </figure>
          <figure>
            <Still
              src="/images/hbcu-go/hbcugo-marching-band.jpg"
              alt="HBCU marching band performing on the field during a SWAC football game"
              width={1920}
              height={1080}
            />
          </figure>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="leadership-heading">
        <p className={styles.kicker}>02 / Leadership</p>
        <h2 id="leadership-heading" className={styles.chapterTitle}>
          Leading the creative vision.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            As one of HBCU GO&apos;s earliest product and design hires, I helped
            shape the creative and digital direction of a growing entertainment
            brand. My responsibility was to connect the vision for the platform
            with the people, resources, and technology needed to bring it to life.
          </p>
          <p>
            I worked across design, engineering, content, marketing, and
            distribution, bringing internal teams and external creative partners
            together around shared priorities and a consistent audience
            experience.
          </p>
        </div>
        <div className={styles.hbcuLeadMetrics}>
          <p>
            <span>30+</span>
            Cross-functional collaborators
          </p>
          <p>
            <span>$7.5M</span>
            Budget managed
          </p>
        </div>
        <h3 className={styles.hbcuLeadSubhead}>Bringing the teams together.</h3>
        <div className={styles.hbcuDuties}>
          <article>
            <h3>Creative Leadership</h3>
            <p>
              I guided the visual direction of the digital experience, reviewed
              creative work, and helped maintain a consistent brand identity
              across platforms and content.
            </p>
          </article>
          <article>
            <h3>Cross-Functional Direction</h3>
            <p>
              I connected design, engineering, content, and distribution teams
              around shared priorities, translating creative decisions into
              coordinated execution.
            </p>
          </article>
          <article>
            <h3>Business &amp; Operations</h3>
            <p>
              I balanced creative ambitions with available resources, budget
              considerations, production timelines, and commercial priorities.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="brand-heading">
        <p className={styles.kicker}>03 / Brand Expression</p>
        <h2 id="brand-heading" className={styles.chapterTitle}>
          A brand in motion.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The energy of HBCU GO needed to translate from the stadium to the
            screen. We brought that energy into the audience experience through
            broadcast graphics, motion, branded content, and a consistent digital
            presentation.
          </p>
          <p>
            My focus was connecting these creative elements across the platform so
            that each interaction felt like part of the same entertainment brand.
          </p>
        </div>
        <div className={styles.hbcuPair}>
          <figure>
            <Still
              src="/images/hbcu-go/HBCUGO_Sizzle_2-still.jpg"
              alt="HBCU GO football helmet in the broadcast color language, developed by Ranger and Fox"
              width={800}
              height={450}
            />
          </figure>
          <figure>
            <Still
              src="/images/Selected%20Works/HBCUgo/FanEngagementMoments.webp"
              alt="HBCU GO Sports programming with Maria Taylor and Gus Johnson, presented by Meta"
              width={1920}
              height={1080}
            />
          </figure>
        </div>
        <div className={styles.hbcuMotion}>
          <TrustedByVideo
            src="/videos/hbcu-go/hbcugo-basketball-clip-01.mp4"
            poster="/images/hbcu-go/hbcugo-basketball-clip-01-still.jpg"
            ariaLabel="HBCU GO Sports identity in motion, developed by Ranger and Fox"
            frameRatio="16 / 9"
            honorReducedMotion
          />
        </div>
        <div className={styles.hbcuPair}>
          <figure>
            <Still
              src="/images/hbcu-go/hbcugo-basketball-clip-05-still.jpg"
              alt="HBCU GO Sports live scorebug during a Southern versus Texas Southern basketball broadcast"
              width={960}
              height={540}
            />
          </figure>
          <figure>
            <Still
              src="/images/hbcu-go/hbcugo-football-standings.jpg"
              alt="HBCU GO Sports SWAC football standings graphic"
              width={800}
              height={450}
            />
          </figure>
        </div>
        <div className={styles.hbcuNative}>
          <Still
            src="/images/hbcu-go/HBCUgo_Final_Logo.webp"
            alt="HBCU GO Sports logo and wordmark study, developed by Ranger and Fox"
            width={2560}
            height={1227}
          />
        </div>
        <p className={styles.hbcuCreditNote}>
          Broadcast identity, motion design, live graphics, and packaging were
          developed with Ranger &amp; Fox.
        </p>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="platform-heading">
        <p className={styles.kicker}>04 / Digital Experience</p>
        <h2 id="platform-heading" className={styles.chapterTitle}>
          One brand. Every screen.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            I led the design direction for a connected entertainment experience
            across mobile, web, and connected television. Working with design,
            engineering, content, and distribution teams, we explored how fans
            could discover games, follow their teams, and stay connected
            throughout the season.
          </p>
          <p>
            The experience needed to feel familiar across devices while respecting
            the different ways people navigate, watch, and interact with each
            screen.
          </p>
        </div>
        <p className={styles.hbcuPlatforms}>
          Roku · Apple TV · Fire TV · Web · Mobile
        </p>
        <div className={styles.hbcuJourney}>
          <Still
            src="/images/Selected%20Works/HBCUgo/experienceachitecture/Hbcugo_diagrams_mobile_journey.webp"
            alt="HBCU GO mobile audience journey across three phones: onboarding, an upcoming game, and live football with a Grambling and SCSU scoreboard, labeled Anticipation, Action, and Recap"
            width={1920}
            height={1080}
          />
        </div>
        <div className={styles.hbcuNative}>
          <Still
            src="/images/Selected%20Works/HBCUgo/HBCUGO_matchup.webp"
            alt="HBCU GO connected television experience showing the Bethune at Grambling matchup"
            width={1920}
            height={1080}
          />
        </div>
        <div className={styles.hbcuGallery}>
          <Still
            src="/images/Selected%20Works/HBCUgo/CulturalRelevance.webp"
            alt="HBCU GO live sports discovery with SWAC football matchups"
            width={1920}
            height={1080}
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/EventLandingPage.webp"
            alt="HBCU GO school schedule with live games, upcoming matchups, and replays"
            width={1920}
            height={1080}
          />
        </div>
        <div className={styles.hbcuDuties}>
          <article>
            <h3>Content Discovery</h3>
            <p>Live matchups, schedules, and programming in one place.</p>
          </article>
          <article>
            <h3>Live Viewing</h3>
            <p>Featured games lead directly into the live broadcast.</p>
          </article>
          <article>
            <h3>Cross-Platform Consistency</h3>
            <p>One sports identity across television, mobile, and web.</p>
          </article>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="ux-heading">
        <p className={styles.kicker}>05 / UX &amp; Interaction Design</p>
        <h2 id="ux-heading" className={styles.chapterTitle}>
          Designing the game-day experience.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            I led the design of a connected fan experience that brought together
            game discovery, live viewing, and team updates. We considered how fans
            would interact with HBCU GO before kickoff, throughout the game, and
            after the final whistle.
          </p>
        </div>
        <div className={styles.hbcuUxVideo}>
          <TrustedByVideo
            src="/videos/hbcugo-platform.mp4"
            poster="/videos/hbcugo-platform-poster.jpg"
            ariaLabel="HBCU GO web walkthrough of home, live sports discovery, schedules, on-demand, and search"
            frameRatio="16 / 9"
            honorReducedMotion
          />
          <p className={styles.hbcuCaption}>
            Web Experience. Exploring content and live broadcasts.
          </p>
        </div>
        <div className={styles.hbcuDuties}>
          <article>
            <h3>01 — Anticipation</h3>
            <p>
              Helping fans discover upcoming games, explore teams, and prepare for
              game day.
            </p>
          </article>
          <article>
            <h3>02 — Action</h3>
            <p>
              Bringing live programming and relevant game information into the
              viewing experience.
            </p>
          </article>
          <article>
            <h3>03 — Recap</h3>
            <p>Helping fans follow results and discover what comes next.</p>
          </article>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="ford-heading">
        <p className={styles.kicker}>06 / Branded Entertainment</p>
        <h2 id="ford-heading" className={styles.chapterTitle}>
          Accelerating Brilliance.
        </h2>
        <p className={styles.hbcuSubhead}>Ford × HBCU GO</p>
        <div className={styles.eraCopy}>
          <p>
            Through our collaboration with Ford, HBCU GO extended its storytelling
            into branded entertainment celebrating ambition, opportunity, and the
            impact of historically Black colleges and universities.
          </p>
          <p>
            I contributed to the initiative as part of HBCU GO&apos;s leadership
            team, collaborating with creative and production partners to connect
            the campaign with our broader audience and brand experience.
          </p>
          <p>
            The Emmy-winning Ford × HBCU GO campaign was made by a larger
            production team. I contributed to that collaboration.
          </p>
        </div>
        <div className={styles.youtube}>
          <iframe
            src="https://www.youtube-nocookie.com/embed/1m22K8_Cr84"
            title="Ford X HBCU GO, Accelerating Brilliance trailer"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
        <div className={styles.hbcuPair}>
          <figure>
            <Still
              src="/images/hbcu-go/ford-accelerating-brilliance-talent.jpg"
              alt="Accelerating Brilliance campaign still of a student speaking on campus"
              width={1280}
              height={720}
            />
          </figure>
          <figure>
            <Still
              src="/images/hbcu-go/ford-accelerating-brilliance-ford-wall.jpg"
              alt="Ford campaign wall with the HBCU pride message and Ford logo"
              width={1280}
              height={720}
            />
          </figure>
        </div>
        <div className={styles.creditLines}>
          <p>Tarus D. Stills — Head of Product, Design &amp; Content</p>
          <p>Contribution to Ford&apos;s Accelerating Brilliance campaign.</p>
        </div>
      </section>

      <section className={styles.hbcuImpact} aria-labelledby="impact-heading">
        <div className={styles.hbcuImpactInner}>
          <p className={styles.hbcuImpactKicker}>Business Impact</p>
          <h2 id="impact-heading" className={styles.hbcuImpactTitle}>
            From strategy to scale.
          </h2>
          <div className={styles.hbcuImpactCopy}>
            <p>
              As HBCU GO expanded its digital presence, our teams continued
              refining the relationship between programming, platform design,
              distribution, and audience engagement.
            </p>
            <p>
              During my tenure, the platform grew from approximately 50,000 to
              more than 200,000 monthly active users.
            </p>
          </div>
          <div className={styles.hbcuImpactMetrics}>
            <p>
              <span>
                50K <span className={styles.hbcuImpactArrow}>→</span> 200K+
              </span>
              Monthly active users
            </p>
            <p>
              <span>4×</span>
              Audience growth
            </p>
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="vision-heading">
        <p className={styles.kicker}>Creative Vision / Future Explorations</p>
        <h2 id="vision-heading" className={styles.chapterTitle}>
          Beyond the broadcast.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            As the platform evolved, I explored how personalization, intelligent
            content discovery, and real-time interaction could deepen the
            connection between fans and the teams they follow.
          </p>
          <p>
            These early concepts considered how HBCU GO could continue evolving
            into a more personal and participatory entertainment experience.
          </p>
        </div>
        <div className={styles.hbcuExplorations}>
          <article>
            <p className={styles.hbcuExploreIndex}>01</p>
            <h3>Personalized Storytelling</h3>
            <p>
              Content discovery shaped by individual interests, favorite teams,
              and viewing habits.
            </p>
          </article>
          <article>
            <p className={styles.hbcuExploreIndex}>02</p>
            <h3>AI-Driven Highlights</h3>
            <p>
              Dynamic programming concepts that surface memorable plays,
              game-changing moments, and relevant highlights.
            </p>
          </article>
          <article>
            <p className={styles.hbcuExploreIndex}>03</p>
            <h3>Interactive Fan Experiences</h3>
            <p>
              Live statistics, polls, and interactive experiences designed to
              bring fans closer to the game.
            </p>
          </article>
        </div>
        <div className={styles.hbcuCloseStill}>
          <Still
            src="/images/hbcu-go/hbcugo-stadium-jumbotron.jpg"
            alt="HBCU GO Sports doubleheader promotion on the arena jumbotron above the stands"
            width={4000}
            height={3000}
          />
        </div>
      </section>

      <Partnership
        compact
        relatedHref="/projects/cartoon-network"
        relatedLabel="Cartoon Network"
      />
    </>
  );
}

export function HbcugoFootball() {
  return (
    <>
      <header className={styles.hbcuHeader}>
        <p className={styles.kicker}>Creative Direction &amp; Streaming Innovation</p>
        <h1>HBCUgo Football</h1>
        <div className={styles.reelPlain}>
          <EditorialLoop
            src="/videos/hbcu-go/HBCUGO_Sizzle_2.mp4"
            poster="/images/hbcu-go/HBCUGO_Sizzle_2-still.jpg"
            label="HBCUgo football helmet motion, developed by Ranger & Fox"
            width={800}
            height={450}
          />
        </div>
      </header>

      <section className={styles.hbcuIntro} aria-labelledby="hbcu-football-heading">
        <h2 id="hbcu-football-heading" className={styles.chapterTitle}>
          A New Era for HBCU Football.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            As Head of Product, Design &amp; Content, I led the streaming experience
            and the agency partnership behind the inaugural football broadcast.
          </p>
        </div>
        <div className={styles.brandIntro}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Head of Product, Design &amp; Content</p>
          </div>
          <div className={styles.brandRow}>
            <p>Disciplines</p>
            <p>
              Creative Direction · Experience Design · Design Leadership · Streaming
              Innovation
            </p>
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="football-broadcast-heading">
        <h2 id="football-broadcast-heading" className={styles.chapterTitle}>
          The Broadcast Experience.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Developed by Ranger &amp; Fox, the inaugural football broadcast package
            celebrated the energy and cultural identity of HBCU sports through bold
            typography, motion branding, and a flexible live graphics system.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <EditorialLoop
            src="/videos/hbcu-go/HBCUGO_Sizzle_1.mp4"
            poster="/images/hbcu-go/HBCUGO_Sizzle_1-still.jpg"
            label="HBCUgo football motion branding, developed by Ranger & Fox"
            width={800}
            height={450}
          />
          <EditorialLoop
            src="/videos/hbcu-go/HBCUGO_Sizzle_logo.mp4"
            poster="/images/hbcu-go/HBCUGO_Sizzle_logo-still.jpg"
            label="HBCUgo logo animation, developed by Ranger & Fox"
            width={800}
            height={450}
          />
          <EditorialLoop
            src="/videos/hbcu-go/Insert_Package_3_football.mp4"
            poster="/images/hbcu-go/Insert_Package_3_football-still.jpg"
            label="HBCUgo football live graphics, developed by Ranger & Fox"
            width={800}
            height={450}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="football-platform-heading">
        <h2 id="football-platform-heading" className={styles.chapterTitle}>
          From Brand to Platform.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The same streaming experience, shaped for football across web, mobile,
            and connected TV.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <Still
            src="/images/Selected%20Works/HBCUgo/LiveGameExperience%20.webp"
            alt="HBCUgo football broadcast graphic"
            width={1920}
            height={1080}
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/CTVInterfaceSystem.webp"
            alt="HBCUgo connected TV search"
            width={1920}
            height={1080}
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/EventLandingPage.webp"
            alt="School-specific HBCUgo football schedule"
            width={1920}
            height={1080}
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/CTVNavigation.webp"
            alt="HBCUgo football content discovery"
            width={1920}
            height={1080}
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/FanEngagementMoments.webp"
            alt="HBCUgo branded sports programming"
            width={1920}
            height={1080}
          />
        </div>
      </section>

      <Partnership
        relatedHref="/projects/hbcu-go"
        relatedLabel="Explore HBCU GO"
      />
    </>
  );
}
