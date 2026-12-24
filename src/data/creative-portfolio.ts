export type CreativeDiscipline =
  | "Creative Direction"
  | "Creative Technology"
  | "Motion & Interaction"
  | "Film & Production"
  | "Original IP";

export const projectFilters = [
  "All Work",
  "Entertainment & IP",
  "Branding",
  "Campaigns & Film",
  "Interactive",
  "Fashion",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];
export type ProjectCategory = Exclude<ProjectFilter, "All Work">;

export const projectFilterHash: Record<ProjectFilter, string> = {
  "All Work": "all-work",
  "Entertainment & IP": "entertainment-ip",
  Branding: "branding",
  "Campaigns & Film": "campaigns-film",
  Interactive: "interactive",
  Fashion: "fashion",
};

/** Previous hash fragments continue to resolve after the filter rename. */
export const projectFilterHashAliases: Record<string, ProjectFilter> = {
  "creative-direction": "All Work",
  "brand-strategy-gtm": "Branding",
  "brand-identity": "Branding",
  "campaigns-storytelling": "Campaigns & Film",
  "interactive-product-design": "Interactive",
  "kids-family-entertainment": "Entertainment & IP",
  apparel: "Fashion",
  "fashion-apparel": "Fashion",
};

/** Query values for shareable Work page category URLs. All Work omits the parameter. */
export const projectFilterQuery: Record<ProjectFilter, string | null> = {
  "All Work": null,
  "Entertainment & IP": "entertainment",
  Branding: "branding",
  "Campaigns & Film": "campaigns",
  Interactive: "interactive",
  Fashion: "fashion",
};

const projectFilterByQuery = new Map<string, ProjectFilter>(
  projectFilters.flatMap((name) => {
    const query = projectFilterQuery[name];
    return query ? [[query, name] as const] : [];
  }),
);

export type ProjectSearchParams = {
  [key: string]: string | string[] | undefined;
};

export function firstSearchParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

/** Missing or unknown category values resolve to All Work. */
export function projectFilterFromCategoryParam(
  value: string | string[] | undefined,
): ProjectFilter {
  const raw = firstSearchParam(value)?.trim().toLowerCase();
  if (!raw) return "All Work";
  return projectFilterByQuery.get(raw) ?? "All Work";
}

export function hasWorkCategoryParam(
  value: string | string[] | undefined,
): boolean {
  return Boolean(firstSearchParam(value)?.trim());
}

/** Build a /projects href that sets or clears category and keeps other query params. */
export function projectsCategoryHref(
  filter: ProjectFilter,
  current: ProjectSearchParams = {},
): string {
  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(current)) {
    if (key === "category" || value == null) continue;
    if (Array.isArray(value)) {
      for (const item of value) params.append(key, item);
    } else {
      params.append(key, value);
    }
  }

  const category = projectFilterQuery[filter];
  if (category) params.set("category", category);

  const query = params.toString();
  return query ? `/projects?${query}` : "/projects";
}

export type ProjectPresentation = {
  title?: string;
  label?: string;
  href?: string;
  image?: string;
  imageAlt?: string;
  /** Set false to keep a category card still, even when the project has hover media. */
  cardLoop?: string | false;
  previewVideo?: string | false;
  objectPosition?: string;
};

export type ListedProject = {
  slug: string;
  title: string;
  label: string;
  href: string;
  image: string;
  imageAlt: string;
  cardLoop?: string;
  previewVideo?: string;
  objectPosition?: string;
  contain?: boolean;
  film?: boolean;
  restricted?: boolean;
};

type CollectionEntry = {
  slug: string;
  presentation?: ProjectPresentation;
};

export const caidenLeadership = {
  liveUrl: "https://caidenscourage.com/",
} as const;

export type CreativeProject = {
  slug: string;
  title: string;
  label: string;
  /** A project can appear in more than one filter. */
  categories?: readonly ProjectCategory[];
  discipline: CreativeDiscipline;
  image: string;
  imageAlt: string;
  overview: string;
  challenge: string;
  role: string;
  approach: string;
  execution: string;
  recognition?: string;
  gallery: Array<{
    src: string;
    alt: string;
    width?: number;
    height?: number;
    srcSet?: string;
    sizes?: string;
  }>;
  /**
   * Hidden from the homepage and projects index.
   * Unpublished projects also redirect their public URL to the portfolio listing.
   */
  listed?: boolean;
  /** Kept at its URL, and omitted from the homepage and projects grids. */
  showInGrid?: boolean;
  /** Verified public site. The project header hides the link when this is absent. */
  liveUrl?: string;
  /** Place the overview above the hero media, then omit it from the body. */
  leadWithOverview?: boolean;
  galleryPresentation?: "stacked";
  disciplines?: readonly string[];
  featuredVideo?: string;
  /** Second full-width film, directly under the featured video. */
  secondaryVideo?: string;
  /** Third full-width film, directly under the secondary video. */
  tertiaryVideo?: string;
  /** Personal credit. Shown without claiming direction of the whole production. */
  credit?: string;
  /** Short editorial line under the project header. */
  lead?: string;
  /** Case-study eyebrow when it differs from the homepage card descriptor. */
  eyebrow?: string;
  /** Presentation boards carry the copy. Skip the narrative sections. */
  boards?: boolean;
  intro?: readonly string[];
  chapters?: readonly {
    video: string;
    videoLabel: string;
    title: string;
    kicker: string;
    paragraphs: readonly string[];
  }[];
  /** Homepage hover preview. Omitted projects keep the static card. */
  previewVideo?: string;
  /** Short looping preview for the project card. Poster remains `image`. */
  cardLoop?: string;
  positioning?: string;
  spread?: {
    title: string;
    kicker: string;
    paragraphs: readonly string[];
    loopsTitle: string;
    loopsBrief: string;
    loops: readonly { src: string; number: string; title: string }[];
  };
  /** Homepage and cards still use `image`. Set false to keep that still out of the project header. */
  showHeaderStill?: boolean;
  motion?: readonly { src: string; title: string }[];
  campaigns?: {
    heading: string;
    description: string;
    items: readonly {
      src: string;
      meta: string;
      title: string;
      subtitle: string;
    }[];
  };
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

const COUR_BOARD_SIZES = "(min-width: 800px) 1216px, calc(100vw - 32px)";

function courBoard(file: string, alt: string) {
  return {
    src: `/images/cour-heritage/${file}.webp`,
    srcSet: `/images/cour-heritage/${file}-800.webp 800w, /images/cour-heritage/${file}.webp 1354w, /images/cour-heritage/${file}-2432.webp 2432w`,
    sizes: COUR_BOARD_SIZES,
    width: 2432,
    height: 1367,
    alt,
  };
}

export const creativeProjects: CreativeProject[] = [
  {
    slug: "genius-sports",
    title: "Genius Sports",
    categories: ["Interactive"],
    label: "Fan Engagement + Genius IQ",
    previewVideo: "/videos/genius-ml-hover.mp4",
    cardLoop: "/videos/genius-ml-hover.mp4",
    discipline: "Motion & Interaction",
    image: "/images/genius-sports/GIQ-Machine-Learning-card.jpg",
    imageAlt: "Genius Sports machine learning visualization over a live basketball broadcast",
    disciplines: [
      "Creative Direction",
      "Interactive Experiences",
      "Product Design",
      "Sports Technology",
      "Data Visualization",
    ],
    featuredVideo:
      "/videos/2025_augmentation_showcase_reel_v1%20(1080p).mp4",
    overview:
      "Reimagining the live sports experience through interactive technology, intelligent data visualization, and immersive digital storytelling. Bringing fans closer to the game by transforming real-time sports data into meaningful, engaging experiences.",
    challenge:
      "Separate engagement products needed a shared system for content, widgets, partner branding, and fan participation.",
    role: "Principal Product Designer",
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
    motion: [
      {
        src: "/videos/GIQ-Augmentation.webm",
        title: "Genius IQ — Augmentation",
      },
      {
        src: "/videos/GIQ-Machine-Learning.webm",
        title: "Genius IQ — Machine Learning",
      },
    ],
  },
  {
    slug: "cartoon-network",
    title: "Cartoon Network",
    categories: ["Entertainment & IP", "Campaigns & Film"],
    label: "NBA All-Star Slam Dunk Contest",
    discipline: "Creative Direction",
    image:
      "/images/Selected%20Works/2x2selected_works/cartoon_network_allstardunk.webp",
    imageAlt:
      "Cartoon Network NBA All-Star Slam Dunk broadcast with Teen Titans characters",
    disciplines: [
      "Animation",
      "Motion Design",
      "Branded Entertainment",
      "Visual Effects",
      "Sports Entertainment",
    ],
    positioning: "Animation, Motion Design & Branded Entertainment",
    credit: "Interactive + Creative Experience Producer",
    lead: "Where basketball meets animation.",
    intro: [
      "What happens when the energy of the NBA Slam Dunk Contest collides with the imagination of Cartoon Network? A new kind of sports entertainment emerges, blending live-action footage, animated characters, playful visual effects, and branded storytelling.",
      "Created for Cartoon Network's special edition of the NBA All-Star Slam Dunk Contest presented by Nike, the project transformed real basketball moments into an animated experience for a new generation of fans.",
    ],
    showHeaderStill: false,
    galleryPresentation: "stacked",
    previewVideo: "/videos/NBA_SLAM_TWUSong-hover.mp4",
    cardLoop: "/videos/NBA_SLAM_TWUSong-hover.mp4",
    overview:
      "An animated sports entertainment experience bringing the worlds of Cartoon Network and professional basketball together through character-driven storytelling, motion design, and broadcast innovation.",
    challenge: "",
    role: "Interactive + Creative Experience Producer on Cartoon Network x Allstar Dunk.",
    approach: "",
    execution: "",
    chapters: [
      {
        video: "/videos/CN_portfolio.mp4",
        videoLabel: "Cartoon Network NBA All-Star Slam Dunk portfolio film",
        title: "Reimagining the Game",
        kicker: "The Creative Challenge",
        paragraphs: [
          "How do you turn one of basketball's biggest moments into an experience that feels unmistakably Cartoon Network?",
          "The challenge was to bring the excitement of the NBA Slam Dunk Contest into a world of animated characters, unexpected humor, and playful visual effects. The experience needed to feel natural alongside real basketball footage while introducing a new layer of entertainment for younger fans.",
        ],
      },
      {
        video: "/videos/cartoon_network_teen_titans_go_takeover_promo.mp4",
        videoLabel: "Teen Titans GO takeover promo",
        title: "A Cartoon Network Takeover",
        kicker: "The Creative Brief",
        paragraphs: [
          "Bring the personality of Teen Titans GO! into the world of professional basketball.",
          "The brand promo needed to connect Cartoon Network's familiar characters with the energy of NBA All-Star Weekend. Animation, humor, and visual storytelling helped create a playful crossover between sports and entertainment, giving fans a new way to experience the game.",
        ],
      },
      {
        video: "/videos/NBA-SLAM_Loop1%20(1).mp4",
        videoLabel: "NBA Slam Dunk animation loop",
        title: "Beyond the Broadcast",
        kicker: "The Creative Challenge",
        paragraphs: [
          "Live sports are unpredictable. Every dunk, missed shot, and unexpected moment creates a new creative opportunity.",
          "The challenge was to build a flexible animation toolkit that could respond to different basketball moments.",
        ],
      },
    ],
    spread: {
      title: "Designed for the Unexpected",
      kicker: "The Creative Brief",
      paragraphs: [
        "Live basketball does not wait for a storyboard. The work was an adaptable animation toolkit: character motion, visual effects, and branded humor that could meet a dunk, a miss, or a moment nobody planned.",
        "The broadcast stayed a broadcast. Nothing here asks a viewer to control the animation. The portfolio is where those motion studies can be played.",
      ],
      loopsTitle: "Animation Loops",
      loopsBrief: "Four short studies from the Slam Dunk toolkit.",
      loops: [
        {
          number: "01",
          title: "Meatballs Dunk",
          src: "/videos/501_Meatballs_Dunk_2022-09-22-201736_oyol.mp4",
        },
        {
          number: "02",
          title: "Waffles",
          src: "/videos/506_Waffles04_2022-09-22-201807_ocne.mp4",
        },
        {
          number: "03",
          title: "TWU Song",
          src: "/videos/NBA_SLAM_TWUSong.mp4",
        },
        {
          number: "04",
          title: "Meatballs",
          src: "/videos/NBA_SLAM_Meatballs.mp4",
        },
      ],
    },
    gallery: [
      {
        src: "/images/Selected%20Works/2x2selected_works/cartoon_network_allstardunk.webp",
        alt: "Cartoon Network NBA All-Star Slam Dunk broadcast with Teen Titans characters",
      },
      {
        src: "/images/Behind%20The%20Scenes/slamdunk_cartoon_commercial_thumbnail.webp",
        alt: "Cartoon Network NBA All-Star Slam Dunk title animation",
      },
    ],
  },
  {
    slug: "state-farm",
    title: "State Farm",
    categories: ["Branding", "Interactive", "Campaigns & Film"],
    label: "Creative Direction, Digital Experiences & Motion Design",
    eyebrow: "Creative Direction / Motion Design / Digital Experiences",
    discipline: "Creative Direction",
    image: "/images/state-farm/state-farm-card-1280.webp",
    imageAlt:
      "State Farm workplace display animation introducing Web Applications.",
    cardLoop: "/videos/home/state-farm-preview.mp4",
    previewVideo: "/videos/home/state-farm-preview.mp4",
    featuredVideo:
      "/videos/state-farm-environmental-motion/WelcomeScreen-ISD-1080p.mp4",
    showHeaderStill: false,
    leadWithOverview: true,
    overview:
      "My work at State Farm brought together customer journey strategy, digital design and motion graphics. I contributed to how the brand communicated across customer-facing digital experiences and internal technology environments.",
    challenge: "",
    role: "Principal User Experience Architect. Led a multidisciplinary team of three designers and two content strategists.",
    approach: "",
    execution: "",
    gallery: [],
  },
  {
    slug: "amira-learning",
    title: "Amira Learning",
    categories: ["Entertainment & IP", "Interactive"],
    label: "AI & Interactive Storytelling",
    discipline: "Creative Technology",
    image: "/images/Heros/Amira_Hero_2.webp",
    imageAlt: "Amira Learning interactive experience",
    cardLoop: "/videos/DrBackfire_Character.mp4",
    liveUrl: "https://www.amiralearning.com/",
    leadWithOverview: true,
    galleryPresentation: "stacked",
    featuredVideo: "/videos/AmiraLearning.mp4",
    secondaryVideo: "/videos/DrBackfire_Character.mp4",
    tertiaryVideo: "/videos/catch-that-bot-title-card.mp4",
    showHeaderStill: false,
    overview:
      "Interactive learning for Amira, where reading practice meets character, progression, and a reason to continue.",
    challenge: "",
    role:
      "Product and experience design for character, progression, and the pace of a reading session.",
    approach: "",
    execution: "",
    gallery: [
      {
        src: "/images/Heros/Amira_Hero_2.webp",
        alt: "Amira Learning interactive experience",
      },
    ],
    campaigns: {
      heading: "In-Game Marketing & Interactive Experiences",
      description:
        "Bringing learning to life through character-driven motion, interactive storytelling, and playful moments that celebrate student progress and encourage engagement.",
      items: [
        {
          src: "/videos/Amira_Marketing_9x16_1.mp4",
          meta: "Campaign 01 — 9:16",
          title: "Look what I did in Amira today",
          subtitle: "Student celebration loop",
        },
        {
          src: "/videos/Amira_Marketing_9x16_2.mp4",
          meta: "Campaign 02 — 9:16",
          title: "Listen!",
          subtitle: "Voice-assisted reading interaction",
        },
      ],
    },
  },
  {
    slug: "caidens-courage",
    title: "Caiden's Courage",
    categories: ["Entertainment & IP", "Branding", "Fashion"],
    label: "Product Marketing · Creative Direction · Brand Development · World-Building",
    discipline: "Original IP",
    image: "/images/caidens-courage/hero/Courage_Brand_Hero%20copy.webp",
    imageAlt:
      "Caiden's Courage brand ecosystem featuring original comic artwork, visual identity, characters, campaigns, publishing, packaging, and interactive experiences.",
    overview:
      "Creating an original children's entertainment property that celebrates different minds through character development, visual storytelling, publishing, interactive technology, and immersive brand experiences.",
    challenge: "",
    role: "Creative Director, Author & Illustrator",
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
    slug: "caidens-courage-campaigns",
    title: "Caiden's Courage: Campaigns",
    categories: ["Campaigns & Film"],
    label: "Creative Direction · Integrated Campaigns · Brand Storytelling",
    discipline: "Creative Direction",
    cardLoop: "/videos/Caiden_Camp_Reel-card.mp4",
    image: "/images/caidens-courage/b4/campaigns/DifferentMinds_Campaign%20copy.webp",
    imageAlt: "Different Minds. Extraordinary Power. campaign composition.",
    overview:
      "Three campaigns carrying one idea: different minds are extraordinary, focus is a strength, and courage can be held.",
    challenge: "",
    role:
      "Creative Direction · Brand Strategy · Art Direction · Campaign Storytelling",
    approach: "",
    execution: "",
    gallery: [],
  },
  {
    slug: "caidens-courage-interactive",
    title: "Focus Flame Academy",
    categories: ["Interactive"],
    label: "Creative Technology · Interactive Design · EdTech",
    discipline: "Creative Technology",
    cardLoop: "/videos/FocusFlamecadmey_1-card.mp4",
    image: "/images/caidens-courage/b4/action/B_4_interact_in_action.webp",
    imageAlt: "B-4 interactive guide inside the learning experience.",
    overview:
      "A character-driven interactive experience that extends Caiden's Courage into games, guidance, and mobile play.",
    challenge: "",
    role:
      "Creative Direction · Character Development · Interactive Experience Design · Creative Technology",
    approach: "",
    execution: "",
    gallery: [],
  },
  {
    slug: "streaming-experience",
    title: "FOX One / FOX Sports",
    categories: ["Interactive"],
    label: "Creative Technology · Interactive Experiences",
    discipline: "Creative Technology",
    image: "/images/fox-one/logo_intro03_FoxOne-poster.jpg",
    imageAlt: "FOX ONE logo",
    cardLoop: "/videos/logo_intro03_FoxOne.mp4",
    overview:
      "Consulting engagement as Principal Product Designer for FOX One / FOX Sports. The full case study is available upon request.",
    challenge: "",
    role: "Principal Product Designer — Consultant",
    approach: "",
    execution: "",
    gallery: [],
    showHeaderStill: false,
    /** Temporary. Set true and remove the portfolio redirects to publish again. */
    listed: false,
  },
  {
    slug: "montage",
    title: "Montage",
    categories: ["Interactive"],
    label: "Creative Technology",
    discipline: "Creative Technology",
    cardLoop: "/videos/montage-creator-epg-card.mp4",
    image: "/images/Selected%20Works/MontageCMS/4MontageCMS_header.webp",
    imageAlt: "Montage creator platform",
    overview:
      "Creative direction and product design for Montage, a media platform connecting content management, streaming, and creative workflows.",
    challenge: "",
    role: "Head of Product Design",
    approach: "",
    execution: "",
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
    categories: ["Campaigns & Film"],
    label: "Film Production & Visual Storytelling",
    discipline: "Film & Production",
    image: "/images/Selected%20Works/2x2selected_works/musicvideo_1.webp",
    imageAlt: "Music video production still",
    credit:
      "Producer, assistant director, executive producer, and associate producer, depending on the project.",
    leadWithOverview: true,
    overview:
      "Film, commercial, and music-video production across narrative, branded, and music work.",
    challenge: "",
    role: "",
    approach: "",
    execution: "",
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
    title: "HBCU GO",
    categories: ["Branding", "Interactive"],
    label: "Brand Evolution · Creative Direction · Digital Entertainment",
    discipline: "Creative Direction",
    image: "/images/hbcu-go/HBCUGO_Sizzle_Update.webp",
    imageAlt: "HBCU GO Sports identity in a basketball arena.",
    cardLoop: "/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4",
    previewVideo: "/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4",
    overview:
      "Evolving a culturally significant media brand into a connected sports and entertainment ecosystem through broadcast identity, motion design, streaming products, and branded entertainment.",
    challenge:
      "The work had to carry the energy of HBCU culture in a commercial and in a living-room streaming experience.",
    role:
      "Head of Product, Design & Content. The Emmy recognized the Ford x HBCU GO branded series, which was made by a larger production team.",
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
  {
    slug: "hbcu-go-football",
    title: "HBCUgo Football",
    showInGrid: false,
    categories: ["Interactive"],
    label: "Creative Direction & Streaming Innovation",
    discipline: "Creative Direction",
    image: "/images/hbcu-go/HBCUGO_Sizzle_logo-still.jpg",
    imageAlt: "HBCUgo football logo animation",
    cardLoop: "/videos/hbcu-go/HBCUGO_Sizzle_logo.mp4",
    overview:
      "As Head of Product, Design & Content, I led the creative direction and design of HBCU GO's streaming experience across web, mobile, and connected TV, helping establish a digital destination for HBCU sports and culture.",
    challenge: "",
    role: "Head of Product, Design & Content",
    approach: "",
    execution: "",
    gallery: [],
  },
  {
    slug: "cour-heritage-01",
    title: "COUR Heritage 01",
    categories: ["Branding", "Fashion"],
    label: "Footwear Design · Apparel · Creative Direction",
    eyebrow: "Footwear Design · Apparel · Brand Development",
    discipline: "Creative Direction",
    boards: true,
    showHeaderStill: false,
    image: "/images/cour-heritage/coursneakers_breath_of_life.webp",
    imageAlt: "COUR Heritage 01 Breath of Life mixed-textile edition.",
    overview: "COUR Heritage 01 footwear collection.",
    challenge: "",
    role: "",
    approach: "",
    execution: "",
    gallery: [
      courBoard(
        "coursneakers_signature",
        "COUR Heritage 01 signature edition in powder blue.",
      ),
      courBoard(
        "coursneakers_sketch",
        "Hand-drawn COUR Heritage 01 sketches.",
      ),
      courBoard(
        "coursneakers_breath_of_life",
        "COUR Heritage 01 Breath of Life mixed-textile edition.",
      ),
      courBoard(
        "coursneakers_craftsmanship",
        "COUR Heritage 01 material and construction details.",
      ),
      courBoard(
        "coursneakers_fabric_perspective",
        "COUR Heritage 01 Breath of Life, shown from multiple perspectives.",
      ),
      courBoard(
        "coursneakers_ember_forrest",
        "COUR Heritage 01 Ember Forest textile edition.",
      ),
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

const listingExtras: ListedProject[] = [
  {
    slug: "moncler-adidas",
    title: "Moncler × adidas",
    label: "Art Direction · Fashion Campaign · Branded Film",
    href: "/projects/moncler-adidas",
    image: "/moncler-adidas/media/campaign-grid.jpg",
    imageAlt:
      "Moncler × adidas campaign stills: an orange adidas Trefoil graphic, a red editorial portrait, and a yellow jacket against deep blue.",
    previewVideo: "/moncler-adidas/media/monclerxaddidas.mp4",
    cardLoop: "/moncler-adidas/media/monclerxaddidas.mp4",
  },
  {
    slug: "fashion",
    title: "Fashion & Brand Direction",
    label: "Fashion Editorial · Art Direction · Campaign Films",
    href: "/fashion",
    image: "/images/fashion/black-fairy-queen-red.jpg",
    imageAlt:
      "A model in a red dress with gold jewelry beside red flowers in the Black Fairy Queen fashion film.",
    objectPosition: "78% 42%",
    previewVideo: "/videos/home/fashion-preview.mp4",
    cardLoop: "/videos/home/fashion-preview.mp4",
  },
];

const campaignOnlyListings: ListedProject[] = [
  {
    slug: "ford-hbcu-go",
    title: "Ford × HBCU GO",
    label: "Branded Entertainment · Campaign Film",
    href: "/projects/hbcu-go#ford-heading",
    image: "/images/hbcu-go/ford-accelerating-brilliance-still.jpg",
    imageAlt:
      "Ford × HBCU GO Accelerating Brilliance campaign still with Hampton University apparel.",
  },
];

const allWorkCollection: readonly CollectionEntry[] = [
  { slug: "moncler-adidas" },
  {
    slug: "hbcu-go",
    presentation: {
      label: "Brand Development · Creative Direction · Streaming Media",
      image: "/images/hbcu-go/HBCUGO_Sizzle_Update.webp",
      imageAlt: "HBCU GO Sports identity in a basketball arena.",
      cardLoop: "/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4",
      previewVideo: "/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4",
    },
  },
  {
    slug: "cartoon-network",
    presentation: {
      label: "Character Entertainment · Creative Production",
    },
  },
  {
    slug: "caidens-courage",
    presentation: {
      label: "Original IP · Brand Development · World-Building",
      image: "/images/caidens-courage/hero/Courage_Brand_Hero%20copy.webp",
      imageAlt:
        "Caiden's Courage brand ecosystem featuring original comic artwork, visual identity, characters, campaigns, publishing, packaging, and interactive experiences.",
    },
  },
  { slug: "fashion" },
  {
    slug: "caidens-courage-campaigns",
    presentation: {
      title: "Different Minds. Extraordinary Power.",
      label: "Creative Direction · Integrated Campaigns · Brand Storytelling",
      image: "/images/caidens-courage/b4/campaigns/DifferentMinds_Campaign%20copy.webp",
      imageAlt: "Different Minds. Extraordinary Power. campaign composition.",
    },
  },
  {
    slug: "genius-sports",
    presentation: {
      label: "Creative Technology · Sports Entertainment · Fan Engagement",
    },
  },
  {
    slug: "state-farm",
    presentation: {
      label: "Creative Direction, Digital Experiences & Motion Design",
      image: "/images/state-farm/state-farm-card-1280.webp",
      imageAlt:
        "State Farm workplace display animation introducing Web Applications.",
      cardLoop: "/videos/home/state-farm-preview.mp4",
      previewVideo: "/videos/home/state-farm-preview.mp4",
    },
  },
  {
    slug: "cour-heritage-01",
    presentation: {
      label: "Footwear Design · Apparel · Brand Development",
      image: "/images/cour-heritage/coursneakers_signature.webp",
      imageAlt: "COUR Heritage 01 signature edition in powder blue and cream.",
    },
  },
  {
    slug: "film",
    presentation: {
      label: "Film Production · Cinematic Storytelling",
      image: "/images/Selected%20Works/2x2selected_works/musicvideo_1.webp",
      imageAlt:
        "A car with illuminated headlights and atmospheric smoke on a wet road.",
    },
  },
  {
    slug: "amira-learning",
    presentation: {
      label: "Character Development · Interactive Storytelling",
      image: "/images/home/amira-poster.jpg",
      imageAlt:
        "Dr. Backfire, a character from Amira Learning, standing in a workshop with a clock and flying robots.",
      objectPosition: "50% 46%",
    },
  },
  {
    slug: "caidens-courage-interactive",
    presentation: {
      label: "Interactive Design · Educational Technology",
    },
  },
  {
    slug: "montage",
    presentation: {
      label: "Creative Technology · Digital Experiences",
    },
  },
];

const projectCollections: Record<ProjectCategory, readonly CollectionEntry[]> = {
  "Entertainment & IP": [
    { slug: "caidens-courage" },
    { slug: "cartoon-network" },
    {
      slug: "amira-learning",
      presentation: {
        image: "/images/home/amira-poster.jpg",
        imageAlt:
          "Dr. Backfire, a character from Amira Learning, standing in a workshop with a clock and flying robots.",
        objectPosition: "50% 46%",
        label: "Character Development · Interactive Storytelling",
      },
    },
  ],
  Branding: [
    {
      slug: "hbcu-go",
      presentation: {
        label: "Brand Evolution · Visual Identity · Broadcast Design",
        cardLoop: "/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4",
        previewVideo: "/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4",
      },
    },
    {
      slug: "caidens-courage",
      presentation: {
        image: "/images/caidens-courage/brand-system/Caiden_brandsystem_cards-display.webp",
        imageAlt:
          "Eight-panel Caiden's Courage brand system, with classroom photographs, student artwork, and graphic language.",
        label: "Brand Identity · Graphic Language · Brand Applications",
      },
    },
    {
      slug: "cour-heritage-01",
      presentation: {
        image: "/images/cour-heritage/coursneakers_signature.webp",
        imageAlt: "COUR Heritage 01 signature edition in powder blue.",
        label: "Footwear Design · Apparel · Brand Development",
      },
    },
    {
      slug: "state-farm",
      presentation: {
        label: "Creative Direction · Digital Experiences · Motion Design",
      },
    },
  ],
  "Campaigns & Film": [
    { slug: "moncler-adidas" },
    { slug: "cartoon-network" },
    {
      slug: "caidens-courage-campaigns",
      presentation: {
        title: "Different Minds. Extraordinary Power.",
      },
    },
    { slug: "fashion" },
    { slug: "ford-hbcu-go" },
    { slug: "film" },
    {
      slug: "state-farm",
      presentation: {
        label: "Creative Direction · Motion Design · Digital Experiences",
      },
    },
  ],
  Interactive: [
    { slug: "genius-sports" },
    {
      slug: "hbcu-go",
      presentation: {
        image: "/images/Selected%20Works/HBCUgo/mobile_3.webp",
        imageAlt:
          "HBCU GO mobile streaming experience showing onboarding, navigation, and live game day.",
        label: "Streaming Experience · UX & Interaction Design",
        cardLoop: "/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4",
        previewVideo: "/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4",
      },
    },
    { slug: "caidens-courage-interactive" },
    {
      slug: "amira-learning",
      presentation: {
        image: "/images/Selected%20Works/Amira/Ipad_Amira_smallcard.webp",
        imageAlt: "Amira Learning interactive reading experience on a tablet.",
        label: "Interactive Storytelling · Product Design",
      },
    },
    { slug: "montage" },
    {
      slug: "state-farm",
      presentation: {
        label: "Digital Experiences · Creative Direction · Motion Design",
      },
    },
  ],
  Fashion: [
    {
      slug: "fashion",
      presentation: {
        label: "Fashion Editorial · Art Direction · Campaign Films",
      },
    },
    {
      slug: "cour-heritage-01",
      presentation: {
        label: "Footwear Design · Apparel · Brand Development",
      },
    },
    {
      slug: "caidens-courage",
      presentation: {
        image: "/images/caidens-courage/fashion/couragesweaters.webp",
        imageAlt:
          "Folded and laid Courage knit sweaters with embroidered chest marks, ribbed collars, and visible neck labels.",
        label: "Apparel Design · Embroidery · Consumer Products",
        href: "/projects/caidens-courage#products-heading",
        cardLoop: false,
        previewVideo: false,
      },
    },
    {
      slug: "moncler-adidas",
      presentation: {
        label: "Art Direction · Fashion Campaign · Branded Film",
      },
    },
  ],
};

function toListedProject(project: CreativeProject): ListedProject {
  return {
    slug: project.slug,
    title: project.title,
    label: project.label,
    href: `/projects/${project.slug}`,
    image: project.image,
    imageAlt: project.imageAlt,
    cardLoop: project.cardLoop,
    previewVideo: project.previewVideo,
    contain: project.slug === "montage",
    film: project.slug === "streaming-experience" || project.slug === "genius-sports",
    restricted: project.slug === "streaming-experience",
  };
}

function listingCatalog() {
  const listed = creativeProjects
    .filter((project) => project.listed !== false && project.showInGrid !== false)
    .map(toListedProject);
  return [...listed, ...listingExtras, ...campaignOnlyListings];
}

function applyPresentation(
  project: ListedProject,
  presentation?: ProjectPresentation,
): ListedProject {
  if (!presentation) return project;
  return {
    ...project,
    title: presentation.title ?? project.title,
    label: presentation.label ?? project.label,
    href: presentation.href ?? project.href,
    image: presentation.image ?? project.image,
    imageAlt: presentation.imageAlt ?? project.imageAlt,
    objectPosition: presentation.objectPosition ?? project.objectPosition,
    cardLoop:
      presentation.cardLoop === false
        ? undefined
        : (presentation.cardLoop ?? project.cardLoop),
    previewVideo:
      presentation.previewVideo === false
        ? undefined
        : (presentation.previewVideo ?? project.previewVideo),
  };
}

function listedFromCollection(
  collection: readonly CollectionEntry[],
  catalog: Map<string, ListedProject>,
) {
  return collection.flatMap((entry) => {
    const project = catalog.get(entry.slug);
    if (!project) return [];
    return [applyPresentation(project, entry.presentation)];
  });
}

export function listedProjects(): ListedProject[] {
  const catalog = new Map(
    listingCatalog()
      .filter((project) => project.slug !== "ford-hbcu-go")
      .map((project) => [project.slug, project]),
  );
  const curated = listedFromCollection(allWorkCollection, catalog);
  const curatedSlugs = new Set(curated.map((project) => project.slug));
  const extras = [...catalog.values()].filter(
    (project) => !curatedSlugs.has(project.slug),
  );
  return [...curated, ...extras];
}

export function projectsForFilter(
  projects: readonly ListedProject[],
  filter: ProjectFilter,
) {
  if (filter === "All Work") return projects;
  const catalog = new Map(listingCatalog().map((project) => [project.slug, project]));
  return listedFromCollection(projectCollections[filter], catalog);
}

export function projectBySlug(slug: string) {
  return creativeProjects.find((project) => project.slug === slug);
}

