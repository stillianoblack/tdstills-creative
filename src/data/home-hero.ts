export type HomeHeroStill = {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectFit: "cover" | "contain";
  objectPosition: string;
  objectPositionMobile: string;
};

export type HomeHeroPairing = {
  id: string;
  left: HomeHeroStill;
  right: HomeHeroStill;
};

export const homeHeroPairings: HomeHeroPairing[] = [
  {
    id: "moncler-adidas",
    left: {
      src: "/moncler-adidas/media/yellow.webp",
      alt: "A model wearing a yellow Moncler jacket against a painted mural.",
      width: 720,
      height: 1280,
      objectFit: "cover",
      objectPosition: "50% 16%",
      objectPositionMobile: "50% 16%",
    },
    right: {
      src: "/moncler-adidas/media/crimson.webp",
      alt: "A model in a red patterned look against gathered red fabric.",
      width: 720,
      height: 1280,
      objectFit: "cover",
      objectPosition: "50% 18%",
      objectPositionMobile: "50% 18%",
    },
  },
  {
    id: "caidens-courage",
    left: {
      src: "/images/caidens-courage/world/Kidbook_1.webp",
      alt: "A child holding the Caiden's Courage graphic novel.",
      width: 2720,
      height: 1536,
      objectFit: "cover",
      objectPosition: "78% 52%",
      objectPositionMobile: "80% 50%",
    },
    right: {
      src: "/images/caidens-courage/lifestyle/phoneapp_lifestlye.webp",
      alt: "A phone showing the Caiden's Courage Focus Flight screen, set on a stack of books.",
      width: 1769,
      height: 2332,
      objectFit: "cover",
      objectPosition: "50% 48%",
      objectPositionMobile: "50% 46%",
    },
  },
  {
    id: "hbcu-go",
    left: {
      src: "/images/hbcu-go/hbcugo-helmet-hero.webp",
      alt: "A blue HBCU GO football helmet against a yellow broadcast backdrop.",
      width: 800,
      height: 450,
      objectFit: "cover",
      objectPosition: "50% 50%",
      objectPositionMobile: "48% 50%",
    },
    right: {
      src: "/images/hbcu-go/HBCUGO_Sizzle_Update.webp",
      alt: "HBCU GO Sports identity suspended in a basketball arena.",
      width: 1920,
      height: 1080,
      objectFit: "cover",
      objectPosition: "50% 42%",
      objectPositionMobile: "50% 42%",
    },
  },
  {
    id: "cartoon-network",
    left: {
      src: "/images/home/cartoon-network-poster.jpg",
      alt: "Shaggy holding a Cartoon Network microphone in a packed arena.",
      width: 1920,
      height: 1080,
      objectFit: "cover",
      objectPosition: "48% 42%",
      objectPositionMobile: "46% 40%",
    },
    right: {
      src: "/images/Selected%20Works/2x2selected_works/cartoon_network_allstardunk.webp",
      alt: "Cartoon Network NBA All-Star Slam Dunk broadcast stage with Teen Titans characters.",
      width: 1920,
      height: 1080,
      objectFit: "cover",
      objectPosition: "50% 46%",
      objectPositionMobile: "50% 44%",
    },
  },
];
