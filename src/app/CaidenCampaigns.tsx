import { CaidenRelated } from "./CaidenRelated";
import styles from "./creative.module.css";

export function CaidenCampaigns() {
  return (
    <>
      <header className={styles.brandOpening}>
        <p className={styles.kicker}>Creative Direction · Integrated Campaigns · Brand Storytelling</p>
        <h1>Caiden&apos;s Courage: Campaigns</h1>
        <div className={styles.eraCopy}>
          <p>
            Three campaigns carry one idea: different minds are extraordinary, focus
            is a strength, and courage can be held in the hands.
          </p>
        </div>
      </header>
      <nav className={styles.campaignNav} aria-label="Campaign chapters">
        <a href="#different-minds">Different Minds</a>
        <a href="#focus-flame">Focus Is Your Flame</a>
        <a href="#season-of-courage">Season of Courage</a>
      </nav>
      <section className={styles.hbcuSection} id="different-minds" aria-labelledby="different-minds-heading">
        <p className={styles.kicker}>Campaign</p>
        <h2 id="different-minds-heading" className={styles.chapterTitle}>
          Different Minds. Extraordinary Power.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            One brand philosophy, expressed through campaigns, character-driven
            storytelling, and everyday experiences.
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
            src="/images/caidens-courage/b4/campaigns/DifferentMinds_Campaign_2.webp"
            alt="Different Minds. Extraordinary Power. campaign prints, including a quote card, character postcard, and poster."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <figure className={styles.campaignStill}>
            <img
              src="/images/caidens-courage/b4/campaigns/Courage-billboard-mockup.webp"
              alt="Bus-shelter billboard concept for Different Minds. Extraordinary Power."
              width={1500}
              height={1000}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Out-of-home advertising · Campaign concept</figcaption>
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
      <section className={styles.hbcuSection} id="focus-flame" aria-labelledby="focus-flame-heading">
        <p className={styles.kicker}>Campaign</p>
        <h2 id="focus-flame-heading" className={styles.chapterTitle}>
          Focus Is Your Flame.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            Focus is framed as confidence and inner power. The campaign invites
            children to find the flame they already have.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <img
            src="/images/Portfolio%20Cards/Caidenscourage/Caiden%27sCourageFlame_Page1.webp"
            alt="Focus Is Your Flame campaign page."
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/caidens-courage/b4/packaging/packaging_image_4.webp"
            alt="Repeating Focus Your Flame tape pattern."
            width={14261}
            height={8837}
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/Selected%20Works/caidencourage/portfolio-mobile-focus-flame-lab-caiden%20copy.webp"
            alt="Focus Flame lab, the campaign carried into an interactive setting."
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>
      <section className={styles.hbcuSection} id="season-of-courage" aria-labelledby="season-heading">
        <p className={styles.kicker}>2026 Holiday Campaign</p>
        <h2 id="season-heading" className={styles.chapterTitle}>
          The Season of Courage.
        </h2>
        <div className={styles.eraCopy}>
          <p>
            The holiday campaign gathers the story into something a family can hold:
            the graphic novel, companion workbook, and Courage packaging.
          </p>
        </div>
        <div className={styles.hbcuStack}>
          <img
            src="/images/caidens-courage/b4/packaging/packaging_hero.webp"
            alt="Caiden's Courage packaging with boxes, tape, and a mailer."
            width={3174}
            height={1932}
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/Portfolio%20Cards/Caidenscourage/CaidenBook.webp"
            alt="Caiden's Courage graphic novel."
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/Portfolio%20Cards/Caidenscourage/CaidensCourage_ColoringBook_work%201%20copy.webp"
            alt="Caiden's Courage companion workbook."
            loading="lazy"
            decoding="async"
          />
          <img
            src="/images/caidens-courage/b4/merch/b-4stationary.webp"
            alt="B-4 character stationery, including character stickers, a study journal, and planners."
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
      <CaidenRelated current="/projects/caidens-courage-campaigns" />
    </>
  );
}
