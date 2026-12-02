import type { Metadata } from "next";
import styles from "../creative.module.css";
import { buildPageMetadata } from "@/data/site-seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description: "Contact TD Stills about creative collaboration.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={`${styles.wrap} ${styles.contact}`}>
        <p className={styles.kicker}>Contact</p>
        <h1>Let&apos;s make something meaningful.</h1>
        <a href="mailto:tarusstills06@gmail.com">tarusstills06@gmail.com</a>
      </div>
    </div>
  );
}
