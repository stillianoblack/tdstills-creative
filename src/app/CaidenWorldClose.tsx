import Link from "next/link";
import { CaidenRelated } from "./CaidenRelated";
import { RetailReel } from "./RetailReel";
import { caidenBrandTraction } from "@/data/caiden-traction";
import styles from "./creative.module.css";

export function CaidenWorldClose() {
  return (
    <>
      <section className={styles.packSection} aria-labelledby="world-heading">
        <p className={styles.b4Kicker}>Visual Storytelling · Art Direction · World-Building</p>
        <h2 id="world-heading" className={styles.chapterTitle}>
          A World Beyond Imagination.
        </h2>
        <div className={styles.b4Copy}>
          <p>
            Cinematic environments, expressive characters, and sequential storytelling
            bring the world of Caiden&apos;s Courage to life.
          </p>
        </div>
        <div className={styles.worldHero}>
          <img
            className={styles.conceptStill}
            src="/images/caidens-courage/world/bookonchair_2.webp"
            alt="An open Caiden's Courage graphic novel resting on a cognac leather ottoman."
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className={styles.worldPair}>
          <div>
            <img
              className={styles.conceptStill}
              src="/images/caidens-courage/world/Kidbook_1.webp"
              alt="A child in a burgundy cable-knit cardigan holding the Caiden Vale and the Focus Flame graphic novel."
              width={2720}
              height={1536}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <img
              className={styles.conceptStill}
              src="/images/caidens-courage/world/Kidbook_2.webp"
              alt="A child in an ivory cable-knit sweater and navy trousers holding the Caiden Vale and the Focus Flame graphic novel."
              width={2720}
              height={1536}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className={styles.worldHero}>
          <img
            className={styles.conceptStill}
            src="/images/caidens-courage/photoslider/NewSlider/stickers.webp?v=2"
            alt="Caiden's Courage character stickers on a wooden table with colored pencils and an open gift box."
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className={styles.digitalBand} aria-label="Website landing page">
        <div className={styles.digitalFrame}>
          <img
            src="/images/caidens-courage/digital/websample_landing.webp?v=3"
            srcSet="/images/caidens-courage/digital/websample_landing.webp?v=3 2416w"
            sizes="(max-width: 800px) 92vw, 75vw"
            alt="Caiden's Courage website in a browser window, open to the landing page."
            width={2416}
            height={3186}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className={styles.packSection} aria-labelledby="digital-experiences">
        <p className={styles.b4Kicker}>Digital Experiences</p>
        <h2 id="digital-experiences" className={`${styles.chapterTitle} ${styles.digitalTitle}`}>
          <span>We didn&apos;t just create a graphic novel.</span>{" "}
          <span>We built a children&apos;s universe.</span>
        </h2>
        <div className={styles.digitalWorks}>
          <img
            src="/images/caidens-courage/mobile/mobile_courage_mockup_hand.webp"
            alt="A hand holding a phone open to the Caiden's Courage weekly adventures screen."
            width={2250}
            height={1500}
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/caidens-courage/digital/PhoneScreens_CC-display.webp"
            alt="Four Caiden's Courage phone screens: kids' characters, a feelings question, this week's challenge, and the Courage portal."
            width={5414}
            height={3044}
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/caidens-courage/digital/desktopScreens_CC-display.webp"
            alt="The Caiden's Courage desktop adventure map, Finding Your Voice, shown in a browser window."
            width={5414}
            height={3044}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className={styles.packSection} aria-labelledby="products-heading">
        <p className={styles.b4Kicker}>Apparel · Consumer Products · Brand Extension</p>
        <h2 id="products-heading" className={styles.chapterTitle}>
          Courage, Woven Into Everyday Life.
        </h2>
        <div className={styles.b4Copy}>
          <p>
            Extending the world of Caiden&apos;s Courage into apparel through signature
            knitwear, embroidered emblems, character-led graphics, and thoughtfully
            crafted garments.
          </p>
          <p>
            From creative direction and visual development to stakeholder approvals and
            production partnerships, the collection brings the Courage identity into
            everyday life through physical products that celebrate imagination,
            individuality, and craftsmanship.
          </p>
          <p>
            Four Focus Is Your Flame T-shirt designs followed that path into
            production: graphic and apparel design, brand application, stakeholder
            presentations, iterative refinement, and manufacturing with apparel
            partners.
          </p>
        </div>
        <figure className={styles.fashionStack}>
          <img
            className={styles.conceptStill}
            src="/images/caidens-courage/photoslider/NewSlider/caiden_brand_sweater_3.webp"
            alt="Produced Courage sweaters: folded knitwear, an embroidered C, a Caiden's Courage neck label, and a character embroidered on navy."
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
          />
          <img
            className={styles.conceptStill}
            src="/images/caidens-courage/fashion/fashion_slider_2.webp"
            alt="Produced Courage sweaters in cream and burgundy, with the embroidered Caiden's Courage mark and neck label."
            width={2739}
            height={1707}
            loading="lazy"
            decoding="async"
          />
          <figcaption>COURAGE Lifestyle — Apparel Collection, 2026.</figcaption>
        </figure>
        <figure className={styles.fashionStack}>
          <img
            className={styles.conceptStill}
            src="/images/cour-heritage/coursneakers_signature.webp"
            srcSet="/images/cour-heritage/coursneakers_signature-800.webp 800w, /images/cour-heritage/coursneakers_signature.webp 1354w, /images/cour-heritage/coursneakers_signature-2432.webp 2432w"
            sizes="(min-width: 800px) 1216px, calc(100vw - 32px)"
            alt="COUR Heritage 01 signature edition in powder blue."
            width={2432}
            height={1367}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <p>
          <Link className={styles.textLink} href="/projects/cour-heritage-01">
            Explore COUR Heritage 01 →
          </Link>
        </p>
      </section>
      <section className={styles.packSection} aria-labelledby="retail-heading">
        <p className={styles.b4Kicker}>Retail Strategy &amp; Visual Merchandising</p>
        <h2 id="retail-heading" className={styles.chapterTitle}>
          Bringing Courage to Life.
        </h2>
        <div className={styles.b4Copy}>
          <p>
            A proposed flagship retail environment. The store is conceptual creative
            development, not an operating store. The Courage sweaters shown in it are
            produced apparel.
          </p>
        </div>
        <figure className={styles.retailSet}>
          <div>
            <img
              className={styles.conceptStill}
              src="/images/caidens-courage/retail/caidenscourage_retail-2400.webp"
              srcSet="/images/caidens-courage/retail/caidenscourage_retail-1280.webp 1280w, /images/caidens-courage/retail/caidenscourage_retail-2400.webp 2400w"
              sizes="(min-width: 800px) 1216px, 100vw"
              alt="Concept storefront for Caiden's Courage, with apparel, books, and character displays in the windows."
              width={2400}
              height={1355}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>Caiden&apos;s Courage — Flagship Retail Concept, 2026.</figcaption>
        </figure>
        <RetailReel />
        <p className={styles.retailNote}>Retail experience concept, with produced Courage knitwear</p>
      </section>
      <section className={styles.packSection} aria-labelledby="packaging-heading">
        <p className={styles.b4Kicker}>Publishing &amp; Packaging</p>
        <h2 id="packaging-heading" className={styles.chapterTitle}>
          Courage, Delivered.
        </h2>
        <div className={styles.b4Copy}>
          <p>The graphic novel and companion workbook are published books.</p>
        </div>
        <div className={styles.packHeroFrame}>
          <img
            className={`${styles.packHero} ${styles.conceptStill}`}
            src="/images/caidens-courage/b4/packaging/packaging_hero-2400.webp"
            srcSet="/images/caidens-courage/b4/packaging/packaging_hero-1280.webp 1280w, /images/caidens-courage/b4/packaging/packaging_hero-2400.webp 2400w"
            sizes="(min-width: 800px) 1216px, 100vw"
            alt="Caiden's Courage packaging with boxes, tape, and a mailer"
            width={2400}
            height={1461}
          />
        </div>
        <figure className={styles.packQuad}>
          <div>
            <img
              className={styles.conceptStill}
              src="/images/caidens-courage/b4/packaging/packaging_image_2.webp"
              alt="Focus Is Your Flame packaging tape roll."
              width={1600}
              height={905}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <img
              className={styles.conceptStill}
              src="/images/caidens-courage/b4/packaging/packaging_image_3.webp"
              alt="Focus Is Your Flame tape on a mailer."
              width={1600}
              height={1053}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <img
              className={styles.conceptStill}
              src="/images/caidens-courage/b4/packaging/packaging_image_4.webp"
              alt="Focus Is Your Flame tape artwork."
              width={1600}
              height={991}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <img
              className={styles.conceptStill}
              src="/images/caidens-courage/b4/packaging/packaging_image_1.webp"
              alt="Stacked boxes wrapped in Focus Is Your Flame tape."
              width={1600}
              height={955}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>Packaging</figcaption>
        </figure>
        <figure className={styles.fulfillment}>
          <img
            src="/images/caidens-courage/b4/packaging/courageboxes.webp"
            alt="Customers receiving Caiden's Courage, including a delivered box, an unboxing, and orders packed for fulfillment."
            width={1728}
            height={555}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </section>
      <section className={styles.conSection} aria-labelledby="comiccon-heading">
        <p className={styles.b4Kicker}>Community &amp; Audience Engagement</p>
        <h2 id="comiccon-heading" className={styles.chapterTitle}>
          Beyond the Pages.
        </h2>
        <p className={styles.conSubtitle}>Caiden&apos;s Courage at LA Comic Con</p>
        <div className={styles.b4Copy}>
          <p>
            Meeting readers and families with the graphic novel and workbook at Los
            Angeles Comic Con.
          </p>
        </div>
        <img
          className={styles.conImage}
          src="/images/caidens-courage/b4/realworld/ComicCon_grid.webp"
          alt="Readers and families holding Caiden's Courage graphic novels and workbooks at Los Angeles Comic Con."
          width={1728}
          height={1117}
          loading="lazy"
          decoding="async"
        />
        <p className={styles.conMeta}>
          <span>Los Angeles Comic Con</span>
          <span>2026</span>
        </p>
      </section>
      <section className={styles.impact} aria-labelledby="caiden-impact">
        <p className={styles.kicker}>Impact &amp; Early Traction</p>
        <h2 id="caiden-impact" className={styles.chapterTitle}>
          From imagination to impact.
        </h2>
        <div className={styles.impactGrid}>
          <p>
            What began as an original story has grown into published books, classroom
            experiences, and a growing community of young readers.
          </p>
          <dl>
            {caidenBrandTraction.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <figure className={styles.brandBleed}>
        <img
          src="/images/caidens-courage/b4/campaigns/Caiden_brandsystem.webp"
          alt="Caiden's Courage brand system, covering logo, color, typography, character identity, digital interfaces, and campaign applications."
          width={2880}
          height={1860}
          loading="lazy"
          decoding="async"
        />
      </figure>
      <section className={styles.strategySection} aria-labelledby="caiden-architecture-heading">
        <p className={styles.kicker}>Brand Strategy &amp; GTM</p>
        <h2 id="caiden-architecture-heading" className={styles.chapterTitle}>
          One world. Multiple expressions.
        </h2>
        <p className={styles.projectIntro}>
          A unified brand architecture connecting storytelling, education and
          consumer products through a shared mission, characters and visual identity.
        </p>
        <dl className={styles.editorialColumns}>
          <div>
            <dt>Publishing</dt>
            <dd>Every adventure begins with one brave step.</dd>
          </div>
          <div>
            <dt>Education</dt>
            <dd>Focus is your flame.</dd>
          </div>
          <div>
            <dt>Lifestyle</dt>
            <dd>Wear your courage.</dd>
          </div>
        </dl>
        <div className={styles.brandArchitecture}>
          <p className={styles.archCompany}>The Focus Engine, LLC</p>
          <span className={styles.archStem} aria-hidden="true" />
          <p className={styles.archMaster}>Caiden&apos;s Courage — Master Brand</p>
          <ol className={styles.archBranches}>
            <li>
              <strong>Publishing</strong>
              <span>Graphic novels, companion books and storytelling</span>
            </li>
            <li>
              <strong>Focus Flame Academy</strong>
              <span>Interactive learning, curriculum and school partnerships</span>
            </li>
            <li>
              <strong>Lifestyle &amp; Consumer Products</strong>
              <span>Apparel, collectibles and branded merchandise</span>
            </li>
          </ol>
        </div>
      </section>
      <section className={styles.packSection} aria-labelledby="caiden-campaign-preview">
        <p className={styles.b4Kicker}>Campaigns</p>
        <h2 id="caiden-campaign-preview" className={styles.srOnly}>
          Campaign previews
        </h2>
        <div className={styles.campaignPreview}>
          <Link href="/projects/caidens-courage-campaigns#focus-flame">
            <span className={styles.campaignThumb}>
              <img
                src="/images/caidens-courage/b4/packaging/packaging_hero.webp"
                alt="Focus Is Your Flame packaging, with branded boxes, a mailer, and a roll of campaign tape."
                width={3174}
                height={1932}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span>Focus Is Your Flame</span>
          </Link>
          <Link href="/projects/caidens-courage-campaigns#different-minds">
            <span className={styles.campaignThumb}>
              <img
                src="/images/caidens-courage/b4/campaigns/DifferentMinds_Campaign%20copy.webp"
                alt="Different Minds. Extraordinary Power. campaign composition."
                width={1728}
                height={1117}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span>Different Minds Have Extraordinary Powers</span>
          </Link>
          <Link href="/projects/caidens-courage-campaigns#season-of-courage">
            <span className={styles.campaignThumb}>
              <img
                src="/images/caidens-courage/b4/campaigns/Seasonofcourage.webp"
                alt="The Season of Courage holiday campaign board."
                width={1728}
                height={1117}
                loading="lazy"
                decoding="async"
              />
            </span>
            <span>Season of Courage</span>
          </Link>
        </div>
      </section>
      <CaidenRelated current="/projects/caidens-courage" />
    </>
  );
}
