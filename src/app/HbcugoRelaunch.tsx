import Link from "next/link";
import { EditorialLoop } from "./EditorialLoop";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

const RANGER_FOX = "https://rangerandfox.studio/work/hbcugo-2022-football";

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

function Partnership({ relatedHref, relatedLabel }: { relatedHref: string; relatedLabel: string }) {
  return (
    <>
      <section className={styles.hbcuCredits} aria-label="Creative credits">
        <p className={styles.kicker}>Creative credits</p>
        <div className={styles.brandIntro}>
          <div className={styles.brandRow}>
            <p>My Role</p>
            <p>Head of Product &amp; Design</p>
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
      <div className={styles.hbcuBack}>
        <p>
          <a
            className={styles.textLink}
            href={RANGER_FOX}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ranger &amp; Fox agency case study
            <span aria-hidden="true"> →</span>
            <span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </p>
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
        <p className={styles.kicker}>Creative Direction &amp; Streaming Innovation</p>
        <h1>HBCUgo Basketball</h1>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src="/videos/hbcugo-college-basketball.mp4"
            ariaLabel="HBCUgo basketball broadcast reel"
            honorReducedMotion
          />
        </div>
      </header>

      <section className={styles.hbcuIntro} aria-labelledby="hbcu-era-heading">
        <h2 id="hbcu-era-heading" className={styles.chapterTitle}>
          A New Era for HBCUgo.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            As Head of Product &amp; Design, I led creative direction, digital
            experience design, and agency partnerships to bring the HBCU basketball
            experience to life across broadcast and streaming platforms.
          </p>
          <p>
            I designed interactive experiences and led a multidisciplinary design
            team across web, mobile, and connected TV, while partnering with
            external creative agencies and production vendors to deliver a cohesive
            sports entertainment experience.
          </p>
        </div>
        <div className={styles.brandIntro}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Head of Product &amp; Design</p>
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

      <div className={styles.hbcuStack}>
        <Still
          src="/images/hbcu-go/HBCUGO_Sizzle_Update.webp"
          alt="HBCU GO Sports identity in a basketball arena, developed by Ranger & Fox"
          width={1920}
          height={1080}
        />
      </div>

      <section className={styles.hbcuSection} aria-labelledby="platform-heading">
        <h2 id="platform-heading" className={styles.chapterTitle}>
          From Brand to Platform.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            I led the creative direction and experience design of HBCUgo&apos;s
            digital platforms, translating the energy and cultural identity of live
            sports into interactive streaming experiences across web, mobile, and
            connected TV.
          </p>
          <p>
            My responsibilities included hands-on design, design team leadership,
            visual direction, and cross-functional collaboration.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <TrustedByVideo
            src="/videos/hbcugo-platform.mp4"
            ariaLabel="HBCUgo streaming experience across the platform"
            honorReducedMotion
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/CTVInterfaceSystem.webp"
            alt="HBCUgo connected TV search interface"
            width={1920}
            height={1080}
          />
          <Still
            src="/images/Selected%20Works/HBCUgo/CulturalRelevance.webp"
            alt="HBCUgo cultural presentation on connected TV"
            width={1920}
            height={1080}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="broadcast-heading">
        <h2 id="broadcast-heading" className={styles.chapterTitle}>
          The Broadcast Experience.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The broadcast package captured the energy and cultural identity of HBCU
            basketball through dynamic motion graphics, sports openings, and a
            cohesive on-air visual experience.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <EditorialLoop
            src="/videos/hbcu-go/hbcugo-basketball-clip-01.mp4"
            poster="/images/hbcu-go/hbcugo-basketball-clip-01-still.jpg"
            label="HBCUgo basketball brand identity in motion, developed by Ranger & Fox"
            width={960}
            height={540}
          />
          <EditorialLoop
            src="/videos/hbcu-go/hbcugo-basketball-clip-02.mp4"
            poster="/images/hbcu-go/hbcugo-basketball-clip-02-still.jpg"
            label="HBCUgo basketball sports opening, developed by Ranger & Fox"
            width={960}
            height={540}
          />
          <EditorialLoop
            src="/videos/hbcu-go/hbcugo-basketball-clip-05.mp4"
            poster="/images/hbcu-go/hbcugo-basketball-clip-05-still.jpg"
            label="HBCUgo basketball broadcast packaging, developed by Ranger & Fox"
            width={960}
            height={540}
          />
        </div>
      </section>

      <div className={styles.hbcuStack}>
        <Still
          src="/images/hbcu-go/HBCUgo_Final_Logo.webp"
          alt="HBCU GO Sports logo, original mark beside a text refinement, developed by Ranger & Fox"
          width={2560}
          height={1227}
        />
      </div>

      <section className={styles.hbcuSection} aria-labelledby="ford-heading">
        <p className={styles.kicker}>Branded Entertainment</p>
        <h2 id="ford-heading" className={`${styles.chapterTitle} ${styles.fordTitle}`}>
          Ford X HBCUgo
        </h2>
        <p className={styles.hbcuSubhead}>Accelerating Brilliance</p>
        <div className={styles.eraCopy}>
          <p>
            A branded entertainment partnership celebrating HBCU culture, talent,
            and storytelling.
          </p>
          <p>
            Emmy Award Winner — Ford x HBCU GO, for the branded commercial and
            narrative series.
          </p>
        </div>
        <div className={styles.youtube}>
          <iframe
            src="https://www.youtube-nocookie.com/embed/1m22K8_Cr84"
            title="Ford X HBCUgo, Accelerating Brilliance trailer"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </section>

      <Partnership
        relatedHref="/projects/hbcu-go-football"
        relatedLabel="Explore HBCUgo Football"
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
            As Head of Product &amp; Design, I led the creative direction and design
            of HBCUgo&apos;s streaming experience across web, mobile, and connected
            TV, helping establish a digital destination for HBCU sports and culture.
          </p>
          <p>
            Alongside leading the internal design team, I managed creative agency
            relationships and coordinated vendor delivery to support the launch of
            the inaugural football broadcast package and streaming experience.
          </p>
        </div>
        <div className={styles.brandIntro}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Head of Product &amp; Design</p>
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
            I led the creative direction and experience design of HBCUgo&apos;s
            digital platforms, translating the energy and cultural identity of live
            sports into interactive streaming experiences across web, mobile, and
            connected TV.
          </p>
          <p>
            My responsibilities included hands-on design, design team leadership,
            visual direction, and cross-functional collaboration.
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
        relatedLabel="Explore HBCUgo Basketball"
      />
    </>
  );
}
