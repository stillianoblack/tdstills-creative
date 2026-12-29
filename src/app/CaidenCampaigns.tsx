import { CaidenRelated } from "./CaidenRelated";
import { CampaignApparelPair } from "./CampaignApparelPair";
import { CampaignExplore } from "./CampaignExplore";
import { FlameSocial, MastheadFilm } from "./FocusFlameMotion";
import { TrustedByVideo } from "./TrustedByVideo";
import { SocialStorytelling } from "./SocialStorytelling";
import { caidenBrandTraction } from "@/data/caiden-traction";
import styles from "./creative.module.css";
import { ResponsiveImg } from "./ResponsiveImg";

function CampaignBrief({
  insight,
  strategy,
  objective,
}: {
  insight: string;
  strategy: string;
  objective: string;
}) {
  return (
    <dl className={styles.campaignBrief}>
      <div>
        <dt>Audience Insight</dt>
        <dd>{insight}</dd>
      </div>
      <div>
        <dt>Creative Strategy</dt>
        <dd>{strategy}</dd>
      </div>
      <div>
        <dt>Campaign Objective</dt>
        <dd>{objective}</dd>
      </div>
    </dl>
  );
}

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
      <section className={styles.hbcuSection} id="focus-flame" aria-labelledby="focus-flame-heading">
        <p className={styles.kicker}>Campaign</p>
        <h2 id="focus-flame-heading" className={styles.chapterTitle}>
          Focus Is Your Flame.
        </h2>
        <div className={styles.eraCopy}>
          <p>Focus becomes a symbol of confidence: the flame a child already has.</p>
        </div>
        <CampaignBrief
          insight="Children are often asked to focus without being taught how to recognize and develop their own strengths."
          strategy="Reframe focus as a personal superpower through character storytelling, apparel, digital experiences, and social content."
          objective="Build brand awareness and encourage engagement with Focus Flame Academy."
        />
        <div className={styles.hbcuStack}>
          <figure className={styles.campaignStill}>
            <MastheadFilm />
            <figcaption>YouTube Masthead · Motion Advertising</figcaption>
          </figure>
          <ResponsiveImg
            src="/images/caidens-courage/b4/campaigns/focusisyourflame_campaign-display.webp"
            alt="Focus Is Your Flame integrated campaign on a cinematic ground, with the desktop experience, mobile experience, and email marketing."
            width={5184}
            height={3612}
            loading="lazy"
            decoding="async"
          />
          <CampaignApparelPair />
          <ResponsiveImg
            src="/images/caidens-courage/b4/campaigns/bannermockup_focusflame.webp"
            alt="Focus Is Your Flame advertisement presented in a bus-shelter display."
            width={1500}
            height={1000}
            loading="lazy"
            decoding="async"
          />
        </div>
        <FlameSocial />
        <SocialStorytelling />
        <section className={styles.flameResults} aria-labelledby="flame-results">
          <div className={styles.flameResultsInner}>
            <div>
              <p className={styles.flameResultsEyebrow}>Franchise Launch &amp; Early Traction</p>
              <h3 id="flame-results" className={styles.flameResultsTitle}>
                Every extraordinary journey starts somewhere.
              </h3>
              <p className={styles.flameResultsCopy}>
                The inaugural campaign introduced Caiden&apos;s Courage through cinematic
                storytelling, digital advertising, and interactive experiences across
                YouTube, Facebook, and Instagram.
              </p>
              <p className={styles.flameResultsNote}>
                Cumulative brand traction from the franchise launch, not results from a
                single advertising channel.
              </p>
            </div>
            <dl className={styles.flameStats}>
              {caidenBrandTraction.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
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
        <CampaignBrief
          insight="Children deserve to see their differences reflected as strengths in the stories they experience."
          strategy="Celebrate neurodiversity through empowering messaging, character-driven storytelling, and culturally relevant creative."
          objective="Build an emotional connection with children, families, and educators."
        />
        <div className={styles.hbcuStack}>
          <ResponsiveImg
            src="/images/caidens-courage/b4/campaigns/DifferentMinds_Campaign%20copy.webp"
            alt="Different Minds. Extraordinary Power. campaign composition with character illustrations, photography, and brand typography."
            width={1728}
            height={1117}
          />
          <ResponsiveImg
            src="/images/caidens-courage/b4/campaigns/DifferentMinds_Campaign_2.webp?v=2"
            alt="Different Minds. Extraordinary Power. campaign prints, including a camp progress card, a counselor quote, and Join the Brave Mind Club."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <figure className={styles.campaignStill}>
            <ResponsiveImg
              className={styles.conceptStill}
              src="/images/caidens-courage/b4/campaigns/outdoorad_campaign.webp"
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
          <TrustedByVideo
            src="/videos/Caiden_Camp_Reel.mp4"
            poster="/images/caidens-courage/b4/Caiden_Camp_Reel_poster.jpg"
            ariaLabel="Animated campaign film of Caiden and B-4 at camp."
            frameRatio="16 / 9"
          />
          <figcaption className={styles.filmCaption}>
            <span>Different Doesn&apos;t Mean Alone.</span>
            An animated awareness campaign celebrating different minds.
          </figcaption>
        </figure>
        <figure className={styles.socialBanner}>
          <ResponsiveImg
            src="/images/caidens-courage/b4/campaigns/socialmedia_campaign%20copy.webp"
            alt="Six Facebook advertisements for Caiden's Courage, shown together as one campaign presentation."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <figcaption>Facebook advertising.</figcaption>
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
        <CampaignBrief
          insight="Families seek meaningful gifts that create lasting memories and inspire children beyond the holiday season."
          strategy="Position Caiden’s Courage as a premium holiday gifting experience through nostalgic storytelling, editorial photography, curated products, and branded packaging."
          objective="Drive seasonal sales, product discovery, and brand affinity."
        />
        <div className={styles.hbcuStack}>
          <ResponsiveImg
            src="/images/caidens-courage/b4/campaigns/Seasonofcourage.webp"
            alt="The Season of Courage holiday campaign board, with the gift bundle, holiday card, graphic novel, workbook, and character stickers."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <ResponsiveImg
            src="/images/caidens-courage/b4/campaigns/seasonofcourage_holidaycard.webp"
            alt="Season of Courage holiday card, with the illustrated cover beside an open card that reads Stay Golden."
            width={1728}
            height={1117}
            loading="lazy"
            decoding="async"
          />
          <ResponsiveImg
            src="/images/caidens-courage/b4/campaigns/seasonofcourage_phone.webp"
            alt="A hand holding a phone showing a Season of Courage social advertisement."
            width={1500}
            height={1000}
            loading="lazy"
            decoding="async"
          />
          <ResponsiveImg
            src="/images/caidens-courage/b4/campaigns/seasonofcourage_campaign.webp"
            alt="Season of Courage integrated campaign on a navy ground, with the desktop landing page, mobile experience, and email marketing."
            width={1728}
            height={1204}
            loading="lazy"
            decoding="async"
          />
        </div>
        <section className={styles.seasonResults} aria-labelledby="season-results">
          <div className={styles.seasonResultsInner}>
            <div>
              <p className={styles.seasonResultsEyebrow}>Campaign Performance — 2026</p>
              <h3 id="season-results" className={styles.seasonResultsTitle}>
                Creativity that delivered.
              </h3>
              <p className={styles.seasonResultsCopy}>
                An integrated holiday campaign connecting storytelling, digital
                experiences, and product discovery with commercial growth.
              </p>
            </div>
            <dl className={styles.seasonStats}>
              <div>
                <dt>+45%</dt>
                <dd>Holiday sales growth</dd>
              </div>
              <div>
                <dt>30–45%</dt>
                <dd>Email open rate target</dd>
              </div>
              <div>
                <dt>2–5%</dt>
                <dd>Click-through rate target</dd>
              </div>
              <div>
                <dt>1–5%</dt>
                <dd>Conversion rate target</dd>
              </div>
            </dl>
          </div>
        </section>
      </section>
      </div>
      <CaidenRelated current="/projects/caidens-courage-campaigns" />
    </>
  );
}
