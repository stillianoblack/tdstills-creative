import { CaidenRelated } from "./CaidenRelated";
import { CampaignExplore } from "./CampaignExplore";
import { SocialStorytelling } from "./SocialStorytelling";
import styles from "./creative.module.css";

export function CaidenCampaigns() {
  return (
    <>
      <header className={styles.brandOpening}>
        <p className={styles.kicker}>Creative Direction · Integrated Campaigns · Brand Storytelling</p>
        <h1 className={styles.campaignPageTitle}>Caiden&apos;s Courage: Campaigns</h1>
        <p className={styles.projectIntro}>
          Three campaigns carrying one idea: different minds are extraordinary, focus
          is a strength, and courage can be held.
        </p>
        <p className={styles.disciplineLine}>
          Creative Direction · Brand Strategy · Art Direction · Campaign Storytelling
        </p>
      </header>
      <div className={styles.campaignStudy}>
      <CampaignExplore />
      <section className={styles.hbcuSection} id="brand-system" aria-labelledby="brand-system-heading">
        <h2 id="brand-system-heading" className={styles.chapterTitle}>
          One Brand. Extraordinary Possibilities.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            A unified brand system connecting character identity, visual language, and
            storytelling across digital experiences, integrated campaigns, and consumer
            products.
          </p>
        </div>
        <div className={styles.brandBleed}>
          <img
            src="/images/caidens-courage/b4/campaigns/Caiden_brandsystem.webp"
            alt="Caiden's Courage brand system, covering logo, color, typography, character identity, digital interfaces, and campaign applications."
            width={2880}
            height={1860}
          />
        </div>
      </section>
      <section className={styles.hbcuSection} id="different-minds" aria-labelledby="different-minds-heading">
        <p className={styles.kicker}>Campaign</p>
        <h2 id="different-minds-heading" className={styles.chapterTitle}>
          Different Minds. Extraordinary Power.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Being different is the power, carried through illustration, photography,
            animation, and out-of-home concepts.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <img
            src="/images/caidens-courage/b4/campaigns/DifferentMinds_Campaign%20copy.webp"
            alt="Different Minds. Extraordinary Power. campaign composition with character illustrations, photography, and brand typography."
            width={1728}
            height={1117}
          />
          <img
            src="/images/caidens-courage/b4/campaigns/DifferentMinds_Campaign_2.webp?v=2"
            alt="Different Minds. Extraordinary Power. campaign prints, including a camp progress card, a counselor quote, and Join the Brave Mind Club."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <figure className={styles.campaignStill}>
            <img
              className={styles.conceptStill}
              src="/images/caidens-courage/b4/campaigns/Courage-billboard-mockup.webp"
              alt="Bus-shelter billboard concept for Different Minds. Extraordinary Power."
              width={1500}
              height={1000}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Out-of-Home Campaign Concept</figcaption>
          </figure>
        </div>
        <figure className={styles.campReel}>
          <video
            controls
            playsInline
            preload="none"
            poster="/images/caidens-courage/b4/Caiden_Camp_Reel_poster.jpg"
            width={1920}
            height={1080}
            aria-label="Animated campaign film of Caiden and B-4 at camp."
          >
            <source src="/videos/Caiden_Camp_Reel.mp4" type="video/mp4" />
          </video>
          <figcaption className={styles.filmCaption}>
            <span>Different Doesn&apos;t Mean Alone.</span>
            An animated awareness campaign celebrating different minds.
          </figcaption>
        </figure>
        <figure className={styles.socialBanner}>
          <img
            src="/images/caidens-courage/b4/campaigns/socialmedia_campaign%20copy.webp"
            alt="Social campaign concepts for Caiden's Courage, arranged as six Facebook advertisement layouts."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <figcaption>Integrated social campaign concepts.</figcaption>
        </figure>
      </section>
      <section className={styles.hbcuSection} id="season-of-courage" aria-labelledby="season-heading">
        <p className={styles.kicker}>2026 Holiday Campaign</p>
        <h2 id="season-heading" className={styles.chapterTitle}>
          The Season of Courage.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            A holiday campaign about giving courage, imagination, and the confidence
            to be yourself.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <img
            src="/images/caidens-courage/b4/campaigns/Seasonofcourage.webp"
            alt="The Season of Courage holiday campaign board, with the gift bundle, holiday card, graphic novel, workbook, and character stickers."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/caidens-courage/b4/campaigns/seasonofcourage_holidaycard.webp"
            alt="Season of Courage holiday card, with the illustrated cover beside an open card that reads Stay Golden."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/caidens-courage/b4/campaigns/seasonofcourage_phone.webp"
            alt="A hand holding a phone showing a Season of Courage social post concept."
            width={1500}
            height={1000}
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/caidens-courage/b4/packaging/courageboxes.webp"
            alt="Caiden's Courage boxes packed, delivered, and opened."
            width={1728}
            height={555}
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className={styles.b4Note}>
          Design visualizations of the packaging and stationery, not manufactured products.
        </p>
      </section>
      <section className={styles.hbcuSection} id="focus-flame" aria-labelledby="focus-flame-heading">
        <p className={styles.kicker}>Campaign</p>
        <h2 id="focus-flame-heading" className={styles.chapterTitle}>
          Focus Is Your Flame.
        </h2>
        <div className={styles.eraCopy}>
          <p>Focus becomes a symbol of confidence: the flame a child already has.</p>
        </div>
        <div className={styles.hbcuStack}>
          <img
            src="/images/Portfolio%20Cards/Caidenscourage/Caiden%27sCourageFlame_Page1.webp"
            alt="Focus Is Your Flame campaign page."
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/caidens-courage/b4/packaging/packaging_hero.webp"
            alt="Focus Is Your Flame packaging, with branded boxes, a mailer, and a roll of campaign tape."
            width={3174}
            height={1932}
            loading="lazy"
            decoding="async"
          />
        </div>
        <SocialStorytelling />
      </section>
      </div>
      <CaidenRelated current="/projects/caidens-courage-campaigns" />
    </>
  );
}
