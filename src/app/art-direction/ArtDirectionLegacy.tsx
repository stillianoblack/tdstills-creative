import type { Metadata } from "next";
import Link from "next/link";
import { LoopFilm } from "../LoopFilm";
import { TrustedByVideo } from "../TrustedByVideo";
import { buildPageMetadata } from "@/data/site-seo";
import {
  ArtDirectionMedia,
  ArtDirectionMediaGrid,
} from "./ArtDirectionMedia";
import { fashionCampaigns } from "./fashion-campaigns";
import styles from "./art-direction.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Art Direction & Campaigns — TD Stills",
  description:
    "Explore art direction, branded films, fashion, apparel, and commercial campaigns by Tarus D. Stills across entertainment, sport, and culture.",
  path: "/art-direction",
  absoluteTitle: true,
});

const COUR_BOARD = {
  width: 2432,
  height: 1367,
  sizes: "(min-width: 800px) 1360px, calc(100vw - 24px)",
} as const;

function courSrcSet(file: string) {
  return `/images/cour-heritage/${file}-800.webp 800w, /images/cour-heritage/${file}.webp 1354w, /images/cour-heritage/${file}-2432.webp 2432w`;
}

function CreditBlock({
  role,
  disciplines,
  deliverables,
}: {
  role: string;
  disciplines: string;
  deliverables: string;
}) {
  return (
    <dl className={styles.creditBlock}>
      <div>
        <dt>Role</dt>
        <dd>{role}</dd>
      </div>
      <div>
        <dt>Disciplines</dt>
        <dd>{disciplines}</dd>
      </div>
      <div>
        <dt>Deliverables</dt>
        <dd>{deliverables}</dd>
      </div>
    </dl>
  );
}

export default function ArtDirectionPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="art-direction-heading">
        <p className={styles.kicker}>TD Stills</p>
        <h1 id="art-direction-heading" className={styles.heroTitle}>
          Art Direction
          <br />
          <span className={styles.heroTitleLine}>&amp; Campaigns.</span>
        </h1>
        <p className={styles.heroLead}>
          Selected work across fashion, entertainment, sport, and culture.
        </p>
        <p className={styles.heroCopy}>
          From the first sketch to the final frame, I bring ideas to life through
          art direction, filmmaking, design, and creative production.
        </p>
      </section>

      <section className={`${styles.wrap} ${styles.heroVisual}`} aria-label="Cour Heritage 01 Ember Forest">
        <ArtDirectionMedia
          src="/images/cour-heritage/coursneakers_ember_forrest-2432.webp"
          srcSet={courSrcSet("coursneakers_ember_forrest")}
          sizes={COUR_BOARD.sizes}
          alt="Cour Heritage -01 Ember Forest presentation with cream and forest-green footwear, floral textile, gold hardware, multiple angles, and a forest-green sweatshirt with gold Cour lettering."
          width={COUR_BOARD.width}
          height={COUR_BOARD.height}
          frame="board"
          fit="contain"
          priority
          enlarge
        />
      </section>

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="campaigns-heading">
        <h2 id="campaigns-heading" className={styles.sectionTitle}>
          Selected Campaigns.
        </h2>
        <p className={styles.sectionCopy}>
          Fashion, apparel, branded film, and entertainment work, sequenced from
          collection development through commercial production.
        </p>
      </section>

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="cour-heading">
        <p className={styles.kicker}>Fashion / Footwear / Brand Development</p>
        <h2 id="cour-heading" className={styles.projectTitle}>
          Cour.
        </h2>
        <p className={styles.projectSub}>Heritage in motion.</p>
        <p className={styles.sectionCopy}>
          An exploration of heritage, imagination, and contemporary sportswear
          through footwear, apparel, and embroidered details.
        </p>
        <p className={styles.projectCopy}>
          For Cour, I developed a visual language built around rich forest greens,
          warm neutrals, gold detailing, and illustrated motifs. The collection
          explores how those elements translate across garments, footwear, and the
          finer details of a brand.
        </p>
        <CreditBlock
          role="Footwear Design · Apparel · Creative Direction"
          disciplines="Art Direction, Brand Identity, Apparel Design, Footwear Concepts, Visual Development"
          deliverables="Cour Heritage -01 collection artwork, footwear concept boards, garment graphics"
        />
        <div className={styles.mediaStack}>
          <ArtDirectionMedia
            src="/images/cour-heritage/coursneakers_fabric_perspective-2432.webp"
            srcSet={courSrcSet("coursneakers_fabric_perspective")}
            sizes={COUR_BOARD.sizes}
            alt="Cour Heritage -01 Breath of Life mixed-textile edition, shown from multiple perspectives."
            width={COUR_BOARD.width}
            height={COUR_BOARD.height}
            frame="board"
            fit="contain"
            enlarge
            caption="Cour Heritage -01. Footwear Concept & Visual Development."
          />
          <ArtDirectionMediaGrid>
            <ArtDirectionMedia
              src="/images/cour-heritage/coursneakers_craftsmanship-2432.webp"
              srcSet={courSrcSet("coursneakers_craftsmanship")}
              sizes="(min-width: 720px) 50vw, calc(100vw - 24px)"
              alt="Cour Heritage -01 material and construction details, including woven jacquard, stitching, eyelets, and outsole."
              width={COUR_BOARD.width}
              height={COUR_BOARD.height}
              frame="board"
              fit="contain"
              enlarge
              caption="Material and construction studies."
            />
            <ArtDirectionMedia
              src="/images/cour-heritage/coursneakers_signature-2432.webp"
              srcSet={courSrcSet("coursneakers_signature")}
              sizes="(min-width: 720px) 50vw, calc(100vw - 24px)"
              alt="Cour Heritage -01 signature edition in powder blue."
              width={COUR_BOARD.width}
              height={COUR_BOARD.height}
              frame="board"
              fit="contain"
              enlarge
              caption="Signature edition. Footwear Concept & Visual Development."
            />
          </ArtDirectionMediaGrid>
          <ArtDirectionMedia
            src="/images/cour-heritage/coursneakers_breath_of_life-2432.webp"
            srcSet={courSrcSet("coursneakers_breath_of_life")}
            sizes={COUR_BOARD.sizes}
            alt="Cour Heritage -01 Breath of Life mixed-textile edition."
            width={COUR_BOARD.width}
            height={COUR_BOARD.height}
            frame="board"
            fit="contain"
            enlarge
            caption="Breath of Life mixed-textile edition. Footwear Concept & Visual Development."
          />
        </div>
        <Link className={styles.projectLink} href="/projects/cour-heritage-01">
          View Cour Heritage 01
        </Link>
      </section>

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="apparel-heading">
        <p className={styles.kicker}>Apparel Collection</p>
        <h2 id="apparel-heading" className={styles.sectionTitle}>
          Designed to be worn.
        </h2>
        <p className={styles.sectionCopy}>
          An exploration of identity through garments, graphics, materials, and the
          details that make a collection recognizable.
        </p>
        <div className={styles.mediaStack}>
          <ArtDirectionMedia
            src="/images/caidens-courage/fashion/fashion_slider_2.webp"
            alt="Produced Courage sweaters in cream and burgundy, with the embroidered Caiden's Courage mark and neck label."
            width={2739}
            height={1707}
            frame="gallery"
            fit="contain"
            caption="Produced Courage knitwear. Embroidery, neck label, and garment construction."
          />
          <ArtDirectionMediaGrid>
            <ArtDirectionMedia
              src="/images/caidens-courage/fashion/couragesweaters.webp"
              alt="Produced Courage sweaters in navy and blue, with the embroidered Caiden's Courage mark, neck label, and gold C."
              width={1012}
              height={569}
              frame="gallery"
              fit="contain"
            />
            <ArtDirectionMedia
              src="/images/caidens-courage/fashion/couragesweater_character_c.webp"
              alt="Navy Courage knitwear with the embroidered Caiden character and gold C."
              width={1012}
              height={569}
              frame="gallery"
              fit="contain"
            />
          </ArtDirectionMediaGrid>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="caiden-heading">
        <p className={styles.kicker}>Brand Campaign</p>
        <h2 id="caiden-heading" className={styles.projectTitle}>
          Caiden&apos;s Courage
        </h2>
        <p className={styles.projectSub}>Focus Is Your Flame.</p>
        <p className={styles.sectionCopy}>
          An original story brought into everyday life through apparel,
          illustration, and products that encourage children to embrace the way
          they think.
        </p>
        <CreditBlock
          role="Creative Director, Author & Illustrator"
          disciplines="Creative Direction, Apparel Design, Product Development"
          deliverables="Campaign imagery, produced sweaters, Focus Is Your Flame apparel"
        />
        <div className={`${styles.split} ${styles.mediaStack}`}>
          <div className={styles.splitPrimary}>
            <ArtDirectionMedia
              src="/images/caidens-courage/retail/retail_kids_2.webp"
              alt="A child in a produced cream Courage sweater holding a blue companion."
              width={1800}
              height={1016}
              frame="fashion"
              fit="cover"
              position="center 35%"
            />
          </div>
          <div className={styles.splitSecondary}>
            <ArtDirectionMedia
              src="/images/caidens-courage/b4/campaigns/Caiden_brandsystem.webp"
              alt="Caiden's Courage brand system, covering logo, color, typography, character identity, digital interfaces, and campaign applications."
              width={2880}
              height={1860}
              frame="fill"
              fit="contain"
            />
            <ArtDirectionMedia
              src="/images/caidens-courage/b4/campaigns/bannermockup_focusflame.webp"
              alt="Focus Is Your Flame advertisement presented in a bus-shelter display."
              width={1500}
              height={1000}
              frame="fill"
              fit="cover"
            />
          </div>
        </div>
        <Link className={styles.projectLink} href="/projects/caidens-courage">
          View Caiden&apos;s Courage
        </Link>
      </section>

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="products-heading">
        <p className={styles.kicker}>Consumer Products &amp; Packaging</p>
        <h2 id="products-heading" className={styles.sectionTitle}>
          Beyond the garment.
        </h2>
        <p className={styles.sectionCopy}>
          Exploring how a visual identity extends into objects, packaging, and
          physical experiences.
        </p>
        <div className={styles.mediaStack}>
          <ArtDirectionMediaGrid>
            <ArtDirectionMedia
              src="/images/caidens-courage/b4/packaging/packaging_hero-2400.webp"
              alt="Caiden's Courage packaging with boxes, branded tape, and a mailer."
              width={2400}
              height={1461}
              frame="gallery"
              fit="contain"
              caption="Focus Is Your Flame packaging presentation."
            />
            <ArtDirectionMedia
              src="/images/caidens-courage/b4/packaging/courageboxes.webp"
              alt="Customers receiving Caiden's Courage, including a delivered box, an unboxing, and orders packed for fulfillment."
              width={1728}
              height={555}
              frame="gallery"
              fit="contain"
              caption="Published books in fulfillment."
            />
          </ArtDirectionMediaGrid>
          <ArtDirectionMediaGrid>
            <ArtDirectionMedia
              src="/images/caidens-courage/b4/merch/b4-plush-collection.webp"
              alt="B-4 plush collection presentation with graduate characters and a flame companion."
              width={1672}
              height={941}
              frame="gallery"
              fit="contain"
              caption="B-4 plush collection. Concept merchandise visualization."
            />
            <ArtDirectionMedia
              src="/images/caidens-courage/b4/merch/b-4stationary.webp"
              alt="B-4 stationery presentation with notebooks, stickers, a journal, and character figures."
              width={1254}
              height={1254}
              frame="gallery"
              fit="contain"
              caption="B-4 stationery. Concept merchandise visualization."
            />
          </ArtDirectionMediaGrid>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="ford-heading">
        <p className={styles.kicker}>Branded Film</p>
        <h2 id="ford-heading" className={styles.projectTitle}>
          Ford × HBCU GO
        </h2>
        <p className={styles.projectSub}>Accelerating Brilliance.</p>
        <p className={styles.sectionCopy}>
          A branded film celebrating ambition, opportunity, and the cultural
          impact of historically Black colleges and universities.
        </p>
        <CreditBlock
          role="Head of Product, Design & Content"
          disciplines="Branded Film, Creative Production, Cultural Storytelling"
          deliverables="Contribution to Ford's Accelerating Brilliance campaign, made with a larger production team"
        />
        <div className={styles.mediaStack}>
          <div className={styles.youtube}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/1m22K8_Cr84"
              title="Ford X HBCU GO, Accelerating Brilliance trailer"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
        <Link className={styles.projectLink} href="/projects/hbcu-go">
          View the HBCU GO project
        </Link>
      </section>

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="film-heading">
        <p className={styles.kicker}>Film &amp; Production</p>
        <h2 id="film-heading" className={styles.sectionTitle}>
          Behind the lens.
        </h2>
        <p className={styles.sectionCopy}>
          A selection of films, music videos, and commercial productions exploring
          character, movement, and visual storytelling.
        </p>
        <CreditBlock
          role="Producer, assistant director, executive producer, and associate producer, depending on the project"
          disciplines="Film Production, Visual Storytelling, Art Direction"
          deliverables="Narrative film, music video, and commercial production stills"
        />
        <div className={styles.mediaStack}>
          <ArtDirectionMedia
            src="/images/Selected%20Works/2x2selected_works/musicvideo_1.webp"
            alt="Music video production still of a figure standing through a car sunroof on a wet road."
            width={1920}
            height={1080}
            frame="cinematic"
            fit="cover"
          />
          <ArtDirectionMediaGrid>
            <ArtDirectionMedia
              src="/images/Selected%20Works/2x2selected_works/narrative-film.webp"
              alt="Narrative film still of a performer in gold-rimmed sunglasses and a chain."
              width={1920}
              height={1080}
              frame="cinematic"
              fit="cover"
              position="center 30%"
            />
            <ArtDirectionMedia
              src="/images/Behind%20The%20Scenes/musicvideo.webp"
              alt="Behind-the-scenes photograph of a music video production floor with trucks, camera, and crew."
              width={3600}
              height={2400}
              frame="cinematic"
              fit="cover"
            />
          </ArtDirectionMediaGrid>
          {fashionCampaigns.map((campaign) => (
            <article key={campaign.title}>
              {campaign.videoSrc ? (
                <div className={styles.filmPlayer}>
                  <TrustedByVideo
                    src={campaign.videoSrc}
                    poster={campaign.poster}
                    ariaLabel={campaign.title}
                    frameRatio="16 / 9"
                  />
                </div>
              ) : null}
              <p className={styles.projectSub}>{campaign.title}</p>
              {campaign.brand ? <p className={styles.sectionCopy}>{campaign.brand}</p> : null}
              {campaign.credits.contribution ? (
                <p className={styles.sectionCopy}>{campaign.credits.contribution}</p>
              ) : null}
            </article>
          ))}
        </div>
        <Link className={styles.projectLink} href="/projects/film">
          View Film &amp; Music Videos
        </Link>
      </section>

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="cn-heading">
        <p className={styles.kicker}>Sport &amp; Entertainment</p>
        <h2 id="cn-heading" className={styles.sectionTitle}>
          Where sport meets imagination.
        </h2>
        <p className={styles.sectionCopy}>
          Bringing the energy of basketball into Cartoon Network&apos;s world through
          animation, promotional design, and interactive experiences.
        </p>
        <CreditBlock
          role="Interactive + Creative Experience Producer"
          disciplines="Art Direction, Motion Design, Brand Campaigns"
          deliverables="Cartoon Network x Allstar Dunk animation, promo, and broadcast design"
        />
        <div className={styles.mediaStack}>
          <div className={styles.filmPlayer}>
            <TrustedByVideo
              src="/videos/CN_portfolio.mp4"
              poster="/images/Selected%20Works/2x2selected_works/cartoon_network_allstardunk.webp"
              ariaLabel="Cartoon Network NBA All-Star Slam Dunk portfolio film"
              frameRatio="16 / 9"
            />
          </div>
          <ArtDirectionMediaGrid>
            <ArtDirectionMedia
              src="/images/Behind%20The%20Scenes/slamdunk_cartoon_commercial_thumbnail.webp"
              alt="Cartoon Network NBA All-Star Slam Dunk title animation."
              width={1920}
              height={1080}
              frame="cinematic"
              fit="cover"
            />
            <figure className={styles.figure}>
              <div className={`${styles.frame} ${styles.frameCinematic}`}>
                <LoopFilm
                  src="/videos/cartoon_network_teen_titans_go_takeover_promo.mp4"
                  label="Teen Titans GO takeover promo"
                />
              </div>
            </figure>
          </ArtDirectionMediaGrid>
        </div>
        <Link className={styles.projectLink} href="/projects/cartoon-network">
          View the Cartoon Network project
        </Link>
      </section>

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="process-heading">
        <p className={styles.kicker}>The Creative Process</p>
        <h2 id="process-heading" className={styles.sectionTitle}>
          From brief to frame.
        </h2>
        <p className={styles.sectionCopy}>
          A closer look at the sketches, creative decisions, and collaboration
          behind the finished work.
        </p>

        <div className={`${styles.processBlock} ${styles.processIntro}`}>
          <p className={styles.processLabel}>01 — Sketches &amp; Visual Development</p>
          <h3 className={styles.processTitle}>Sketches and boards.</h3>
          <ArtDirectionMediaGrid>
            <ArtDirectionMedia
              src="/images/cour-heritage/coursneakers_sketch.webp"
              srcSet={courSrcSet("coursneakers_sketch")}
              sizes="(min-width: 720px) 50vw, calc(100vw - 24px)"
              alt="Hand-drawn Cour Heritage -01 sketches."
              width={1354}
              height={761}
              frame="board"
              fit="contain"
              enlarge
              caption="Cour footwear sketches."
            />
            <ArtDirectionMedia
              src="/images/caidens-courage/sketches/caiden_sketches.webp"
              alt="Character turnaround sketches for Caiden, including front, side, and back-of-head studies."
              width={1728}
              height={1117}
              frame="board"
              fit="contain"
              caption="Original character illustrations."
            />
          </ArtDirectionMediaGrid>
        </div>

        <div className={styles.processBlock}>
          <p className={styles.processLabel}>02 — Production &amp; Collaboration</p>
          <h3 className={styles.processTitle}>On set and in development.</h3>
          <ArtDirectionMediaGrid>
            <ArtDirectionMedia
              src="/images/Behind%20The%20Scenes/Onset2.webp"
              alt="On-set production photograph of a crew member reviewing footage."
              width={4098}
              height={6144}
              frame="fashion"
              fit="cover"
              position="center 18%"
              caption="Film production."
            />
            <ArtDirectionMedia
              src="/images/Behind%20The%20Scenes/ReviewScripts.webp"
              alt="Two collaborators reviewing a script on set."
              width={4098}
              height={6144}
              frame="fashion"
              fit="cover"
              position="center 18%"
              caption="Creative review."
            />
          </ArtDirectionMediaGrid>
        </div>

        <div className={styles.processBlock}>
          <p className={styles.processLabel}>03 — Final Execution</p>
          <h3 className={styles.processTitle}>Finished work.</h3>
          <ArtDirectionMediaGrid>
            <ArtDirectionMedia
              src="/images/Behind%20The%20Scenes/Commercials_thumbnail.webp"
              alt="Commercial production still of a performer in a blue vest."
              width={1920}
              height={1080}
              frame="gallery"
              fit="cover"
              position="center 30%"
              caption="Commercial film frames."
            />
            <ArtDirectionMedia
              src="/images/Selected%20Works/2x2selected_works/trippingthefantasic.webp"
              alt="Narrative film still from a short production."
              width={1920}
              height={1080}
              frame="gallery"
              fit="cover"
              caption="Finished film frames."
            />
          </ArtDirectionMediaGrid>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.close}`} aria-labelledby="close-heading">
        <h2 id="close-heading" className={styles.closeTitle}>
          Let&apos;s make something
          <br />
          worth remembering.
        </h2>
        <p className={styles.closeMeta}>
          <strong>Tarus D. Stills</strong>
          <br />
          Creative Director &amp; Art Director
          <br />
          Los Angeles, California
        </p>
        <Link className={styles.closeLink} href="/contact">
          Get in Touch ↗
        </Link>
      </section>
    </div>
  );
}
