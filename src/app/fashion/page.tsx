import type { Metadata } from "next";
import Link from "next/link";
import FashionFeature from "../projects/moncler-adidas/FashionFeature";
import { FashionFilm } from "./FashionFilm";
import { FashionMedia } from "./FashionMedia";
import { Lookbook } from "./Lookbook";
import styles from "./fashion.module.css";

const PAGE_URL = "https://tdstills.com/fashion";
const PAGE_TITLE = "Fashion & Brand Direction — TD Stills";
const PAGE_DESCRIPTION =
  "Explore fashion art direction, branded campaigns, editorial films, apparel, and footwear concepts by Tarus D. Stills, a Los Angeles-based creative director and art director.";
const OG_TITLE = "Fashion & Brand Direction — Tarus D. Stills";
const OG_DESCRIPTION =
  "Selected fashion films, editorial campaigns, and brand identities spanning art direction, apparel, and footwear.";
const OG_IMAGE = "/images/fashion/og.jpg";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  authors: [{ name: "Tarus D. Stills" }],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: PAGE_URL,
    siteName: "TD Stills",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Beauty close-up from the Black Fairy Queen fashion film, with red flowers against a blue sky.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const BOARD_SIZES = "(min-width: 800px) 1360px, calc(100vw - 24px)";

function courSrcSet(file: string) {
  return `/images/cour-heritage/${file}-800.webp 800w, /images/cour-heritage/${file}.webp 1354w, /images/cour-heritage/${file}-2432.webp 2432w`;
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: PAGE_TITLE,
  url: PAGE_URL,
  description: PAGE_DESCRIPTION,
  author: {
    "@type": "Person",
    name: "Tarus D. Stills",
    jobTitle: "Creative Director & Art Director",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Los Angeles",
      addressRegion: "California",
    },
  },
  hasPart: [
    {
      "@type": "CreativeWork",
      name: "Black Fairy Queen",
      creator: { "@type": "Person", name: "Tarus D. Stills" },
      creditText: "Art Direction — Tarus D. Stills",
    },
    {
      "@type": "CreativeWork",
      name: "Moncler × adidas",
      creator: { "@type": "Person", name: "Tarus D. Stills" },
      creditText: "Art Direction — Tarus D. Stills",
    },
    {
      "@type": "CreativeWork",
      name: "Sea Me",
      creator: { "@type": "Person", name: "Tarus D. Stills" },
      creditText: "Art Direction — Tarus D. Stills",
    },
    {
      "@type": "CreativeWork",
      name: "Eveningwear in Motion.",
      creator: { "@type": "Person", name: "Tarus D. Stills" },
      creditText: "Tarus D. Stills — Creative Director & Consultant",
    },
    {
      "@type": "CreativeWork",
      name: "Cour",
      creator: { "@type": "Person", name: "Tarus D. Stills" },
      creditText: "Creative & Art Direction — Tarus D. Stills",
    },
    {
      "@type": "CreativeWork",
      name: "Focus Is Your Flame.",
      creator: { "@type": "Person", name: "Tarus D. Stills" },
      creditText: "Creative Direction · Illustration · Apparel Design · Product Development",
    },
  ],
};

const APPAREL_SIZES = "(min-width: 800px) 1360px, calc(100vw - 24px)";

function apparelSrcSet(file: string) {
  return `/images/caidens-courage/apparel/${file}-828.webp 828w, /images/caidens-courage/apparel/${file}-1280.webp 1280w, /images/caidens-courage/apparel/${file}.webp 1354w`;
}

export default function FashionPage() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className={`${styles.wrap} ${styles.hero}`}>
        <h1 className={styles.heroTitle}>
          <span className={styles.heroTitleLine}>Fashion &amp; Brand</span>
          <br />
          Direction.
        </h1>
        <p className={styles.heroLead}>
          Selected fashion films, campaigns, and brand identities.
        </p>
      </header>

      <section className={`${styles.wrap} ${styles.heroFilm}`} aria-label="Black Fairy Queen fashion film">
        <FashionFilm
          src="/videos/Campaigns/black_fairy_queen%20(1440p).mp4"
          poster="/images/fashion/black-fairy-queen-poster.jpg"
          label="Black Fairy Queen fashion film"
          loopEnd={59.8}
        />
      </section>

      <section className={`${styles.wrap} ${styles.campaign}`} aria-labelledby="black-fairy-queen">
        <p className={styles.index}>01 / 06</p>
        <h2 id="black-fairy-queen" className={styles.campaignTitle}>
          Black Fairy Queen
        </h2>
        <p className={styles.credit}>Art Direction — Tarus D. Stills</p>
        <p className={styles.category}>Fashion Film &amp; Editorial</p>
        <p className={styles.copy}>
          An exploration of silhouette, color, and the relationship between fashion
          and the natural world.
        </p>
        <div className={styles.mediaBlock}>
          <FashionMedia
            src="/images/fashion/black-fairy-queen-horse.jpg"
            alt="Model in a sculptural red gown resting against a white horse, from the Black Fairy Queen fashion film."
            width={1920}
            height={1080}
            priority
          />
          <div className={styles.pair}>
            <FashionMedia
              src="/images/fashion/black-fairy-queen-red.jpg"
              alt="Model in a red beaded gown standing among flowers, from the Black Fairy Queen fashion film."
              width={1920}
              height={1080}
            />
            <FashionMedia
              src="/images/fashion/black-fairy-queen-gold.jpg"
              alt="Model in a metallic gold gown against tree bark in a woodland setting, from Black Fairy Queen."
              width={1920}
              height={1080}
            />
          </div>
        </div>
      </section>

      <section
        className={`${styles.wrap} ${styles.campaign} ${styles.campaignFollow}`}
        aria-labelledby="moncler-adidas"
      >
        <p className={styles.index}>02 / 06</p>
        <FashionFeature />
      </section>

      <section
        className={`${styles.wrap} ${styles.campaign} ${styles.campaignFollow}`}
        aria-labelledby="sea-me"
      >
        <p className={styles.index}>03 / 06</p>
        <h2 id="sea-me" className={styles.campaignTitle}>
          Sea Me
        </h2>
        <p className={styles.credit}>Art Direction — Tarus D. Stills</p>
        <p className={styles.category}>Fashion Film &amp; Editorial</p>
        <p className={styles.copy}>
          A film by Jean Paul Dia. Knitwear and dark tailoring move between coastal
          rock, open shoreline, and dry grass.
        </p>
        <div className={styles.mediaBlock}>
          <FashionFilm
            src="/videos/Campaigns/sea_me%20(1080p).mp4"
            poster="/images/fashion/sea-me-poster.jpg"
            label="Sea Me fashion film"
            loopEnd={31.05}
          />
          <div className={styles.pair}>
            <FashionMedia
              src="/images/fashion/sea-me-rocks.jpg"
              alt="Model in a navy top seated on coastal rock above clear water, from the Sea Me fashion film."
              width={1920}
              height={1080}
            />
            <FashionMedia
              src="/images/fashion/sea-me-grass.jpg"
              alt="Model in a black strapless look and sheer gloves standing in dry grass, from the Sea Me fashion film."
              width={1920}
              height={1080}
            />
          </div>
        </div>
      </section>

      <Lookbook />

      <section
        className={`${styles.wrap} ${styles.campaign} ${styles.campaignFollow}`}
        aria-labelledby="cour"
      >
        <p className={styles.index}>05 / 06</p>
        <h2 id="cour" className={styles.campaignTitle}>
          Cour.
        </h2>
        <p className={styles.subhead}>Heritage in motion.</p>
        <p className={styles.category}>Brand Direction, Apparel &amp; Footwear</p>
        <p className={styles.credit}>Creative &amp; Art Direction — Tarus D. Stills</p>
        <p className={styles.copy}>
          An exploration of heritage and contemporary sportswear through footwear,
          apparel, and embroidered details.
        </p>
        <div className={styles.mediaBlock}>
          <FashionMedia
            src="/images/caidens-courage/fashion/couragesweaters.webp"
            alt="Folded and laid knit sweaters with embroidered chest marks, ribbed collars, and visible neck labels."
            width={1012}
            height={569}
            fit="contain"
            enlarge
            caption="Apparel & Embroidered Details"
          />
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.apparel}`} aria-labelledby="cour-apparel">
        <h2 id="cour-apparel" className={styles.sectionTitle}>
          Designed to be worn.
        </h2>
        <p className={styles.copy}>
          A study of identity through fabric, form, and the details of a collection.
        </p>
        <div className={styles.mediaBlock}>
          <FashionMedia
            src="/images/cour-heritage/coursneakers_ember_forrest-2432.webp"
            srcSet={courSrcSet("coursneakers_ember_forrest")}
            sizes={BOARD_SIZES}
            alt="Cour Ember Forest concept board showing a forest-green sweatshirt with gold Cour wordmark and circular embroidered emblem beside the footwear."
            width={2432}
            height={1367}
            fit="contain"
            enlarge
            caption="Ember Forest"
            captionDetail="Apparel and footwear concept visualization"
          />
        </div>
        <div className={styles.pair}>
          <FashionMedia
            src="/images/cour-heritage/coursneakers_fabric_perspective-2432.webp"
            srcSet={courSrcSet("coursneakers_fabric_perspective")}
            sizes="(min-width: 720px) 672px, calc(100vw - 24px)"
            alt="Cour fabric study with floral textile, embroidered gold wordmark, and the mixed-textile footwear concept."
            width={2432}
            height={1367}
            fit="contain"
            enlarge
            caption="Textile and embroidery"
          />
          <FashionMedia
            src="/images/cour-heritage/coursneakers_craftsmanship-2432.webp"
            srcSet={courSrcSet("coursneakers_craftsmanship")}
            sizes="(min-width: 720px) 672px, calc(100vw - 24px)"
            alt="Cour craftsmanship board with woven jacquard, leather stitching, antique brass eyelets, and outsole construction."
            width={2432}
            height={1367}
            fit="contain"
            enlarge
            caption="Construction details"
          />
        </div>
      </section>

      <section
        id="focus-is-your-flame"
        className={`${styles.wrap} ${styles.campaign} ${styles.campaignFollow} ${styles.apparelCollection}`}
        aria-labelledby="focus-is-your-flame-title"
      >
        <p className={styles.index}>06 / 06</p>
        <p className={styles.eyebrow}>Character IP &amp; Consumer Products</p>
        <h2 id="focus-is-your-flame-title" className={styles.campaignTitle}>
          Focus Is Your Flame.
        </h2>
        <p className={styles.copy}>
          An extension of the Caiden&apos;s Courage universe into everyday apparel.
          Original character illustrations and expressive typography bring the story
          beyond the page, creating wearable pieces for a generation of extraordinary
          minds.
        </p>
        <p className={styles.credit}>
          Creative Direction · Illustration · Apparel Design · Product Development
        </p>
        <div className={styles.apparelStack}>
          <FashionMedia
            src="/images/caidens-courage/apparel/tshirt_lifestyle_image_1.webp"
            srcSet={apparelSrcSet("tshirt_lifestyle_image_1")}
            sizes={APPAREL_SIZES}
            alt="Lifestyle campaign for the Focus Is Your Flame T-shirt, with the headline Made for minds that wander and a child wearing the navy graphic shirt."
            width={1354}
            height={761}
            fit="contain"
            enlarge
          />
          <FashionMedia
            src="/images/caidens-courage/apparel/tshirt_specs_image_2.webp"
            srcSet={apparelSrcSet("tshirt_specs_image_2")}
            sizes={APPAREL_SIZES}
            alt="Technical specification board for the Focus Is Your Flame graphic T-shirt, with front and back garment illustrations, color swatches, and measurements."
            width={1354}
            height={761}
            fit="contain"
            enlarge
          />
          <FashionMedia
            src="/images/caidens-courage/apparel/tshirt_grid_image_3.webp"
            srcSet={apparelSrcSet("tshirt_grid_image_3")}
            sizes={APPAREL_SIZES}
            alt="Four-panel marketing grid of the Focus Is Your Flame T-shirt on a walnut ground, showing the graphic, fabric, and worn details."
            width={1354}
            height={761}
            fit="contain"
            enlarge
          />
          <FashionMedia
            src="/images/caidens-courage/apparel/tshirt_comiccon_image_4.webp"
            srcSet={apparelSrcSet("tshirt_comiccon_image_4")}
            sizes={APPAREL_SIZES}
            alt="Los Angeles Comic Con board for Caiden's Courage apparel, with photographs of the produced Focus Is Your Flame T-shirt and the line From the page to the people."
            width={1354}
            height={761}
            fit="contain"
            enlarge
          />
        </div>
        <p className={styles.apparelCredit}>
          Lifestyle and product visualizations created with AI-assisted art direction.
          Original apparel production and LA Comic Con photography documented separately.
        </p>
      </section>

      <section className={`${styles.wrap} ${styles.close}`} aria-labelledby="fashion-close">
        <h2 id="fashion-close" className={styles.closeTitle}>
          Available for
          <br />
          <span className={styles.closeTitleLine}>selected projects.</span>
        </h2>
        <p className={styles.closeMeta}>
          <strong>Tarus D. Stills</strong>
          Creative Director &amp; Art Director
          <br />
          Los Angeles, California
        </p>
        <Link className={styles.closeLink} href="/contact">
          Get in touch ↗
        </Link>
      </section>
    </div>
  );
}
