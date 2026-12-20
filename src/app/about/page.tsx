import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import Link from "next/link";
import styles from "../creative.module.css";
import about from "./about.module.css";
import { AboutHashScroll } from "./AboutHashScroll";
import { storiesRecognitionEntries } from "@/data/stories-slate-content";
import { buildPageMetadata } from "@/data/site-seo";

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-condensed",
});

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description:
    "Tarus D. Stills is a multidisciplinary creative director, designer, and creative technologist working at the intersection of design, technology, and storytelling.",
  path: "/about",
});

const roles = ["Creative Director", "Designer", "Founder", "Storyteller"] as const;

const collaborations = [
  { name: "Genius Sports", href: "/projects/genius-sports" },
  { name: "Cartoon Network", href: "/projects/cartoon-network" },
  { name: "HBCU GO", href: "/projects/hbcu-go" },
  { name: "Amira Learning", href: "/projects/amira-learning" },
  { name: "State Farm" },
] as const;

const leadershipCapabilities = [
  "Creative Strategy",
  "Brand Evolution",
  "Agency Partnerships",
  "Creative Operations",
  "Team Leadership",
  "Budget & Resource Management",
] as const;

const capabilities = [
  "Creative Direction",
  "Brand Strategy & Identity",
  "Integrated Campaigns",
  "Visual Storytelling",
  "Film & Motion",
  "Creative Technology & AI",
  "Interactive Experiences",
  "Original IP Development",
  "Creative Leadership",
] as const;

const worlds = [
  { href: "/projects/caidens-courage", label: "Caiden's Courage" },
  { href: "/projects/caidens-courage-campaigns", label: "Caiden's Courage: Campaigns" },
  { href: "/projects/caidens-courage-interactive", label: "Focus Flame Academy" },
] as const;

export default function AboutPage() {
  return (
    <div className={`${styles.page} ${about.canvas} ${condensed.variable}`}>
      <AboutHashScroll />
      <div className={styles.wrap}>
        <section className={about.hero} aria-label="Tarus D. Stills">
          <div className={about.story}>
            <div className={about.triptych}>
              <div className={`${about.frame} ${about.stillLeft}`}>
                <img
                  src="/images/caidens-courage/world/Kidbook_1.webp"
                  alt="A child in a burgundy cable-knit cardigan holding the Caiden Vale and the Focus Flame graphic novel."
                  width={2720}
                  height={1536}
                />
              </div>
              <div className={about.center}>
                <p className={about.roles}>
                  {roles.map((role) => (
                    <span key={role}>{role}</span>
                  ))}
                </p>
                <div className={about.frame}>
                  <img
                    className={about.portrait}
                    src="/images/editorial/td_bike.webp"
                    alt="Tarus D. Stills seated on a bicycle."
                    width={2506}
                    height={3348}
                  />
                </div>
              </div>
              <div className={`${about.frame} ${about.stillRight}`}>
                <img
                  src="/images/caidens-courage/fashion/fashion_slider_2.webp"
                  alt="Folded ivory and burgundy Caiden's Courage sweaters with embroidered gold C monograms. Produced apparel."
                  width={2739}
                  height={1707}
                />
              </div>
            </div>
            <div className={about.bio}>
              <p>
                Tarus D. Stills is a multidisciplinary creative director, designer, and
                creative technologist working at the intersection of design, technology,
                and storytelling.
              </p>
              <p>
                With over 15 years of experience across entertainment, sports, education,
                and technology, his work spans brand development, visual storytelling,
                motion, interactive experiences, and original intellectual property.
              </p>
            </div>
          </div>
          <div className={about.statement}>
            <h1>
              Building
              <br />
              Worlds.
            </h1>
            <p>Design. Technology. Storytelling.</p>
          </div>
        </section>

        <section className={about.philosophy} aria-labelledby="leadership-heading">
          <div>
            <p className={about.label}>Creative &amp; Business Leadership</p>
            <h2 id="leadership-heading">From creative vision to business impact.</h2>
          </div>
          <div className={about.copy}>
            <p>
              My experience spans agency and in-house creative leadership,
              entertainment, streaming technology, brand development, and consumer
              products. I have led multidisciplinary creative initiatives, managed
              multimillion-dollar budgets, and partnered with internal teams and
              external agencies to deliver work that connects creative ambition with
              business objectives.
            </p>
            <div className={`${styles.hbcuMetrics} ${styles.hbcuMetricsStack}`}>
              <article>
                <p className={styles.hbcuMetricValue}>$7.5M</p>
                <p>Budget managed at HBCU GO</p>
              </article>
              <article>
                <p className={styles.hbcuMetricValue}>$3M</p>
                <p>Budget managed at Primal Screen</p>
              </article>
            </div>
            <ul className={about.capabilities}>
              {leadershipCapabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={about.philosophy} aria-labelledby="philosophy-heading">
          <h2 id="philosophy-heading">
            Where imagination
            <br />
            meets execution.
          </h2>
          <div className={about.copy}>
            <p>
              I believe the most meaningful creative experiences happen when design,
              technology, and storytelling come together. My approach combines imagination
              with strategy, craftsmanship with experimentation, and creative ambition
              with the ability to bring ideas to life.
            </p>
            <p>
              From developing original entertainment properties to building digital
              experiences and leading multidisciplinary teams, my work is driven by
              curiosity and the belief that great ideas deserve extraordinary execution.
            </p>
          </div>
        </section>

        <section className={about.band} aria-labelledby="collaborations-heading">
          <h2 id="collaborations-heading" className={about.label}>
            Selected Collaborations
          </h2>
          <ul className={about.marks}>
            {collaborations.map((brand) => (
              <li key={brand.name}>
                {"href" in brand ? (
                  <Link href={brand.href}>{brand.name}</Link>
                ) : (
                  <span>{brand.name}</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className={about.worlds} aria-labelledby="worlds-heading">
          <div className={about.worldFrame}>
            <img
              src="/images/caidens-courage/world/bookonchair_2.webp"
              alt="An open Caiden's Courage graphic novel resting on a cognac leather ottoman."
              width={1920}
              height={1080}
            />
          </div>
          <div>
            <h2 id="worlds-heading">
              An imagination
              <br />
              without boundaries.
            </h2>
            <div className={about.copy}>
              <p>
                Beyond my work with established brands, I create original worlds of my
                own. As the creator, author, and illustrator of Caiden&apos;s Courage, I
                bring together publishing, character development, brand storytelling,
                interactive technology, and consumer experiences to celebrate the
                extraordinary power of being different.
              </p>
            </div>
            <ul className={about.worldLinks}>
              {worlds.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={about.band} aria-labelledby="capabilities-heading">
          <h2 id="capabilities-heading" className={about.label}>
            Creative Capabilities
          </h2>
          <ul className={about.capabilities}>
            {capabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section
          id="awards"
          className={about.awards}
          aria-labelledby="awards-heading"
        >
          <h2 id="awards-heading">Awards &amp; Recognition.</h2>
          <div className={about.awardList}>
            {storiesRecognitionEntries.map((entry) => (
              <article key={entry.id} className={about.awardItem}>
                <h3>{entry.title}</h3>
                <p>
                  {entry.detail}
                  {entry.category ? ` · ${entry.category}` : ""}
                </p>
              </article>
            ))}
          </div>
          <p className={about.awardNote}>
            Awards credited to a series or a production team, including the Emmy for
            Ford x HBCU GO, belong to that larger collaboration.
          </p>
        </section>

        <section className={about.close} aria-labelledby="close-heading">
          <h2 id="close-heading">
            Great ideas
            <br />
            deserve to exist.
          </h2>
          <div className={about.closeLinks}>
            <a href="mailto:tarusstills06@gmail.com">tarusstills06@gmail.com</a>
            <a href="https://tarusstills.com">Product &amp; Technology Portfolio</a>
            <Link href="/about#awards">Awards</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
