import Link from "next/link";
import { homeFeaturedProjects } from "@/data/home-featured";
import { HomeProjectPreview } from "./HomeProjectPreview";
import { HomeReelLink } from "./HomeReelLink";
import styles from "./creative.module.css";
import home from "./home.module.css";

export function HomeFeaturedWork() {
  return (
    <section
      id="selected-projects"
      className={`${styles.section} ${home.featuredSection}`}
      aria-labelledby="selected-work-heading"
    >
      <div className={styles.wrap}>
        <div className={`${styles.sectionHead} ${home.featuredHead}`}>
          <h2 id="selected-work-heading" className={styles.sectionTitle}>
            Selected Work
          </h2>
          <div className={home.featuredActions}>
            <HomeReelLink />
            <Link className={styles.sectionLink} href="/projects">
              All projects
            </Link>
          </div>
        </div>
        <div className={home.featuredGrid}>
          {homeFeaturedProjects.map((project) => (
            <HomeProjectPreview key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
