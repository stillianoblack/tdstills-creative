import type { Metadata } from "next";
import Link from "next/link";
import styles from "../creative.module.css";
import {
  creativeDisciplineOrder,
  creativeProjects,
} from "@/data/creative-portfolio";
import { buildPageMetadata } from "@/data/site-seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Selected creative work across direction, technology, interaction, film, and original intellectual property.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.projectHero}>
          <p className={styles.kicker}>Projects</p>
          <h1>Selected work</h1>
        </header>
        {creativeDisciplineOrder.map((discipline) => {
          const projects = creativeProjects.filter(
            (project) =>
              project.listed !== false && project.discipline === discipline,
          );
          if (projects.length === 0) return null;
          return (
            <section key={discipline} className={styles.group} aria-labelledby={discipline}>
              <h2 id={discipline}>{discipline}</h2>
              <div className={styles.grid}>
                {projects.map((project) => (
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
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
