"use client";

import { StudyLightbox } from "./StudyLightbox";
import styles from "./creative.module.css";

const APPAREL_PAIR = [
  {
    src: "/images/caidens-courage/apparel/tshirt_lifestyle_image_1.webp",
    alt: "Lifestyle campaign for the Focus Is Your Flame T-shirt, with the headline Made for minds that wander and a child wearing the navy graphic shirt.",
    label: "Focus Is Your Flame lifestyle campaign",
    width: 1354,
    height: 761,
  },
  {
    src: "/images/caidens-courage/apparel/tshirt_specs_image_2.webp",
    alt: "Technical specification board for the Focus Is Your Flame graphic T-shirt, with front and back garment illustrations, color swatches, and measurements.",
    label: "Focus Is Your Flame technical specification",
    width: 1354,
    height: 761,
  },
] as const;

export function CampaignApparelPair() {
  return (
    <StudyLightbox
      items={APPAREL_PAIR}
      className={styles.campaignApparelPair}
      sizes="(max-width: 720px) calc(100vw - 32px), min(592px, 46vw)"
      captions={false}
    />
  );
}
