export type CreativeDiscipline =
  | "Creative Direction"
  | "Creative Technology"
  | "Motion & Interaction"
  | "Film & Production"
  | "Original IP";

export type CreativeProject = {
  slug: string;
  title: string;
  label: string;
  discipline: CreativeDiscipline;
  image: string;
  imageAlt: string;
  overview: string;
  challenge: string;
  role: string;
  approach: string;
  execution: string;
  recognition?: string;
  gallery: Array<{ src: string; alt: string }>;
};

export const creativeCapabilities = [
  {
    title: "Creative Direction",
    body: "Concept development, visual identity, art direction, and creative strategy.",
  },
  {
    title: "Creative Technology",
    body: "AI, interactive experiences, emerging technology, and rapid prototyping.",
  },
  {
    title: "Motion & Interaction",
    body: "Animation, motion systems, interaction design, and digital experiences.",
  },
  {
    title: "Film & Storytelling",
    body: "Filmmaking, production, illustration, world-building, and original intellectual property.",
  },
] as const;

export const creativeProjects: CreativeProject[] = [
  {
    slug: "genius-sports",
    title: "Genius Sports",
    label: "Interactive Experiences",
    discipline: "Motion & Interaction",
    image: "/images/Selected%20Works/GeniusSports/genius-sports-hero.webp",
    imageAlt: "Genius Sports fan engagement experience",
    overview:
      "Interactive fan experiences for Genius Sports, connecting content, participation, and partner branding across a broader Fan Engagement system.",
    challenge:
      "Separate engagement products needed a shared system for content, widgets, partner branding, and fan participation.",
    role:
      "Principal Product Design & Growth Strategist. I led audience engagement work across Genius Reels, interactive widgets, partner branding, and the Lean Design Framework.",
    approach:
      "The work moved from customer and partner discovery into co-created concepts, validation, and a partner beta, then into reusable platform capabilities.",
    execution:
      "Content creation, Genius Reels, interactive widgets, campaign configuration, partner branding, distribution, and fan participation.",
    gallery: [
      {
        src: "/images/Selected%20Works/GeniusSports/genius-sports-reels.webp",
        alt: "Genius Reels",
      },
      {
        src: "/images/Selected%20Works/GeniusSports/genius-sports-widgets.webp",
        alt: "Genius Sports interactive widgets",
      },
      {
        src: "/images/Selected%20Works/GeniusSports/genius-sports-platform-hero.webp",
        alt: "Genius Sports platform",
      },
    ],
  },
  {
    slug: "state-farm",
    title: "State Farm",
    label: "Design Systems",
    discipline: "Creative Direction",
    image: "/images/Selected%20Works/StateFarm/state-farm-hero.webp",
    imageAlt: "State Farm digital experience",
    overview:
      "Design-system and experience architecture work across State Farm products, including a claims journey organized around customer situations.",
    challenge:
      "Customers needed a clearer way to begin, understand their options, and take the next step without the experience mirroring internal structure.",
    role:
      "Principal UX Architect on strategic initiatives spanning product, design, engineering, research, and content.",
    approach:
      "Establish a shared architecture, then shape the claims experience around clarity, confidence, guidance, accessibility, and an obvious next action.",
    execution:
      "Global experience architecture, product hubs, and claims journeys designed to work across devices.",
    gallery: [
      {
        src: "/images/Selected%20Works/StateFarm/state-farm-architecture-map.webp",
        alt: "State Farm experience architecture",
      },
      {
        src: "/images/Selected%20Works/StateFarm/state-farm-claims-hero.webp",
        alt: "State Farm claims experience",
      },
      {
        src: "/images/Selected%20Works/StateFarm/state-farm-product-hubs.webp",
        alt: "State Farm product hubs",
      },
    ],
  },
  {
    slug: "amira-learning",
    title: "Amira Learning",
    label: "AI & Interactive Storytelling",
    discipline: "Creative Technology",
    image: "/images/Heros/Amira_Hero_2.webp",
    imageAlt: "Amira Learning interactive experience",
    overview:
      "Interactive learning experiences for Amira, combining reading practice with character, progression, and emotional reinforcement.",
    challenge:
      "Practice had to feel worth continuing, in a classroom or alone, without the feedback becoming punitive.",
    role:
      "Product and experience design for an AI reading platform, including progression, character feedback, and session pacing.",
    approach:
      "Build loops around effort, milestones, and character reactions so students can see momentum and want to return.",
    execution:
      "Progression systems, reward moments, character animation, and marketing films that show the experience in motion.",
    gallery: [
      {
        src: "/images/Selected%20Works/Amira/wewon_.webp",
        alt: "Amira learning progression",
      },
      {
        src: "/images/Selected%20Works/Amira/CharacterTakeaways.webp",
        alt: "Amira character feedback",
      },
      {
        src: "/images/Selected%20Works/Amira/feedback.webp",
        alt: "Amira feedback moments",
      },
    ],
  },
  {
    slug: "caidens-courage",
    title: "Caiden's Courage",
    label: "Original IP & World-building",
    discipline: "Original IP",
    image: "/images/Heros/Caidencourage_Hero.webp",
    imageAlt: "Caiden's Courage story world",
    overview:
      "An original children's story world about confidence, imagination, and courage, spanning books, illustration, and interactive storytelling.",
    challenge:
      "The story needed to hold together as a world, not only a single book, so a child could meet it in more than one form.",
    role:
      "Creator. Story, characters, world-building, and the interactive experiences that extend the world.",
    approach:
      "Start with the character and the world, then let books, illustration, and participation grow from the same story.",
    execution:
      "Narrative development, character and concept art, world-building, and interactive story moments.",
    gallery: [
      {
        src: "/images/Behind%20The%20Scenes/caiden_concept_Thumbnail.webp",
        alt: "Caiden's Courage concept art",
      },
      {
        src: "/images/Behind%20The%20Scenes/caiden_character_thumbnail.webp",
        alt: "Caiden's Courage characters",
      },
      {
        src: "/images/Behind%20The%20Scenes/worldbuilding_thumbnail_caiden.webp",
        alt: "Caiden's Courage world-building",
      },
    ],
  },
  {
    slug: "montage",
    title: "Montage",
    label: "Creative Technology",
    discipline: "Creative Technology",
    image: "/images/Selected%20Works/MontageCMS/4MontageCMS_header.webp",
    imageAlt: "Montage creator platform",
    overview:
      "A creator platform for making, scheduling, and presenting stories, with a visual language for both the people publishing and the people watching.",
    challenge:
      "Creators needed one place to manage stories, channels, and releases without the watching experience feeling like a tool.",
    role:
      "Founder. I defined the product vision, designed the creator and viewer experiences, and established the visual and interaction language.",
    approach:
      "Research with creators and filmmakers, then design the workspace, the viewer, and the system that connects them.",
    execution:
      "Creator workspace, viewer experience, scheduling, visual system, and the architecture that holds the platform together.",
    gallery: [
      {
        src: "/images/Selected%20Works/MontageCMS/montagecms-creator-workspace.webp",
        alt: "Montage creator workspace",
      },
      {
        src: "/images/Selected%20Works/MontageCMS/montagetv_watcher.webp",
        alt: "Montage viewer experience",
      },
      {
        src: "/images/Selected%20Works/MontageCMS/MovieAdaptive.webp",
        alt: "Montage adaptive viewing",
      },
    ],
  },
  {
    slug: "film",
    title: "Film & Music Videos",
    label: "Film Production & Visual Storytelling",
    discipline: "Film & Production",
    image: "/images/Selected%20Works/2x2selected_works/musicvideo_1.webp",
    imageAlt: "Music video production still",
    overview:
      "Film, commercial, and music-video production across narrative, branded, and music work.",
    challenge:
      "Each production asked for a different kind of leadership, from a short on a festival path to a feature made on a tight schedule.",
    role:
      "Producer, assistant director, executive producer, and associate producer, depending on the project.",
    approach:
      "Shape the story on set and in post, and keep the production moving without losing the picture.",
    execution:
      "Narrative shorts and a feature, branded commercial work, and music videos.",
    recognition:
      "Telly Award-winning short screened at Cannes, as Producer and Assistant Director. A short selected for the LA Film Festival, as Executive Producer. A feature produced on a 14-day schedule. Associate Producer on a Lil Baby music video.",
    gallery: [
      {
        src: "/images/Selected%20Works/2x2selected_works/trippingthefantasic.webp",
        alt: "Narrative film still",
      },
      {
        src: "/images/Behind%20The%20Scenes/Ford_Thumbnail.webp",
        alt: "Ford branded film still",
      },
      {
        src: "/images/Behind%20The%20Scenes/musicvideo.webp",
        alt: "Music video production",
      },
    ],
  },
  {
    slug: "hbcu-go",
    title: "Ford x HBCU GO",
    label: "Branded Film",
    discipline: "Film & Production",
    image: "/images/Behind%20The%20Scenes/Ford_Thumbnail.webp",
    imageAlt: "Ford and HBCU GO branded film",
    overview:
      "Branded commercial and narrative series work for Ford x HBCU GO, alongside the streaming experience built for HBCU sports and culture.",
    challenge:
      "The work had to carry the energy of HBCU culture in a commercial and in a living-room streaming experience.",
    role:
      "Head of Product & Design for the HBCU GO streaming and CTV experience. The Emmy recognized the Ford x HBCU GO branded series, which was made by a larger production team.",
    approach:
      "Treat the commercial and the product as parts of the same cultural story: discovery, navigation, and pride in the presentation.",
    execution:
      "Branded film, event discovery, CTV navigation, and a visual presentation built for the culture around the games.",
    recognition:
      "Emmy Award Winner — Ford x HBCU GO, for the branded commercial and narrative series.",
    gallery: [
      {
        src: "/images/Heros/HBCUgoCTV_Hero.webp",
        alt: "HBCU GO streaming experience",
      },
      {
        src: "/images/Selected%20Works/HBCUgo/EventDiscovery.webp",
        alt: "HBCU GO event discovery",
      },
      {
        src: "/images/Selected%20Works/HBCUgo/CulturalRelevance.webp",
        alt: "HBCU GO cultural presentation",
      },
    ],
  },
];

export const creativeDisciplineOrder: CreativeDiscipline[] = [
  "Creative Direction",
  "Creative Technology",
  "Motion & Interaction",
  "Film & Production",
  "Original IP",
];

export function projectBySlug(slug: string) {
  return creativeProjects.find((project) => project.slug === slug);
}
