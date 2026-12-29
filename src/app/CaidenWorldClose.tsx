import Link from "next/link";
import { CaidenRelated } from "./CaidenRelated";
import { RetailReel } from "./RetailReel";
import { StudyLightbox } from "./StudyLightbox";
import styles from "./creative.module.css";
import { ResponsiveImg } from "./ResponsiveImg";

const SHOW_B4_FRIENDS = false;
const showRetailConcepts = false;

const APPAREL_HERO = [
  {
    src: "/images/caidens-courage/photoslider/NewSlider/caiden_brand_sweater_3.webp",
    alt: "Produced Courage sweaters: folded knitwear, an embroidered C, a Caiden's Courage neck label, and a character embroidered on navy.",
    label: "Navy knitwear, embroidery, and labels",
    width: 1920,
    height: 1080,
  },
] as const;

const APPAREL_PAIR = [
  {
    src: "/images/caidens-courage/fashion/fashion_slider_2.webp",
    alt: "Produced Courage sweaters in cream and burgundy, with the embroidered Caiden's Courage mark and neck label.",
    label: "Cream and burgundy knitwear",
    width: 2739,
    height: 1707,
  },
  {
    src: "/images/caidens-courage/fashion/couragesweater_character_c.webp",
    alt: "Character embroidery of Caiden with the Courage C on navy knit.",
    label: "Character embroidery",
    width: 1012,
    height: 569,
  },
] as const;

const APPAREL_DETAILS = [
  {
    src: "/images/caidens-courage/photoslider/NewSlider/caiden_brand_sweater_2.webp",
    alt: "Navy knitwear with Caiden and the line Different Minds. Extraordinary Power.",
    label: "Navy knitwear application",
    width: 1920,
    height: 1080,
  },
] as const;

const FLAME_LIFESTYLE = [
  {
    src: "/images/caidens-courage/apparel/tshirt_lifestyle_image_1.webp",
    alt: "Lifestyle campaign for the Focus Is Your Flame T-shirt, with the headline Made for minds that wander and a child wearing the navy graphic shirt.",
    label: "Focus Is Your Flame lifestyle campaign",
    width: 1354,
    height: 761,
  },
] as const;

const FLAME_GRID = [
  {
    src: "/images/caidens-courage/apparel/tshirt_grid_image_3.webp",
    alt: "Four-panel marketing grid of the Focus Is Your Flame T-shirt on a walnut ground, showing the graphic, fabric, and worn details.",
    label: "Focus Is Your Flame graphic apparel collection",
    width: 1354,
    height: 761,
  },
] as const;

const COUR_SIGNATURE = [
  {
    src: "/images/cour-heritage/coursneakers_signature-2432.webp",
    alt: "COUR Heritage 01 signature edition in powder blue.",
    label: "COUR Heritage 01 signature edition",
    width: 2432,
    height: 1367,
  },
] as const;

const COUR_SKETCHES = [
  {
    src: "/images/cour-heritage/coursneakers_sketch-2432.webp",
    alt: "Hand-drawn COUR Heritage 01 sketches, including sole, upper, and construction notes.",
    label: "COUR Heritage 01 original sketches",
    width: 2432,
    height: 1367,
  },
] as const;

const COUR_COLORWAYS = [
  {
    src: "/images/cour-heritage/coursneakers_breath_of_life-2432.webp",
    alt: "COUR Heritage 01 Breath of Life mixed-textile edition.",
    label: "Breath of Life — Mixed-textile edition",
    width: 2432,
    height: 1367,
  },
  {
    src: "/images/cour-heritage/coursneakers_ember_forrest-2432.webp",
    alt: "COUR Heritage 01 Ember Forest forest-inspired textile edition.",
    label: "Ember Forest — Forest-inspired textile edition",
    width: 2432,
    height: 1367,
  },
] as const;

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
          <ResponsiveImg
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
            <ResponsiveImg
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
            <ResponsiveImg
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
          <ResponsiveImg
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
      </section>
      <div className={styles.brandBleed}>
        <StudyLightbox
          items={APPAREL_HERO}
          className={styles.apparelHero}
          sizes="100vw"
          captions={false}
        />
        <p className={styles.bleedCaption}>
          COURAGE Lifestyle — produced apparel, 2026.
        </p>
      </div>
      <StudyLightbox
        items={APPAREL_PAIR}
        className={styles.apparelPair}
        sizes="(max-width: 800px) 92vw, 46vw"
      />
      <StudyLightbox
        items={APPAREL_DETAILS}
        className={styles.apparelGallery}
        sizes="(max-width: 800px) 92vw, 46vw"
      />
      <div className={styles.brandBleed}>
        <StudyLightbox
          items={FLAME_LIFESTYLE}
          className={styles.apparelHero}
          sizes="100vw"
          captions={false}
        />
      </div>
      <figure className={styles.flameApparelBoard}>
        <StudyLightbox
          items={FLAME_GRID}
          className={styles.flameApparelGrid}
          sizes="(min-width: 800px) 1216px, calc(100vw - 32px)"
          captions={false}
        />
        <figcaption>
          Focus Is Your Flame — Graphic Apparel Collection, 2026
          <br />
          AI-assisted campaign and product visualizations.
        </figcaption>
      </figure>
      <p className={styles.flameApparelCta}>
        <Link className={styles.textLink} href="/fashion#focus-is-your-flame">
          Explore the Apparel Collection →
        </Link>
      </p>
      <section className={styles.courConcept} aria-labelledby="cour-concept-heading">
        <p className={styles.b4Kicker}>Footwear Concept Development</p>
        <h3 id="cour-concept-heading" className={styles.chapterTitle}>
          From imagination to form.
        </h3>
        <div className={styles.b4Copy}>
          <p>
            The COUR Heritage 01 footwear concept translates the colors, textures and
            symbolism of Caiden&apos;s Courage into a collection inspired by its story
            world. Each edition explores a different expression of the brand through
            material, silhouette and detail.
          </p>
        </div>
        <StudyLightbox
          items={COUR_SIGNATURE}
          className={styles.courHero}
          sizes="(min-width: 800px) 1216px, calc(100vw - 32px)"
          captions={false}
        />
        <StudyLightbox
          items={COUR_SKETCHES}
          className={styles.courHero}
          sizes="(min-width: 800px) 1216px, calc(100vw - 32px)"
          captions={false}
        />
        <StudyLightbox
          items={COUR_COLORWAYS}
          className={styles.courPair}
          sizes="(max-width: 720px) calc(100vw - 32px), 46vw"
        />
        <p className={styles.courCaption}>
          COUR Heritage 01 — Footwear concept development, original sketches and
          material explorations.
        </p>
        <p>
          <Link className={styles.textLink} href="/projects/cour-heritage-01">
            Explore COUR Heritage 01 →
          </Link>
        </p>
      </section>

      {showRetailConcepts && SHOW_B4_FRIENDS ? (
        <section className={styles.packSection} aria-labelledby="b4-friends-heading">
          <p className={styles.b4Kicker}>Licensing &amp; Consumer Products</p>
          <h2 id="b4-friends-heading" className={styles.chapterTitle}>
            B-4 &amp; Friends.
          </h2>
          <p className={styles.conSubtitle}>Back-to-School Collection — Concept Development</p>
          <div className={styles.b4Copy}>
            <p>
              Bringing B-4 beyond the story and into everyday life. This seasonal
              collection explores how character-driven design can transform school
              essentials into familiar companions that children carry with them
              throughout their day.
            </p>
            <p>
              The collection connects character artwork, coordinated colorways, repeat
              patterns, embroidered details and packaging across a cohesive assortment
              of school supplies and accessories.
            </p>
          </div>
          <p className={styles.conceptFlag}>Original IP · Licensing concept · 2026</p>
          <p className={styles.retailNote}>
            Conceptual development. These products have not been manufactured, licensed,
            or commercially launched.
          </p>
        </section>
      ) : null}

      {showRetailConcepts ? (
        <>
          <section className={styles.packSection} aria-labelledby="retail-heading">
            <p className={styles.b4Kicker}>Retail Strategy &amp; Visual Merchandising</p>
            <h2 id="retail-heading" className={styles.chapterTitle}>
              Bringing Courage to Life.
            </h2>
            <div className={styles.b4Copy}>
              <p>
                An exploration of how Caiden&apos;s Courage could extend into physical
                retail through immersive environments, character-led merchandise and
                experiences that bring families closer to the world of the story.
              </p>
            </div>
          </section>
          <figure className={styles.brandBleed}>
            <ResponsiveImg
              src="/images/caidens-courage/retail/caidenscourage_retail-2400.webp"
              sizes="100vw"
              alt="Concept storefront for Caiden's Courage, with apparel, books, and character displays in the windows."
              width={2400}
              height={1355}
              loading="lazy"
              decoding="async"
            />
            <figcaption className={styles.bleedCaption}>
              Flagship retail and merchandise concept exploration.
            </figcaption>
          </figure>
          <RetailReel />
          <p className={styles.retailNote}>
            Flagship retail and merchandise concept exploration. The store and B-4 plush
            products are conceptual. The Courage sweaters shown are produced apparel.
          </p>
        </>
      ) : null}

      <section className={styles.packSection} aria-labelledby="packaging-heading">
        <p className={styles.b4Kicker}>Packaging &amp; Brand Experience</p>
        <h2 id="packaging-heading" className={styles.chapterTitle}>
          Courage, Delivered.
        </h2>
        <div className={styles.b4Copy}>
          <p>The graphic novel and companion workbook are published books.</p>
        </div>
        <div className={styles.packHeroFrame}>
          <ResponsiveImg
            className={`${styles.packHero} ${styles.conceptStill}`}
            src="/images/caidens-courage/b4/packaging/packaging_hero-2400.webp"
            sizes="(min-width: 800px) 1216px, 100vw"
            alt="Caiden's Courage packaging with boxes, tape, and a mailer"
            width={2400}
            height={1461}
          />
        </div>
        <figure className={styles.packQuad}>
          <div>
            <ResponsiveImg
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
            <ResponsiveImg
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
            <ResponsiveImg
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
            <ResponsiveImg
              className={styles.conceptStill}
              src="/images/caidens-courage/b4/packaging/packaging_image_1.webp"
              alt="Stacked boxes wrapped in Focus Is Your Flame tape."
              width={1600}
              height={955}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption>Packaging design and physical product presentation</figcaption>
        </figure>
        <figure className={styles.fulfillment}>
          <ResponsiveImg
            src="/images/caidens-courage/b4/packaging/courageboxes.webp"
            alt="Customers receiving Caiden's Courage, including a delivered box, an unboxing, and orders packed for fulfillment."
            width={1728}
            height={555}
            loading="lazy"
            decoding="async"
          />
          <figcaption className={styles.studyCaption}>
            Fulfillment and customer delivery
          </figcaption>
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
        <ResponsiveImg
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

      <section className={styles.digitalBand} aria-label="Website landing page">
        <div className={styles.digitalFrame}>
          <ResponsiveImg
            src="/images/caidens-courage/digital/websample_landing.webp?v=3"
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
          <ResponsiveImg
            src="/images/caidens-courage/mobile/mobile_courage_mockup_hand.webp"
            alt="A hand holding a phone open to the Caiden's Courage weekly adventures screen."
            width={2250}
            height={1500}
            loading="lazy"
            decoding="async"
          />
          <ResponsiveImg
            src="/images/caidens-courage/digital/PhoneScreens_CC-display.webp"
            alt="Four Caiden's Courage phone screens: kids' characters, a feelings question, this week's challenge, and the Courage portal."
            width={5414}
            height={3044}
            loading="lazy"
            decoding="async"
          />
          <ResponsiveImg
            src="/images/caidens-courage/digital/desktopScreens_CC-display.webp"
            alt="The Caiden's Courage desktop adventure map, Finding Your Voice, shown in a browser window."
            width={5414}
            height={3044}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      <figure className={styles.brandBleed}>
        <ResponsiveImg
          src="/images/caidens-courage/b4/campaigns/Caiden_brandsystem.webp"
          sizes="100vw"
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
          Caiden&apos;s Courage brings storytelling, character development, education
          and consumer products together through a shared creative vision. Each
          expression of the brand gives children another way to discover their
          extraordinary potential.
        </p>
        <div className={styles.archMasterBlock}>
          <p className={styles.archMaster}>Caiden&apos;s Courage</p>
          <p className={styles.archCompany}>The Focus Engine, LLC</p>
        </div>
        <dl className={styles.archExpressions}>
          <div>
            <dt>Publishing</dt>
            <dd>
              <span>Every adventure begins with one brave step.</span>
              Graphic novels, companion books and original storytelling.
            </dd>
          </div>
          <div>
            <dt>Education</dt>
            <dd>
              <span>Focus is your flame.</span>
              Focus Flame Academy, interactive adventures, curriculum and school
              partnerships.
            </dd>
          </div>
          <div>
            <dt>Lifestyle &amp; Consumer Products</dt>
            <dd>
              <span>Wear your courage.</span>
              Apparel, collectibles and merchandise development.
            </dd>
          </div>
        </dl>
      </section>
      <section className={styles.packSection} aria-labelledby="caiden-campaign-preview">
        <p className={styles.b4Kicker}>Campaigns</p>
        <h2 id="caiden-campaign-preview" className={styles.srOnly}>
          Campaign previews
        </h2>
        <div className={styles.campaignPreview}>
          <Link href="/projects/caidens-courage-campaigns#focus-flame">
            <span className={styles.campaignThumb}>
              <ResponsiveImg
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
              <ResponsiveImg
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
              <ResponsiveImg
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
      <p className={styles.hbcuBack}>
        <Link className={styles.textLink} href="/projects">
          All projects
        </Link>
      </p>
    </>
  );
}
