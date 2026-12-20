"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./page.module.css";
import { TdMark } from "./TdMark";

const navLinks: Array<{ href: string; label: string; arrow?: boolean }> = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact", arrow: true },
];

function isWorkPath(pathname: string) {
  return (
    pathname === "/projects" ||
    pathname.startsWith("/projects/") ||
    pathname === "/fashion" ||
    pathname.startsWith("/fashion/")
  );
}

function isActivePath(pathname: string, href: string) {
  if (href === "/projects") return isWorkPath(pathname);
  return pathname === href;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className={`${styles.siteHeader} ${styles.siteHeaderHome}`}>
      <div className={styles.siteHeaderShell}>
        <div className={styles.siteHeaderBar}>
          <div className={styles.headerRow}>
            <Link href="/" className={styles.logo} aria-label="TD Stills home">
              <TdMark className={styles.logoMark} />
              <span className={styles.logoWordmark}>
                <span className={styles.logoPrimary}>TD STILLS</span>
              </span>
            </Link>

            <nav className={styles.nav} aria-label="Primary">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                    {link.arrow ? (
                      <span className={styles.navArrow} aria-hidden="true">
                        ↗
                      </span>
                    ) : null}
                  </a>
                );
              })}
            </nav>

            <button
              type="button"
              className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ""}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className={styles.menuButtonBars} aria-hidden>
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        id="mobile-nav-panel"
        className={`${styles.mobileNavPanel} ${menuOpen ? styles.mobileNavPanelOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className={styles.mobileNavBackdrop}
          aria-label="Close menu"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        />
        <nav className={styles.mobileNav} aria-label="Mobile">
          <ul className={styles.mobileNavList}>
            {navLinks.map((link, index) => {
              const active = isActivePath(pathname, link.href);
              return (
                <li
                  key={link.href}
                  className={styles.mobileNavItem}
                  style={{ transitionDelay: menuOpen ? `${index * 45}ms` : "0ms" }}
                >
                  <a
                    href={link.href}
                    className={styles.mobileNavLink}
                    aria-current={active ? "page" : undefined}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                    {link.arrow ? (
                      <span className={styles.navArrow} aria-hidden="true">
                        ↗
                      </span>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
