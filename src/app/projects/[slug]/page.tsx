import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AmiraLearningStudy } from "../../AmiraLearningStudy";
import { B4Showcase } from "../../B4Showcase";
import { BrandGuidelines } from "../../BrandGuidelines";
import { FoxOneStudy } from "../../FoxOneStudy";
import { CaidenCampaigns } from "../../CaidenCampaigns";
import { CaidenLetters } from "../../CaidenLetters";
import { CaidenWorldClose } from "../../CaidenWorldClose";
import { CartoonNetworkStudy } from "../../CartoonNetworkStudy";
import { GeniusSportsStudy } from "../../GeniusSportsStudy";
import { HbcugoFootball, HbcugoRelaunch } from "../../HbcugoRelaunch";
import { MontageStudy } from "../../MontageStudy";
import { StateFarmBrandStudy } from "../../StateFarmBrandStudy";
import { LoopFilm } from "../../LoopFilm";
import { ResponsiveImg } from "../../ResponsiveImg";
import { TrustedByVideo } from "../../TrustedByVideo";
import styles from "../../creative.module.css";
import {
  creativeProjects,
  projectBySlug,
} from "@/data/creative-portfolio";
import { absoluteUrl, buildPageMetadata, SITE_NAME } from "@/data/site-seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return creativeProjects
    .filter((project) => project.listed !== false)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
  if (project.slug === "streaming-experience") {
    return buildPageMetadata({
      title: "Streaming Experience | Private Case Study",
      description: "A private case study. The full study is available upon request.",
      path: "/projects/streaming-experience",
      absoluteTitle: true,
      robots: { index: false, follow: false },
    });
  }
  if (project.slug === "state-farm") {
    const title = "State Farm — Creative Direction, Digital Experiences & Motion Design | TD Stills";
    const description =
      "Creative direction, digital experiences, and motion design for State Farm, including customer journey strategy, interface design, and workplace display animation.";
    const image = "/images/state-farm/state-farm-og.jpg";
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: "/projects/state-farm" },
      openGraph: {
        title,
        description,
        url: absoluteUrl("/projects/state-farm"),
        siteName: SITE_NAME,
        type: "website",
        images: [
          {
            url: image,
            width: 1200,
            height: 675,
            type: "image/jpeg",
            alt: "State Farm workplace display animation introducing Web Applications.",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image],
      },
    };
  }
  if (project.slug === "hbcu-go") {
    const title = "HBCU GO — Creative Leadership & Brand Development | TD Stills";
    const description =
      "Explore how Tarus D. Stills helped build HBCU GO through creative leadership, brand development, streaming experiences, and branded entertainment.";
    const ogTitle = "HBCU GO — Building a Digital Home for HBCU Culture";
    const image = "/images/hbcu-go/hbcu-go-og.jpg";
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: "/projects/hbcu-go" },
      openGraph: {
        title: ogTitle,
        description,
        url: absoluteUrl("/projects/hbcu-go"),
        siteName: SITE_NAME,
        type: "website",
        images: [
          {
            url: image,
            width: 1200,
            height: 675,
            type: "image/jpeg",
            alt: "HBCU GO Sports identity in a basketball arena.",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: ogTitle,
        description,
        images: [image],
      },
    };
  }
  if (project.slug === "cartoon-network") {
    const title =
      "Cartoon Network — Creative Direction & Character Brand Management | TD Stills";
    const description =
      "How Tarus D. Stills managed creative production, character brand stewardship, and integrated entertainment campaigns for Cartoon Network across animation, broadcast, and digital promotion.";
    const ogTitle = "Cartoon Network — Bringing iconic characters into new worlds.";
    const image = "/images/cartoon-network/cartoon-network-og.jpg";
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: "/projects/cartoon-network" },
      openGraph: {
        title: ogTitle,
        description,
        url: absoluteUrl("/projects/cartoon-network"),
        siteName: SITE_NAME,
        type: "website",
        images: [
          {
            url: image,
            width: 1200,
            height: 675,
            type: "image/jpeg",
            alt: "Cartoon Network NBA All-Star Slam Dunk Contest with Teen Titans GO! characters.",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: ogTitle,
        description,
        images: [image],
      },
    };
  }
  return buildPageMetadata({
    title: project.title,
    description: project.overview,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();
  if (project.listed === false) redirect("/projects");
  const isCaiden = project.slug === "caidens-courage";
  const isCaidenCampaigns = project.slug === "caidens-courage-campaigns";
  const isCaidenInteractive = project.slug === "caidens-courage-interactive";
  const isHbcu = project.slug === "hbcu-go" || project.slug === "hbcu-go-football";
  const isCartoon = project.slug === "cartoon-network";
  const isMontage = project.slug === "montage";
  const isAmira = project.slug === "amira-learning";
  const isGenius = project.slug === "genius-sports";
  const isFox = project.slug === "streaming-experience";
  const isStateFarm = project.slug === "state-farm";
  const isEditorial =
    isCaiden ||
    isCaidenCampaigns ||
    isCaidenInteractive ||
    isHbcu ||
    isCartoon ||
    isMontage ||
    isAmira ||
    isGenius ||
    isFox ||
    isStateFarm;
  const showOriginSketches = false;

  const sections = [
    ["Overview", isCaiden || project.leadWithOverview ? undefined : project.overview],
    ["Creative challenge", isCaiden ? undefined : project.challenge],
    ["Role and contributions", isCaiden || project.liveUrl ? undefined : project.role],
    ["Creative approach", isCaiden ? undefined : project.approach],
    ["Technology and execution", isCaiden ? undefined : project.execution],
    ["Recognition", project.recognition],
  ] as const;

  return (
    <div className={styles.page}>
      <article className={isEditorial ? styles.caseColumn : styles.wrap}>
      {project.slug === "hbcu-go" ? (
        <HbcugoRelaunch />
      ) : project.slug === "hbcu-go-football" ? (
        <HbcugoFootball />
      ) : isCartoon ? (
        <CartoonNetworkStudy />
      ) : isMontage ? (
        <MontageStudy />
      ) : isGenius ? (
        <GeniusSportsStudy />
      ) : isAmira ? (
        <AmiraLearningStudy />
      ) : isFox ? (
        <FoxOneStudy />
      ) : isStateFarm ? (
        <StateFarmBrandStudy />
      ) : isCaidenCampaigns ? (
        <CaidenCampaigns />
      ) : isCaidenInteractive ? (
        <B4Showcase />
      ) : isCaiden ? (
        <header className={styles.brandOpening}>
          <p className={styles.kicker}>Product Marketing · Creative Direction · Brand Development</p>
          <h1 className={styles.caidenTitle}>{project.title}</h1>
          <div className={`${styles.brandHeroFrame} ${styles.tightHero}`}>
            <ResponsiveImg
              src={project.image}
              sizes="100vw"
              alt={project.imageAlt}
              width={1728}
              height={1117}
              fetchPriority="high"
            />
          </div>
          <section className={styles.brandPositioning} aria-labelledby="caiden-positioning">
            <p className={styles.kicker}>Brand Positioning</p>
            <h2 id="caiden-positioning" className={styles.chapterTitle}>
              Different Minds. Extraordinary Power.
            </h2>
            <p className={styles.projectIntro}>
              A story-led children&apos;s brand that celebrates individuality and
              builds confidence through imagination.
            </p>
            <dl className={styles.editorialColumns}>
              <div>
                <dt>Target Audience</dt>
                <dd>Children ages 8–12, families and educators.</dd>
              </div>
              <div>
                <dt>Brand Promise</dt>
                <dd>Help children discover their strengths and embrace who they are.</dd>
              </div>
              <div>
                <dt>Differentiation</dt>
                <dd>
                  Original characters, storytelling, learning experiences and
                  lifestyle products within one connected world.
                </dd>
              </div>
            </dl>
          </section>
          <figure className={styles.emblemBanner}>
            <ResponsiveImg
              src="/images/caidens-courage/brand-system/heritage_c_threaded.webp"
              sizes="100vw"
              alt="Embroidered Courage emblem on navy cloth."
              width={8640}
              height={2055}
            />
          </figure>
          <section className={styles.brandGuide} aria-labelledby="caiden-guidelines">
            <p className={styles.kicker}>Brand Identity &amp; Creative Standards</p>
            <h2 id="caiden-guidelines" className={styles.chapterTitle}>
              An identity beyond the story.
            </h2>
            <div className={styles.eraCopy}>
              <p>
                A visual identity rooted in imagination, individuality, and timeless
                craftsmanship. From signature emblems and typography to character
                development and color systems, every element is designed to create a
                cohesive brand experience across entertainment, publishing, education,
                and lifestyle.
              </p>
            </div>
            <BrandGuidelines />
          </section>
          <section className={styles.graphicLanguage} aria-labelledby="caiden-graphic-language">
            <p className={styles.kicker}>Graphic Language &amp; Brand Applications</p>
            <h2 id="caiden-graphic-language" className={styles.chapterTitle}>
              A brand brought to life.
            </h2>
            <figure className={styles.graphicPlate}>
              <ResponsiveImg
                src="/images/caidens-courage/brand-system/Caiden_brandsystem_cards-display.webp"
                alt="Eight-panel Caiden's Courage brand system, with classroom photographs, student artwork, and graphic language."
                width={2880}
                height={2035}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </section>
          <CaidenLetters />
          <section className={styles.hbcuSection} aria-labelledby="caiden-sketches">
            <p className={styles.kicker}>Character Development · Visual Development &amp; World-Building</p>
            <h2 id="caiden-sketches" className={styles.chapterTitle}>
              Every world begins with a sketch.
            </h2>
            <div className={styles.eraCopy}>
              <p>
                From character exploration to storyboarding and visual development,
                Caiden&apos;s Courage brings together narrative, illustration, and
                world-building to establish a distinctive creative identity.
              </p>
            </div>
            <div className={styles.sketchStack}>
              <figure>
                <ResponsiveImg
                  src="/images/caidens-courage/sketches/Courage_Caiden-display.webp"
                  alt="Caiden character sketches and turnaround, with oversized courage lettering."
                  width={4048}
                  height={2276}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Caiden</figcaption>
              </figure>
              <figure>
                <ResponsiveImg
                  src="/images/caidens-courage/sketches/curiosity_Miranda-display.webp"
                  alt="Miranda character sketches and turnaround, with oversized curiosity lettering."
                  width={4048}
                  height={2276}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Miranda</figcaption>
              </figure>
              <figure>
                <ResponsiveImg
                  src="/images/caidens-courage/photoslider/NewSlider/caiden_brand_sweater_1.webp"
                  alt="Caiden character poses on navy Courage knitwear, with the line Different Minds. Extraordinary Power."
                  width={1920}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>Character studies</figcaption>
              </figure>
            </div>
          </section>
        </header>
      ) : (
        <header className={styles.projectHero}>
          <p className={styles.kicker}>{project.eyebrow ?? project.label}</p>
          <h1>{project.title}</h1>
          {project.disciplines ? (
            <p className={styles.disciplineLine}>{project.disciplines.join(" · ")}</p>
          ) : null}
          {project.positioning ? (
            <p className={styles.creditLine}>{project.positioning}</p>
          ) : null}
          {project.credit ? <p className={styles.creditLine}>{project.credit}</p> : null}
          {project.lead ? <p className={styles.storyLead}>{project.lead}</p> : null}
          {project.intro ? (
            <div className={styles.introStack}>
              {project.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          {project.leadWithOverview ? (
            <p className={styles.projectIntro}>{project.overview}</p>
          ) : null}
          {project.liveUrl ? (
            <div className={styles.projectInfo}>
              <p>{project.role}</p>
              <a
                className={styles.liveLink}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Live Site <span aria-hidden="true">↗</span>
                <span className={styles.srOnly}> (opens in a new tab)</span>
              </a>
            </div>
          ) : null}
          {project.featuredVideo ? (
            <div className={`${styles.reelPlain} ${styles.featureReel}`}>
              <TrustedByVideo
                src={project.featuredVideo}
                ariaLabel={`${project.title} showcase reel`}
              />
            </div>
          ) : null}
          {project.secondaryVideo ? (
            <div className={`${styles.reelPlain} ${styles.followReel}`}>
              <TrustedByVideo
                src={project.secondaryVideo}
                ariaLabel="Dr. Backfire character"
              />
            </div>
          ) : null}
          {project.tertiaryVideo ? (
            <div className={`${styles.reelPlain} ${styles.followReel}`}>
              <TrustedByVideo
                src={project.tertiaryVideo}
                ariaLabel="Catch That Bot title card"
              />
            </div>
          ) : null}
          {project.chapters?.map((chapter) => (
            <section key={chapter.video} className={styles.chapter}>
              <div className={`${styles.reelPlain} ${styles.followReel}`}>
                <TrustedByVideo src={chapter.video} ariaLabel={chapter.videoLabel} />
              </div>
              <div className={styles.chapterCopy}>
                <h2 className={styles.chapterTitle}>{chapter.title}</h2>
                <p className={styles.chapterKicker}>{chapter.kicker}</p>
                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          {project.showHeaderStill === false ? null : (
            <div className={`${styles.frame} ${project.featuredVideo ? styles.heroStill : ""}`}>
              <img src={project.image} alt={project.imageAlt} />
            </div>
          )}
        </header>
      )}
        {project.boards ? (
          <div className={styles.projectBody}>
            <div className={styles.galleryStacked}>
              {project.gallery.map((image, index) => (
                <div key={image.src} className={styles.frame}>
                  <img
                    src={image.src}
                    srcSet={image.srcSet}
                    sizes={image.sizes}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    decoding="async"
                  />
                </div>
              ))}
            </div>
            <p>
              <Link className={styles.textLink} href="/projects">
                All projects
              </Link>
            </p>
          </div>
        ) : isHbcu || isCartoon || isMontage || isGenius || isAmira || isFox || isStateFarm || isCaidenCampaigns || isCaidenInteractive ? null : <div className={styles.projectBody}>
          {isCaiden && showOriginSketches ? (
            <section className={styles.originSection} aria-labelledby="origin-heading">
              <p className={styles.b4Kicker}>Visual Development / Storytelling</p>
              <h2 id="origin-heading" className={styles.chapterTitle}>
                Every World Begins with an Idea.
              </h2>
              <div className={styles.gallery}>
                {project.gallery.map((image) => (
                  <div key={image.src} className={styles.frame}>
                    <img src={image.src} alt={image.alt} />
                  </div>
                ))}
              </div>
            </section>
          ) : null}
          {project.chapters
            ? null
            : sections.map(([heading, body]) =>
            body ? (
              <section key={heading} className={styles.projectBlock}>
                <h2>{heading}</h2>
                <p>{body}</p>
              </section>
            ) : null,
          )}
          {project.slug === "caidens-courage" ? <CaidenWorldClose /> : null}
          {project.campaigns ? (
            <section className={`${styles.projectBlock} ${styles.campaignSection}`} aria-labelledby="campaign-heading">
              <h2 id="campaign-heading">{project.campaigns.heading}</h2>
              <p>{project.campaigns.description}</p>
              <div className={styles.campaignGrid}>
                {project.campaigns.items.map((item) => (
                  <figure key={item.src}>
                    <div className={`${styles.reelPlain} ${styles.campaignFrame}`}>
                      <TrustedByVideo
                        src={item.src}
                        ariaLabel={`${item.title}. ${item.subtitle}`}
                        frameRatio="3 / 4"
                        honorReducedMotion
                      />
                    </div>
                    <figcaption>
                      <p className={styles.campaignMeta}>{item.meta}</p>
                      <p className={styles.campaignTitle}>{item.title}</p>
                      <p className={styles.campaignSubtitle}>{item.subtitle}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}
          {project.spread ? (
            <section className={styles.spread} aria-labelledby="spread-heading">
              <h2 id="spread-heading" className={styles.chapterTitle}>
                {project.spread.title}
              </h2>
              <p className={styles.chapterKicker}>{project.spread.kicker}</p>
              <div className={styles.introStack}>
                {project.spread.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className={styles.loopIntro}>
                <h3 className={styles.chapterTitle}>{project.spread.loopsTitle}</h3>
                <p>{project.spread.loopsBrief}</p>
              </div>
              <div className={styles.loopGrid}>
                {project.spread.loops.map((item) => (
                  <figure key={item.src} className={styles.loopItem}>
                    <LoopFilm src={item.src} label={item.title} />
                    <figcaption>
                      <span>{item.number}</span>
                      {item.title}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : null}
          {project.motion ? (
            <section className={styles.projectBlock} aria-labelledby="motion-heading">
              <h2 id="motion-heading">Technology in Motion</h2>
              <p>
                Genius IQ is a Genius Sports capability. These films show that
                technology in motion, separate from the design work above.
              </p>
              <div className={styles.motionList}>
                {project.motion.map((item) => (
                  <figure key={item.src} className={styles.motionItem}>
                    <div className={styles.reelPlain}>
                      <TrustedByVideo src={item.src} ariaLabel={item.title} />
                    </div>
                    <figcaption>{item.title}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          ) : isCaiden || isCaidenCampaigns || isCaidenInteractive ? null : (
            <section className={styles.projectBlock} aria-label="Visual work">
              <h2>Visual work</h2>
              <div
                className={
                  project.galleryPresentation === "stacked"
                    ? styles.galleryStacked
                    : styles.gallery
                }
              >
                {project.gallery.map((image) => (
                  <div key={image.src} className={styles.frame}>
                    <img src={image.src} alt={image.alt} />
                  </div>
                ))}
              </div>
            </section>
          )}
          <p>
            <Link className={styles.textLink} href="/projects">
              All projects
            </Link>
          </p>
        </div>}
      </article>
    </div>
  );
}
