"use client";

import { useState } from "react";
import styles from "./heritage.module.css";

const CHARACTERS = [
  {
    name: "Caiden",
    src: "/images/projects/caidens-courage-heritage/characters/caiden-hotspot.webp",
    hoverSrc:
      "/images/projects/caidens-courage-heritage/hover-states/caiden_hover_sketch.webp",
    alt: "Caiden, illustrated character from Caiden's Courage",
  },
  {
    name: "Miranda",
    src: "/images/projects/caidens-courage-heritage/characters/miranda-hotspot.webp",
    hoverSrc:
      "/images/projects/caidens-courage-heritage/hover-states/miranda_hover_sketch.webp",
    alt: "Miranda, illustrated character from Caiden's Courage",
  },
  {
    name: "Ezekiel",
    src: "/images/projects/caidens-courage-heritage/characters/zeke-hotspot.webp",
    hoverSrc:
      "/images/projects/caidens-courage-heritage/hover-states/zeke_hover_sketch.webp",
    alt: "Ezekiel, illustrated character from Caiden's Courage",
  },
  {
    name: "Charlie",
    src: "/images/projects/caidens-courage-heritage/characters/charlie-hotspot.webp",
    hoverSrc:
      "/images/projects/caidens-courage-heritage/hover-states/charlie_hover_sketch.webp",
    alt: "Charlie Perk, illustrated character from Caiden's Courage",
  },
  {
    name: "B-4",
    src: "/images/projects/caidens-courage-heritage/characters/b4-hotspot.webp",
    hoverSrc:
      "/images/projects/caidens-courage-heritage/hover-states/b_4_hover_sketch.webp",
    alt: "B-4, illustrated character from Caiden's Courage",
  },
] as const;

export function HeritageCharacterGrid() {
  const [revealed, setRevealed] = useState<string | null>(null);

  return (
    <div className={styles.characterGrid}>
      {CHARACTERS.map((character) => {
        const isRevealed = revealed === character.name;
        return (
          <figure
            key={character.name}
            className={`${styles.character} ${isRevealed ? styles.characterRevealed : ""}`}
          >
            <button
              type="button"
              className={styles.characterButton}
              aria-pressed={isRevealed}
              aria-label={`${character.name} character study`}
              onClick={() =>
                setRevealed((current) =>
                  current === character.name ? null : character.name,
                )
              }
            >
              <span className={styles.characterMedia}>
                <img
                  className={styles.characterImage}
                  src={character.src}
                  alt={character.alt}
                  width={500}
                  height={500}
                  loading="lazy"
                  decoding="async"
                />
                <img
                  className={`${styles.characterImage} ${styles.characterImageHover}`}
                  src={character.hoverSrc}
                  alt=""
                  aria-hidden="true"
                  width={800}
                  height={1000}
                  decoding="async"
                />
              </span>
            </button>
            <figcaption>{character.name}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}
