"use client";

import { useState, type KeyboardEvent } from "react";
import { ProjectCard } from "./ProjectCard";
import styles from "./creative.module.css";
import {
  projectFilters,
  type CreativeProject,
  type ProjectFilter,
} from "@/data/creative-portfolio";

export function ProjectBrowser({ projects }: { projects: readonly CreativeProject[] }) {
  const [filter, setFilter] = useState<ProjectFilter>("All Work");
  const visible =
    filter === "All Work"
      ? projects
      : projects.filter((project) => project.categories?.includes(filter));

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
    const name = projectFilters[target];
    setFilter(name);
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
              onClick={() => setFilter(name)}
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
        className={styles.grid}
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
            full={project.slug === "caidens-courage"}
            contain={project.slug === "montage"}
            film={project.slug === "streaming-experience" || project.slug === "genius-sports"}
            restricted={project.slug === "streaming-experience"}
          />
        ))}
      </div>
    </>
  );
}
