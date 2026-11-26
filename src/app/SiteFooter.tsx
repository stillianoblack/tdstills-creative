import Link from "next/link";
import styles from "./page.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.siteFooter}>
      <Link href="/" className={styles.footerLogo} aria-label="TD Stills home">
        <img
          src="/images/SVGS/TDLogo.svg"
          alt=""
          className={styles.footerLogoMark}
          width={40}
          height={40}
        />
      </Link>
      <span className={styles.footerCopyright}>
        © {new Date().getFullYear()} TD Stills
      </span>
      <span className={styles.footerTagline}>Creative Director & Creative Technologist</span>
      <a className={styles.footerPortfolio} href="https://tarusstills.com/product">
        Product & Technology Portfolio
      </a>
    </footer>
  );
}
