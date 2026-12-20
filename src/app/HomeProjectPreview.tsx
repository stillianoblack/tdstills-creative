"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useHoverPlayback } from "./playback";
import type { HomeFeaturedProject } from "@/data/home-featured";
import home from "./home.module.css";

let activePreview: string | null = null;
const previewStops = new Map<string, () => void>();

function claimPreview(id: string, stop: () => void) {
  if (activePreview && activePreview !== id) {
    previewStops.get(activePreview)?.();
  }
  activePreview = id;
  previewStops.set(id, stop);
}

function releasePreview(id: string) {
  previewStops.delete(id);
  if (activePreview === id) activePreview = null;
}

export function pauseHomePreviews() {
  if (!activePreview) return;
  previewStops.get(activePreview)?.();
}

export function HomeProjectPreview({ project }: { project: HomeFeaturedProject }) {
  const previewId = useId();
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const intent = useRef(false);
  const hideTimer = useRef<number>(0);
  const startRef = useRef<() => void>(() => undefined);
  const allowHover = useHoverPlayback();
  const [motionOn, setMotionOn] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const media = mediaRef.current;
    if (!video || !media || !project.preview) return;

    const pauseIfHidden = () => {
      if (document.visibilityState === "hidden") {
        video.pause();
        setMotionOn(false);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          if (media.matches(":hover") || media.closest("a")?.matches(":hover")) {
            return;
          }
          intent.current = false;
          video.pause();
          setMotionOn(false);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(media);
    document.addEventListener("visibilitychange", pauseIfHidden);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseIfHidden);
      window.clearTimeout(hideTimer.current);
      video.pause();
      releasePreview(previewId);
    };
  }, [previewId, project.preview]);

  const revealWhenReady = (video: HTMLVideoElement) => {
    const show = () => {
      if (!intent.current) return;
      setMotionOn(true);
    };

    if (typeof video.requestVideoFrameCallback === "function") {
      video.requestVideoFrameCallback(() => show());
      return;
    }

    if (video.readyState >= 2) show();
    else video.addEventListener("loadeddata", show, { once: true });
  };

  const stop = () => {
    intent.current = false;
    const video = videoRef.current;
    setMotionOn(false);
    video?.pause();
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      if (!video || intent.current) return;
      try {
        video.currentTime = 0;
      } catch {
        /* Ignore reset failures while the preview is unloading. */
      }
    }, 380);
    releasePreview(previewId);
  };

  const start = () => {
    if (!allowHover || !project.preview) return;
    const video = videoRef.current;
    if (!video) return;

    window.clearTimeout(hideTimer.current);
    intent.current = true;
    claimPreview(previewId, stop);
    const play = () => {
      if (!intent.current) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.loop = true;
      void video.play().then(() => revealWhenReady(video)).catch(() => {
        setMotionOn(false);
      });
    };

    if (video.getAttribute("src") !== project.preview) {
      video.src = project.preview;
    }

    if (video.readyState >= 2) {
      play();
      return;
    }

    const onReady = () => play();
    video.addEventListener("loadeddata", onReady, { once: true });
    video.addEventListener("canplay", onReady, { once: true });
    if (video.networkState === HTMLMediaElement.NETWORK_EMPTY) {
      video.load();
    }
  };

  useEffect(() => {
    startRef.current = start;
  });

  useEffect(() => {
    if (!allowHover) return;
    const media = mediaRef.current;
    const link = media?.closest("a");
    if (media?.matches(":hover") || link?.matches(":hover") || link?.matches(":focus-visible")) {
      startRef.current();
    }
  }, [allowHover]);

  return (
    <Link
      href={project.href}
      className={`${home.project} ${project.span === "full" ? home.projectFull : ""}`}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
    >
      {project.stills ? (
        <div ref={mediaRef} className={home.projectTriptych}>
          {project.stills.map((still) => (
            <img
              key={still.src}
              src={still.src}
              alt={still.alt}
              width={still.width}
              height={still.height}
              loading={project.priority ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={project.priority ? "high" : "auto"}
              style={{ objectPosition: still.objectPosition ?? "50% 50%" }}
            />
          ))}
          {project.preview ? (
            <video
              ref={videoRef}
              className={motionOn ? home.previewOn : undefined}
              src={project.preview}
              muted
              playsInline
              loop
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
              onPlaying={(event) => revealWhenReady(event.currentTarget)}
            />
          ) : null}
        </div>
      ) : (
        <div
          ref={mediaRef}
          className={`${home.media} ${project.fit === "contain" ? home.mediaBoard : ""} ${
            project.id === "caidens-courage-campaigns" ? home.mediaCampaignRow : ""
          }`}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            loading={project.priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={project.priority ? "high" : "auto"}
            style={{
              objectFit: project.fit,
              objectPosition: project.objectPosition,
            }}
          />
          {project.preview ? (
            <video
              ref={videoRef}
              className={motionOn ? home.previewOn : undefined}
              src={project.preview}
              muted
              playsInline
              loop
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
              style={{
                objectFit:
                  project.id === "caidens-courage-campaigns" ? "contain" : "cover",
                objectPosition: project.objectPosition,
              }}
              onPlaying={(event) => revealWhenReady(event.currentTarget)}
            />
          ) : null}
        </div>
      )}
      <div className={home.projectCaption}>
        <h3 className={home.projectTitle}>{project.title}</h3>
        <p className={home.projectDescriptor}>{project.descriptor}</p>
      </div>
    </Link>
  );
}
