import Link from "next/link";
import { TrustedByVideo } from "./TrustedByVideo";
import { StateFarmStill } from "./StateFarmStill";
import { StateFarmNavShowcase } from "./StateFarmNavShowcase";
import styles from "./creative.module.css";
import study from "./state-farm-brand.module.css";

const architecture = "/images/state-farm/architecture";

const navSlides = [
  {
    id: "insurance",
    label: "Insurance",
    src: `${architecture}/insurance-nav-1280.webp`,
    srcSet: `${architecture}/insurance-nav-828.webp 828w, ${architecture}/insurance-nav-1280.webp 1280w, ${architecture}/insurance-nav-1920.webp 1920w`,
    enlargeSrc: `${architecture}/insurance-nav.webp`,
    alt: "State Farm Insurance navigation menu organizing Vehicle, Property, Business, and Personal coverage, with savings opportunities below.",
    width: 3456,
    height: 1950,
    caption:
      "Insurance organizes coverage around vehicles, property, business and personal needs, with direct access to savings opportunities.",
  },
  {
    id: "banking",
    label: "Banking",
    src: `${architecture}/banking-nav-1280.webp`,
    srcSet: `${architecture}/banking-nav-828.webp 828w, ${architecture}/banking-nav-1280.webp 1280w, ${architecture}/banking-nav-1920.webp 1920w`,
    enlargeSrc: `${architecture}/banking-nav.webp`,
    alt: "State Farm Banking navigation menu separating Personal banking, Business banking, and Loans, with quick links to banking overviews.",
    width: 3456,
    height: 1950,
    caption:
      "Banking separates personal banking, business banking and loans while keeping frequently used resources close at hand.",
  },
  {
    id: "investments",
    label: "Investments",
    src: `${architecture}/investments-nav-1280.webp`,
    srcSet: `${architecture}/investments-nav-828.webp 828w, ${architecture}/investments-nav-1280.webp 1280w, ${architecture}/investments-nav-1920.webp 1920w`,
    enlargeSrc: `${architecture}/investments-nav.webp`,
    alt: "State Farm Investments navigation menu grouping investment, retirement, and annuity products with market and planning resources.",
    width: 3454,
    height: 1992,
    caption:
      "Investments groups investment, retirement and annuity products alongside educational resources and financial tools.",
  },
] as const;

const auditColumns = [
  {
    title: "On other vehicle loan pages",
    items: [
      "Hero language such as “Loans For Fun Times”",
      "Boat, RV, and motorcycle loan framing",
      "Opening copy written for recreational vehicles",
    ],
  },
  {
    title: "On car loan pages",
    items: [
      "Hero language such as “Here to Help Keep You Moving”",
      "Car loan and rates framing",
      "New car, used car, and auto refinance language",
    ],
  },
  {
    title: "Shared across both page types",
    items: [
      "Apply Now module",
      "FDIC notice",
      "No application fees",
      "Payoff Protector language",
    ],
  },
] as const;

export function StateFarmBrandStudy() {
  return (
    <div className={study.study}>
      <div className={`${styles.brandBleed} ${styles.cnHero} ${styles.cnHeroOpen} ${study.hero}`}>
        <TrustedByVideo
          src="/videos/state-farm-environmental-motion/WelcomeScreen-ISD-1080p.mp4"
          poster="/videos/state-farm-environmental-motion/WelcomeScreen-ISD-poster.webp"
          ariaLabel="State Farm environmental motion graphics introducing digital disciplines"
          frameRatio="16 / 9"
        />
      </div>

      <header className={study.header}>
        <p className={styles.kicker}>Enterprise Brand &amp; Digital Experiences</p>
        <h1>State Farm</h1>
        <p className={study.deck}>
          Bringing the brand to life across every interaction.
        </p>
        <div className={study.copy}>
          <p>
            At State Farm, I led multidisciplinary design and content strategy work
            connecting brand identity, customer needs and digital experiences. My work
            spanned enterprise navigation, interactive design, motion graphics and the
            communication of complex insurance and financial services.
          </p>
        </div>
        <dl className={study.facts}>
          <div className={study.fact}>
            <dt>Role</dt>
            <dd>Principal User Experience Architect</dd>
          </div>
          <div className={study.fact}>
            <dt>Leadership</dt>
            <dd>Three designers and two content strategists</dd>
          </div>
          <div className={study.fact}>
            <dt>Disciplines</dt>
            <dd>
              Creative Direction, Interactive Design, Content Strategy, Information
              Architecture, Motion Design
            </dd>
          </div>
          <div className={study.fact}>
            <dt>Executive engagement</dt>
            <dd>
              Strategic presentations and product recommendations to senior leadership.
            </dd>
          </div>
        </dl>
      </header>

      <section className={study.section} aria-labelledby="sf-journey">
        <p className={styles.kicker}>Experience Strategy</p>
        <h2 id="sf-journey">
          Understanding the journey before designing the experience.
        </h2>
        <div className={study.sectionCopy}>
          <p>
            The Auto Insurance Shopping Journey records how customers moved through
            discovery, consideration, quoting and purchase. Those stages made the
            information needs, channel handoffs and decision points visible before
            navigation and interface work began.
          </p>
        </div>
        <StateFarmStill
          src="/images/state-farm/auto-insurance-shopping-journey-1920.webp"
          srcSet="/images/state-farm/auto-insurance-shopping-journey-828.webp 828w, /images/state-farm/auto-insurance-shopping-journey-1280.webp 1280w, /images/state-farm/auto-insurance-shopping-journey-1920.webp 1920w"
          sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
          alt="Auto Insurance Shopping Journey map showing customer movement across discovery, consideration, quoting, and purchase."
          caption="Auto Insurance Shopping Journey. Photographed source artifact; a higher-resolution digital original was not available."
          width={1920}
          height={1089}
          enlargeSrc="/images/state-farm/auto-insurance-shopping-journey.webp"
        />
        <div className={study.stillPair}>
          <StateFarmStill
            src={`${architecture}/ecosystem-journey-1280.webp`}
            srcSet={`${architecture}/ecosystem-journey-828.webp 828w, ${architecture}/ecosystem-journey-1280.webp 1280w, ${architecture}/ecosystem-journey-1920.webp 1920w`}
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="ASIA Ecosystem Customer Journey diagram covering awareness, consideration, apply, and informed stages."
            caption="Ecosystem journey: awareness, consideration, application and retention across help, claims, billing and accounts."
            width={1280}
            height={720}
            enlargeSrc={`${architecture}/ecosystem-journey.webp`}
          />
          <StateFarmStill
            src={`${architecture}/product-hubs-map-1280.webp`}
            srcSet={`${architecture}/product-hubs-map-828.webp 828w, ${architecture}/product-hubs-map-1280.webp 1280w, ${architecture}/product-hubs-map-1920.webp 1920w`}
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="State Farm ecosystem map separating unauthenticated product hubs from the authenticated MyStateFarm hub."
            caption="Product hubs and the MyStateFarm hub, connecting public discovery with authenticated service."
            width={1280}
            height={729}
            enlargeSrc={`${architecture}/product-hubs-map.webp`}
          />
        </div>
      </section>

      <section className={study.section} aria-labelledby="sf-interactive">
        <p className={styles.kicker}>Interactive Creative Direction</p>
        <h2 id="sf-interactive">Making complexity feel familiar.</h2>
        <div className={study.sectionCopy}>
          <p>
            Insurance, banking and investment products each carry different customer
            expectations. The creative challenge was to establish a recognizable digital
            experience that helped customers understand their options, navigate complex
            information and move forward with confidence.
          </p>
        </div>
        <StateFarmNavShowcase slides={[...navSlides]} />
      </section>

      <section className={study.section} aria-labelledby="sf-navigation-system">
        <h2 id="sf-navigation-system">Designing the navigation system.</h2>
        <ol className={study.sequence}>
          <li>
            <p className={study.sequenceIndex}>01</p>
            <h3>Organizing the experience.</h3>
            <p>
              The global architecture placed Insurance, Bank and Loans, Investment and
              Small Business under the homepage, with MyStateFarm and Help Center as
              supporting destinations.
            </p>
          </li>
          <li>
            <p className={study.sequenceIndex}>02</p>
            <h3>Establishing hierarchy.</h3>
            <p>
              Insurance was then organized into Vehicle, Home and Property, Health and
              Disability, and Life Insurance, so customers could move from a product
              area to a specific coverage.
            </p>
          </li>
          <li>
            <p className={study.sequenceIndex}>03</p>
            <h3>Connecting products and services.</h3>
            <p>
              Utility, structural and associative navigation distinguished global tasks,
              product hierarchy and related content across the enterprise experience.
            </p>
          </li>
        </ol>
        <StateFarmStill
          src={`${architecture}/global-architecture-1280.webp`}
          srcSet={`${architecture}/global-architecture-828.webp 828w, ${architecture}/global-architecture-1280.webp 1280w, ${architecture}/global-architecture-1920.webp 1920w`}
          sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
          alt="Global Architecture slide showing Insurance, Bank and Loans, Investment, and Small Business under www.statefarm.com, with My Accounts and Help Center."
          caption="Global architecture. Four product areas under the homepage, with My Accounts and Help Center as supporting destinations."
          width={1280}
          height={721}
          enlargeSrc={`${architecture}/global-architecture.webp`}
        />
        <div className={study.stillPair}>
          <StateFarmStill
            src={`${architecture}/insurance-global-architecture-1280.webp`}
            srcSet={`${architecture}/insurance-global-architecture-828.webp 828w, ${architecture}/insurance-global-architecture-1280.webp 1280w`}
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="Insurance architecture diagram breaking Insurance into Vehicle, Home and Property, Health and Disability, and Life Insurance categories."
            caption="Insurance categories, then products and coverage."
            width={1280}
            height={699}
            enlargeSrc={`${architecture}/insurance-global-architecture.webp`}
          />
          <StateFarmStill
            src={`${architecture}/defining-nav-1280.webp`}
            srcSet={`${architecture}/defining-nav-828.webp 828w, ${architecture}/defining-nav-1280.webp 1280w, ${architecture}/defining-nav-1920.webp 1920w`}
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="Defining Navigation slide showing State Farm utility, structural, and associative navigation."
            caption="Utility, structural and associative navigation across the product categories."
            width={1280}
            height={720}
            enlargeSrc={`${architecture}/defining-nav.webp`}
          />
        </div>
      </section>

      <section className={study.section} aria-labelledby="sf-responsive">
        <h2 id="sf-responsive">Responsive brand expression.</h2>
        <div className={study.sectionCopy}>
          <p>
            Customer-facing interfaces carried the same red, white and neutral identity
            across desktop and mobile. Hierarchy, typography and clear next steps were
            used to keep insurance, claims and account tasks recognizable.
          </p>
        </div>
        <StateFarmStill
          src={`${architecture}/claims-brand-hero-1280.webp`}
          srcSet={`${architecture}/claims-brand-hero-828.webp 828w, ${architecture}/claims-brand-hero-1280.webp 1280w, ${architecture}/claims-brand-hero-1920.webp 1920w`}
          sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
          alt="State Farm claims experience shown across desktop and mobile, with the claims center headline and brand mark."
          caption="Claims center, carried across desktop and mobile with the same brand language."
          width={1280}
          height={450}
          enlargeSrc={`${architecture}/claims-brand-hero.webp`}
        />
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
            caption="My State Farm account experience, with bills, claims and account tools in one view."
            width={1400}
            height={1633}
          />
        </div>
      </section>

      <section className={study.section} aria-labelledby="sf-content">
        <p className={styles.kicker}>Content Strategy &amp; Brand Voice</p>
        <h2 id="sf-content">Finding the right words at the right moment.</h2>
        <div className={study.sectionCopy}>
          <p>
            Leading designers and content strategists meant considering what customers
            needed to understand at every stage of an interaction. Language, navigation
            and visual hierarchy worked together to make complex products and services
            easier to explore.
          </p>
        </div>

        <div className={study.contentBlock}>
          <p className={study.sequenceIndex}>01</p>
          <h3>Language and labeling.</h3>
          <div className={study.sectionCopy}>
            <p>
              A vehicle-loan content audit compared car loan pages with other vehicle
              loan pages. The excerpt separates shared modules from product-specific
              language so customers could recognize the offer in front of them.
            </p>
          </div>
          <StateFarmStill
            src={`${architecture}/taxonomy-labels-1280.webp`}
            srcSet={`${architecture}/taxonomy-labels-828.webp 828w, ${architecture}/taxonomy-labels-1280.webp 1280w`}
            sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
            alt="Approved taxonomy excerpt comparing language on other vehicle loan pages, car loan pages, and content shared across both."
            caption="Approved content-audit excerpt. Car loan and other vehicle loan pages compared for shared and product-specific language."
            width={1280}
            height={699}
            enlargeSrc={`${architecture}/taxonomy-labels.webp`}
          />
          <div className={study.auditGrid}>
            {auditColumns.map((column) => (
              <article key={column.title}>
                <h4>{column.title}</h4>
                <ul>
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className={study.contentBlock}>
          <p className={study.sequenceIndex}>02</p>
          <h3>Information hierarchy.</h3>
          <div className={study.sectionCopy}>
            <p>
              Public product discovery and authenticated account tasks used different
              labels for related work. Insurance, Banking and Investments remained the
              public categories, while MyStateFarm organized policies, banking, bills
              and claims as account tasks.
            </p>
          </div>
          <StateFarmStill
            src={`${architecture}/taxonomy-structure-1280.webp`}
            srcSet={`${architecture}/taxonomy-structure-828.webp 828w, ${architecture}/taxonomy-structure-1280.webp 1280w, ${architecture}/taxonomy-structure-1920.webp 1920w`}
            sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
            alt="Unauthenticated and authenticated taxonomical structures comparing the State Farm homepage categories with myStateFarm overview tasks."
            caption="Unauthenticated and authenticated taxonomies, showing how public categories and account tasks were labeled."
            width={1280}
            height={870}
            enlargeSrc={`${architecture}/taxonomy-structure.webp`}
          />
        </div>

        <div className={study.contentBlock}>
          <p className={study.sequenceIndex}>03</p>
          <h3>Content in context.</h3>
          <div className={study.sectionCopy}>
            <p>
              Claims and account pages used direct task language: file a claim, track a
              claim, make a payment, and review upcoming bills. The documented intent
              was to make the next step readable without requiring the customer to
              decode internal product structure.
            </p>
          </div>
          <StateFarmStill
            src={`${architecture}/consistency-design-elements-1280.webp`}
            srcSet={`${architecture}/consistency-design-elements-828.webp 828w, ${architecture}/consistency-design-elements-1280.webp 1280w, ${architecture}/consistency-design-elements-1920.webp 1920w`}
            sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
            alt="Consistency in Design Elements diagram comparing a Level 0 storefront with a Level 1 product page and shared Learn With Us modules."
            caption="Storefront and product pages sharing related-product and educational modules."
            width={1280}
            height={720}
            enlargeSrc={`${architecture}/consistency-design-elements.webp`}
          />
        </div>
      </section>

      <section className={study.section} aria-labelledby="sf-brand">
        <h2 id="sf-brand">A connected digital brand experience.</h2>
        <div className={study.sectionCopy}>
          <p>
            State Farm’s identity extended into customer-facing interfaces through
            consistent navigation, product grouping and a shared visual system. Brand
            recognition depended on those practical decisions remaining stable as
            customers moved from discovery into account management.
          </p>
        </div>
        <StateFarmStill
          src={`${architecture}/mystatefarm-brand-hero-1280.webp`}
          srcSet={`${architecture}/mystatefarm-brand-hero-828.webp 828w, ${architecture}/mystatefarm-brand-hero-1280.webp 1280w, ${architecture}/mystatefarm-brand-hero-1920.webp 1920w`}
          sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
          alt="My Account UX redesign presentation with the State Farm mark and a desktop account interface."
          caption="My Account experience, presented as a branded customer destination."
          width={1280}
          height={452}
          enlargeSrc={`${architecture}/mystatefarm-brand-hero.webp`}
        />
        <StateFarmStill
          src={`${architecture}/statefarm_panel_header_architecture-1280.webp`}
          srcSet={`${architecture}/statefarm_panel_header_architecture-828.webp 828w, ${architecture}/statefarm_panel_header_architecture-1280.webp 1280w, ${architecture}/statefarm_panel_header_architecture-1920.webp 1920w`}
          sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
          alt="State Farm architecture header showing insurance navigation, a vehicle insurance product page, and the State Farm brand."
          caption="Insurance navigation and product discovery, held together by the same brand system."
          width={1280}
          height={450}
          enlargeSrc={`${architecture}/statefarm_panel_header_architecture.webp`}
        />
      </section>

      <section className={study.section} aria-labelledby="sf-motion">
        <p className={styles.kicker}>Motion Design &amp; Visual Storytelling</p>
        <h2 id="sf-motion">Bringing digital disciplines to life.</h2>
        <div className={study.sectionCopy}>
          <p>
            I developed branded motion graphics for State Farm’s Atlanta digital
            technology team, translating the organization’s disciplines into animated
            visual experiences for large-format workplace displays and internal
            communications.
          </p>
        </div>
        <div className={study.sectionCopy}>
          <p>
            The opening film is the full workplace display animation. The frames below
            are taken from that source footage.
          </p>
        </div>
        <div className={study.frameGrid}>
          <StateFarmStill
            src="/images/state-farm/stills/environmental-frame-05-1280.webp"
            srcSet="/images/state-farm/stills/environmental-frame-05-828.webp 828w, /images/state-farm/stills/environmental-frame-05-1280.webp 1280w, /images/state-farm/stills/environmental-frame-05.webp 1920w"
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="Motion frame reading Welcome to ISD Digital - Atlanta."
            caption="Opening title, using the brand red against a dark field."
            width={1280}
            height={720}
            enlargeSrc="/images/state-farm/stills/environmental-frame-05.webp"
          />
          <StateFarmStill
            src="/images/state-farm/stills/environmental-frame-01-1280.webp"
            srcSet="/images/state-farm/stills/environmental-frame-01-828.webp 828w, /images/state-farm/stills/environmental-frame-01-1280.webp 1280w, /images/state-farm/stills/environmental-frame-01.webp 1920w"
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="Workplace display still showing a monitor graphic labeled Web Applications."
            caption="Web Applications, with a long shadow and a restrained icon."
            width={1280}
            height={720}
            enlargeSrc="/images/state-farm/stills/environmental-frame-01.webp"
          />
          <StateFarmStill
            src="/images/state-farm/stills/environmental-frame-02-1280.webp"
            srcSet="/images/state-farm/stills/environmental-frame-02-828.webp 828w, /images/state-farm/stills/environmental-frame-02-1280.webp 1280w, /images/state-farm/stills/environmental-frame-02.webp 1920w"
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="Workplace display still showing a phone graphic labeled Mobile Devices on a red field."
            caption="Mobile Devices, using a full red field and a single icon."
            width={1280}
            height={720}
            enlargeSrc="/images/state-farm/stills/environmental-frame-02.webp"
          />
          <StateFarmStill
            src="/images/state-farm/stills/environmental-frame-04-1280.webp"
            srcSet="/images/state-farm/stills/environmental-frame-04-828.webp 828w, /images/state-farm/stills/environmental-frame-04-1280.webp 1280w, /images/state-farm/stills/environmental-frame-04.webp 1920w"
            sizes="(min-width: 768px) 50vw, calc(100vw - 32px)"
            alt="Motion frame pairing User Experience Design with Information Architecture."
            caption="User Experience Design and Information Architecture, set as paired disciplines."
            width={1280}
            height={720}
            enlargeSrc="/images/state-farm/stills/environmental-frame-04.webp"
          />
        </div>
        <StateFarmStill
          src="/images/state-farm/stills/environmental-frame-03-1280.webp"
          srcSet="/images/state-farm/stills/environmental-frame-03-828.webp 828w, /images/state-farm/stills/environmental-frame-03-1280.webp 1280w, /images/state-farm/stills/environmental-frame-03.webp 1920w"
          sizes="(min-width: 900px) 860px, calc(100vw - 32px)"
          alt="Motion transition frame using State Farm red, white, and charcoal shapes."
          caption="A brand transition built from red, white and charcoal forms."
          width={1280}
          height={720}
          enlargeSrc="/images/state-farm/stills/environmental-frame-03.webp"
        />
      </section>

      <section className={study.section} aria-labelledby="sf-mobile">
        <h2 id="sf-mobile">Giving the brand a sense of movement.</h2>
        <div className={study.sectionCopy}>
          <p>
            These Book of Business animations show motion used for visual feedback,
            interface transitions and brand expression. They support interaction and
            recognition on mobile, separate from the workplace display film.
          </p>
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
              A login dialog appears, fills, and closes, using a short transition to
              confirm the action.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.hbcuImpact} aria-labelledby="sf-impact">
        <div className={styles.hbcuImpactInner}>
          <p className={styles.hbcuImpactKicker}>Leadership &amp; Impact</p>
          <h2 id="sf-impact" className={styles.hbcuImpactTitle}>
            Leading the work across disciplines.
          </h2>
          <div className={styles.hbcuImpactCopy}>
            <p>
              I led a team of designers and content strategists, presented
              recommendations to senior leadership and connected creative direction with
              the practical requirements of enterprise digital delivery.
            </p>
          </div>
          <div className={`${styles.hbcuImpactMetrics} ${styles.hbcuImpactMetricsTriple}`}>
            <p>
              <span>5</span>
              Designers and content strategists led
            </p>
            <p>
              <span>7</span>
              Navigation tasks evaluated
            </p>
            <p>
              <span>100%</span>
              Eventual task completion in tree testing
            </p>
          </div>
          <div className={styles.hbcuImpactContext}>
            <p>
              Navigation research results relate to the enterprise information
              architecture initiative. The 100% figure represents eventual task
              completion in tree testing and does not represent production conversion
              or business performance.
            </p>
          </div>
        </div>
      </section>

      <p className={study.closeLinkWrap}>
        <Link className={styles.textLink} href="/projects">
          All projects
        </Link>
      </p>
    </div>
  );
}
