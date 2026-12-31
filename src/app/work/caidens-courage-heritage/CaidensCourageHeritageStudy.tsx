import Link from "next/link";
import { Cormorant_Garamond, Quicksand } from "next/font/google";
import { CaidenRelated } from "../../CaidenRelated";
import { HeritageAcademyIcons } from "./HeritageAcademyIcons";
import { HeritageCharacterGrid } from "./HeritageCharacterGrid";
import { HeritageHomeScroll } from "./HeritageHomeScroll";
import { HeritageMotionSpread } from "./HeritageMotionSpread";
import styles from "./heritage.module.css";
import relatedStyles from "../../creative.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--heritage-serif",
  display: "swap",
});

const sans = Quicksand({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--heritage-sans",
  display: "swap",
});

const ASSET = "/images/projects/caidens-courage-heritage/Heros";
const DIGITAL = "/images/projects/caidens-courage-heritage/digital";
const REALWORLD = "/images/projects/caidens-courage-heritage/realworld";
const BRAND = "/images/caidens-courage/brand-system";
const WORLD = "/images/caidens-courage/world";
const PACK = "/images/caidens-courage/b4/packaging";
const SLIDER = "/images/caidens-courage/photoslider/NewSlider";
const SKETCH = "/images/caidens-courage/sketches";
const ACADEMY = "/images/projects/caidens-courage-heritage/academy";

function srcSet(stem: string, fullWidth: number) {
  return [
    `${ASSET}/${stem}_960.webp 960w`,
    `${ASSET}/${stem}_1440.webp 1440w`,
    `${ASSET}/${stem}_1920.webp 1920w`,
    `${ASSET}/${stem}.webp ${fullWidth}w`,
  ].join(", ");
}

function brandSrcSet(stem: string) {
  return `${BRAND}/${stem}-828.webp 828w, ${BRAND}/${stem}-1280.webp 1280w, ${BRAND}/${stem}-1920.webp 1920w, ${BRAND}/${stem}.webp 4061w`;
}

export function CaidensCourageHeritageStudy() {
  return (
    <div className={`${styles.shell} ${serif.variable} ${sans.variable}`}>
      <main className={styles.page}>
        <section className={styles.intro} aria-labelledby="heritage-intro-heading">
          <div className={styles.introInner}>
            <div className={styles.introMeta}>
              <h1 id="heritage-intro-heading" className={styles.projectTitle}>
                Caiden&apos;s Courage
              </h1>
              <p className={styles.projectSubtitle}>
                Brand Evolution &amp; Creative Direction
              </p>
              <p className={styles.projectSubtitle}>2027</p>
            </div>
            <div className={styles.introCopy}>
              <p>
                Caiden&apos;s Courage sought to expand its visual identity beyond
                publishing and establish a distinctive presence in children&apos;s
                lifestyle and entertainment.
              </p>
              <p>
                Under the creative direction of Tarus D. Stills, the brand
                developed a visual language that blends surrealist illustration
                with real-world photography, bringing its characters into familiar
                environments across fashion, storytelling and digital experiences.
              </p>
              <p className={styles.credit}>
                Creative Director &amp; Illustrator
                <span>Tarus D. Stills</span>
              </p>
            </div>
          </div>
        </section>

        <section className={styles.hero} aria-label="Campaign photograph">
          <img
            className={styles.heroImage}
            src={`${ASSET}/caiden-me-pose_stool.webp`}
            srcSet={srcSet("caiden-me-pose_stool", 2800)}
            sizes="100vw"
            alt="Tarus D. Stills seated beside illustrated Caiden"
            width={2800}
            height={1600}
            fetchPriority="high"
            decoding="async"
          />
        </section>

        <section
          className={styles.chapter}
          aria-labelledby="heritage-chapter-heading"
        >
          <div className={styles.chapterInner}>
            <h2 id="heritage-chapter-heading">Beyond the illustrated page.</h2>
            <p>
              Oversized characters inhabit everyday spaces, blurring the
              boundaries between childhood imagination and reality. Each
              composition invites audiences to experience Caiden&apos;s world
              through a familiar lens.
            </p>
          </div>
        </section>

        <section className={styles.library} aria-label="Library composition">
          <img
            className={styles.fullImage}
            src={`${ASSET}/caiden_hertiage_livingroom.webp`}
            srcSet={srcSet("caiden_hertiage_livingroom", 2800)}
            sizes="100vw"
            alt="Illustrated Caiden reading in a leather armchair in a heritage library"
            width={2800}
            height={1600}
            loading="lazy"
            decoding="async"
          />
        </section>

        <section className={styles.spread} aria-labelledby="heritage-spread-heading">
          <h2 id="heritage-spread-heading" className={styles.srOnly}>
            Photography and illustration
          </h2>
          <figure className={styles.spreadPhoto}>
            <img
              src={`${ASSET}/td_caiden_bike.webp`}
              srcSet={srcSet("td_caiden_bike", 2800)}
              sizes="(max-width: 899px) 100vw, 60vw"
              alt="Illustrated Caiden standing beside Tarus D. Stills and a bicycle"
              width={2800}
              height={1600}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className={styles.spreadArt}>
            <img
              src={`${ASSET}/caiden_clippers.webp`}
              srcSet={srcSet("caiden_clippers", 2800)}
              sizes="(max-width: 899px) 100vw, 40vw"
              alt="Illustrated Caiden dribbling past a defender on a professional basketball court"
              width={2800}
              height={1600}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </section>

        <section className={styles.sketch} aria-label="Original character sketches">
          <img
            className={styles.fullImage}
            src={`${SKETCH}/caidencourage_characters.webp`}
            srcSet={`${SKETCH}/caidencourage_characters-828.webp 828w, ${SKETCH}/caidencourage_characters-1280.webp 1280w, ${SKETCH}/caidencourage_characters-1920.webp 1920w, ${SKETCH}/caidencourage_characters.webp 2024w`}
            sizes="(max-width: 899px) 100vw, min(100vw - 64px, 1400px)"
            alt="Character development sketches of Miranda, Caiden, Charlie, and Ezekiel standing together."
            width={2024}
            height={1138}
            loading="lazy"
            decoding="async"
          />
        </section>

        <section
          className={styles.characters}
          aria-labelledby="heritage-characters-heading"
        >
          <div className={styles.charactersInner}>
            <h2 id="heritage-characters-heading">Character studies.</h2>
            <HeritageCharacterGrid />
          </div>
        </section>

        <section
          className={styles.identity}
          aria-label="Brand identity artifacts"
        >
          <figure className={styles.identityLead}>
            <img
              src={`${BRAND}/brand_expressions_3x.webp`}
              srcSet={brandSrcSet("brand_expressions_3x")}
              sizes="(max-width: 899px) 100vw, min(100vw - 64px, 1400px)"
              alt="Navy brand expressions showing the embroidered Courage emblem and Caiden with the signature."
              width={4061}
              height={2283}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className={styles.identityPair}>
            <figure>
              <img
                src={`${BRAND}/emblem_development_3x.webp`}
                srcSet={brandSrcSet("emblem_development_3x")}
                sizes="(max-width: 899px) 100vw, 50vw"
                alt="Emblem development from the hand-drawn Courage monogram to the refined character signature."
                width={4061}
                height={2283}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <figure>
              <img
                src={`${BRAND}/typography_system_3x.webp`}
                srcSet={brandSrcSet("typography_system_3x")}
                sizes="(max-width: 899px) 100vw, 50vw"
                alt="Typography system board for Canela Text and Comic Sans"
                width={4061}
                height={2283}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
          <figure>
            <img
              src={`${BRAND}/color_system_3x.webp`}
              srcSet={brandSrcSet("color_system_3x")}
              sizes="(max-width: 899px) 100vw, min(100vw - 64px, 1400px)"
              alt="Color system board with Heritage Navy, Courage Blue, Courage Gold and Archival Ivory"
              width={4061}
              height={2283}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </section>

        <section className={styles.motion} aria-label="Courage identity">
          <HeritageMotionSpread />
        </section>

        <section className={styles.wear} aria-labelledby="heritage-wear-heading">
          <img
            className={styles.fullImage}
            src={`${ASSET}/wearyourcourage_sweaterupdate.webp`}
            srcSet={srcSet("wearyourcourage_sweaterupdate", 3036)}
            sizes="100vw"
            alt="Heritage navy knitwear with gold Courage embroidery and original Caiden artwork"
            width={3036}
            height={1707}
            loading="lazy"
            decoding="async"
          />
          <div className={styles.wearCaption}>
            <p className={styles.kicker}>The Collection</p>
            <h2 id="heritage-wear-heading">Wear Your Courage.</h2>
          </div>
        </section>

        <section
          id="products-heading"
          className={styles.products}
          aria-label="Physical publishing and packaging"
        >
          <figure className={styles.productLead}>
            <img
              src={`${WORLD}/bookonchair_2.webp`}
              srcSet={`${WORLD}/bookonchair_2-828.webp 828w, ${WORLD}/bookonchair_2-1280.webp 1280w, ${WORLD}/bookonchair_2.webp 1920w`}
              sizes="(max-width: 899px) 100vw, min(100vw - 64px, 1400px)"
              alt="An open Caiden's Courage graphic novel resting on a cognac leather ottoman"
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className={styles.productPair}>
            <figure>
              <img
                src={`${PACK}/packaging_hero.webp`}
                srcSet={`${PACK}/packaging_hero-828.webp 828w, ${PACK}/packaging_hero-1280.webp 1280w, ${PACK}/packaging_hero-1920.webp 1920w, ${PACK}/packaging_hero.webp 3174w`}
                sizes="(max-width: 899px) 100vw, 50vw"
                alt="Caiden's Courage packaging with branded boxes, tape, and a mailer"
                width={3174}
                height={1932}
                loading="lazy"
                decoding="async"
              />
            </figure>
            <figure>
              <img
                src={`${SLIDER}/stickers.webp`}
                srcSet={`${SLIDER}/stickers-828.webp 828w, ${SLIDER}/stickers-1280.webp 1280w, ${SLIDER}/stickers.webp 1920w`}
                sizes="(max-width: 899px) 100vw, 50vw"
                alt="Caiden's Courage character stickers arranged with colored pencils and an open gift box"
                width={1920}
                height={1080}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        <section
          className={styles.digital}
          aria-labelledby="heritage-digital-heading"
        >
          <h2 id="heritage-digital-heading">A digital home for Courage.</h2>
          <div className={styles.digitalStage}>
            <HeritageHomeScroll />
            <div className={styles.digitalMobileRow}>
              <figure>
                <img
                  src={`${DIGITAL}/home-mobile.webp`}
                  alt="Caiden's Courage homepage on a mobile screen"
                  width={780}
                  height={1688}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure>
                <img
                  src={`${DIGITAL}/characters-mobile.webp`}
                  alt="Caiden's Courage character experience on a mobile screen"
                  width={780}
                  height={1688}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure>
                <img
                  src={`${DIGITAL}/academy-mobile.webp`}
                  alt="Focus Flame Academy educator experience on a mobile screen"
                  width={780}
                  height={1688}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <figure>
                <img
                  src={`${DIGITAL}/store-mobile.webp`}
                  alt="Caiden's Courage store on a mobile screen"
                  width={780}
                  height={1688}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
          </div>
        </section>

        <section
          className={styles.academySpread}
          aria-label="Focus Flame Academy interfaces"
        >
          <img
            src={`${ACADEMY}/focus-flame-academy.webp`}
            srcSet={`${ACADEMY}/focus-flame-academy-828.webp 828w, ${ACADEMY}/focus-flame-academy-1280.webp 1280w, ${ACADEMY}/focus-flame-academy-1920.webp 1920w, ${ACADEMY}/focus-flame-academy.webp 3538w`}
            sizes="(max-width: 899px) calc(100vw - 32px), calc((100vw - 80px) / 2)"
            alt="Focus Flame Academy illustrated forest interface with Caiden, Miranda, B-4, Ollie, and Zeke."
            width={3538}
            height={1990}
            loading="lazy"
            decoding="async"
          />
          <img
            src={`${ACADEMY}/focusflameacademy_ui.webp`}
            srcSet={`${ACADEMY}/focusflameacademy_ui-828.webp 828w, ${ACADEMY}/focusflameacademy_ui-1280.webp 1280w, ${ACADEMY}/focusflameacademy_ui-1920.webp 1920w, ${ACADEMY}/focusflameacademy_ui.webp 5248w`}
            sizes="(max-width: 899px) calc(100vw - 32px), calc((100vw - 80px) / 2)"
            alt="Focus Flame Academy guide selection interface with student, facilitator, and parent paths."
            width={5248}
            height={2952}
            loading="lazy"
            decoding="async"
          />
        </section>

        <HeritageAcademyIcons />

        <section className={styles.realworld} aria-label="Caiden's Courage at LA Comic Con">
          <figure>
            <img
              src={`${REALWORLD}/comiccon-family.webp`}
              alt="A parent and child holding Caiden's Courage books at LA Comic Con"
              width={425}
              height={555}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure>
            <img
              src={`${REALWORLD}/comiccon-reader.webp`}
              alt="A visitor holding a Caiden's Courage book at the LA Comic Con booth"
              width={423}
              height={555}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure>
            <img
              src={`${REALWORLD}/comiccon-child.webp`}
              alt="A child holding a Caiden's Courage book with a parent at LA Comic Con"
              width={423}
              height={548}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </section>

        <section className={styles.close} aria-label="Courage wordmark">
          <img
            className={styles.closeMark}
            src="/images/projects/caidens-courage-heritage/brand/bluecourage_gold.svg"
            alt=""
            width={3260}
            height={1091}
          />
        </section>

        <div className={styles.studyNav}>
          <CaidenRelated current="/projects/caidens-courage" />
          <p className={relatedStyles.hbcuBack}>
            <Link className={relatedStyles.textLink} href="/projects">
              All projects
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
