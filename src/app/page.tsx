import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import Link from "next/link";
import { HomeFeaturedWork } from "./HomeFeaturedWork";
import { HomeHeroStills } from "./HomeHeroStills";
import styles from "./creative.module.css";
import home from "./home.module.css";

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-condensed",
});

const HOME_TITLE = "TD Stills — Multidisciplinary Creative Director";
const HOME_DESCRIPTION =
  "Tarus D. Stills is a Los Angeles-based creative director working across brand development, character IP, film, consumer products, fashion, and interactive experiences.";
const HOME_OG_TITLE = "TD Stills — Creative Direction, Brand & Entertainment";
const HOME_OG_DESCRIPTION =
  "Selected work spanning original intellectual property, brand campaigns, fashion, film, and interactive media.";
const HOME_SHARE_IMAGE = "/images/home/caidens-courage-share.jpg";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  authors: [{ name: "Tarus D. Stills" }],
  alternates: {
    canonical: "https://tdstills.com",
  },
  openGraph: {
    title: HOME_OG_TITLE,
    description: HOME_OG_DESCRIPTION,
    url: "https://tdstills.com",
    type: "website",
    images: [
      {
        url: HOME_SHARE_IMAGE,
        width: 1200,
        height: 630,
        alt: "Caiden and B-4 in a forest clearing from Caiden’s Courage.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_OG_TITLE,
    description: HOME_OG_DESCRIPTION,
    images: [HOME_SHARE_IMAGE],
  },
};

export default function HomePage() {
  return (
    <div className={`${styles.page} ${styles.home} ${home.canvas} ${condensed.variable}`}>
      <section className={`${styles.wrap} ${home.hero}`} aria-label="TD Stills">
        <div className={home.display}>
          <h1>
            Crafting
            <br />
            culture.
          </h1>
        </div>
        <HomeHeroStills>
          <div className={home.portrait}>
            <p className={home.roles}>
              <span>Creative Director</span>
              <span>& Founder</span>
            </p>
            <img
              src="/images/headshots-profiles/CD_TD_Headshot_copy-800.webp"
              srcSet="/images/headshots-profiles/CD_TD_Headshot_copy-480.webp 480w, /images/headshots-profiles/CD_TD_Headshot_copy-800.webp 800w, /images/headshots-profiles/CD_TD_Headshot_copy-1200.webp 1200w"
              sizes="(max-width: 720px) 92vw, 280px"
              fetchPriority="high"
              alt="Tarus D. Stills."
              width={3727}
              height={5413}
            />
          </div>
        </HomeHeroStills>
        <div className={home.intro}>
          <p>
            I&apos;m Tarus D. Stills, a multidisciplinary creative director and
            founder. I build brands, create original worlds, and lead teams that
            bring stories to life across entertainment, design, technology, and
            culture.
          </p>
          <a className={home.explore} href="#selected-projects">
            Explore selected work ↓
          </a>
        </div>
      </section>

      <HomeFeaturedWork />

      <section className={`${styles.wrap} ${home.close}`} aria-labelledby="close-heading">
        <h2 id="close-heading">
          Let&apos;s make
          <br />
          something
          <br />
          extraordinary.
        </h2>
        <div className={home.closeLinks}>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a href="https://tarusstills.com">Product &amp; Technology Portfolio</a>
        </div>
      </section>
    </div>
  );
}
