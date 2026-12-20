import Link from "next/link";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

const BASE = "/images/Selected%20Works/MontageCMS";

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

export function MontageStudy() {
  return (
    <>
      <header className={styles.hbcuHeader}>
        <p className={styles.kicker}>
          Creative Technology / Product Strategy / Commercial Leadership
        </p>
        <h1>Montage.</h1>
        <p className={styles.hbcuDeck}>
          Building a platform for the people behind the picture.
        </p>
        <div className={styles.eraCopy}>
          <p>
            I led the development and commercialization of Montage, a technology
            platform built around the needs of creative professionals. From
            product strategy and brand development to customer acquisition and
            sales, I helped turn an emerging idea into a business generating
            $500,000 in sales within its first six months.
          </p>
        </div>
        <div className={`${styles.brandIntro} ${styles.hbcuFacts}`}>
          <div className={styles.brandRow}>
            <p>Role</p>
            <p>Head of Product &amp; Creative Technology</p>
          </div>
          <div className={styles.brandRow}>
            <p>Disciplines</p>
            <p>
              Business Development · Creative Direction · Product Strategy · Brand
              Development · Creative Technology · Sales Leadership
            </p>
          </div>
        </div>
        <div className={styles.reelPlain}>
          <TrustedByVideo
            src="/videos/montage-overview-end-credits.mp4"
            poster="/videos/montage-overview-end-credits-poster.jpg"
            ariaLabel="Montage viewer experience with featured film and catalog rows"
            frameRatio="16 / 9"
            honorReducedMotion
          />
        </div>
      </header>

      <section className={styles.hbcuSection} aria-labelledby="montage-opportunity">
        <p className={styles.kicker}>01 / The Opportunity</p>
        <h2 id="montage-opportunity" className={styles.chapterTitle}>
          Understanding the creative workflow.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Independent filmmakers, schools, and entertainment brands needed a
            professional way to manage, present, and release their work. Content
            lived across disconnected tools, audiences were fragmented across
            screens, and launching a branded streaming experience remained
            technically and financially difficult.
          </p>
          <p>
            Montage was built around that workflow: from the story being made to
            the audience watching it, with creators keeping control of catalog,
            presentation, and release.
          </p>
        </div>
        <div className={styles.hbcuNative}>
          <Still
            src={`${BASE}/montagecms-hero.webp`}
            alt="Montage streaming interface presented on a laptop in a studio setting"
            width={3840}
            height={2560}
          />
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="montage-build">
        <p className={styles.kicker}>02 / Building from the Ground Up</p>
        <h2 id="montage-build" className={styles.chapterTitle}>
          From vision to market.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            I led Montage from initial concept through market launch, connecting
            product strategy, brand development and customer acquisition. Working
            directly with creative professionals and educational institutions, I
            shaped the platform around real production needs while leading its
            commercial growth.
          </p>
        </div>
        <div className={styles.hbcuDuties}>
          <article>
            <h3>Product Vision</h3>
            <p>
              I defined the platform around creator workflows, viewer experience,
              and the path from catalog to release.
            </p>
          </article>
          <article>
            <h3>Brand Strategy</h3>
            <p>
              I shaped the identity and used customer conversations to keep the
              product close to real creative work.
            </p>
          </article>
          <article>
            <h3>Commercial Leadership</h3>
            <p>
              I led sales and customer acquisition so product decisions stayed
              accountable to the people buying and using the platform.
            </p>
          </article>
        </div>
        <div className={`${styles.hbcuPair} ${styles.hbcuPairContain}`}>
          <figure>
            <Still
              src={`${BASE}/montageCMS_designprocess.webp`}
              alt="MontageCMS design process from empathize through define, ideate, prototype, and test"
              width={1572}
              height={885}
            />
            <figcaption className={styles.hbcuCaption}>
              Design process. Discovery, prototyping, and pilot testing with film
              schools before launch.
            </figcaption>
          </figure>
          <figure>
            <Still
              src={`${BASE}/process_mural.webp`}
              alt="Montage product process mural mapping screens, flows, and interface studies"
              width={3420}
              height={1792}
            />
            <figcaption className={styles.hbcuCaption}>
              Working mural. Screens, flows, and interface studies used to move
              from conversation into product structure.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="montage-leadership">
        <p className={styles.kicker}>03 / Creative Leadership</p>
        <h2 id="montage-leadership" className={styles.chapterTitle}>
          Connecting creative ambition with business execution.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            I connected product development, design, engineering, and commercial
            priorities so the platform could move as one system. Creative quality
            mattered, and so did whether a customer could understand, buy, and
            use the product.
          </p>
          <p>
            Existing project materials show a cross-functional effort spanning
            UX, engineering, creators, product, and business stakeholders. I
            coordinated those priorities without treating design as a handoff at
            the end of the process.
          </p>
        </div>
        <div className={styles.hbcuNative}>
          <Still
            src={`${BASE}/montagecms-creator-workspace.webp`}
            alt="Creator working in the Montage dashboard on a desktop computer"
            width={974}
            height={768}
          />
        </div>
        <p className={styles.hbcuCaption}>
          The product in a working studio. Creator tools designed for the people
          managing a catalog, not only for a launch presentation.
        </p>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="montage-product">
        <p className={styles.kicker}>04 / Product Experience</p>
        <h2 id="montage-product" className={styles.chapterTitle}>
          Built around the creative process.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The strongest product story is the product in use. Creators needed to
            manage channels, organize a catalog, and present work with the same
            care they brought to making it.
          </p>
        </div>
        <div className={styles.hbcuMotion}>
          <TrustedByVideo
            src="/videos/montage-creator-epg.mp4"
            poster="/videos/montage-creator-epg-poster.jpg"
            ariaLabel="Montage creator guide and channel management demonstration"
            frameRatio="16 / 9"
            honorReducedMotion
          />
          <p className={styles.hbcuCaption}>
            Creator EPG. Channel management, catalog presentation, and the
            programming decisions behind a branded viewing experience.
          </p>
        </div>
        <div className={`${styles.hbcuPair} ${styles.hbcuPairContain}`}>
          <figure>
            <Still
              src={`${BASE}/MovieAdaptive.webp`}
              alt="Montage consumer streaming interface and playback"
              width={2014}
              height={1588}
            />
            <figcaption className={styles.hbcuCaption}>
              Viewer experience. Playback and discovery designed to feel
              cinematic across screens.
            </figcaption>
          </figure>
          <figure>
            <Still
              src={`${BASE}/ScheduleRelease.webp`}
              alt="Montage content scheduling and presentation"
              width={2014}
              height={1588}
            />
            <figcaption className={styles.hbcuCaption}>
              Release planning. Scheduling and presentation kept publishing
              inside the same creative system.
            </figcaption>
          </figure>
        </div>
        <div className={styles.hbcuGallery}>
          <Still
            src={`${BASE}/montagecms-creator-dashboard.webp`}
            alt="Montage creator dashboard"
            width={1920}
            height={1080}
          />
          <Still
            src={`${BASE}/montagetv_watcher.webp`}
            alt="Montage viewer experience"
            width={1922}
            height={1080}
          />
        </div>
      </section>

      <section className={styles.hbcuImpact} aria-labelledby="montage-impact">
        <div className={styles.hbcuImpactInner}>
          <p className={styles.hbcuImpactKicker}>05 / Commercial Impact</p>
          <h2 id="montage-impact" className={styles.hbcuImpactTitle}>
            From concept to commercial traction.
          </h2>
          <div className={styles.hbcuImpactCopy}>
            <p>
              I led the commercial effort that generated $500,000 in sales within
              the first six months, connecting product development with customer
              needs and building a foundation for the business.
            </p>
          </div>
          <div
            className={`${styles.hbcuImpactMetrics} ${styles.hbcuImpactMetricsTriple}`}
          >
            <p>
              <span>$500K</span>
              Sales generated
            </p>
            <p>
              <span>6 months</span>
              Time to reach $500,000 in sales
            </p>
            <p>
              <span>0 → 1</span>
              Product and business development
            </p>
          </div>
        </div>
      </section>

      <section className={styles.hbcuSection} aria-labelledby="montage-close">
        <p className={styles.kicker}>06 / Closing</p>
        <h2 id="montage-close" className={styles.chapterTitle}>
          Creative leadership with commercial accountability.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Building Montage meant more than designing a platform. It meant
            developing a brand, shaping technology around creative work, and
            taking responsibility for business results. Product and creative
            leadership is the practice of holding vision and commercial
            accountability in the same set of decisions.
          </p>
        </div>
      </section>

      <div className={styles.hbcuBack}>
        <p>
          <Link className={styles.textLink} href="/projects/moncler-adidas">
            Moncler × adidas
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
