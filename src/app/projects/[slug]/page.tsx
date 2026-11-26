import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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

  const sections = [
    ["Overview", project.overview],
    ["Creative challenge", project.challenge],
    ["Role and contributions", project.role],
    ["Creative approach", project.approach],
    ["Technology and execution", project.execution],
    ["Recognition", project.recognition],
  ] as const;

  return (
    <div className={styles.page}>
      <article className={styles.wrap}>
        <header className={styles.projectHero}>
          <p className={styles.kicker}>{project.label}</p>
          <h1>{project.title}</h1>
          <div className={styles.frame}>
            <img src={project.image} alt={project.imageAlt} />
          </div>
        </header>
        <div className={styles.projectBody}>
          {sections.map(([heading, body]) =>
            body ? (
              <section key={heading} className={styles.projectBlock}>
                <h2>{heading}</h2>
                <p>{body}</p>
              </section>
            ) : null,
          )}
          <section className={styles.projectBlock} aria-label="Visual work">
            <h2>Visual work</h2>
            <div className={styles.gallery}>
              {project.gallery.map((image) => (
                <div key={image.src} className={styles.frame}>
                  <img src={image.src} alt={image.alt} />
                </div>
              ))}
            </div>
          </section>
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
