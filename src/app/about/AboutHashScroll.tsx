"use client";

import { useEffect } from "react";

export function AboutHashScroll() {
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "auto" });
    };

    scrollToHash();
    const frame = window.requestAnimationFrame(scrollToHash);
    const timers = [80, 240, 500].map((delay) => window.setTimeout(scrollToHash, delay));
    window.addEventListener("hashchange", scrollToHash);
    window.addEventListener("load", scrollToHash);
    return () => {
      window.cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("hashchange", scrollToHash);
      window.removeEventListener("load", scrollToHash);
    };
  }, []);

  return null;
}
