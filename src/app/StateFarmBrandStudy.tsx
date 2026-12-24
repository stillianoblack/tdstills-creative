import Link from "next/link";
import { TrustedByVideo } from "./TrustedByVideo";
import { StateFarmStill } from "./StateFarmStill";
import styles from "./creative.module.css";
import study from "./state-farm-brand.module.css";

export function StateFarmBrandStudy() {
  return (
    <div className={study.study}>
      <header className={study.header}>
        <p className={styles.kicker}>
          Creative Direction / Motion Design / Digital Experiences
        </p>
        <h1>State Farm</h1>
        <p className={study.deck}>
          Creative Direction, Digital Experiences &amp; Motion Design
        </p>
        <div className={study.copy}>
          <p>
            My work at State Farm brought together customer journey strategy,
            digital design and motion graphics. I contributed to how the brand
            communicated across customer-facing digital experiences and internal
            technology environments.
          </p>
          <p>
            Led a multidisciplinary team of three designers and two content
            strategists.
          </p>
        </div>
        <div className={study.facts}>
          <div className={study.fact}>
            <p>Role</p>
            <p>Principal User Experience Architect</p>
          </div>
          <div className={study.fact}>
            <p>Leadership</p>
            <p>
              Led a multidisciplinary team of three designers and two content
              strategists across customer-facing digital experiences.
            </p>
          </div>
          <div className={study.fact}>
            <p>Motion design</p>
            <p>
              Individually designed branded motion graphics for State Farm&apos;s
              Atlanta digital technology team and large-format workplace
              displays.
            </p>
          </div>
        </div>
      </header>

      <section className={study.section} aria-labelledby="sf-environmental">
        <h2 id="sf-environmental">Bringing digital disciplines to life.</h2>
        <div className={study.sectionCopy}>
          <p>
            I developed branded motion graphics for State Farm&apos;s Atlanta
            digital technology team, translating the organization&apos;s
            disciplines into animated visual experiences for large-format
            workplace displays and internal communications.
          </p>
        </div>
        <div className={`${styles.reelPlain} ${study.heroFilm}`}>
          <TrustedByVideo
            src="/videos/state-farm-environmental-motion/WelcomeScreen-ISD-1080p.mp4"
            poster="/videos/state-farm-environmental-motion/WelcomeScreen-ISD-poster.webp"
            ariaLabel="State Farm environmental motion graphics for Atlanta workplace displays"
          />
        </div>
        <div className={study.stillPair}>
          <StateFarmStill
            src="/images/state-farm/environmental-web-applications-1280.webp"
            srcSet="/images/state-farm/environmental-web-applications-828.webp 828w, /images/state-farm/environmental-web-applications-1280.webp 1280w, /images/state-farm/environmental-web-applications.webp 1920w"
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="Workplace display still showing a monitor graphic labeled Web Applications."
            caption="Web Applications, from the environmental motion film."
            width={1280}
            height={720}
          />
          <StateFarmStill
            src="/images/state-farm/environmental-systems-1280.webp"
            srcSet="/images/state-farm/environmental-systems-828.webp 828w, /images/state-farm/environmental-systems-1280.webp 1280w, /images/state-farm/environmental-systems.webp 1920w"
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="Workplace display still showing a browser window graphic and the word Systems."
            caption="Systems, from the same workplace display sequence."
            width={1280}
            height={720}
          />
        </div>
      </section>

      <section className={study.section} aria-labelledby="sf-journey">
        <p className={styles.kicker}>CREATIVE STRATEGY</p>
        <h2 id="sf-journey">
          Understanding the journey before designing the experience.
        </h2>
        <div className={study.sectionCopy}>
          <p>
            My work began with understanding how customers moved through the
            insurance shopping experience. Mapping their needs across discovery,
            consideration, quoting and purchase helped inform how information
            and visual communication could support each stage.
          </p>
        </div>
        <StateFarmStill
          src="/images/state-farm/auto-insurance-shopping-journey-1920.webp"
          srcSet="/images/state-farm/auto-insurance-shopping-journey-828.webp 828w, /images/state-farm/auto-insurance-shopping-journey-1280.webp 1280w, /images/state-farm/auto-insurance-shopping-journey-1920.webp 1920w"
          sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
          alt="Auto Insurance Shopping Journey map showing customer movement across discovery, consideration, quoting, and purchase."
          caption="The Auto Insurance Shopping Journey maps customer needs and channel handoffs across the shopping experience."
          width={1920}
          height={1089}
        />
      </section>

      <section className={study.section} aria-labelledby="sf-interface">
        <h2 id="sf-interface">A connected digital brand experience.</h2>
        <div className={study.sectionCopy}>
          <p>
            Customer-facing interfaces used visual hierarchy, brand consistency
            and digital storytelling to keep insurance, claims, and account
            tasks recognizable across desktop and mobile touchpoints.
          </p>
        </div>
        <div className={study.stillPair}>
          <StateFarmStill
            src="/images/state-farm/claims-landing-display.webp"
            srcSet="/images/state-farm/claims-landing-display-828.webp 828w, /images/state-farm/claims-landing-display.webp 1200w"
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="State Farm Claims desktop landing page with a clear process, primary actions, and claim categories."
            caption="Claims landing page, organized around a clear next step."
            width={1200}
            height={1500}
          />
          <StateFarmStill
            src="/images/state-farm/mystatefarm-desktop-display.webp"
            srcSet="/images/state-farm/mystatefarm-desktop-display-828.webp 828w, /images/state-farm/mystatefarm-desktop-display.webp 1400w"
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="My State Farm desktop account experience showing bills, claims, and account tools."
            caption="My State Farm account experience, a customer-facing desktop touchpoint."
            width={1400}
            height={1633}
          />
        </div>
        <StateFarmStill
          src="/images/state-farm/claims-mobile.webp"
          srcSet="/images/state-farm/claims-mobile-828.webp 828w, /images/state-farm/claims-mobile.webp 1280w"
          sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
          alt="State Farm mobile account screens showing bills, claims, roadside assistance, and a vehicle loan."
          caption="Mobile account compositions carrying the same hierarchy and brand language."
          width={1280}
          height={1317}
        />
      </section>

      <section className={study.section} aria-labelledby="sf-motion">
        <h2 id="sf-motion">Giving the brand a sense of movement.</h2>
        <div className={study.sectionCopy}>
          <p>
            These Book of Business animations show motion used for visual
            feedback, interface transitions, and brand expression. They are
            separate from the workplace display film above.
          </p>
        </div>
        <div className={study.motionPair}>
          <figure className={study.motionItem}>
            <div className={study.motionFrame}>
              <TrustedByVideo
                src="/videos/state-farm-brand-experience/book-of-business-demo-1.mp4"
                poster="/videos/state-farm-brand-experience/book-of-business-demo-1-poster.webp"
                ariaLabel="Book of Business animation of a phone preparing, populating, and completing a State Farm mobile experience"
                frameRatio="500 / 376"
              />
            </div>
            <figcaption className={study.caption}>
              A phone sequence moves through preparing, populating, and complete
              states, using motion as interface feedback.
            </figcaption>
          </figure>
          <figure className={study.motionItem}>
            <div className={study.motionFrame}>
              <TrustedByVideo
                src="/videos/state-farm-brand-experience/book-of-business-demo-4.mp4"
                poster="/videos/state-farm-brand-experience/book-of-business-demo-4-poster.webp"
                ariaLabel="Book of Business animation of a State Farm mobile login dialog"
                frameRatio="500 / 376"
              />
            </div>
            <figcaption className={study.caption}>
              A login dialog appears, fills, and closes, using a short
              transition to confirm the action.
            </figcaption>
          </figure>
        </div>
        <p>
          <Link className={styles.textLink} href="/projects">
            All projects
          </Link>
        </p>
      </section>
    </div>
  );
}
