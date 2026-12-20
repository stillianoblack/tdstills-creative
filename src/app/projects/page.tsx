import type { Metadata } from "next";
import { ProjectBrowser } from "../ProjectBrowser";
import styles from "../creative.module.css";
import {
  listedProjects,
  hasWorkCategoryParam,
  projectFilterFromCategoryParam,
  projectsCategoryHref,
  type ProjectCategory,
  type ProjectSearchParams,
} from "@/data/creative-portfolio";
import {
  absoluteUrl,
  buildPageMetadata,
  SITE_NAME,
} from "@/data/site-seo";

const WORK_TITLE = "Work — TD Stills";
const WORK_DESCRIPTION =
  "Selected creative work across entertainment, branding, campaigns, interaction, fashion, and original intellectual property.";

const categoryShare: Record<
  ProjectCategory,
  {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    imageType: "image/jpeg" | "image/webp";
  }
> = {
  "Entertainment & IP": {
    title: "Entertainment & IP — TD Stills",
    description:
      "Selected entertainment and original intellectual property, including Caiden's Courage, Cartoon Network, and Amira Learning.",
    image: "/images/home/caidens-courage-share.jpg",
    imageAlt:
      "Caiden's Courage brand ecosystem featuring original comic artwork, visual identity, characters, campaigns, publishing, packaging, and interactive experiences.",
    imageType: "image/jpeg",
  },
  Branding: {
    title: "Branding — TD Stills",
    description:
      "Selected brand development work across identity, visual systems, and brand applications.",
    image: "/images/hbcu-go/hbcu-go-og.jpg",
    imageAlt: "HBCU GO Sports identity in a basketball arena.",
    imageType: "image/jpeg",
  },
  "Campaigns & Film": {
    title: "Campaigns & Film — TD Stills",
    description:
      "Selected campaign and film work spanning branded entertainment, fashion films, and cinematic storytelling.",
    image: "/images/cartoon-network/cartoon-network-og.jpg",
    imageAlt:
      "Cartoon Network NBA All-Star Slam Dunk Contest with Teen Titans GO! characters.",
    imageType: "image/jpeg",
  },
  Interactive: {
    title: "Interactive — TD Stills",
    description:
      "Selected interactive work across sports products, streaming experiences, and educational technology.",
    image: "/images/genius-sports/GIQ-Machine-Learning-card.jpg",
    imageAlt:
      "Genius Sports machine learning visualization over a live basketball broadcast",
    imageType: "image/jpeg",
  },
  Fashion: {
    title: "Fashion — TD Stills",
    description:
      "Selected fashion work across art direction, apparel, footwear, and campaign films.",
    image: "/images/fashion/og.jpg",
    imageAlt:
      "Beauty close-up from the Black Fairy Queen fashion film, with red flowers against a blue sky.",
    imageType: "image/jpeg",
  },
};

type ProjectsPageProps = {
  searchParams: Promise<ProjectSearchParams>;
};

function workPageMetadata(): Metadata {
  return buildPageMetadata({
    title: WORK_TITLE,
    description: WORK_DESCRIPTION,
    path: "/projects",
    absoluteTitle: true,
  });
}

export async function generateMetadata({
  searchParams,
}: ProjectsPageProps): Promise<Metadata> {
  const params = await searchParams;
  const filter = projectFilterFromCategoryParam(params.category);

  if (filter === "All Work" || !hasWorkCategoryParam(params.category)) {
    const metadata = workPageMetadata();
    if (hasWorkCategoryParam(params.category)) {
      return {
        ...metadata,
        robots: { index: false, follow: true },
      };
    }
    return metadata;
  }

  const share = categoryShare[filter];
  const path = projectsCategoryHref(filter, params);

  return {
    title: { absolute: share.title },
    description: share.description,
    alternates: {
      canonical: "/projects",
    },
    robots: { index: false, follow: true },
    openGraph: {
      title: share.title,
      description: share.description,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: share.image,
          width: 1200,
          height: 675,
          type: share.imageType,
          alt: share.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: share.title,
      description: share.description,
      images: [share.image],
    },
  };
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const filter = projectFilterFromCategoryParam(params.category);

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header className={`${styles.projectHero} ${styles.workHero}`}>
          <h1>Work.</h1>
        </header>
        <ProjectBrowser
          projects={listedProjects()}
          filter={filter}
          searchParams={params}
          fullSlug={null}
          uniform
        />
      </div>
    </div>
  );
}
