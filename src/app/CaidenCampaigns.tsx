import { CaidenRelated } from "./CaidenRelated";
import { SocialStorytelling } from "./SocialStorytelling";
import styles from "./creative.module.css";

function CampaignRationale({
  insight,
  idea,
  voice,
  execution,
  lines,
}: {
  insight: string;
  idea: string;
  voice: string;
  execution: string;
  lines: string[];
}) {
  const points = [
    ["Audience Insight", insight],
    ["The Big Idea", idea],
    ["Brand Voice", voice],
    ["Creative Execution", execution],
  ] as const;

  return (
    <div className={styles.rationale}>
      <dl className={styles.rationaleGrid}>
        {points.map(([label, copy]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{copy}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.rationaleLines}>
        <h3>Featured campaign messaging</h3>
        <ul>
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CaidenCampaigns() {
  return (
    <>
      <header className={styles.brandOpening}>
        <p className={styles.kicker}>Creative Direction · Integrated Campaigns · Brand Storytelling</p>
        <h1>Caiden&apos;s Courage: Campaigns</h1>
        <div className={styles.campaignIntro}>
          <h2 className={styles.eraHeading}>Building a brand around the extraordinary.</h2>
          <div className={styles.eraCopy}>
            <p>
              Caiden&apos;s Courage is an original children&apos;s entertainment property
              built around a simple belief: what makes us different can also be our
              greatest strength.
            </p>
            <p>
              Through character-driven storytelling, distinctive brand messaging, and
              integrated creative campaigns, I developed a brand that connects
              entertainment, education, and emotional empowerment across digital and
              physical experiences.
            </p>
          </div>
          <dl className={styles.campaignCredits}>
            <div>
              <dt>My Role</dt>
              <dd>Creator &amp; Creative Director</dd>
            </div>
            <div>
              <dt>Creative Contributions</dt>
              <dd>
                Creative Strategy · Concept Development · Copywriting · Brand Voice ·
                Art Direction · Integrated Campaigns · Creative Technology
              </dd>
            </div>
          </dl>
          <div className={styles.eraCopy}>
            <p>
              Three campaigns carry one idea: different minds are extraordinary, focus
              is a strength, and courage can be held in the hands.
            </p>
          </div>
        </div>
      </header>
      <nav className={styles.campaignNav} aria-label="Campaign chapters">
        <a href="#different-minds">Different Minds</a>
        <a href="#season-of-courage">Season of Courage</a>
        <a href="#focus-flame">Focus Is Your Flame</a>
      </nav>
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
        <CampaignRationale
          insight="Children who think and learn differently don't always see themselves represented as the heroes of their own stories. Families and educators need more empowering ways to celebrate individuality."
          idea="Reframe being different as a source of extraordinary power rather than something that needs to be corrected."
          voice="Bold, optimistic, playful, and unapologetically empowering. The messaging speaks to children with confidence while creating an emotional connection with families and educators."
          execution="Expressive typography, original character illustrations, lifestyle photography, animation, social advertising, and out-of-home campaign concepts bring the message to life across multiple touchpoints."
          lines={[
            "Different Minds. Extraordinary Power.",
            "Built for Brave Minds.",
            "Created to help different minds feel seen, supported, and powerful.",
          ]}
        />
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
      <section className={styles.hbcuSection} id="season-of-courage" aria-labelledby="season-heading">
        <p className={styles.kicker}>2026 Holiday Campaign</p>
        <h2 id="season-heading" className={styles.chapterTitle}>
          The Season of Courage.
        </h2>
        <CampaignRationale
          insight="The holidays are a time for imagination, connection, and meaningful traditions. For families, a thoughtful gift can become an opportunity to create lasting memories."
          idea="Reimagine holiday gifting as an opportunity to give something more meaningful: courage, imagination, and the confidence to be yourself."
          voice="Warm, nostalgic, imaginative, and emotionally resonant. The campaign balances the wonder of childhood with the sophistication of a heritage-inspired holiday collection."
          execution="An integrated seasonal campaign combining cinematic motion, editorial product photography, illustrated holiday stationery, collectible character stickers, publishing, and premium gift packaging."
          lines={[
            "The Season of Courage.",
            "The Gift of Courage.",
            "An Extraordinary Adventure.",
            "Little Heroes. Extraordinary Powers.",
            "Stay Golden.",
          ]}
        />
        <div className={styles.eraCopy}>
          <p>
            The holiday campaign gathers the story into something a family can hold:
            the graphic novel, companion workbook, and Courage packaging.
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
        <CampaignRationale
          insight="Focus is often presented to children as an expectation or responsibility. This campaign explores how it can instead become a personal source of confidence and empowerment."
          idea="Transform an abstract concept into a recognizable symbol of inner strength: the Focus Flame."
          voice="Confident, motivational, purposeful, and accessible. Short, memorable language encourages children to discover their own strengths."
          execution="A unified verbal and visual identity expressed through character storytelling, symbolic imagery, branded apparel concepts, and digital creative."
          lines={[
            "Focus Is Your Flame.",
            "Find your spark. Trust your mind. Discover your power.",
          ]}
        />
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
      <CaidenRelated current="/projects/caidens-courage-campaigns" />
    </>
  );
}
