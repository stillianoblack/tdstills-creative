import type { Metadata } from "next";
import { ProjectBrowser } from "../ProjectBrowser";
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
        <ProjectBrowser projects={listedProjects()} fullSlug={null} uniform />
      </div>
    </div>
  );
}
