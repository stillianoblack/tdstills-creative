import Link from "next/link";
import { BrandEcosystem } from "./BrandEcosystem";
import { EditorialLoop } from "./EditorialLoop";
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

const AUDIENCE_SEGMENTS = [
  {
    id: "students",
    title: "Students",
    body: "Campus culture and representation.",
  },
  {
    id: "alumni",
    title: "Alumni",
    body: "Community, connection and institutional pride.",
  },
  {
    id: "fans",
    title: "Sports Fans",
    body: "Live sports and original entertainment.",
  },
  {
    id: "advertisers",
    title: "Advertisers",
    body: "Culturally relevant advertising and sponsorship opportunities.",
  },
  {
    id: "distribution",
    title: "Distribution Partners",
    body: "Differentiated programming and expanded audience reach.",
  },
] as const;

const AUDIENCE_SPOKES = [
  { id: "students", x1: 50, y1: 31, x2: 50, y2: 13 },
  { id: "alumni", x1: 39, y1: 38, x2: 30, y2: 30 },
  { id: "fans", x1: 61, y1: 38, x2: 70, y2: 30 },
  { id: "advertisers", x1: 39, y1: 58, x2: 30, y2: 66 },
  { id: "distribution", x1: 61, y1: 58, x2: 70, y2: 66 },
] as const;

function AudienceOrbit() {
  return (
    <figure className={styles.audienceOrbit} aria-label="HBCU GO audience ecosystem">
      <svg
        className={styles.audienceLines}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {AUDIENCE_SPOKES.map((spoke) => (
          <line
            key={spoke.id}
            x1={spoke.x1}
            y1={spoke.y1}
            x2={spoke.x2}
            y2={spoke.y2}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <img
        className={styles.audienceHub}
        src="/images/hbcu-go/hbcugo-logo.png"
        alt="HBCU GO"
        width={966}
        height={658}
      />
      <ul>
        {AUDIENCE_SEGMENTS.map((segment) => (
          <li key={segment.id} className={styles.audienceNode} data-id={segment.id}>
            <strong>{segment.title}</strong>
            <span>{segment.body}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function HbcugoRelaunch() {
  return (
    <>
      <header className={styles.hbcuHeader}>
        <p className={styles.kicker}>
          Brand Evolution · Creative Direction · Digital Entertainment
        </p>
        <h1>HBCU GO</h1>
        <div className={styles.eraCopy}>
          <p>
            Evolving a culturally significant media brand into a connected sports
            and entertainment ecosystem through broadcast identity, motion design,
            streaming products, and branded entertainment.
          </p>
        </div>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src="/videos/hbcugo-college-basketball.mp4"
            ariaLabel="HBCU GO basketball broadcast reel"
            honorReducedMotion
          />
        </div>
      </header>

      <section className={styles.hbcuIntro} aria-label="Project introduction">
        <div className={styles.brandIntro}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Head of Product, Design &amp; Content</p>
          </div>
          <div className={styles.brandRow}>
            <p>Organization</p>
            <p>Allen Media Group</p>
          </div>
          <div className={styles.brandRow}>
            <p>Period</p>
            <p>2022–2024</p>
          </div>
          <div className={styles.brandRow}>
            <p>Creative Scope</p>
            <p>
              Brand Evolution · Creative Direction · Broadcast Identity · Motion
              Design · Digital Experiences · Brand Partnerships
            </p>
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="hbcu-leadership-heading">
        <p className={styles.kicker}>Creative Leadership &amp; Brand Evolution</p>
        <h2 id="hbcu-leadership-heading" className={styles.chapterTitle}>
          Leading a new era for HBCUgo.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            As Head of Product &amp; Design, I led creative partnerships, brand
            evolution, and digital product development to expand HBCUgo&apos;s
            sports and entertainment experience across broadcast, web, mobile, and
            connected television.
          </p>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="origin-heading">
        <p className={styles.kicker}>The Starting Point</p>
        <h2 id="origin-heading" className={styles.chapterTitle}>
          Where the brand began.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            An established media brand with an opportunity to modernize its
            identity, expand its audience, and evolve its digital experience.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <Still
            src="/images/Selected%20Works/HBCUgo/legacyexperience.webp"
            alt="The original HBCU GO website, with its navigation, Education Trending programming grid, and original visual identity"
            width={5868}
            height={3354}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="hbcu-audience-heading">
        <p className={styles.kicker}>Audience Expansion Strategy</p>
        <h2 id="hbcu-audience-heading" className={styles.chapterTitle}>
          Beyond the campus.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Expanding HBCU GO into a connected sports, culture and entertainment
            platform.
          </p>
        </div>
        <AudienceOrbit />
      </section>

      <section className={styles.hbcuSection} aria-labelledby="transformation-heading">
        <p className={styles.kicker}>Brand Strategy &amp; Audience Growth</p>
        <h2 id="transformation-heading" className={styles.chapterTitle}>
          Built for the culture. Designed for growth.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Evolving HBCUgo into a connected sports and entertainment experience
            that expands the reach of HBCU culture across broadcast and digital
            platforms.
          </p>
        </div>
        <dl className={styles.campaignBrief}>
          <div>
            <dt>Brand Opportunity</dt>
            <dd>Modernize the brand while preserving its cultural identity.</dd>
          </div>
          <div>
            <dt>Audience Strategy</dt>
            <dd>
              Connect students, alumni, and sports fans through relevant content
              and accessible streaming experiences.
            </dd>
          </div>
          <div>
            <dt>Growth Strategy</dt>
            <dd>
              Expand reach through digital distribution, live sports, and
              commercial partnerships.
            </dd>
          </div>
        </dl>
        <div className={styles.hbcuStack}>
          <Still
            src="/images/Selected%20Works/HBCUgo/CulturalRelevance.webp"
            alt="The evolved HBCU GO connected TV experience, with live matchups and school identities"
            width={1920}
            height={1080}
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/EventLandingPage.webp"
            alt="An evolved HBCU GO school schedule with live games, upcoming matchups, and replays"
            width={1920}
            height={1080}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="identity-heading">
        <p className={styles.kicker}>Visual Identity</p>
        <h2 id="identity-heading" className={styles.chapterTitle}>
          One Brand. Multiple Expressions.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            A recognizable visual language connects the energy of collegiate sports
            with the cultural identity of HBCU GO, adapting across formats while
            maintaining a consistent brand foundation.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <Still
            src="/images/hbcu-go/HBCUgo_Final_Logo.webp"
            alt="HBCU GO Sports logo, the original shield beside a refined wordmark, developed by Ranger & Fox"
            width={2560}
            height={1227}
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/visualsystem.webp"
            alt="HBCU GO visual explorations in purple and gold gradients"
            width={5661}
            height={3543}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="broadcast-heading">
        <p className={styles.kicker}>Motion &amp; Broadcast</p>
        <h2 id="broadcast-heading" className={styles.chapterTitle}>
          An Identity in Motion.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The broadcast experience extends the HBCU GO identity through motion,
            storytelling, live-game graphics, and sport-specific visual expressions.
            Each touchpoint contributes to a consistent entertainment experience
            while capturing the distinct energy of basketball and football.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <Still
            src="/images/hbcu-go/HBCUGO_Sizzle_Update.webp"
            alt="HBCU GO Sports identity in a basketball arena, developed by Ranger & Fox"
            width={1920}
            height={1080}
          />
          <Still
            src="/images/hbcu-go/HBCUGO_Sizzle_2-still.jpg"
            alt="HBCU GO football helmet in the broadcast color language, developed by Ranger & Fox"
            width={800}
            height={450}
          />
          <EditorialLoop
            src="/videos/hbcu-go/hbcugo-basketball-clip-02.mp4"
            poster="/images/hbcu-go/hbcugo-basketball-clip-02-still.jpg"
            label="HBCU GO basketball sports opening, developed by Ranger & Fox"
            width={960}
            height={540}
          />
          <EditorialLoop
            src="/videos/hbcu-go/hbcugo-basketball-clip-05.mp4"
            poster="/images/hbcu-go/hbcugo-basketball-clip-05-still.jpg"
            label="HBCU GO basketball broadcast packaging, developed by Ranger & Fox"
            width={960}
            height={540}
          />
          <EditorialLoop
            src="/videos/hbcu-go/HBCUGO_Sizzle_1.mp4"
            poster="/images/hbcu-go/HBCUGO_Sizzle_1-still.jpg"
            label="HBCU GO football motion branding, developed by Ranger & Fox"
            width={800}
            height={450}
          />
          <EditorialLoop
            src="/videos/hbcu-go/Insert_Package_3_football.mp4"
            poster="/images/hbcu-go/Insert_Package_3_football-still.jpg"
            label="HBCU GO football live graphics, developed by Ranger & Fox"
            width={800}
            height={450}
          />
        </div>
        <p className={styles.hbcuContinue}>
          <Link className={styles.textLink} href="/projects/hbcu-go-football">
            Explore the Football Broadcast Experience
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="platform-heading">
        <p className={styles.kicker}>Digital Brand Experience</p>
        <h2 id="platform-heading" className={styles.chapterTitle}>
          From Brand to Platform.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The HBCU GO identity extends beyond broadcast into a connected digital
            ecosystem. Streaming interfaces, content discovery, university-specific
            experiences, and connected television applications bring the brand into
            the everyday lives of its audience.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <TrustedByVideo
            src="/videos/hbcugo-platform.mp4"
            ariaLabel="HBCU GO streaming experience across the platform"
            honorReducedMotion
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/CTVInterfaceSystem.webp"
            alt="HBCU GO connected TV search interface"
            width={1920}
            height={1080}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="ecosystem-heading">
        <p className={styles.kicker}>Brand Ecosystem</p>
        <h2 id="ecosystem-heading" className={styles.chapterTitle}>
          A Connected Brand Experience.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            A cohesive creative vision connecting entertainment, technology,
            culture, and commercial partnerships across the HBCU GO ecosystem.
          </p>
        </div>
        <BrandEcosystem />
      </section>

      <section className={styles.hbcuSection} aria-labelledby="ford-heading">
        <p className={styles.kicker}>Brand Partnerships</p>
        <h2 id="ford-heading" className={`${styles.chapterTitle} ${styles.fordTitle}`}>
          Culture Meets Commerce.
        </h2>
        <p className={styles.hbcuSubhead}>Ford × HBCU GO, Accelerating Brilliance</p>
        <div className={styles.eraCopy}>
          <p>
            Celebrating HBCU culture and talent through branded entertainment,
            connecting cultural storytelling with meaningful commercial partnerships.
          </p>
          <p>Emmy Award Winner — Ford × HBCU GO, Accelerating Brilliance.</p>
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
      </section>

      <section className={styles.hbcuSection} aria-labelledby="impact-heading">
        <p className={styles.kicker}>Brand &amp; Business Impact</p>
        <h2 id="impact-heading" className={styles.chapterTitle}>
          Beyond the Brand.
        </h2>
        <div className={styles.hbcuMetrics}>
          <article>
            <p className={styles.hbcuMetricValue}>$7.5M</p>
            <p>Budget managed across creative resources, production, and partnerships.</p>
          </article>
          <article>
            <p className={styles.hbcuMetricValue}>4×</p>
            <p>
              Monthly audience growth from 50K to 200K+ monthly active users during
              platform expansion. An organizational outcome.
            </p>
          </article>
          <article>
            <p className={styles.hbcuMetricValue}>Multi-platform</p>
            <p>Web, mobile and connected television.</p>
          </article>
          <article>
            <p className={styles.hbcuMetricValue}>Emmy-winning</p>
            <p>Contribution to Ford&apos;s Accelerating Brilliance campaign.</p>
          </article>
          <article>
            <p className={styles.hbcuMetricValue}>30+</p>
            <p>Cross-functional collaborators across product, design, engineering, content, and broadcast.</p>
          </article>
          <article>
            <p className={styles.hbcuMetricValue}>29%</p>
            <p>
              Year-over-year growth attributed to The Culture Rebuild. Separate from
              the 50K to 200K+ monthly active user range.
            </p>
          </article>
        </div>
      </section>

      <Partnership
        compact
        relatedHref="/projects/hbcu-go-football"
        relatedLabel="Explore the Football Broadcast Experience"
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
