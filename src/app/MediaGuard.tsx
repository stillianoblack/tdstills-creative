"use client";

import { useEffect } from "react";

function isMedia(target: EventTarget | null) {
  return target instanceof HTMLImageElement || target instanceof HTMLVideoElement;
}

function protect(node: Element) {
  if (node instanceof HTMLImageElement || node instanceof HTMLVideoElement) {
    node.draggable = false;
    if (node instanceof HTMLVideoElement) {
      const list = node.getAttribute("controlsList") ?? "";
      if (!list.split(/\s+/).includes("nodownload")) {
        node.setAttribute("controlsList", `${list} nodownload`.trim());
      }
    }
    return;
  }
  node.querySelectorAll("img, video").forEach((child) => {
    if (child instanceof Element) protect(child);
  });
}

export function MediaGuard() {
  useEffect(() => {
    const onContextMenu = (event: MouseEvent) => {
      if (isMedia(event.target)) event.preventDefault();
    };
    const onDragStart = (event: DragEvent) => {
      if (isMedia(event.target)) event.preventDefault();
    };

    protect(document.body);
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) protect(node);
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);

    return () => {
      observer.disconnect();
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
    };
  }, []);

  return null;
}
