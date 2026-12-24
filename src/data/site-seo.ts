import type { Metadata } from "next";

/** Canonical personal site */
export const SITE_URL = "https://tdstills.com";

/** Creative brand name used in titles and schema */
export const SITE_NAME = "TD Stills";

/** Full legal / professional name for Person schema and long-form bio */
export const PERSON_NAME = "Tarus D. Stills";

export const PERSON_ALTERNATE_NAMES = ["T.D. Stills", "TD Stills"] as const;

export const PERSON_JOB_TITLES = [
  "Creative Director",
  "Creative Technologist",
] as const;

export const PERSON_DESCRIPTION =
  "Creative director and creative technologist working across brand development, campaigns, interactive experiences, and creative technology.";

export const HOME_META_DESCRIPTION =
  "TD Stills is a creative director and creative technologist working at the intersection of design, engineering, and storytelling.";

/** Shorter variant when space is constrained */
export const HOME_META_DESCRIPTION_SHORT =
  "Creative director and creative technologist at the intersection of design, engineering, and storytelling.";

export const IDENTITY_BYLINE = "Creative Director & Creative Technologist";

export const IDENTITY_SUPPORTING_COPY =
  "At the intersection of Engineering, Design & Storytelling.";

export const SOCIAL_SHARE_IMAGE = "/images/Heros/socialsharing_stilliano.jpg";

/**
 * No verified LinkedIn / Instagram / IMDb profile URLs exist in this repo
 * (homepage social links use "#" placeholders). Omit sameAs until real URLs are added.
 */
export const PERSON_SAME_AS: string[] = [];

/** Projects founded/created — separate Organization entities, not Person alternate names */
export const FOUNDED_ORGANIZATIONS = [
  {
    id: "caidens-courage",
    name: "Caiden's Courage",
    /** Current public brand site */
    url: "https://caidenscourage.com/",
    description:
      "Original children's entertainment property. Author and illustrator credit: Tarus D. Stills. The work spans publishing, character design, illustration, and world-building.",
  },
  {
    id: "montage",
    name: "Montage",
    /** Case study on this site — no separate public Montage marketing URL in the repo */
    path: "/projects/montage",
    description: "AI-native media operating system for creators and streaming.",
  },
] as const;

/** Public indexable routes for sitemap generation */
export const SITEMAP_PATHS = [
  "/",
  "/projects",
  "/projects/genius-sports",
  "/projects/state-farm",
  "/projects/cartoon-network",
  "/projects/amira-learning",
  "/projects/caidens-courage",
  "/projects/caidens-courage-campaigns",
  "/projects/caidens-courage-interactive",
  "/projects/montage",
  "/projects/film",
  "/projects/cour-heritage-01",
  "/fashion",
  "/projects/moncler-adidas",
  "/projects/hbcu-go",
  "/projects/hbcu-go-football",
  "/about",
  "/contact",
] as const;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageTitle(segment: string): string {
  return `${SITE_NAME} | ${segment}`;
}

type BuildPageMetadataInput = {
  title: string;
  description: string;
  path: string;
  /** When true, title is used as-is (already includes site name). */
  absoluteTitle?: boolean;
  robots?: { index: boolean; follow: boolean };
};

/** Consistent page metadata + OG/Twitter following T.D. Stills | Page Title */
export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  robots,
}: BuildPageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : pageTitle(title);
  const url = absoluteUrl(path);

  return {
    title: absoluteTitle ? { absolute: fullTitle } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: SOCIAL_SHARE_IMAGE,
          width: 1200,
          height: 675,
          type: "image/jpeg",
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [SOCIAL_SHARE_IMAGE],
    },
    ...(robots ? { robots } : {}),
  };
}

export function buildSiteJsonLd() {
  const personId = `${SITE_URL}/#person`;
  const websiteId = `${SITE_URL}/#website`;
  const profileId = `${SITE_URL}/#profile`;

  const orgNodes = FOUNDED_ORGANIZATIONS.map((org) => {
    const url = "url" in org && org.url ? org.url : absoluteUrl("path" in org ? org.path : "/");
    return {
      "@type": "Organization",
      "@id": `${SITE_URL}/#${org.id}`,
      name: org.name,
      url,
      description: org.description,
      founder: { "@id": personId },
    };
  });

  const person: Record<string, unknown> = {
    "@type": "Person",
    "@id": personId,
    name: PERSON_NAME,
    alternateName: [...PERSON_ALTERNATE_NAMES],
    url: SITE_URL,
    description: PERSON_DESCRIPTION,
    jobTitle: [...PERSON_JOB_TITLES],
    founderOf: orgNodes.map((org) => ({ "@id": org["@id"] })),
  };

  if (PERSON_SAME_AS.length > 0) {
    person.sameAs = PERSON_SAME_AS;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: SITE_NAME,
        description: HOME_META_DESCRIPTION,
        publisher: { "@id": personId },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": profileId,
        url: SITE_URL,
        name: SITE_NAME,
        description: HOME_META_DESCRIPTION,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        about: { "@id": personId },
      },
      person,
      ...orgNodes,
    ],
  };
}
