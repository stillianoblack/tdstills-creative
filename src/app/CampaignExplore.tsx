"use client";

import { useEffect, useState } from "react";
import styles from "./creative.module.css";

const chapters = [
  { id: "different-minds", number: "01", label: "Different Minds" },
  { id: "season-of-courage", number: "02", label: "Season of Courage" },
  { id: "focus-flame", number: "03", label: "Focus Is Your Flame" },
] as const;

export function CampaignExplore() {
  const [active, setActive] = useState<(typeof chapters)[number]["id"]>(chapters[0].id);

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  useEffect(() => {
    const nodes = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((node): node is HTMLElement => node instanceof HTMLElement);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;
        if (id) setActive(id as (typeof chapters)[number]["id"]);
      },
      { rootMargin: "-18% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const list = (label: string) => (
    <ol>
      {chapters.map((chapter) => (
        <li key={`${label}-${chapter.id}`}>
          <a
            href={`#${chapter.id}`}
            aria-current={active === chapter.id ? "true" : undefined}
            onClick={() => setActive(chapter.id)}
          >
            <span>{chapter.number}</span>
            {chapter.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <div className={styles.campaignRailTrack}>
        <nav className={styles.campaignRail} aria-label="Explore campaigns">
          <p>Explore campaigns</p>
          {list("rail")}
        </nav>
      </div>
      <nav className={styles.campaignSelect} aria-label="Explore campaigns">
        <p>Explore campaigns</p>
        {list("select")}
      </nav>
    </>
  );
}
