"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Nunito } from "next/font/google";
import { CaidenRelated } from "./CaidenRelated";
import { TrustedByVideo } from "./TrustedByVideo";
import styles from "./creative.module.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const GUIDES = [
  {
    id: "students",
    label: "Students",
    description: "Continue Your Quests, Games, And Weekly Adventures.",
    idle: "/images/caidens-courage/b4/idle/B-4%40caiden_blue.webp",
    alternate: "/images/caidens-courage/b4/hover/B-4student-hover-frame.webp",
  },
  {
    id: "facilitator",
    label: "Facilitator",
    description: "Students, Activities, And Program Progress.",
    idle: "/images/caidens-courage/b4/idle/B-4%40caiden_orange.webp",
    alternate: "/images/caidens-courage/b4/hover/B-4orange-hover-frame.webp",
  },
  {
    id: "parents",
    label: "Parents / Guardians",
    description: "Access Family Tools And View Your Child's Experience.",
    idle: "/images/caidens-courage/b4/idle/B-4%40caiden_green.webp",
    alternate: "/images/caidens-courage/b4/hover/b-4facilitator-hover-frame.webp",
  },
] as const;

const guideTone = {
  students: styles.guideCard_students,
  facilitator: styles.guideCard_facilitator,
  parents: styles.guideCard_parents,
} as const;

const SEQUENCE = ["students", "facilitator", "parents"] as const;
const FADE_MS = 350;
const HOLD_MS = 2000;
const REST_MS = 2000;

function GuideCard({
  id,
  label,
  description,
  idle,
  alternate,
  fine,
  ambient,
  onEngagedChange,
}: (typeof GUIDES)[number] & {
  fine: boolean;
  ambient: boolean;
  onEngagedChange: (id: string, engaged: boolean) => void;
}) {
  const [hot, setHot] = useState(false);
  const [locked, setLocked] = useState(false);
  const engaged = hot || locked;
  const shown = engaged || ambient;

  useEffect(() => {
    onEngagedChange(id, engaged);
  }, [engaged, id, onEngagedChange]);

  return (
    <button
      type="button"
      className={`${styles.guideCard} ${guideTone[id]}`}
      aria-pressed={shown}
      aria-label={`${label}. ${description}`}
      onMouseEnter={() => {
        if (fine) setHot(true);
      }}
      onMouseLeave={() => setHot(false)}
      onFocus={() => setHot(true)}
      onBlur={() => setHot(false)}
      onClick={(event) => {
        if (fine && event.detail !== 0) return;
        setLocked((value) => !value);
      }}
    >
      <span className={styles.guideStage}>
        <img
          className={`${styles.guideIdle} ${shown ? styles.guideHidden : ""}`}
          src={idle}
          alt=""
          width={1200}
          height={680}
        />
        <img
          className={`${styles.guideAlt} ${shown ? styles.guideShown : ""}`}
          src={alternate}
          alt=""
          width={1300}
          height={1537}
        />
        <span className={styles.guideBadge}>{label}</span>
      </span>
      <span className={styles.guideCaption}>{description}</span>
    </button>
  );
}

export function B4Showcase() {
  const portalRef = useRef<HTMLDivElement>(null);
  const [fine, setFine] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [engagedIds, setEngagedIds] = useState<ReadonlySet<string>>(new Set());
  const [ambientId, setAmbientId] = useState<string | null>(null);
  const paused = engagedIds.size > 0;

  const onEngagedChange = useCallback((id: string, engaged: boolean) => {
    setEngagedIds((current) => {
      if (current.has(id) === engaged) return current;
      const next = new Set(current);
      if (engaged) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = portalRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || reduceMotion) return;
    let cancelled = false;
    let timer = 0;
    let finishWait = () => {};
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        finishWait = resolve;
        timer = window.setTimeout(resolve, ms);
      });

    void (async () => {
      await wait(REST_MS);
      let index = 0;
      while (!cancelled) {
        setAmbientId(SEQUENCE[index]);
        await wait(FADE_MS + HOLD_MS);
        if (cancelled) return;
        setAmbientId(null);
        await wait(FADE_MS + REST_MS);
        if (cancelled) return;
        index = (index + 1) % SEQUENCE.length;
      }
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      finishWait();
      setAmbientId(null);
    };
  }, [visible, paused, reduceMotion]);

  return (
    <>
      <header className={styles.brandOpening}>
        <p className={styles.kicker}>Creative Technology · Interactive Design · EdTech</p>
        <h1 className={styles.academyTitle}>Focus Flame Academy</h1>
        <p className={styles.projectIntro}>
          A character-driven interactive experience that extends Caiden&apos;s Courage
          into games, guidance, and mobile play.
        </p>
        <p className={styles.disciplineLine}>
          Creative Direction · Character Development · Interactive Experience Design · Creative Technology
        </p>
        <div className={`${styles.reelPlain} ${styles.tightHero}`}>
          <TrustedByVideo
            src="/videos/FocusFlamecadmey_1.mp4"
            ariaLabel="A hand choosing a guide in Focus Flame Academy."
            frameRatio="16 / 9"
            honorReducedMotion
          />
        </div>
      </header>
      <section className={styles.hbcuSection} aria-labelledby="ffa-position-heading">
        <p className={styles.kicker}>Competitive Positioning</p>
        <h2 id="ffa-position-heading" className={styles.chapterTitle}>
          Where storytelling meets learning.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            An original story world connecting publishing, interactive technology and
            social-emotional learning.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <img
            src="/images/caidens-courage/b4/focusflame_diagram.webp"
            alt="Focus Flame Academy diagram connecting storytelling, technology, and education."
            width={2400}
            height={1350}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className={styles.hbcuSection} aria-labelledby="mobile-courage">
        <p className={styles.kicker}>Mobile Experience</p>
        <h2 id="mobile-courage" className={styles.chapterTitle}>
          Courage, Wherever You Go.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The story continues on a phone, with character-guided play a child can
            pick up and continue.
          </p>
        </div>
        <div className={styles.deviceLead}>
          <img
            src="/images/caidens-courage/mobile/desktop_mockup.webp"
            alt="A laptop on a library desk showing Focus Flame Academy, with the line Story, play, and practice in one place."
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
          />
          <div className={styles.hbcuStack}>
            <img
              src="/images/caidens-courage/mobile/mobile_courage_mockup.webp"
              alt="Caiden's Courage mobile experience on a phone."
              width={2250}
              height={1500}
              loading="lazy"
              decoding="async"
            />
            <img
              src="/images/caidens-courage/mobile/mobile_courage_mockup_hand.webp"
              alt="A hand holding the Caiden's Courage mobile experience."
              width={2250}
              height={1500}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>
      <section className={styles.meetSection} aria-labelledby="meet-b4">
        <div className={styles.meetHead}>
          <div>
            <p className={styles.b4Kicker}>Character Design / Brand Identity</p>
            <h2 id="meet-b4" className={styles.meetTitle}>
              Meet B-4.
            </h2>
            <div className={styles.meetCopy}>
              <p className={styles.meetLead}>Every hero needs a guide.</p>
              <p>
                B-4 carries the story from the page into a companion for children,
                educators, and families.
              </p>
            </div>
          </div>
          <img
            className={styles.meetCharacter}
            src="/images/caidens-courage/b4/idle/B-4%40caiden_blue.webp"
            alt="Original blue B-4 character illustration."
            width={5433}
            height={3013}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className={styles.devSection} aria-label="B-4 character development">
        <img
          className={styles.characterSheet}
          src="/images/caidens-courage/b4/B-4herosheet%20copy.webp"
          alt="B-4 character sheet with Caiden and blue B-4, development sketches, three idle units, and their transformed guides."
          width={1728}
          height={1815}
          loading="lazy"
          decoding="async"
        />
      </section>
      <section className={styles.usageSection} aria-labelledby="b4-usage">
        <p className={styles.b4Kicker}>Character Usage</p>
        <h2 id="b4-usage" className={styles.chapterTitle}>
          A Guide for Every Journey.
        </h2>
        <div className={styles.usageGrid}>
          <article className={styles.usageStudents}>
            <img
              src="/images/caidens-courage/b4/idle/B-4%40caiden_blue.webp"
              alt="Blue B-4, the student guide."
              width={5433}
              height={3013}
              loading="lazy"
              decoding="async"
            />
            <p className={styles.usageRole}>Students</p>
            <p className={styles.usageWord}>Explore.</p>
            <p className={styles.usageNote}>
              Encourages curiosity, emotional awareness, and discovery.
            </p>
          </article>
          <article className={styles.usageFacilitators}>
            <img
              src="/images/caidens-courage/b4/idle/B-4%40caiden_orange.webp"
              alt="Orange B-4, the facilitator guide."
              width={1811}
              height={1005}
              loading="lazy"
              decoding="async"
            />
            <p className={styles.usageRole}>Facilitators</p>
            <p className={styles.usageWord}>Empower.</p>
            <p className={styles.usageNote}>
              Helps educators create meaningful learning experiences.
            </p>
          </article>
          <article className={styles.usageParents}>
            <img
              src="/images/caidens-courage/b4/idle/B-4%40caiden_green.webp"
              alt="Green B-4, the parent and guardian guide."
              width={1811}
              height={1005}
              loading="lazy"
              decoding="async"
            />
            <p className={styles.usageRole}>Parents &amp; Guardians</p>
            <p className={styles.usageWord}>Support.</p>
            <p className={styles.usageNote}>
              Helps families encourage growth beyond the classroom.
            </p>
          </article>
        </div>
      </section>
      <section className={styles.actionSection} aria-labelledby="b4-action">
        <p className={styles.b4Kicker}>Character Applications</p>
        <h2 id="b4-action" className={styles.chapterTitle}>
          B-4 in Action.
        </h2>
          <div className={styles.actionStack}>
          <img
            src="/images/caidens-courage/b4/action/B_4_interact_in_action.webp"
            alt="Facilitator view of the B-4 guide, with camp progress, mission launch, and explorer status."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/caidens-courage/b4/action/B_4_interact_in_action_1.webp"
            alt="Facilitator view of the explorer roster, student session launcher, and program insights."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className={styles.b4Section} aria-label="Interactive brand experience">
        <p className={styles.b4Kicker}>Interactive Brand Experience</p>
        <div ref={portalRef} className={`${styles.guidePortal} ${nunito.className}`}>
          <div className={styles.guideSky} aria-hidden="true" />
          <div className={styles.guideShade} aria-hidden="true" />
          <div className={styles.guideDots} aria-hidden="true" />
          <div className={styles.guideContent}>
            <h3>Choose your guide.</h3>
            <p>Your adventure begins here.</p>
            <div className={styles.guidePanel}>
              {GUIDES.map((guide) => (
                <GuideCard
                  key={guide.id}
                  {...guide}
                  fine={fine}
                  ambient={ambientId === guide.id}
                  onEngagedChange={onEngagedChange}
                />
              ))}
            </div>
          </div>
        </div>
        <p className={styles.demoNote}>Interactive portfolio demonstration.</p>
        <p className={styles.b4Live}>
          <a
            className={styles.liveLink}
            href="https://caidenscourage.com/portal"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore Focus Flame Academy. <span aria-hidden="true">↗</span>
            <span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </p>
      </section>
      <section className={styles.hbcuSection} aria-labelledby="play-learning">
        <p className={styles.kicker}>Game Design</p>
        <h2 id="play-learning" className={styles.chapterTitle}>
          Play as a way of learning.
        </h2>
        <div className={styles.hbcuStack}>
          <img
            src="/images/caidens-courage/b4/action/Chooseyournextadventure.webp"
            alt="Choose your next adventure, an interactive story moment."
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className={styles.hbcuSection} aria-labelledby="ffa-commercial-heading">
        <p className={styles.kicker}>Commercial Strategy</p>
        <h2 id="ffa-commercial-heading" className={styles.chapterTitle}>
          From individual adoption to institutional scale.
        </h2>
        <div className={styles.ffaOffers}>
          <article className={styles.ffaOffer}>
            <img
              src="/images/Portfolio%20Cards/Caidenscourage/CaidenBook.webp"
              alt="An open Caiden's Courage graphic novel beside the published book."
              width={5680}
              height={3420}
              loading="lazy"
              decoding="async"
            />
            <h3>Family</h3>
            <p className={styles.ffaIndex}>Consumer adoption</p>
            <p>Graphic novels, companion workbooks and interactive learning experiences.</p>
          </article>
          <article className={styles.ffaOffer}>
            <img
              src="/images/caidens-courage/b4/action/B_4_interact_in_action.webp"
              alt="Facilitator view of the B-4 guide, with camp progress, mission launch, and explorer status."
              width={1728}
              height={1117}
              loading="lazy"
              decoding="async"
            />
            <h3>Classroom</h3>
            <p className={styles.ffaIndex}>Educator adoption</p>
            <p>Structured curriculum, facilitator tools, assessments and classroom progress.</p>
          </article>
          <article className={styles.ffaOffer}>
            <img
              src="/images/caidens-courage/b4/action/B_4_interact_in_action_1.webp"
              alt="Program insights with the explorer roster, baseline completion, and academy reporting."
              width={1728}
              height={1117}
              loading="lazy"
              decoding="async"
            />
            <h3>Institution</h3>
            <p className={styles.ffaIndex}>Organizational expansion</p>
            <p>School licensing, program implementation, onboarding and institutional reporting.</p>
          </article>
        </div>
      </section>
      <section className={styles.hbcuSection} aria-labelledby="ffa-roadmap-heading">
        <p className={styles.kicker}>Go-to-Market Strategy</p>
        <h2 id="ffa-roadmap-heading" className={styles.chapterTitle}>
          From pilot to platform.
        </h2>
        <ol className={styles.ffaRoad}>
          <li className={`${styles.ffaStage} ${styles.ffaStageCurrent}`} aria-current="step">
            <p className={styles.ffaIndex}>01</p>
            <h3>Pilot Validation</h3>
            <p>School pilots, teacher feedback and baseline assessments.</p>
            <p className={styles.ffaStatus}>Underway</p>
          </li>
          <li className={styles.ffaStage}>
            <p className={styles.ffaIndex}>02</p>
            <h3>Educator Adoption</h3>
            <p>Curriculum delivery, classroom onboarding and facilitator tools.</p>
          </li>
          <li className={styles.ffaStage}>
            <p className={styles.ffaIndex}>03</p>
            <h3>Institutional Sales</h3>
            <p>School partnerships, annual licensing and implementation.</p>
          </li>
          <li className={styles.ffaStage}>
            <p className={styles.ffaIndex}>04</p>
            <h3>Market Expansion</h3>
            <p>School-level expansion, renewals and district opportunities.</p>
          </li>
        </ol>
      </section>
      <CaidenRelated current="/projects/caidens-courage-interactive" />
    </>
  );
}
