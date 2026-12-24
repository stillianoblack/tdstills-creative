export type HomeFeaturedStill = {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition?: string;
};

export type HomeFeaturedProject = {
  id: string;
  href: string;
  title: string;
  descriptor: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  preview?: string;
  objectPosition: string;
  span: "full" | "half";
  fit: "cover" | "contain";
  priority?: boolean;
  stills?: HomeFeaturedStill[];
};

export const homeFeaturedProjects: HomeFeaturedProject[] = [
  {
    id: "moncler-adidas",
    href: "/projects/moncler-adidas",
    title: "Moncler × adidas",
    descriptor: "Art Direction · Fashion Campaign · Branded Film",
    image: "/moncler-adidas/media/crimson.webp",
    imageAlt:
      "Moncler × adidas campaign stills: adidas Trefoil on orange, a red editorial portrait, and a yellow jacket against deep blue.",
    imageWidth: 720,
    imageHeight: 1280,
    objectPosition: "50% 50%",
    span: "full",
    fit: "cover",
    priority: true,
    preview: "/videos/home/moncler-adidas-home-preview.mp4",
    stills: [
      {
        src: "/moncler-adidas/media/trefoil.webp",
        alt: "A silver adidas Trefoil over a black puffer against orange.",
        width: 720,
        height: 1280,
        objectPosition: "50% 42%",
      },
      {
        src: "/moncler-adidas/media/crimson.webp",
        alt: "A red editorial fashion portrait against gathered red fabric.",
        width: 720,
        height: 1280,
        objectPosition: "50% 18%",
      },
      {
        src: "/moncler-adidas/media/portrait.webp",
        alt: "A yellow jacket against a deep blue backdrop.",
        width: 720,
        height: 1280,
        objectPosition: "50% 28%",
      },
    ],
  },
  {
    id: "caidens-courage",
    href: "/projects/caidens-courage",
    title: "Caiden’s Courage",
    descriptor: "Original IP · Creative Direction · Brand Development",
    image: "/images/caidens-courage/hero/Courage_Brand_Hero%20copy.webp",
    imageAlt:
      "Caiden’s Courage brand ecosystem featuring original comic artwork, visual identity, characters, campaigns, publishing, packaging, and interactive experiences.",
    imageWidth: 1728,
    imageHeight: 1117,
    preview: "/videos/home/caidens-courage-preview.mp4",
    objectPosition: "50% 50%",
    span: "half",
    fit: "contain",
  },
  {
    id: "hbcu-go",
    href: "/projects/hbcu-go",
    title: "HBCU GO",
    descriptor: "Brand Evolution · Creative Direction · Streaming Media",
    image: "/images/hbcu-go/HBCUGO_Sizzle_Update.webp",
    imageAlt: "HBCU GO Sports identity in a basketball arena.",
    imageWidth: 1920,
    imageHeight: 1080,
    preview: "/videos/hbcu-go/hbcugo_basketball_clip_02_1080p_-min.mp4",
    objectPosition: "50% 50%",
    span: "half",
    fit: "cover",
  },
  {
    id: "cartoon-network",
    href: "/projects/cartoon-network",
    title: "Cartoon Network",
    descriptor: "Character Entertainment · Creative Production · Campaigns",
    image:
      "/images/Selected%20Works/2x2selected_works/cartoon_network_allstardunk.webp",
    imageAlt:
      "Cartoon Network NBA All-Star Slam Dunk broadcast with Teen Titans characters",
    imageWidth: 1920,
    imageHeight: 1080,
    preview: "/videos/home/cartoon-network-preview.mp4",
    objectPosition: "50% 50%",
    span: "full",
    fit: "cover",
  },
  {
    id: "fashion",
    href: "/fashion",
    title: "Fashion & Brand Direction",
    descriptor: "Fashion Films · Editorial · Apparel",
    image: "/images/fashion/black-fairy-queen-red.jpg",
    imageAlt:
      "A model in a red dress with gold jewelry beside red flowers in the Black Fairy Queen fashion film.",
    imageWidth: 1920,
    imageHeight: 1080,
    preview: "/videos/home/fashion-preview.mp4",
    objectPosition: "78% 42%",
    span: "half",
    fit: "cover",
  },
  {
    id: "caidens-courage-campaigns",
    href: "/projects/caidens-courage-campaigns",
    title: "Different Minds. Extraordinary Power.",
    descriptor:
      "Creative Direction · Integrated Campaigns · Brand Storytelling",
    image:
      "/images/caidens-courage/b4/campaigns/DifferentMinds_Campaign%20copy.webp",
    imageAlt: "Different Minds. Extraordinary Power. campaign composition.",
    imageWidth: 1728,
    imageHeight: 1117,
    preview: "/videos/home/campaigns-preview.mp4",
    objectPosition: "50% 50%",
    span: "half",
    fit: "contain",
  },
  {
    id: "amira-learning",
    href: "/projects/amira-learning",
    title: "Amira Learning",
    descriptor: "Character Development · Interactive Storytelling",
    image: "/images/home/amira-poster.jpg",
    imageAlt:
      "Dr. Backfire, a character from Amira Learning, standing in a workshop with a clock and flying robots.",
    imageWidth: 1972,
    imageHeight: 1108,
    preview: "/videos/home/amira-preview.mp4",
    objectPosition: "50% 46%",
    span: "half",
    fit: "cover",
  },
  {
    id: "genius-sports",
    href: "/projects/genius-sports",
    title: "Genius Sports",
    descriptor:
      "Creative Technology · Sports Entertainment · Fan Engagement",
    image: "/images/genius-sports/GIQ-Machine-Learning-card.jpg",
    imageAlt:
      "A basketball player rising for a shot with a machine-learning visualization over the live broadcast.",
    imageWidth: 1600,
    imageHeight: 900,
    preview: "/videos/genius-ml-hover.mp4",
    objectPosition: "58% 42%",
    span: "half",
    fit: "cover",
  },
  {
    id: "state-farm",
    href: "/projects/state-farm",
    title: "State Farm",
    descriptor: "Creative Direction, Digital Experiences & Motion Design",
    image: "/images/state-farm/state-farm-card-1280.webp",
    imageAlt:
      "State Farm workplace display animation introducing Web Applications.",
    imageWidth: 1280,
    imageHeight: 720,
    preview: "/videos/home/state-farm-preview.mp4",
    objectPosition: "50% 50%",
    span: "half",
    fit: "cover",
  },
  {
    id: "film",
    href: "/projects/film",
    title: "Film & Music Videos",
    descriptor: "Film Production · Cinematic Storytelling",
    image: "/images/Selected%20Works/2x2selected_works/musicvideo_1.webp",
    imageAlt:
      "A figure seated on a car with glowing red taillights, smoke, and a flare on a wet road.",
    imageWidth: 1920,
    imageHeight: 1080,
    preview: "/videos/home/film-preview.mp4",
    objectPosition: "50% 52%",
    span: "full",
    fit: "cover",
  },
];
