import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/data/site-seo";
import { CampaignFilm } from "./CampaignFilm";
import { CampaignStill } from "./CampaignStill";
import styles from "./campaign.module.css";

const PAGE_PATH = "/projects/moncler-adidas";
const PAGE_DESCRIPTION =
  "Art direction and creative direction for a Modern Luxury social film exploring shape, movement and detail in Moncler × adidas outerwear.";

export const metadata: Metadata = buildPageMetadata({
  title: "Moncler × adidas — Art Direction by Tarus D. Stills",
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
});

const FRAME_GROUPS = [
  {
    heading: null,
    stills: [
      {
        src: "/moncler-adidas/media/airborne.webp",
        alt: "A model jumps against a painted wall",
        caption: "00:02.35  /  airborne",
      },
      {
        src: "/moncler-adidas/media/gloves.webp",
        alt: "Red glove pulling at a blue jacket",
        caption: "00:03.55  /  gloves",
      },
      {
        src: "/moncler-adidas/media/badge.webp",
        alt: "Moncler badge crossing the adidas stripes",
        caption: "00:20.48  /  badge",
      },
    ],
  },
  {
    heading: {
      title: "Hold the gaze.",
      copy: "The brim, the gloves and the collar each hide a different part of the face. Hold on the eyes just long enough for the viewer to meet them.",
    },
    stills: [
      {
        src: "/moncler-adidas/media/graffiti.webp",
        alt: "Portrait under a printed bucket hat",
        caption: "00:14.01  /  graffiti",
      },
      {
        src: "/moncler-adidas/media/eyes.webp",
        alt: "Yellow and black gloves framing a face",
        caption: "00:23.45  /  eyes",
      },
      {
        src: "/moncler-adidas/media/zipper.webp",
        alt: "Eyes above a raised zipper",
        caption: "00:47.42  /  zipper",
      },
    ],
  },
  {
    heading: {
      title: "Color sets the pace.",
      copy: "Red fabric almost disappears into the set. A cut to yellow against deep blue brings the outline of the jacket back into view.",
    },
    stills: [
      {
        src: "/moncler-adidas/media/trefoil.webp",
        alt: "A silver adidas Trefoil over a black puffer against orange",
        caption: "00:00.80  /  trefoil",
      },
      {
        src: "/moncler-adidas/media/crimson.webp",
        alt: "Red patterned look against gathered red fabric",
        caption: "00:33.35  /  crimson",
      },
      {
        src: "/moncler-adidas/media/portrait.webp",
        alt: "Yellow jacket against a deep blue backdrop",
        caption: "00:45.39  /  portrait",
      },
    ],
  },
] as const;

export default function MonclerAdidasPage() {
  return (
    <div className={styles.page}>
      <article className={styles.wrap}>
        <section className={styles.hero}>
          <div>
            <p className={styles.label}>Modern Luxury &nbsp; / &nbsp; Social film</p>
            <h1 className={styles.title}>
              Moncler ×
              <br />
              adidas
            </h1>
            <p className={styles.copy}>
              I helped shape the creative direction around a shift in scale, from the
              sweep of a puffer jacket to the pull of a zipper.
            </p>
            <p className={styles.credit}>
              <strong>Tarus D. Stills</strong> · Art Director
            </p>
            <div className={styles.actions}>
              <a className={styles.jumpLink} href="#brief">
                Art direction brief ↓
              </a>
              <a className={styles.jumpLink} href="#frames">
                Film stills ↓
              </a>
              <a
                className={styles.pdfLink}
                href="/moncler-adidas/Moncler_adidas_Art_Direction.pdf"
              >
                View brief (PDF) ↗
              </a>
            </div>
          </div>
          <div className={styles.videoBlock}>
            <div className={styles.videoFrame}>
              <CampaignFilm
                src="/moncler-adidas/media/monclerxaddidas.mp4"
                poster="/moncler-adidas/media/cobalt.webp"
                label="Moncler × adidas social film"
              />
            </div>
            <p className={styles.videoMeta}>00:59 &nbsp; / &nbsp; 9:16</p>
          </div>
        </section>

        <section className={styles.brief} id="brief">
          <div>
            <p className={styles.label}>Art direction brief</p>
            <h2 className={styles.sectionTitle}>Volume in motion.</h2>
          </div>
          <p>
            Show how the collection moves in a vertical frame. Start wide enough to
            read the shape of the jacket, then let a sleeve sweep across the lens.
            Cut close on the Moncler badge and adidas stripes. End on the zipper
            rising until only the eyes remain.
          </p>
        </section>

        <div id="frames">
          {FRAME_GROUPS.map((group) => (
            <section key={group.stills[0].src}>
              {group.heading ? (
                <div className={styles.chapter}>
                  <h2 className={styles.sectionTitle}>{group.heading.title}</h2>
                  <p>{group.heading.copy}</p>
                </div>
              ) : null}
              <div className={styles.row}>
                {group.stills.map((still) => (
                  <CampaignStill
                    key={still.src}
                    src={still.src}
                    alt={still.alt}
                    caption={still.caption}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <details className={styles.credits}>
          <summary>Film credits</summary>
          <p>
            Art direction — Tarus D. Stills
            <br />
            Video — Jean Paul Dia
            <br />
            Photography — Yossi Michaeli
            <br />
            Fashion direction — James Aguiar
            <br />
            Hair — Yoichi, Art Dept
            <br />
            Makeup — Angie Parker, De Facto
            <br />
            Set design — Elaine Winter, See Management
            <br />
            Editing and VFX — Karol Boczar
            <br />
            Additional editing — Nick Tmv
            <br />
            Models — Hsu Chen, Supreme and Malcolm Evans, NY Models
            <br />
            Photo assistants — Omer Kaplan and Aidan Tan
          </p>
        </details>

        <p className={styles.close}>
          <Link className={styles.returnLink} href="/fashion">
            ← Fashion &amp; Brand Direction
          </Link>
        </p>
      </article>
    </div>
  );
}
