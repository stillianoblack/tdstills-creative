import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import Link from "next/link";
import { CreativeShowcase } from "./CreativeShowcase";
import { ProjectBrowser } from "./ProjectBrowser";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";
import home from "./home.module.css";
import { listedProjects } from "@/data/creative-portfolio";
import {
  HOME_META_DESCRIPTION,
  buildPageMetadata,
  pageTitle,
} from "@/data/site-seo";

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-condensed",
});

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle("Creative Director & Creative Technologist"),
  description: HOME_META_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const catalog = listedProjects();
  const basketball = catalog.find((project) => project.slug === "hbcu-go");
  const selectedProjects = basketball
    ? [basketball, ...catalog.filter((project) => project.slug !== "hbcu-go")]
    : catalog;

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
        <div className={home.triptych}>
          <div className={home.still}>
            <img
              src="/images/caidens-courage/lifestyle/couragecompanion_lifestlye-800.webp"
              srcSet="/images/caidens-courage/lifestyle/couragecompanion_lifestlye-480.webp 480w, /images/caidens-courage/lifestyle/couragecompanion_lifestlye-800.webp 800w"
              sizes="(max-width: 720px) 48vw, 220px"
              alt="An open Caiden's Courage activity workbook on a wooden desk with colored pencils."
              width={1769}
              height={2332}
            />
          </div>
          <div className={home.portrait}>
            <p className={home.roles}>
              <span>Designer</span>
              <span>Founder</span>
              <span>Creative Director</span>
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
          <div className={home.still}>
            <img
              src="/images/caidens-courage/lifestyle/phoneapp_lifestlye-800.webp"
              srcSet="/images/caidens-courage/lifestyle/phoneapp_lifestlye-480.webp 480w, /images/caidens-courage/lifestyle/phoneapp_lifestlye-800.webp 800w"
              sizes="(max-width: 720px) 48vw, 220px"
              alt="A phone showing the Caiden's Courage Focus Flight screen, set on a stack of books."
              width={1769}
              height={2332}
            />
          </div>
        </div>
        <div className={home.intro}>
          <p>
            Tarus D. Stills is a multidisciplinary creative director and creative
            technologist working at the intersection of design, technology, and
            storytelling. His work spans entertainment, sports, brand development,
            interactive experiences, and original intellectual property.
          </p>
          <a className={home.explore} href="#selected-projects">
            Explore selected work ↓
          </a>
        </div>
      </section>

      <CreativeShowcase />

      <section className={`${styles.reel} ${styles.wrap}`} aria-label="Demo reel">
        <div className={styles.reelFrame}>
          <TrustedByVideo src="/videos/demo_2026_1.mp4" ariaLabel="Demo reel" />
        </div>
        <p className={home.caption}>
          A selection of work across entertainment, sports, technology, and original
          storytelling.
        </p>
      </section>

      <div className={`${styles.wrap} ${home.transition}`}>
        <span>Design. Technology. Storytelling.</span>
        <span>Selected Work / 2026</span>
      </div>

      <section id="selected-projects" className={styles.section} aria-labelledby="selected-work-heading">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <h2 id="selected-work-heading" className={styles.sectionTitle}>
              Selected Projects
            </h2>
            <Link className={styles.sectionLink} href="/projects">
              All projects
            </Link>
          </div>
          <ProjectBrowser projects={selectedProjects} fullSlug={null} syncHash />
        </div>
      </section>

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
