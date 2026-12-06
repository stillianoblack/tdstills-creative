import type { Metadata } from "next";
import Link from "next/link";
import { CreativeShowcase } from "./CreativeShowcase";
import { ProjectBrowser } from "./ProjectBrowser";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";
import {
  creativeCapabilities,
  listedProjects,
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
        <p className={styles.title}>
          Creative Director.
          <br />
          Creative Technologist.
          <br />
          Storyteller.
        </p>
        <div className={styles.heroIntro}>
          <p>
            With 15+ years of experience across agency and in-house creative
            environments, I lead multidisciplinary teams at the intersection of
            creativity, technology, and storytelling.
          </p>
          <p>
            My work spans integrated campaigns, branded entertainment, interactive
            experiences, emerging technology, and original intellectual property. I
            focus on developing compelling creative strategies, elevating creative
            execution, and bringing ambitious ideas to life through collaboration,
            design, and technology.
          </p>
          <p>
            My goal is to empower creative teams to produce meaningful work that
            connects brands, audiences, and experiences.
          </p>
        </div>
      </header>

      <CreativeShowcase />

      <section className={`${styles.reel} ${styles.wrap}`} aria-label="Demo reel">
        <div className={styles.reelFrame}>
          <TrustedByVideo
            src="/videos/demo_2026_1.mp4"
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
          <ProjectBrowser projects={listedProjects()} />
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
