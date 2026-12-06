"use client";

import type { FormEvent } from "react";
import styles from "./creative.module.css";

const REQUEST_HREF =
  "mailto:tarusstills06@gmail.com?subject=FOX%20One%20Portfolio%20Access";

function LockIcon() {
  return (
    <svg className={styles.foxAccessLock} viewBox="0 0 16 16" aria-hidden="true">
      <rect x="3.25" y="7" width="9.5" height="7" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M5.25 7V5.1a2.75 2.75 0 0 1 5.5 0V7" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function FoxOneAccess() {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <section className={styles.foxAccess} aria-labelledby="fox-access-heading">
      <LockIcon />
      <h2 id="fox-access-heading">A closer look.</h2>
      <p>
        This project contains confidential work from a consulting engagement. Access to
        the full case study is available upon request.
      </p>
      <form className={styles.foxAccessForm} onSubmit={onSubmit}>
        <label>
          Password
          <input type="password" autoComplete="off" name="portfolio-access" />
        </label>
        <button type="submit" disabled>
          Unlock Case Study
        </button>
      </form>
      <a className={styles.liveLink} href={REQUEST_HREF}>
        Request Access
      </a>
    </section>
  );
}
