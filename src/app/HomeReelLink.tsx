"use client";

import { useEffect, useId, useRef, useState } from "react";
import { pauseHomePreviews } from "./HomeProjectPreview";
import home from "./home.module.css";

const REEL_SRC = "/videos/demo_2026_1-web.mp4";
const REEL_POSTER = "/videos/demo_2026_1-poster.jpg";
const CLOSE_MS = 250;

export function HomeReelLink() {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const scrollY = useRef(0);
  const closeTimer = useRef<number>(0);
  const closingRef = useRef(false);
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  const restorePage = () => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
    window.scrollTo(0, scrollY.current);
    triggerRef.current?.focus();
  };

  const finishClose = () => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    window.clearTimeout(closeTimer.current);
    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        /* Ignore reset failures while the reel is unloading. */
      }
    }
    if (dialog?.open) dialog.close();
    setClosing(false);
    setOpen(false);
    restorePage();
  };

  const requestClose = () => {
    if (!open || closingRef.current) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    closingRef.current = true;
    setClosing(true);
    if (reduceMotion) {
      finishClose();
      return;
    }
    closeTimer.current = window.setTimeout(finishClose, CLOSE_MS);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    if (!dialog || !open) return;

    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    window.scrollTo(0, scrollY.current);

    pauseHomePreviews();
    if (!dialog.open) dialog.showModal();
    window.scrollTo(0, scrollY.current);
    if (video) {
      video.src = REEL_SRC;
      void video.play().catch(() => undefined);
    }

    return () => {
      window.clearTimeout(closeTimer.current);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      window.clearTimeout(closeTimer.current);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={home.reelLink}
        onClick={() => {
          scrollY.current = window.scrollY;
          closingRef.current = false;
          setClosing(false);
          setOpen(true);
        }}
      >
        Watch Reel ↗
      </button>
      <dialog
        ref={dialogRef}
        className={`${home.reelDialog} ${closing ? home.reelDialogClosing : ""}`}
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          requestClose();
        }}
        onClose={() => {
          if (!closingRef.current) finishClose();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) requestClose();
        }}
      >
        <div className={home.reelDialogBody}>
          <div className={home.reelDialogHead}>
            <h2 id={titleId}>Demo Reel</h2>
            <button
              type="button"
              className={home.reelClose}
              onClick={requestClose}
            >
              Close ×
            </button>
          </div>
          <video
            ref={videoRef}
            className={home.reelDialogVideo}
            poster={open ? REEL_POSTER : undefined}
            controls
            playsInline
            preload="none"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      </dialog>
    </>
  );
}
