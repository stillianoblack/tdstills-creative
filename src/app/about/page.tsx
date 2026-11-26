import type { Metadata } from "next";
import Link from "next/link";
import styles from "../creative.module.css";
import { buildPageMetadata } from "@/data/site-seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "TD Stills is a multidisciplinary Creative Director and Creative Technologist working across entertainment, sports, media, education, and emerging technology.",
  path: "/about",
});

const experience = [
  ["HBCU GO", "Head of Product & Design, streaming and CTV"],
  ["Genius Sports", "Principal Product Design & Growth Strategist, fan engagement"],
  ["Amira Learning", "Product and experience design, education technology"],
  ["Montage", "Founder, creator platform"],
  ["Caiden's Courage", "Creator, original story world"],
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
              I&apos;m a multidisciplinary Creative Director and Creative Technologist
              working at the intersection of engineering, design, and storytelling.
            </p>
            <p>
              The work moves between creative leadership and making: directing the
              idea, designing the motion and interaction, and staying close enough
              to the technology to prototype it.
            </p>
            <p>
              That practice has lived in entertainment, sports, media, and education.
              It includes AI-supported learning, interactive fan experiences, film
              and music videos, and original worlds built to last beyond a single
              screen.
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
            <a href="mailto:stills@montage.tv">stills@montage.tv</a>
          </div>
        </section>
      </div>
    </div>
  );
}
