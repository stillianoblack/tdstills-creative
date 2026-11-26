import type { Metadata } from "next";
import styles from "../creative.module.css";
import { storiesRecognitionEntries } from "@/data/stories-slate-content";
import { buildPageMetadata } from "@/data/site-seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Awards",
  description:
    "Professional recognition for film, branded content, and production work by TD Stills.",
  path: "/awards",
});

export default function AwardsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.projectHero}>
          <p className={styles.kicker}>Awards</p>
          <h1>Recognition</h1>
        </header>
        <div className={styles.recognition}>
          {storiesRecognitionEntries.map((entry) => (
            <article key={entry.id}>
              <h2>{entry.title}</h2>
              <p>
                {entry.detail}
                {entry.category ? ` · ${entry.category}` : ""}
              </p>
            </article>
          ))}
        </div>
        <section className={styles.section}>
          <div className={styles.prose}>
            <p>
              Awards credited to a series or a production team, including the Emmy for
              Ford x HBCU GO, belong to that larger collaboration.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
