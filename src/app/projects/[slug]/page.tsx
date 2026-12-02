import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { B4Showcase } from "../../B4Showcase";
import { LoopFilm } from "../../LoopFilm";
import { TrustedByVideo } from "../../TrustedByVideo";
import styles from "../../creative.module.css";
import {
  creativeProjects,
  projectBySlug,
} from "@/data/creative-portfolio";
import { buildPageMetadata } from "@/data/site-seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return creativeProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return {};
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
  const isCaiden = project.slug === "caidens-courage";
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
      <article className={isCaiden ? styles.caseColumn : styles.wrap}>
      {isCaiden ? (
        <header className={styles.brandOpening}>
          <p className={styles.kicker}>{project.label}</p>
          <h1>{project.title}</h1>
          <div className={styles.brandIntro}>
            <div className={styles.brandRow}>
              <p>Caiden&apos;s Courage</p>
              <p className={styles.brandStatement}>Different Minds. Extraordinary Power.</p>
            </div>
            <div className={styles.brandRow}>
              <p>Creator &amp; Creative Director</p>
              <p>
                Brand Strategy, Art Direction, Illustration, Publishing, Motion &amp;
                Creative Technology
              </p>
            </div>
            <div className={`${styles.brandRow} ${styles.brandStory}`}>
              <div className={styles.brandCopy}>
                <p>
                  What if the things that make us different are the very things that
                  make us extraordinary?
                </p>
                <p>
                  Caiden&apos;s Courage is an original children&apos;s entertainment property
                  exploring courage, identity, and the extraordinary potential of
                  different minds. Beginning with a graphic novel and companion
                  workbook, the world extends into interactive learning, character
                  design, motion, and physical brand experiences.
                </p>
              </div>
            </div>
          </div>
          <div className={styles.brandHeroFrame}>
            <img
              src={project.image}
              alt={project.imageAlt}
              width={1728}
              height={1117}
              fetchPriority="high"
            />
          </div>
        </header>
      ) : (
        <header className={styles.projectHero}>
          <p className={styles.kicker}>{project.label}</p>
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
        <div className={styles.projectBody}>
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
          {project.slug === "caidens-courage" ? <B4Showcase /> : null}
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
          ) : isCaiden ? null : (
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
        </div>
      </article>
    </div>
  );
}
