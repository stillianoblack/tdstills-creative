"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type KeyboardEvent } from "react";
import { ProjectCard } from "./ProjectCard";
import styles from "./creative.module.css";
import {
  projectFilters,
  projectsCategoryHref,
  projectsForFilter,
  type ListedProject,
  type ProjectFilter,
  type ProjectSearchParams,
} from "@/data/creative-portfolio";

export function ProjectBrowser({
  projects,
  filter = "All Work",
  searchParams = {},
  fullSlug = "caidens-courage",
  uniform = false,
}: {
  projects: readonly ListedProject[];
  /** Active collection, derived from the Work page URL. */
  filter?: ProjectFilter;
  /** Current query string, used to preserve unrelated parameters in category links. */
  searchParams?: ProjectSearchParams;
  /** Slug that uses the full-bleed card treatment. Null keeps every card regular. */
  fullSlug?: string | null;
  /** Projects index only. Every card shares one grid cell and one media ratio. */
  uniform?: boolean;
}) {
  const router = useRouter();
  const visible = projectsForFilter(projects, filter);

  const onKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    const next: Record<string, number> = {
      ArrowRight: (index + 1) % projectFilters.length,
      ArrowLeft: (index - 1 + projectFilters.length) % projectFilters.length,
      Home: 0,
      End: projectFilters.length - 1,
    };
    const target = next[event.key];
    if (target === undefined) return;
    event.preventDefault();
    const nextFilter = projectFilters[target];
    router.push(projectsCategoryHref(nextFilter, searchParams), { scroll: false });
    const tabs = event.currentTarget.parentElement?.querySelectorAll<HTMLAnchorElement>(
      '[role="tab"]',
    );
    tabs?.[target]?.focus();
  };

  return (
    <>
      <div className={styles.filters} role="tablist" aria-label="Filter projects">
        {projectFilters.map((name, index) => {
          const selected = filter === name;
          return (
            <Link
              key={name}
              href={projectsCategoryHref(name, searchParams)}
              scroll={false}
              role="tab"
              id={`project-filter-${index}`}
              aria-selected={selected}
              aria-controls="project-filter-grid"
              tabIndex={selected ? 0 : -1}
              className={selected ? styles.filterActive : undefined}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {name}
            </Link>
          );
        })}
      </div>
      {filter === "Campaigns & Film" ? (
        <section
          className={styles.campaignsReel}
          aria-labelledby="demo-reel-heading"
        >
          <h2 id="demo-reel-heading" className={styles.sectionTitle}>
            Demo Reel
          </h2>
          <div className={styles.reel}>
            <video
              src="/videos/demo_2026_1-web.mp4"
              poster="/videos/demo_2026_1-poster.jpg"
              controls
              playsInline
              preload="metadata"
              aria-label="Creative demo reel"
            />
          </div>
        </section>
      ) : null}
      <div
        id="project-filter-grid"
        role="tabpanel"
        aria-labelledby={`project-filter-${projectFilters.indexOf(filter)}`}
        className={uniform ? `${styles.grid} ${styles.uniform}` : styles.grid}
        key={filter}
      >
        {visible.map((project) => (
          <ProjectCard
            key={`${filter}-${project.slug}`}
            href={project.href}
            image={project.image}
            imageAlt={project.imageAlt}
            title={project.title}
            label={project.label}
            loopSrc={project.cardLoop}
            hoverSrc={project.previewVideo}
            objectPosition={project.objectPosition}
            full={fullSlug != null && project.slug === fullSlug}
            contain={project.contain}
            film={project.film}
            restricted={project.restricted}
          />
        ))}
      </div>
    </>
  );
}
