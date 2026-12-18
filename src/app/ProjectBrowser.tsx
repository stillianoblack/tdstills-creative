"use client";

import { useEffect, type KeyboardEvent, useState } from "react";
import { ProjectCard } from "./ProjectCard";
import styles from "./creative.module.css";
import {
  projectFilterHash,
  projectFilters,
  projectsForFilter,
  type CreativeProject,
  type ProjectFilter,
} from "@/data/creative-portfolio";

const filterFromHash = new Map<string, ProjectFilter>(
  projectFilters.map((name) => [projectFilterHash[name], name]),
);

function readFilterHash(): ProjectFilter | null {
  if (typeof window === "undefined") return null;
  return filterFromHash.get(window.location.hash.replace(/^#/, "")) ?? null;
}

function scrollToSelectedProjects() {
  document.getElementById("selected-projects")?.scrollIntoView({ block: "start" });
}

export function ProjectBrowser({
  projects,
  syncHash = false,
  fullSlug = "caidens-courage",
  uniform = false,
}: {
  projects: readonly CreativeProject[];
  syncHash?: boolean;
  /** Slug that uses the full-bleed card treatment. Null keeps every card regular. */
  fullSlug?: string | null;
  /** Projects index only. Every card shares one grid cell and one media ratio. */
  uniform?: boolean;
}) {
  const [filter, setFilter] = useState<ProjectFilter>("All Work");
  const visible = projectsForFilter(projects, filter);

  useEffect(() => {
    if (!syncHash) return;

    const apply = (scroll: boolean) => {
      const next = readFilterHash();
      setFilter(next ?? "All Work");
      if (scroll && next) {
        requestAnimationFrame(scrollToSelectedProjects);
      }
    };

    apply(true);

    const onHistory = () => apply(true);
    window.addEventListener("hashchange", onHistory);
    window.addEventListener("popstate", onHistory);
    window.addEventListener("load", onHistory);

    return () => {
      window.removeEventListener("hashchange", onHistory);
      window.removeEventListener("popstate", onHistory);
      window.removeEventListener("load", onHistory);
    };
  }, [syncHash]);

  const selectFilter = (name: ProjectFilter) => {
    setFilter(name);
    if (!syncHash) return;
    const hash = `#${projectFilterHash[name]}`;
    if (window.location.hash === hash) return;
    window.history.pushState(null, "", hash);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next: Record<string, number> = {
      ArrowRight: (index + 1) % projectFilters.length,
      ArrowLeft: (index - 1 + projectFilters.length) % projectFilters.length,
      Home: 0,
      End: projectFilters.length - 1,
    };
    const target = next[event.key];
    if (target === undefined) return;
    event.preventDefault();
    selectFilter(projectFilters[target]);
    const tabs = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabs?.[target]?.focus();
  };

  return (
    <>
      <div className={styles.filters} role="tablist" aria-label="Filter projects">
        {projectFilters.map((name, index) => {
          const selected = filter === name;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              id={`project-filter-${index}`}
              aria-selected={selected}
              aria-controls="project-filter-grid"
              tabIndex={selected ? 0 : -1}
              className={selected ? styles.filterActive : undefined}
              onClick={() => selectFilter(name)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {name}
            </button>
          );
        })}
      </div>
      <div
        id="project-filter-grid"
        role="tabpanel"
        aria-labelledby={`project-filter-${projectFilters.indexOf(filter)}`}
        className={uniform ? `${styles.grid} ${styles.uniform}` : styles.grid}
        key={filter}
      >
        {visible.map((project) => (
          <ProjectCard
            key={project.slug}
            href={`/projects/${project.slug}`}
            image={project.image}
            imageAlt={project.imageAlt}
            title={project.title}
            label={project.label}
            loopSrc={project.cardLoop}
            hoverSrc={project.previewVideo}
            full={fullSlug != null && project.slug === fullSlug}
            contain={project.slug === "montage"}
            film={project.slug === "streaming-experience" || project.slug === "genius-sports"}
            restricted={project.slug === "streaming-experience"}
          />
        ))}
      </div>
    </>
  );
}
