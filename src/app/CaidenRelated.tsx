import Link from "next/link";
import { caidenLeadership } from "@/data/creative-portfolio";
import styles from "./creative.module.css";

const STUDIES = [
  { href: "/projects/caidens-courage", label: "Brand & IP" },
  { href: "/projects/caidens-courage-campaigns", label: "Campaigns" },
  { href: "/projects/caidens-courage-interactive", label: "Interactive" },
  { href: caidenLeadership.liveUrl, label: "Live Brand", external: true },
] as const;

export function CaidenRelated({ current }: { current: string }) {
  return (
    <nav className={styles.related} aria-label="Caiden's Courage">
      {STUDIES.map((item) => {
        if ("external" in item) {
          return (
            <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
              {item.label}
              <span className={styles.srOnly}> (opens in a new tab)</span>
            </a>
          );
        }
        if (item.href === current) {
          return (
            <span key={item.href} aria-current="page">
              {item.label}
            </span>
          );
        }
        return (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
