import type { Metadata } from "next";
import Link from "next/link";
import { GeniusSportsCard } from "./GeniusSportsCard";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";
import {
  creativeCapabilities,
  creativeProjects,
} from "@/data/creative-portfolio";
import { storiesRecognitionEntries } from "@/data/stories-slate-content";
import {
  HOME_META_DESCRIPTION,
  buildPageMetadata,
  pageTitle,
} from "@/data/site-seo";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle("Creative Director & Creative Technologist"),
  description: HOME_META_DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <div className={`${styles.page} ${styles.home}`}>
      <header className={`${styles.hero} ${styles.wrap}`}>
        <h1 className={styles.identity}>STILLS.</h1>
        <p className={styles.title}>Creative Director & Creative Technologist</p>
        <p className={styles.statement}>
          At the intersection of Engineering, Design & Storytelling.
        </p>
        <p className={styles.support}>Bringing bold ideas from concept to reality.</p>
      </header>

      <section className={`${styles.reel} ${styles.wrap}`} aria-label="Demo reel">
        <div className={styles.reelFrame}>
          <TrustedByVideo
            src="/videos/demo_2026.mp4"
            ariaLabel="Demo reel"
          />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="selected-work-heading">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <h2 id="selected-work-heading" className={styles.sectionTitle}>
              Selected Projects
            </h2>
            <Link className={styles.sectionLink} href="/projects">
              All projects
            </Link>
          </div>
          <div className={styles.grid}>
            {creativeProjects.filter((project) => project.listed !== false).map((project) =>
              project.previewVideo ? (
                <GeniusSportsCard
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  image={project.image}
                  imageAlt={project.imageAlt}
                  title={project.title}
                  label={project.label}
                  previewSrc={project.previewVideo}
                />
              ) : (
                <Link
                  key={project.slug}
                  className={styles.card}
                  href={`/projects/${project.slug}`}
                >
                  <div
                    className={
                      project.slug === "caidens-courage"
                        ? `${styles.cardMedia} ${styles.cardMediaFull}`
                        : styles.cardMedia
                    }
                  >
                    <img src={project.image} alt={project.imageAlt} />
                  </div>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardLabel}>{project.label}</p>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="capabilities-heading">
        <div className={styles.wrap}>
          <h2 id="capabilities-heading" className={styles.sectionTitle}>
            Creative Capabilities
          </h2>
          <div className={styles.disciplines} style={{ marginTop: "2rem" }}>
            {creativeCapabilities.map((item) => (
              <article key={item.title} className={styles.discipline}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="about-preview-heading">
        <div className={styles.wrap}>
          <h2 id="about-preview-heading" className={styles.sectionTitle}>
            About
          </h2>
          <div className={styles.prose} style={{ marginTop: "1.5rem" }}>
            <p>
              I&apos;m a multidisciplinary creative director and creative technologist
              working at the intersection of design, engineering, and storytelling.
            </p>
            <p>
              My work spans entertainment, sports, brand identity, motion, interactive
              experiences, and original intellectual property.
            </p>
            <p>
              I&apos;m also the creator, author, and illustrator of Caiden&apos;s Courage,
              an original children&apos;s entertainment property that brings together
              publishing, character design, interactive learning, and world-building.
            </p>
            <p>
              <Link className={styles.textLink} href="/about">
                Read the full story
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="recognition-heading">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <h2 id="recognition-heading" className={styles.sectionTitle}>
              Recognition
            </h2>
            <Link className={styles.sectionLink} href="/awards">
              Awards
            </Link>
          </div>
          <div className={styles.recognition}>
            {storiesRecognitionEntries.map((entry) => (
              <article key={entry.id}>
                <h3>{entry.title}</h3>
                <p>{entry.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="contact-heading">
        <div className={`${styles.wrap} ${styles.contact}`}>
          <h2 id="contact-heading">Let&apos;s make something meaningful.</h2>
          <a href="mailto:tarusstills06@gmail.com">tarusstills06@gmail.com</a>
        </div>
      </section>
    </div>
  );
}
