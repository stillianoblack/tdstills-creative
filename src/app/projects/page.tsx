import type { Metadata } from "next";
import { ProjectCard } from "../ProjectCard";
import styles from "../creative.module.css";
import { listedProjects } from "@/data/creative-portfolio";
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
        <div className={styles.grid}>
          {listedProjects().map((project) => (
            <ProjectCard
              key={project.slug}
              href={`/projects/${project.slug}`}
              image={project.image}
              imageAlt={project.imageAlt}
              title={project.title}
              label={project.label}
              loopSrc={project.cardLoop}
              full={project.slug === "caidens-courage"}
              contain={project.slug === "montage"}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
