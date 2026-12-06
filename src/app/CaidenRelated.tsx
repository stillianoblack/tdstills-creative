import Link from "next/link";
import styles from "./creative.module.css";

const STUDIES = [
  {
    href: "/projects/caidens-courage",
    title: "Caiden's Courage",
    label: "The World",
  },
  {
    href: "/projects/caidens-courage-campaigns",
    title: "Caiden's Courage: Campaigns",
    label: "Campaigns",
  },
  {
    href: "/projects/caidens-courage-interactive",
    title: "Focus Flame Academy",
    label: "Interactive",
  },
] as const;

export function CaidenRelated({ current }: { current: string }) {
  return (
    <nav className={styles.related} aria-label="Related Caiden's Courage projects">
      {STUDIES.filter((item) => item.href !== current).map((item) => (
        <Link key={item.href} href={item.href}>
          <span>{item.label}</span>
          {item.title}
        </Link>
      ))}
    </nav>
  );
}
