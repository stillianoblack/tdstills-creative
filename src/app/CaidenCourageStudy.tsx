import { BrandGuidelines } from "./BrandGuidelines";
import { CaidenLetters } from "./CaidenLetters";
import { CaidenWorldClose } from "./CaidenWorldClose";
import { ResponsiveImg } from "./ResponsiveImg";
import { StudyLightbox } from "./StudyLightbox";
import { caidenBrandTraction } from "@/data/caiden-traction";
import styles from "./creative.module.css";

const CHARACTER_SHEETS = [
  {
    src: "/images/caidens-courage/sketches/courage_caiden.webp",
    alt: "Caiden character sketches and turnaround, with oversized caiden lettering.",
    label: "Caiden — Courage",
    width: 2024,
    height: 1138,
  },
  {
    src: "/images/caidens-courage/sketches/curiosity_Miranda.webp",
    alt: "Miranda character sketches and turnaround, with oversized miranda lettering.",
    label: "Miranda — Curiosity",
    width: 2024,
    height: 1138,
  },
  {
    src: "/images/caidens-courage/sketches/creativity_zeke.webp",
    alt: "Ezekiel character sketches and turnaround, with oversized ezekiel lettering.",
    label: "Ezekiel",
    width: 2024,
    height: 1138,
  },
  {
    src: "/images/caidens-courage/sketches/wisdom_charlie.webp",
    alt: "Charlie character sketches and turnaround, with oversized charlie lettering.",
    label: "Charlie",
    width: 2024,
    height: 1138,
  },
] as const;

const B4_HERO = [
  {
    src: "/images/caidens-courage/b4/b_4herosheet_2.webp",
    alt: "Caiden leaping with B-4, surrounded by character sketches of Caiden and B-4.",
    label: "B-4 character development",
    width: 3456,
    height: 1670,
  },
] as const;

const B4_SYSTEM = [
  {
    src: "/images/caidens-courage/b4/b_4systemchart.webp",
    alt: "B-4 character system chart showing Spark, Pattern, Shield, Anchor, and Fusion focus modes.",
    label: "B-4 Character System — Educational & Interactive Applications.",
    width: 1178,
    height: 1654,
  },
] as const;

const ENSEMBLE_HERO = [
  {
    src: "/images/caidens-courage/sketches/caidencourage_characters.webp",
    alt: "Character development sketches of Miranda, Caiden, Charlie, and Ezekiel standing together.",
    label: "Caiden's Courage characters",
    width: 2024,
    height: 1138,
  },
] as const;

export function CaidenCourageStudy({
  title,
  image,
  imageAlt,
}: {
  title: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <>
      <header className={styles.brandOpening}>
        <p className={styles.kicker}>Creative Direction · Brand Development · Character IP</p>
        <h1 className={styles.caidenTitle}>{title}</h1>
        <div className={`${styles.brandHeroFrame} ${styles.tightHero}`}>
          <ResponsiveImg
            src={image}
            sizes="100vw"
            alt={imageAlt}
            width={1728}
            height={1117}
            fetchPriority="high"
          />
        </div>
        <section className={styles.brandPositioning} aria-labelledby="caiden-positioning">
          <p className={styles.kicker}>Brand Positioning</p>
          <h2 id="caiden-positioning" className={styles.chapterTitle}>
            Different Minds. Extraordinary Power.
          </h2>
          <p className={styles.projectIntro}>
            An original children&apos;s entertainment and lifestyle brand built around
            the belief that the qualities that make us different can become our
            greatest strengths.
          </p>
          <dl className={styles.editorialColumns}>
            <div>
              <dt>Target Audience</dt>
              <dd>Children ages 8–12, families and educators.</dd>
            </div>
            <div>
              <dt>Brand Promise</dt>
              <dd>Help children discover their strengths and embrace who they are.</dd>
            </div>
            <div>
              <dt>Differentiation</dt>
              <dd>
                Original characters, storytelling, learning experiences and
                lifestyle products within one connected world.
              </dd>
            </div>
          </dl>
        </section>
      </header>

      <section className={styles.leadSection} aria-labelledby="caiden-leadership">
        <p className={styles.kicker}>Creative Leadership</p>
        <h2 id="caiden-leadership" className={styles.chapterTitle}>
          Building a world from an idea.
        </h2>
        <div className={styles.leadGrid}>
          <div className={styles.eraCopy}>
            <p>
              I created Caiden&apos;s Courage to give children who experience the world
              differently a place to see themselves as heroes. As creative director,
              author and illustrator, I developed the characters, visual identity and
              creative direction across publishing, education, apparel and interactive
              experiences.
            </p>
          </div>
          <dl className={styles.leadMeta}>
            <div>
              <dt>Role</dt>
              <dd>Creative Director, Author &amp; Illustrator</dd>
            </div>
            <div>
              <dt>Creative Responsibilities</dt>
              <dd>
                Creative vision, art direction, illustration, character development,
                brand strategy and storytelling.
              </dd>
            </div>
          </dl>
        </div>
        <div className={styles.stewardshipBlock}>
          <h3 className={styles.stewardshipTitle}>Creative Direction &amp; Brand Stewardship</h3>
          <p className={styles.stewardshipCopy}>
            I established the creative vision for Caiden&apos;s Courage, developing an
            original character universe that extends across publishing, education,
            digital experiences and consumer products. From character development and
            illustration to apparel production and integrated campaigns, I directed how
            the brand would look, feel and connect with its audience.
          </p>
          <dl className={styles.stewardshipGrid}>
            <div>
              <dt>Creative Vision</dt>
              <dd>Original IP, character development and storytelling.</dd>
            </div>
            <div>
              <dt>Brand Stewardship</dt>
              <dd>
                Visual identity, brand guidelines and consistency across physical and
                digital experiences.
              </dd>
            </div>
            <div>
              <dt>Product Development</dt>
              <dd>
                Publishing, apparel, packaging and collaboration with production
                partners.
              </dd>
            </div>
            <div>
              <dt>Creative Technology</dt>
              <dd>Interactive learning experiences and digital extensions of the story world.</dd>
            </div>
          </dl>
        </div>
      </section>

      <figure className={`${styles.emblemBanner} ${styles.emblemLead}`}>
        <ResponsiveImg
          src="/images/caidens-courage/brand-system/heritage_c_threaded.webp"
          sizes="100vw"
          alt="Embroidered Courage emblem on navy cloth."
          width={8640}
          height={2055}
        />
      </figure>

      <section className={styles.impactLead} aria-labelledby="caiden-impact">
        <p className={styles.kicker}>Impact &amp; Early Traction</p>
        <h2 id="caiden-impact" className={styles.chapterTitle}>
          From imagination to impact.
        </h2>
        <p className={styles.impactLeadCopy}>
          What began as an original story has grown into published books, classroom
          experiences, and a growing community of young readers.
        </p>
        <dl className={styles.impactRow}>
          {caidenBrandTraction.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.brandGuide} aria-labelledby="caiden-guidelines">
        <p className={styles.kicker}>Brand Identity &amp; Creative Standards</p>
        <h2 id="caiden-guidelines" className={styles.chapterTitle}>
          An identity beyond the story.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            A visual identity rooted in imagination, individuality, and timeless
            craftsmanship. From signature emblems and typography to character
            development and color systems, every element is designed to create a
            cohesive brand experience across entertainment, publishing, education,
            and lifestyle.
          </p>
        </div>
        <BrandGuidelines />
      </section>

      <section className={styles.graphicLanguage} aria-labelledby="caiden-graphic-language">
        <p className={styles.kicker}>Graphic Language &amp; Brand Applications</p>
        <h2 id="caiden-graphic-language" className={styles.chapterTitle}>
          A brand brought to life.
        </h2>
        <figure className={styles.graphicPlate}>
          <ResponsiveImg
            src="/images/caidens-courage/brand-system/Caiden_brandsystem_cards-display.webp"
            alt="Eight-panel Caiden's Courage brand system, with classroom photographs, student artwork, and graphic language."
            width={2880}
            height={2035}
            loading="lazy"
            decoding="async"
          />
        </figure>
      </section>
      <CaidenLetters />

      <section className={styles.hbcuSection} aria-labelledby="caiden-sketches">
        <p className={styles.kicker}>Character Development · Visual Development &amp; World-Building</p>
        <h2 id="caiden-sketches" className={styles.chapterTitle}>
          Every world begins with a sketch.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Every character begins with an idea about what makes them unique. Shape,
            expression, posture and movement help translate those qualities into
            personalities children can recognize and connect with.
          </p>
        </div>
        <StudyLightbox
          items={ENSEMBLE_HERO}
          className={styles.characterHero}
          sizes="100vw"
          captions={false}
        />
        <StudyLightbox
          items={CHARACTER_SHEETS}
          className={styles.characterSheets}
          sizes="(max-width: 767px) 92vw, (max-width: 1280px) 46vw, 596px"
          captions={false}
        />
      </section>

      <section className={styles.packSection} aria-labelledby="caiden-franchise">
        <p className={styles.kicker}>Character Development &amp; Franchise Strategy</p>
        <h2 id="caiden-franchise" className={styles.chapterTitle}>
          Every character has a purpose.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Each character brings a distinct perspective to the world of Caiden&apos;s
            Courage. Their personalities, strengths and relationships shape how
            children experience the story, discover new ideas and recognize their
            own potential.
          </p>
        </div>
        <StudyLightbox
          items={B4_HERO}
          className={styles.b4HeroSheet}
          sizes="(max-width: 800px) 92vw, min(1216px, 92vw)"
          captions={false}
        />
        <div className={styles.b4SystemIntro}>
          <p className={styles.kicker}>Character System &amp; Extensions</p>
          <h3 className={styles.chapterTitle}>One guide. Different perspectives.</h3>
          <div className={styles.eraCopy}>
            <p>
              B-4 extends beyond the pages of the story, adapting its personality and
              guidance to support children, educators and families throughout their
              learning journey.
            </p>
            <p>
              The character system creates a familiar connection across reading,
              interactive adventures, classroom activities and family experiences.
            </p>
          </div>
        </div>
        <div className={styles.b4Trio}>
          <figure>
            <ResponsiveImg
              src="/images/caidens-courage/b4/idle/B-4@caiden_blue.webp"
              alt="Blue B-4, the student guide."
              width={5433}
              height={3013}
              loading="lazy"
              decoding="async"
            />
            <figcaption>B-4 — student guide</figcaption>
          </figure>
          <figure>
            <ResponsiveImg
              src="/images/caidens-courage/b4/idle/B-4@caiden_orange.webp"
              alt="Orange B-4, the facilitator guide."
              width={1811}
              height={1005}
              loading="lazy"
              decoding="async"
            />
            <figcaption>B-4 — facilitator guide</figcaption>
          </figure>
          <figure>
            <ResponsiveImg
              src="/images/caidens-courage/b4/idle/B-4@caiden_green.webp"
              alt="Green B-4, the parent and guardian guide."
              width={1811}
              height={1005}
              loading="lazy"
              decoding="async"
            />
            <figcaption>B-4 — parent and guardian guide</figcaption>
          </figure>
        </div>
        <StudyLightbox
          items={B4_SYSTEM}
          className={styles.b4SystemChart}
          sizes="(max-width: 800px) 92vw, min(720px, 70vw)"
        />
      </section>

      <CaidenWorldClose />
    </>
  );
}
