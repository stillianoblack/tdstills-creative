import type { Metadata } from "next";
import Link from "next/link";
import styles from "../creative.module.css";
import { buildPageMetadata } from "@/data/site-seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "TD Stills is a creative director and creative technologist working across brand, campaigns, and interactive experiences.",
  path: "/about",
});

const experience = [
  ["HBCU GO", "Head of Product & Design, streaming and CTV"],
  ["Genius Sports", "Principal Product Designer"],
  ["Amira Learning", "Product and experience design, education technology"],
  ["Montage", "Founder, creator platform"],
  ["Caiden's Courage", "Creative direction, brand, and character development"],
] as const;

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.projectHero}>
          <p className={styles.kicker}>About</p>
          <h1>TD Stills</h1>
        </header>
        <div className={styles.aboutSplit}>
          <div className={styles.prose}>
            <p>
              I&apos;m a multidisciplinary creative director and creative technologist
              working at the intersection of design, engineering, and storytelling.
            </p>
            <p>
              My work spans entertainment, sports, brand identity, motion, interactive
              experiences, and original intellectual property.
            </p>
            <p>
              I develop brands, lead multidisciplinary teams, and collaborate with
              agencies and in-house partners on campaigns, interactive experiences,
              and original entertainment.
            </p>
            <p>
              Author and illustrator credit for the Caiden&apos;s Courage books: Tarus D. Stills.
            </p>
            <p>
              <Link className={styles.textLink} href="/projects">
                View the work
              </Link>
            </p>
          </div>
          <img
            className={styles.portrait}
            src="/images/Heros/mephoto_headshot%201_portfolio.webp"
            alt="TD Stills"
          />
        </div>

        <section className={styles.section} aria-labelledby="experience-heading">
          <h2 id="experience-heading" className={styles.sectionTitle}>
            Experience
          </h2>
          <ul className={styles.experience}>
            {experience.map(([org, role]) => (
              <li key={org}>
                <strong>{org}</strong>
                <span>{role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="about-contact-heading">
          <div className={styles.contact}>
            <h2 id="about-contact-heading">Let&apos;s make something meaningful.</h2>
            <a href="mailto:tarusstills06@gmail.com">tarusstills06@gmail.com</a>
          </div>
        </section>
      </div>
    </div>
  );
}
